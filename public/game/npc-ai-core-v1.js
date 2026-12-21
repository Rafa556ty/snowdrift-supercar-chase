const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

const lengthM = (vehicle) =>
  vehicle.lengthM ?? (vehicle.type === `truck` ? 19.8 : vehicle.type === `bus` ? 12 : 5);

/**
 * Checks the space that will exist during the lane change, not only the gap
 * at the current frame. A faster vehicle approaching from behind matters too.
 */
export function isLaneSafe(vehicle, traffic, targetLane, player, laneCount = 3) {
  if (!Number.isInteger(targetLane) || targetLane < 0 || targetLane >= laneCount || targetLane === vehicle.lane)
    return false;

  const horizon = vehicle.type === `truck` || vehicle.type === `bus` ? 1.35 : 1.05;
  const roadUsers = player ? [...traffic, player] : traffic;

  for (const other of roadUsers) {
    if (other === vehicle || other.hit) continue;
    if (other.lane !== targetLane && other.targetLane !== targetLane) continue;

    const relativeSpeed = (other.speed - vehicle.speed) / 3.6;
    const currentGap = other.z - vehicle.z;
    const projectedGap = currentGap + relativeSpeed * horizon;
    const clearance = (lengthM(vehicle) + lengthM(other)) / 2 + 5;

    for (const gap of [currentGap, projectedGap]) {
      if (gap >= 0) {
        const closingSpeed = Math.max(0, -relativeSpeed);
        if (gap < clearance + closingSpeed * 1.1) return false;
      } else {
        const approachingSpeed = Math.max(0, relativeSpeed);
        if (-gap < clearance + approachingSpeed * 1.15) return false;
      }
    }
  }
  return true;
}

function nearestAheadGap(vehicle, traffic, lane) {
  let gap = 180;
  for (const other of traffic) {
    if (other === vehicle || other.hit) continue;
    if (other.lane !== lane && other.targetLane !== lane) continue;
    const ahead = other.z - vehicle.z;
    if (ahead >= 0) gap = Math.min(gap, ahead);
  }
  return gap;
}

/** Chooses an adjacent lane, while local safety always overrides a suggestion. */
export function chooseNpcLane(vehicle, traffic, player, recommendedLane) {
  if (vehicle.yieldState !== `idle`) return null;
  const candidates = [vehicle.lane - 1, vehicle.lane + 1].filter((lane) =>
    isLaneSafe(vehicle, traffic, lane, player),
  );
  if (candidates.length === 0) return null;

  const scored = candidates.map((lane) => ({
    lane,
    score:
      nearestAheadGap(vehicle, traffic, lane) +
      (lane === recommendedLane ? 45 : 0) -
      (lane === player?.lane ? 22 : 0),
  }));
  scored.sort((a, b) => b.score - a.score);
  const best = scored[0];
  if (!best) return null;

  const currentGap = nearestAheadGap(vehicle, traffic, vehicle.lane);
  return best.lane === recommendedLane || best.score > currentGap + 12 ? best.lane : null;
}

/**
 * A committed lane change always advances to its destination. Player proximity
 * is deliberately not an input: emergency speed control remains separate.
 */
export function advanceCommittedLane(vehicle, targetX, laneWidth, pixelsPerMeter, dt) {
  const heavy = vehicle.type === `truck` || vehicle.type === `bus`;
  const distance = targetX - vehicle.x;
  const maxLateralSpeed = laneWidth * (heavy ? 0.46 : 0.55);
  const response = heavy ? 3.1 : 3.5;
  const desiredVx = clamp(distance * 1.7, -maxLateralSpeed, maxLateralSpeed);
  const vx = vehicle.vx + (desiredVx - vehicle.vx) * (1 - Math.exp(-response * dt));
  const rawNextX = vehicle.x + vx * dt;
  const crossedTarget = distance !== 0 && Math.sign(targetX - rawNextX) !== Math.sign(distance);
  const nextX = crossedTarget ? targetX : rawNextX;
  const arrived =
    crossedTarget ||
    (Math.abs(targetX - nextX) < laneWidth * 0.008 && Math.abs(vx) < laneWidth * 0.025);
  const rotation = Math.atan2(vx, Math.max(1, (vehicle.speed / 3.6) * pixelsPerMeter));

  return {
    x: arrived ? targetX : nextX,
    vx: arrived ? 0 : vx,
    rot: vehicle.rot + (rotation - vehicle.rot) * (1 - Math.exp(-6 * dt)),
    arrived,
  };
}

/**
 * High-level, asynchronous traffic planning. Driving never waits for a request.
 */
export function createTrafficAdvisor(endpoint = `/api/traffic`) {
  let cooldown = 1;
  let pending = false;
  let generation = 0;
  let decisions = new Map();

  return {
    reset() {
      generation += 1;
      cooldown = 2;
      pending = false;
      decisions = new Map();
    },
    decision(id) {
      return decisions.get(id);
    },
    update(dt, traffic, player, playerZ, active) {
      if (!active) return;
      cooldown -= dt;
      if (pending || cooldown > 0) return;
      cooldown = 14;
      pending = true;
      const requestGeneration = generation;
      const vehicles = traffic
        .filter((vehicle) => !vehicle.hit && Math.abs(vehicle.z - playerZ) < 260)
        .slice(0, 8)
        .map((vehicle) => ({
          id: vehicle.npcId,
          type: vehicle.type,
          lane: vehicle.lane,
          targetLane: vehicle.targetLane,
          speed: Math.round(vehicle.speed),
          gapAhead: Math.round(nearestAheadGap(vehicle, traffic, vehicle.lane)),
          state: vehicle.yieldState,
        }));
      if (vehicles.length === 0) {
        cooldown = 1;
        pending = false;
        return;
      }

      fetch(endpoint, {
        method: `POST`,
        headers: { "Content-Type": `application/json` },
        body: JSON.stringify({
          vehicles,
          player: { lane: player.lane, speed: Math.round(player.speed) },
        }),
      })
        .then((response) => (response.ok ? response.json() : { decisions: [] }))
        .then((result) => {
          if (requestGeneration !== generation || !Array.isArray(result.decisions)) return;
          const next = new Map();
          for (const decision of result.decisions) {
            if (
              Number.isInteger(decision.id) &&
              Number.isInteger(decision.lane) &&
              decision.lane >= 0 &&
              decision.lane <= 2 &&
              Number.isFinite(decision.pace)
            )
              next.set(decision.id, {
                lane: decision.lane,
                pace: clamp(decision.pace, -0.08, 0.12),
              });
          }
          decisions = next;
        })
        .catch(() => {
          if (requestGeneration === generation) decisions = new Map();
        })
        .finally(() => {
          if (requestGeneration === generation) pending = false;
        });
    },
  };
}

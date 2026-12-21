// Offline game rules: editor test-drive changes gameplay, not account authorization.
export function isEditorTestDrive({ hostname, embedded, referrer }) {
  if (!embedded) return false;
  const host = hostname.toLowerCase();
  const local = host === "localhost" || host === "127.0.0.1";
  const preview = /^(?:id-preview|preview)(?:-[a-z0-9]+)?--[^.]+(?:\.[^.]+)?\.(?:lovable\.app|gpt-eng\.com|gptengineer\.run)$/.test(host)
    || /^project--[0-9a-f-]{36}-dev\.(?:lovable\.app|gpt-eng\.com|gptengineer\.run)$/.test(host)
    || /^live--[0-9a-f-]{36}(?:-thr_[a-z0-9]+)?\.[^.]+\.(?:lovable\.app|gpt-eng\.com|gptengineer\.run)$/.test(host)
    || /\.(?:lovableproject\.com|lovableproject-dev\.com)$/.test(host);
  if (!local && !preview) return false;
  try {
    const parent = new URL(referrer);
    return parent.protocol === "https:" && (parent.hostname === "lovable.dev" || parent.hostname.endsWith(".lovable.dev"));
  } catch {
    return false;
  }
}

export function purchaseCar(garage, balance, carId, price) {
  if (!Number.isFinite(balance) || !Number.isFinite(price) || price < 0 || garage.owned.includes(carId) || balance < price) return null;
  return { garage: { owned: [...garage.owned, carId], selectedCar: carId }, balance: balance - price };
}
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import chironPhoto from "@/assets/game/chiron-road.jpg.asset.json";
import mustangPhoto from "@/assets/game/mustang-rtr-store.jpg.asset.json";
import revueltoPhoto from "@/assets/game/revuelto-store.jpg.asset.json";
import highwayPhoto from "@/assets/game/rodovia.webp.asset.json";
import svjPhoto from "@/assets/game/svj.jpg.asset.json";

const TITLE = "Supercar Highway Dash — Torqen Studio";
const DESCRIPTION = "Corra na rodovia, fuja da polícia e conquiste supercarros na garagem.";

export const Route = createFileRoute("/")({
  ssr: false,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Game,
});

const TIPS = [
  "Freie antes de mudar de faixa. Em alta velocidade, faça movimentos curtos.",
  "No teclado, pressione C para mudar a câmera e H para buzinar.",
  "Na chuva, mantenha mais distância do trânsito.",
  "Cuidado: 5 batidas fortes e o carro quebra de vez.",
];

const LOADING_PHOTOS: Record<string, string> = {
  revuelto: revueltoPhoto.url,
  "mustang-rtr": mustangPhoto.url,
  chiron: chironPhoto.url,
  svj: svjPhoto.url,
};

type TrackStage = { progress: number; label: string; car?: string };

// The game client is a self-contained bundle in public/game; it mounts itself
// into #highway-client and reports track loading through window events.
let clientScript: Promise<void> | undefined;

function loadClient() {
  clientScript ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.type = "module";
    script.src = "/game/index-v6.js";
    script.onload = () => resolve();
    script.onerror = reject;
    document.head.appendChild(script);
  });
  return clientScript;
}

function Game() {
  const [stage, setStage] = useState<TrackStage | null>(null);
  const [tip, setTip] = useState(0);
  const [clientFailed, setClientFailed] = useState(false);
  const [trackFailed, setTrackFailed] = useState(false);
  const loading = stage !== null;

  useEffect(() => {
    const onStage = (event: Event) => setStage((event as CustomEvent<TrackStage | null>).detail);
    const onError = () => setTrackFailed(true);
    window.addEventListener("highway:track-stage", onStage);
    window.addEventListener("highway:track-error", onError);
    loadClient().catch(() => setClientFailed(true));
    return () => {
      window.removeEventListener("highway:track-stage", onStage);
      window.removeEventListener("highway:track-error", onError);
    };
  }, []);

  useEffect(() => {
    if (!loading) return;
    const timer = window.setInterval(() => setTip((value) => (value + 1) % TIPS.length), 2900);
    return () => window.clearInterval(timer);
  }, [loading]);

  const photo = (stage?.car ? LOADING_PHOTOS[stage.car] : undefined) ?? highwayPhoto.url;

  return (
    <>
      <div id="highway-client" inert={loading} />
      {clientFailed && (
        <div className="track-failed" role="alert">
          Não foi possível abrir o jogo.{" "}
          <button onClick={() => location.reload()}>Tentar novamente</button>
        </div>
      )}
      {trackFailed && !stage && (
        <div className="track-notice" role="alert">
          Não foi possível carregar a pista.{" "}
          <button onClick={() => setTrackFailed(false)}>Fechar</button>
        </div>
      )}
      {stage && (
        <section className="track-loading" aria-label="Carregando a pista" aria-busy={stage.progress < 100}>
          <div className="track-loading-photo" style={{ backgroundImage: `url(${photo})` }} />
          <div className="track-loading-brand">
            SUPERCAR <span>HIGHWAY DASH</span>
          </div>
          <div className="track-loading-bottom">
            <div className="track-loading-caption">
              <div>
                <p>PREPARAÇÃO DE CORRIDA</p>
                <h1>CARREGANDO A PISTA</h1>
              </div>
              <strong>
                {stage.progress}
                <span>%</span>
              </strong>
            </div>
            <div
              className="track-loading-bar"
              role="progressbar"
              aria-label="Progresso do carregamento"
              aria-valuenow={stage.progress}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div style={{ width: `${stage.progress}%` }} />
            </div>
            <div className="track-loading-foot">
              <div role="status">{stage.label}</div>
              <aside>
                <span>DICA DE PILOTAGEM</span>
                <div>{TIPS[tip]}</div>
              </aside>
            </div>
          </div>
        </section>
      )}
    </>
  );
}

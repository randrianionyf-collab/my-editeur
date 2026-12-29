import type { Shape } from "@/interfaces/editor.types";
import { NumberBox, Row } from "./PropertyControls";

interface Props {
  shape: Shape;
  change: (changes: Partial<Shape>) => void;
}

export default function PenProperties({ shape, change }: Props) {
  function exportShape(): void {
    const content = JSON.stringify(shape, null, 2);
    const blob = new Blob([content], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "pen.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="space-y-2 border-y border-white/10 py-3">
      <h3 className="font-semibold">Pen</h3>

      <span className="text-xs font-semibold">Position</span>
      <Row label="Position">
        <NumberBox suffix="X" value={shape.x} onChange={(x) => change({ x })} />
        <NumberBox suffix="Y" value={shape.y} onChange={(y) => change({ y })} />
      </Row>
      <Row label="Rotation">
        <NumberBox suffix="°" value={shape.rotation ?? 0} onChange={(rotation) => change({ rotation })} />
      </Row>

      <span className="text-xs font-semibold">Apparence</span>
      <Row label="Opacite">
        <input
          type="range"
          min={0}
          max={100}
          value={(shape.opacity ?? 1) * 100}
          onChange={(e) => change({ opacity: Number(e.target.value) / 100 })}
        />
      </Row>

      <span className="text-xs font-semibold">Remplissage</span>
      <Row label="Ferme">
        <input
          type="checkbox"
          checked={Boolean(shape.closed)}
          onChange={(e) => change({ closed: e.target.checked })}
        />
      </Row>
      <Row label="Couleur">
        <input
          type="color"
          value={shape.fill}
          onChange={(e) => change({ fill: e.target.value })}
        />
      </Row>

      <span className="text-xs font-semibold">Contour</span>
      <Row label="Couleur">
        <input
          type="color"
          value={shape.stroke}
          onChange={(e) => change({ stroke: e.target.value })}
        />
      </Row>
      <Row label="Epaisseur">
        <NumberBox
          suffix=""
          value={shape.strokeWidth ?? 3}
          onChange={(strokeWidth) => change({ strokeWidth })}
        />
      </Row>

      <span className="text-xs font-semibold">Effets</span>
      <Row label="Ombre">
        <input
          type="color"
          value={shape.shadowColor ?? "#000000"}
          onChange={(e) => change({ shadowColor: e.target.value })}
        />
      </Row>
      <Row label="Flou">
        <NumberBox suffix="" value={shape.shadowBlur ?? 0} onChange={(shadowBlur) => change({ shadowBlur })} />
      </Row>
      <Row label="Decalage X">
        <NumberBox suffix="" value={shape.shadowOffsetX ?? 0} onChange={(shadowOffsetX) => change({ shadowOffsetX })} />
      </Row>
      <Row label="Decalage Y">
        <NumberBox suffix="" value={shape.shadowOffsetY ?? 0} onChange={(shadowOffsetY) => change({ shadowOffsetY })} />
      </Row>

      <span className="text-xs font-semibold">Export</span>
      <Row label="Export">
        <button
          type="button"
          onClick={exportShape}
          className="rounded bg-[#2A2A34] px-2 py-1 text-sm"
        >
          Exporter
        </button>
      </Row>
    </section>
  );
}

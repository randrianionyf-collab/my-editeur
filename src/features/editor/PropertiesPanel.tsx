import { useEditorStore } from "@/stores/useEditorStore";
import { handleExportNode, StageRef } from "@/services/stage.service";
import type { Shape } from "@/interfaces/editor.types";
import { NumberBox, Row } from "./PropertyControls";
import TextProperties from "./TextProperties";
import PencilProperties from "./PencilProerties";
import PenProperties from "./PenProprietes";

export default function PropertiesPanel() {
  const { shapes, selectedId, update } = useEditorStore();
  const shape = shapes.find((s) => s.id === selectedId);

  if (!shape) {
    return <aside className="w-64 rounded-xl bg-[#1B1B22] p-3">Aucune sélection</aside>;
  }

  const change = (changes: Partial<Shape>) => update(shape.id, changes);
  const exportShape = () => {
    const node = StageRef.current?.findOne(`#${shape.id}`) ?? null;
    handleExportNode(node, `${shape.name}.png`);
  };

  return (
    <aside className="w-64 space-y-3 overflow-y-auto rounded-xl bg-[#1B1B22] p-3">
      <h2 className="font-semibold">{shape.name}</h2>
      {shape.type === "Text" && <TextProperties shape={shape} change={change} />}

      {shape.type === "pencil" && (
        <PencilProperties shape={shape} change={change} />
      )}

      {shape.type === "pen" && (
        <PenProperties shape={shape} change={change} />
      )}

      {shape.type !== "Text" && shape.type !== "pencil" && shape.type !== "pen" && (
        <>
      <span className="text-xs font-semibold">Position</span>
      <Row label="Position">
        <NumberBox suffix="X" value={shape.x} onChange={(x) => change({ x })} />
        <NumberBox suffix="Y" value={shape.y} onChange={(y) => change({ y })} />
      </Row>
      <Row label="Rotation">
        <NumberBox suffix="°" value={shape.rotation ?? 0} onChange={(rotation) => change({ rotation })} />
      </Row>

      <span className="text-xs font-semibold">Layout</span>
      <Row label="Taille">
        <NumberBox suffix="W" value={shape.width} onChange={(width) => change({ width })} />
        <NumberBox suffix="H" value={shape.height} onChange={(height) => change({ height })} />
      </Row>

      <span className="text-xs font-semibold mb-2">Appareance</span>
      <Row label="Opacité">
        <input type="range" min={0} max={100} value={(shape.opacity ?? 1) * 100} onChange={(e) => change({ opacity: Number(e.target.value) / 100 })} />
      </Row>
      <Row label="Corner Radius">
        <NumberBox suffix=" " value={shape.cornerRadius ?? 0} onChange={(cornerRadius) => change({ cornerRadius })} />
      </Row>
      <Row label="sides">
        <NumberBox suffix=" " value={shape.sides ?? 0} onChange={(sides) => change({ sides })} />
      </Row>
      <Row label="numPoints">
        <NumberBox suffix=" " value={shape.numPoints ?? 5} onChange={(numPoints) => change({ numPoints })} />
      </Row>

      <span className="text-xs font-semibold">Fill</span>
      <Row label="Couleur">
        <input type="color" value={shape.fill} onChange={(e) => change({ fill: e.target.value })} />
      </Row>

      <span className="text-xs font-semibold">Stroke</span>
      <Row label="Couleur">
        <input type="color" value={shape.stroke} onChange={(e) => change({ stroke: e.target.value })} />
      </Row>
      <Row label="Stroke Width">
        <NumberBox suffix=" " value={shape.strokeWidth ?? 0} onChange={(strokeWidth) => change({ strokeWidth })} />
      </Row>

      <span className="text-xs font-semibold">Effects</span>
      <Row label="shadow color">
        <input type="color" value={shape.shadowColor ?? "#000000"} onChange={(e) => change({ shadowColor: e.target.value })} />
      </Row>
      <Row label="shadow blur">
        <NumberBox suffix=" " value={shape.shadowBlur ?? 0} onChange={(shadowBlur) => change({ shadowBlur })} />
      </Row>
      <Row label="shadow offset X">
        <NumberBox suffix=" " value={shape.shadowOffsetX ?? 0} onChange={(shadowOffsetX) => change({ shadowOffsetX })} />
      </Row>
      <Row label="shadow offset Y">
        <NumberBox suffix=" " value={shape.shadowOffsetY ?? 0} onChange={(shadowOffsetY) => change({ shadowOffsetY })} />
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
        </>
      )}
    </aside>
  );
}

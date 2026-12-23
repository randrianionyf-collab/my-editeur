import { useEditorStore } from "@/stores/useEditorStore";
import type { Shape } from "@/interfaces/editor.types";
import { NumberBox, Row } from "./PropertyControls";

export default function PropertiesPanel() {
  const { shapes, selectedId, update } = useEditorStore();
  const shape = shapes.find((s) => s.id === selectedId);

  if (!shape) {
    return <aside className="w-64 rounded-xl bg-[#1B1B22] p-3">Aucune sélection</aside>;
  }

  const change = (changes: Partial<Shape>) => update(shape.id, changes);

  return (
    <aside className="w-64 space-y-3 overflow-y-auto rounded-xl bg-[#1B1B22] p-3">
      <h2 className="font-semibold">{shape.name}</h2>

      <Row label="Position">
        <NumberBox suffix="X" value={shape.x} onChange={(x) => change({ x })} />
        <NumberBox suffix="Y" value={shape.y} onChange={(y) => change({ y })} />
      </Row>
      <Row label="Taille">
        <NumberBox suffix="W" value={shape.width} onChange={(width) => change({ width })} />
        <NumberBox suffix="H" value={shape.height} onChange={(height) => change({ height })} />
      </Row>
      <Row label="Rotation">
        <NumberBox suffix="°" value={shape.rotation ?? 0} onChange={(rotation) => change({ rotation })} />
      </Row>
      <Row label="Couleur">
        <input type="color" value={shape.fill} onChange={(e) => change({ fill: e.target.value })} />
      </Row>
      <Row label="Opacité">
        <input type="range" min={0} max={100} value={(shape.opacity ?? 1) * 100} onChange={(e) => change({ opacity: Number(e.target.value) / 100 })} />
      </Row>

    </aside>
  );
}
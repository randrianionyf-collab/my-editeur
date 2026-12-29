import type Konva from "konva";
import { Arrow, Ellipse, Group, Line, Path, Rect, RegularPolygon, Star, Text } from "react-konva";
import type { Shape } from "@/interfaces/editor.types";
import { useEditorStore } from "@/stores/useEditorStore";
import { exportZone } from "@/services/stage.service";


interface ShapeItemProps {
  shape: Shape;
  onMenu: (x: number, y: number) => void;
}

const CENTERED = ["Ellipse", "RegularPolygon", "Star"];

export default function ShapeItem({ shape, onMenu }: ShapeItemProps) {
  const { selectedId, select, update , moveFrame, } = useEditorStore();

  // 1. Valeurs calculées
  const { width, height } = shape;
  const offsetX = CENTERED.includes(shape.type) ? width / 2 : 0;
  const offsetY = CENTERED.includes(shape.type) ? height / 2 : 0;
  const selected = shape.id === selectedId;
  const hasShadow = Boolean(shape.shadowColor || shape.shadowBlur || shape.shadowOffsetX || shape.shadowOffsetY);

  // 2. Actions
  const editText = () => {
    if (shape.locked) return;
    const value = window.prompt("Modifier le texte :", shape.text ?? "Texte");
    if (value !== null) update(shape.id, { text: value });
  };

  // 3. Props communes à toutes les formes
  const common = {
    id: shape.id,
    x: shape.x + offsetX,
    y: shape.y + offsetY,
    fill: shape.fill,
    stroke: selected ? "blue" : shape.stroke,
    strokeWidth: 0,
    visible: shape.visible,
    draggable: !shape.locked,
    rotation: shape.rotation ?? 0,
    opacity: shape.opacity ?? 1,
    shadowEnabled: shape.shadow ?? hasShadow,
    shadowColor: shape.shadowColor || "#000000",
    shadowBlur: shape.shadowBlur,
    shadowOffsetX: shape.shadowOffsetX,
    shadowOffsetY: shape.shadowOffsetY,
    onClick: () => select(shape.id),
    onDragEnd: (e: Konva.KonvaEventObject<DragEvent>) =>
      update(shape.id, { x: e.target.x() - offsetX, y: e.target.y() - offsetY }),
    onContextMenu: (e: Konva.KonvaEventObject<PointerEvent>) => {
      select(shape.id);
      onMenu(e.evt.clientX, e.evt.clientY);
    },
  };

  const line = {
    points: [0, 0, width, height],
    stroke: selected ? "blue" : shape.fill,
    strokeWidth: 4,
  };

  // 4. Dessin selon le type
  switch (shape.type) {
    case "rect":
    case "Image": // rectangle provisoire
      return <Rect {...common} width={width} height={height} cornerRadius={shape.cornerRadius} />;
    case "Ellipse":
      return <Ellipse {...common} radiusX={width / 2} radiusY={height / 2} />;
    case "RegularPolygon":
      return <RegularPolygon {...common} sides={Math.max(3, Math.floor(shape.sides ?? 5))} radius={width / 2} />;
    case "Star":
      return <Star {...common} numPoints={Math.max(5, Math.floor(shape.numPoints ?? 5))} innerRadius={width / 4} outerRadius={width / 2} />;
    case "Line":
      return <Line {...common} {...line} />;
    case "Arrow":
      return <Arrow {...common} {...line} />;
    case "Text":
      return (
      <Text
        {...common}
        text={shape.uppercase ? (shape.text || "Texte").toUpperCase() : shape.text || "Texte"}
        width={width}
        fontSize={height}
        fontFamily={shape.fontFamily ?? "Arial"}
        fontStyle={`${shape.italic ? "italic " : ""}${shape.bold ? "bold" : "normal"}`}
        textDecoration={shape.underline ? "underline" : ""}
        letterSpacing={shape.letterSpacing ?? 0}
        align={shape.align ?? "left"}
        onDblClick={editText}
        onDblTap={editText}
      />
      );
    case "pencil":
      return <Line {...common} points={shape.points} stroke={selected ? "blue" : shape.stroke}
          strokeWidth={shape.strokeWidth || 3} fillEnabled={false} lineCap="round" lineJoin="round" />;
    case "pen":
      return <Path {...common} data={shape.path} fillEnabled={!!shape.closed}
         stroke={selected ? "blue" : shape.stroke} strokeWidth={shape.strokeWidth || 3} />;

    case "frame":
    case "section":
      return (
        <Group {...common} onDragEnd={(e) => moveFrame(shape.id, e.target.x(), e.target.y())}>
          <Rect width={width} height={height} fill={shape.fill}
            stroke={common.stroke} strokeWidth={common.strokeWidth} />
          <Text text={shape.name} x={8} y={8} fontSize={14} fill="#777" />
        </Group>
      );
    case "slice":
      return (
        <Rect {...common} width={width} height={height} fill="rgba(0,0,0,0)"
          stroke="#0D99FF" strokeWidth={1} dash={[6, 4]}
          onDblClick={() => { select(null); setTimeout(() => exportZone(shape.id), 100); }} />
      );
    return null;
  }
}
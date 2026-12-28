import type Konva from "konva";
import { Arrow, Ellipse, Line, Rect, RegularPolygon, Star, Text } from "react-konva";
import type { Shape, Texte } from "@/interfaces/editor.types";
import { useEditorStore } from "@/stores/useEditorStore";

interface ShapeItemProps {
  shape: Shape;
  text?: Texte;
  onMenu : (x : number, y : number) => void;
}
export default function ShapeItem({ shape, text, onMenu }: ShapeItemProps) {
  const { selectedId, select, update } = useEditorStore();

  // Ces formes sont placées par leur centre
  const centered = ["Ellipse", "RegularPolygon", "Star"].includes(shape.type);
  const offsetX = centered ? shape.width / 2 : 0;
  const offsetY = centered ? shape.height / 2 : 0;
  const selected = shape.id === selectedId;
  const shadowEnabled = shape.shadow ?? Boolean(
    shape.shadowColor || shape.shadowBlur || shape.shadowOffsetX || shape.shadowOffsetY
  );

  const common = {
    id: shape.id,
    x: shape.x + offsetX,
    y: shape.y + offsetY,
    fill: shape.fill,
    visible: shape.visible,
    draggable: !shape.locked,
    stroke: selected ? "blue" : undefined,
    strokeWidth: selected ? 2 : 0,
    rotation: shape.rotation ?? 0,
    opacity: shape.opacity ?? 1,
    shadowEnabled,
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
    }
  };

  // Les points sont relatifs à x et y : on commence à 0,0
  const line = {
    points: [0, 0, shape.width, shape.height],
    stroke: selected ? "blue" : shape.fill,
    strokeWidth: 4,
  };


  switch (shape.type) {
    case "rect":
      return <Rect {...common} width={shape.width} height={shape.height} cornerRadius={shape.cornerRadius} stroke={shape.stroke} strokeWidth={shape.strokeWidth} />;
    case "Image": // rectangle provisoire, en attendant une vraie image
      return <Rect {...common} width={shape.width} height={shape.height} cornerRadius={shape.cornerRadius} stroke={shape.stroke} strokeWidth={shape.strokeWidth} />;
    case "Ellipse":
      return <Ellipse {...common} radiusX={shape.width / 2} radiusY={shape.height / 2} />;
    case "RegularPolygon":
      return <RegularPolygon {...common} sides={Math.max(3, Math.floor(shape.sides ?? 5))} radius={shape.width / 2} />;
    case "Star":
      return <Star {...common} numPoints={Math.max(5, Math.floor(shape.numPoints ?? 5))} innerRadius={shape.width / 4} outerRadius={shape.width / 2} />;
    case "Line":
      return <Line {...common} {...line} />;
    case "Arrow":
      return <Arrow {...common} {...line} />;
    default:
      return null;
  }
  
}
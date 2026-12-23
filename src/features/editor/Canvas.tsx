import { Layer, Stage } from "react-konva";
import { useEditorStore } from "@/stores/useEditorStore";
import ShapeItem from "./ShapeItem";
import { useContextMenu } from "@/hooks/useContextMenu";
import ContextMenu from "./ContextMenu";
import { useEffect } from "react";
import { useElementSize } from "@/hooks/useElementSize";
import type Konva from "konva";
import { StageRef } from "@/services/stage.service";


export default function Canvas() {
  const { shapes, select, view , setView } = useEditorStore();
  const { contextMenu, showContextMenu, hideContextMenu } = useContextMenu();
  const { ref, size } = useElementSize<HTMLDivElement>();

  useEffect(() => {
    if (size.width){
      setView({ x: size.width / 2 - 400, y: 20, zoom: 1 });
    }
  }, [size.width, setView]);

  const zoom = ( e : Konva.KonvaEventObject<WheelEvent>) => {
    e.evt.preventDefault();
    const stage = e.target.getStage();
    if (!stage) return;
    const factor = e.evt.deltaY > 0 ? 1.1 : 0.9;
    const scale = Math.max(0.1, Math.min(10, stage.scaleX() * factor));
    const ratio = scale / stage.scaleX();

    setView({
      x: e.evt.offsetX - (e.evt.offsetX - view.x) * ratio,
      y: e.evt.offsetY - (e.evt.offsetY - view.y) * ratio,
      zoom: scale,
    });
  };


  return (
    <div 
      className="absolute inset-0"
      onClick={hideContextMenu}
      onContextMenu={(e) => {
        e.preventDefault();
        showContextMenu(e.clientX, e.clientY);
      }}
    >
      <Stage
        width={size.width || window.innerWidth}
        height={size.height || window.innerHeight}
        x={view.x}
        y={view.y}
        onMouseDown={(e) => {
          if (e.target === e.target.getStage()) select(null);
        }}
        onDragEnd={(e) => {
          if (e.target === e.target.getStage()) {
            select(null);
          }
        }}
        ref={(stage) => {
          StageRef.current = stage;
        }}
      >
        <Layer>
          {shapes.map((shape) => (
            <ShapeItem 
              key={shape.id} 
              shape={shape} 
              onMenu={showContextMenu}
              />
          ))}
        </Layer>
      </Stage>
      {contextMenu.visible && (
        <ContextMenu x={contextMenu.x} y={contextMenu.y} />
      )}
    </div>
  );
}
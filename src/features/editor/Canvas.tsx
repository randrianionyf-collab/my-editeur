import { useEffect } from "react";
import { Layer, Stage } from "react-konva";
import type Konva from "konva";
import { useEditorStore } from "@/stores/useEditorStore";
import { useContextMenu } from "@/hooks/useContextMenu";
import { useElementSize } from "@/hooks/useElementSize";
import { useHandTool } from "@/hooks/useHandTool";
import { StageRef } from "@/services/stage.service";
import ShapeItem from "./ShapeItem";
import ContextMenu from "./ContextMenu";

export default function Canvas() {
  const { shapes, select, view, setView, setViewport } = useEditorStore();
  const { contextMenu, showContextMenu, hideContextMenu } = useContextMenu();
  const { ref, size } = useElementSize<HTMLDivElement>();
  const { isHand } = useHandTool();

  useEffect(() => {
    if (size.width) setView({ x: size.width / 2 - 400, y: 20, zoom: 1 });
  }, [size.width, setView]);

  useEffect(() => {
    if (size.width && size.height) {
      setViewport({ width: size.width, height: size.height });
    }
  }, [size.width, size.height, setViewport]);

  // Molette : déplacer. Ctrl + molette : zoomer.
  const wheel = (e: Konva.KonvaEventObject<WheelEvent>) => {
    e.evt.preventDefault();

    if (!e.evt.ctrlKey) {
      setView({ ...view, x: view.x - e.evt.deltaX, y: view.y - e.evt.deltaY });
      return;
    }

    const factor = e.evt.deltaY > 0 ? 0.9 : 1.1;
    const scale = Math.max(0.1, Math.min(10, view.zoom * factor));
    const ratio = scale / view.zoom;

    setView({
      x: e.evt.offsetX - (e.evt.offsetX - view.x) * ratio,
      y: e.evt.offsetY - (e.evt.offsetY - view.y) * ratio,
      zoom: scale,
    });
  };

  return (
    <div
      ref={ref}
      className={`absolute inset-0 ${isHand ? "cursor-grab active:cursor-grabbing" : ""}`}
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
        scaleX={view.zoom}
        scaleY={view.zoom}
        draggable={isHand}
        onWheel={wheel}
        onMouseDown={(e) => {
          if (!isHand && e.target === e.target.getStage()) select(null);
        }}
        onDragEnd={(e) => {
          if (e.target === e.target.getStage()) {
            setView({ x: e.target.x(), y: e.target.y(), zoom: view.zoom });
          }
        }}
        ref={(stage) => {
          StageRef.current = stage;
        }}
      >
        <Layer listening={!isHand}>
          {shapes.map((shape) => (
            <ShapeItem
              key={shape.id}
              shape={shape as Parameters<typeof ShapeItem>[0]["shape"]}
              onMenu={showContextMenu}
            />
          ))}
        </Layer>
      </Stage>

      {contextMenu.visible && <ContextMenu x={contextMenu.x} y={contextMenu.y} />}
    </div>
  );
}
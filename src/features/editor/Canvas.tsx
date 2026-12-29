import { useEffect, useState } from "react";
import { Layer, Line, Stage, Path, Circle } from "react-konva";
import type Konva from "konva";
import { useEditorStore } from "@/stores/useEditorStore";
import { useContextMenu } from "@/hooks/useContextMenu";
import { useElementSize } from "@/hooks/useElementSize";
import { useHandTool } from "@/hooks/useHandTool";
import { StageRef } from "@/services/stage.service";
import ShapeItem from "./ShapeItem";
import ContextMenu from "./ContextMenu";
import { usePenTool } from "@/hooks/usePenTool";

export default function Canvas() {
  const {
    shapes,
    select,
    view,
    setView,
    setViewport,
    pencilActive,
    addDrawing,
    penActive,
  } = useEditorStore();
  const { contextMenu, showContextMenu, hideContextMenu } = useContextMenu();
  const { ref, size } = useElementSize<HTMLDivElement>();
  const { isHand } = useHandTool();
  const [points, setPoints] = useState<number[] | null>(null);
  const drawing = pencilActive && !isHand;

  const finish = () => {
    if (points && points.length >= 4) addDrawing(points);
    setPoints(null);
  };

  const pen = usePenTool();
  const plume = penActive && !isHand;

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
          if (drawing && e.evt.button === 0) {
            const p = e.target.getStage()!.getRelativePointerPosition()!;
            setPoints([p.x, p.y]);
          } else if (!isHand && e.target === e.target.getStage()) select(null);
          if (plume && e.evt.button === 0)
            return pen.down(
              e.target.getStage()!.getRelativePointerPosition()!,
              view.zoom,
            );
        }}
        onMouseMove={(e) => {
          if (plume)
            pen.move(e.target.getStage()!.getRelativePointerPosition()!);
          if (!points) return;
          const p = e.target.getStage()!.getRelativePointerPosition()!;
          setPoints([...points, p.x, p.y]);
        }}
        onMouseUp={() => {
          pen.up();
          finish();
        }}
        onMouseLeave={finish}
        onDragEnd={(e) => {
          if (e.target === e.target.getStage()) {
            setView({ x: e.target.x(), y: e.target.y(), zoom: view.zoom });
          }
        }}
        ref={(stage) => {
          StageRef.current = stage;
        }}
      >
        <Layer listening={!isHand && !pencilActive}>
          {shapes.map((shape) => (
            <ShapeItem
              key={shape.id}
              shape={shape as Parameters<typeof ShapeItem>[0]["shape"]}
              onMenu={showContextMenu}
            />
          ))}
          {points && (
            <Line
              points={points}
              stroke="#111111"
              strokeWidth={3}
              lineCap="round"
            />
          )}
          {penActive && (
            <>
              <Path data={pen.preview} stroke="#0D99FF" strokeWidth={2} />
              {pen.anchors.map((a, i) => (
                <Circle
                  key={i}
                  x={a.x}
                  y={a.y}
                  radius={4}
                  fill="white"
                  stroke="#0D99FF"
                />
              ))}
            </>
          )}
        </Layer>
      </Stage>

      {contextMenu.visible && (
        <ContextMenu x={contextMenu.x} y={contextMenu.y} />
      )}
    </div>
  );
}

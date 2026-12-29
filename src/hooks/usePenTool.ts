import { useEffect, useRef, useState } from "react";
import { useEditorStore } from "@/stores/useEditorStore";

type Point = { x: number; y: number };
type Anchor = Point & { dx: number; dy: number }; // dx, dy : poignée de courbe

const toPath = (a: Anchor[], closed: boolean) => {
  if (!a.length) return "";
  const list = closed ? [...a, a[0]] : a;
  const curves = list.slice(1).map((b, i) => {
    const p = list[i];
    return `C ${p.x + p.dx} ${p.y + p.dy} ${b.x - b.dx} ${b.y - b.dy} ${b.x} ${b.y}`;
  });
  return `M ${a[0].x} ${a[0].y} ${curves.join(" ")}${closed ? " Z" : ""}`;
};

export function usePenTool() {
  const addPath = useEditorStore((s) => s.addPath);
  const [anchors, setAnchors] = useState<Anchor[]>([]);
  const dragging = useRef(false);

  const finish = (closed: boolean) => {
    if (anchors.length > 1) addPath(toPath(anchors, closed), closed);
    setAnchors([]);
  };

  const down = (p: Point, zoom: number) => {
    const first = anchors[0];
    // clic près du premier point : on ferme la forme
    if (anchors.length > 1 && Math.hypot(p.x - first.x, p.y - first.y) < 8 / zoom) {
      finish(true);
      return;
    }
    dragging.current = true;
    setAnchors([...anchors, { ...p, dx: 0, dy: 0 }]);
  };

  const move = (p: Point) => {
    if (!dragging.current) return;
    setAnchors((list) =>
      list.map((a, i) => (i === list.length - 1 ? { ...a, dx: p.x - a.x, dy: p.y - a.y } : a)),
    );
  };

  const up = () => {
    dragging.current = false;
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter") finish(false);
      if (e.key === "Escape") setAnchors([]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return { anchors, preview: toPath(anchors, false), down, move, up };
}
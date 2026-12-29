import { useEffect, useState } from "react";
import { useEditorStore } from "@/stores/useEditorStore";

export function useHandTool() {
  const handActive = useEditorStore((s) => s.handActive);
  const setHandActive = useEditorStore((s) => s.setHandActive);
  const [spacePressed, setSpacePressed] = useState(false);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.matches("input, textarea, select")) return;
      if (e.code === "Space") {
        e.preventDefault();
        setSpacePressed(true);
      }
      if (e.code === "KeyH") setHandActive(true);
      if (e.code === "KeyV") setHandActive(false);
    };
    const up = (e: KeyboardEvent) => {
      if (e.code === "Space") setSpacePressed(false);
    };

    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, [setHandActive]);

  return { isHand: handActive || spacePressed };
}
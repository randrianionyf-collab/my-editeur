
"use client";

import { ChevronLeft,Undo, Redo, Menu, Play, ChevronRight } from "lucide-react";
import { exportPng } from "@/services/stage.service";
import { useEditorStore } from "@/stores/useEditorStore";

export default function Header() {
  const select = useEditorStore((state) => state.select);

  const share = () => {
    select(null);

    setTimeout(() => {
      exportPng();
    }, 100);
  };

  const { undo, redo } = useEditorStore();

  return (
    <header className="flex h-12 items-center gap-4 bg-[#1B1B22] px-4">
      <ChevronLeft size={18} />
      <Menu size={18} />

      <strong className="text-sm">Playground Duperré</strong>
      <span className="text-zinc-400">Drafts</span>

      <button onClick={undo}>
        <Undo size={18} />
      </button>
      <button onClick={redo}>
        <Redo size={18} />
      </button>

      <Play size={18} className="ml-auto" />

      <button
        type="button"
        onClick={share}
        className="rounded-md bg-[#F4511E] px-4 py-1.5 font-semibold"
      >
        Share
      </button>
    </header>
  );
}

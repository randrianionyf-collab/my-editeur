"use client";

import dynamic from "next/dynamic";
import LayersPanel from "./LayersPanel";
import PropertiesPanel from "./PropertiesPanel";
import Toolbar from "./Toolbar";

const Canvas = dynamic(() => import("./Canvas"), { ssr: false });

export default function Editor() {
  return (
    <main className="relative min-h-0 flex-1 overflow-hidden">
      <Canvas />

      <div className="absolute inset-y-2 left-2 flex">
        <LayersPanel />
      </div>

      <div className="absolute inset-y-2 right-2 flex">
        <PropertiesPanel />
      </div>

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2">
        <Toolbar />
      </div>
    </main>
  );
}
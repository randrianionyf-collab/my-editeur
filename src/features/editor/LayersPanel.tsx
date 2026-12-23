import { useState } from "react";
import { ChevronDown, Eye, EyeOff, Layers, Lock, Unlock } from "lucide-react";
import { useEditorStore } from "@/stores/useEditorStore";

export default function LayersPanel() {
  const { shapes, selectedId, select, update } = useEditorStore();
  const [showLayers, setShowLayers] = useState(true);

  return (
    <aside className="flex w-64 flex-col rounded-xl bg-[#1B1B22] p-3">
      <p className="mb-2 text-zinc-400">Pages</p>
      <div className="mb-3 rounded-md bg-white/10 p-2">Page 1</div>

      <button type="button" onClick={() => setShowLayers(!showLayers)} className="mb-2 flex items-center gap-2 border-t border-white/10 pt-3 font-semibold">
        <ChevronDown size={14} className={showLayers ? "" : "-rotate-90"} />
        Layers ({shapes.length})
      </button>

      {showLayers && (
        <div className="min-h-0 flex-1 space-y-1 overflow-y-auto">
          {shapes.slice().reverse().map((shape) => (
            <div key={shape.id} className={`flex items-center gap-2 rounded-md p-2 ${shape.id === selectedId ? "bg-[#414158]" : "hover:bg-white/5"}`}>
              <button type="button" onClick={() => select(shape.id)} className="flex flex-1 items-center gap-2 truncate text-left">
                <Layers size={13} />
                {shape.name}
              </button>
              <button type="button" aria-label="Verrouiller" onClick={() => update(shape.id, { locked: !shape.locked })}>
                {shape.locked ? <Lock size={14} /> : <Unlock size={14} />}
              </button>
              <button type="button" aria-label="Afficher ou masquer" onClick={() => update(shape.id, { visible: !shape.visible })}>
                {shape.visible ? <Eye size={14} /> : <EyeOff size={14} />}
              </button>
            </div>
          ))}
        </div>
      )}
    </aside>
  );
}
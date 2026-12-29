import { useState } from "react";
import { ChevronUp, Frame, LayoutPanelTop, Slice } from "lucide-react";
import { useEditorStore } from "@/stores/useEditorStore";

const TOOLS = [
  { type: "frame", label: "Frame", icon: Frame },
  { type: "section", label: "Section", icon: LayoutPanelTop },
  { type: "slice", label: "Slice", icon: Slice },
] as const;

type Region = (typeof TOOLS)[number]["type"];

export default function RegionTools() {
  const addZone = useEditorStore((s) => s.addZone);
  const setHandActive = useEditorStore((s) => s.setHandActive);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<Region>("frame");

  // icône du dernier outil utilisé
  const CurrentIcon = TOOLS.find((t) => t.type === current)?.icon ?? Frame;

  const choose = (type: Region) => {
    setCurrent(type);
    setOpen(false);
    setHandActive(false); // arrête aussi le crayon et la plume
    addZone(type);
  };

  return (
    <div className="relative">
      {open && (
        <div className="absolute bottom-full left-0 mb-2 w-40 rounded-xl bg-[#1B1B22] p-1">
          {TOOLS.map(({ type, label, icon: Icon }) => (
            <button
              key={type}
              type="button"
              onClick={() => choose(type)}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 hover:bg-[#F4511E]"
            >
              <Icon size={16} />
              {label}
            </button>
          ))}
        </div>
      )}

      <button
        type="button"
        title="Frame, Section, Slice"
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 rounded-lg p-2 hover:bg-white/10"
      >
        <CurrentIcon size={16} />
        <ChevronUp size={16} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
    </div>
  );
}
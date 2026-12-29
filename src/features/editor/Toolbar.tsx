import { useState } from "react";
import {
  ArrowDown,
  ChevronUp,
  Circle,
  Hand,
  Image,
  LineStyle,
  MousePointer2,
  Square,
  Star,
  VectorPolygon,
  Text,
  Pencil,
  PenTool
} from "lucide-react";
import { useEditorStore } from "@/stores/useEditorStore";
import RegionTools from "./RegionTool";

type OpenMenu = "cursor" | "objects" | "textes" | "Dessin" |null;

const objects = [
  { label: "Rectangle", type: "rect", icon: Square },
  { label: "Ellipse", type: "Ellipse", icon: Circle },
  { label: "Polygon", type: "RegularPolygon", icon: VectorPolygon },
  { label: "Star", type: "Star", icon: Star },
  { label: "Image", type: "Image", icon: Image },
  { label: "Line", type: "Line", icon: LineStyle },
  { label: "Arrow", type: "Arrow", icon: ArrowDown },
] as const;

const cursor = [
  { label: "Cursor", type: "cursor", icon: MousePointer2 },
  { label: "Hand", type: "hand", icon: Hand },
] as const;

const textes = [
  { label: "Texte", type: "Text", icon: Text },
] as const;

const dessin = [
  { label : "Pen", type : "pencil", icon : PenTool},
  { label : "Pencil", type : "pen", icon : Pencil}
] as const;

type ObjectType = (typeof objects)[number]["type"];

export default function Toolbar() {
  const { add, select, handActive, setHandActive, pencilActive, penActive, setPencilActive, setPenActive } = useEditorStore();
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  
  const [current, setCurrent] = useState<ObjectType>("rect");
  const CurrentObjectIcon = objects.find((o) => o.type === current)?.icon ?? Square;
  const CurrentCursorIcon = cursor.find((c) => c.type === (handActive ? "hand" : "cursor"))?.icon ?? MousePointer2;
  const CurrentTextIcon = textes.find((t) => t.type === "Text")?.icon ?? Text;
  const CurrentDessinIcon =
    penActive
      ? PenTool
      : pencilActive
        ? Pencil
        : dessin.find((d) => d.type === "pencil")?.icon ?? Pencil;

  const chooseObject = (type: ObjectType) => {
    setCurrent(type);
    setOpenMenu(null);
    setHandActive(false);
    add(type);
  };

  const chooseCursor = (type: (typeof cursor)[number]["type"]) => {
    setOpenMenu(null);
    setHandActive(type === "hand");
    if (type === "cursor") select(null);
  };

  const chooseText = (type: (typeof textes)[number]["type"]) => {
    setOpenMenu(null);
    setHandActive(false);
    add(type as Parameters<typeof add>[0]);
  }

  const chooseDessin = (type: (typeof dessin)[number]["type"]) => {
    setOpenMenu(null);
    setHandActive(false);
    if (type === "pencil") {
      setPencilActive(true);
      setPenActive(false);
    }
    if (type === "pen") {
      setPenActive(true);
      setPencilActive(false);
    }
  }


  const button = "flex items-center gap-1 rounded-lg p-2";

  return (
    <div className="flex items-center gap-1 rounded-xl bg-[#1B1B22] p-1">

      <div className="relative">
        {openMenu === "cursor" && (
          <div className="absolute bottom-full left-0 mb-2 w-40 rounded-xl bg-[#1B1B22] p-1">
            {cursor.map(({ type, label, icon: Icon }) => (
              <button
                key={type}
                type="button"
                onClick={() => chooseCursor(type)}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 hover:bg-[#F4511E]"
              >
                <Icon size={16} />
                {label}
              </button>
            ))}
          </div>
        )}
      </div>
      <button 
        type="button"
        title="Curseur (V)"
        onClick={() => setOpenMenu(openMenu === "cursor" ? null : "cursor"  )}
        className={`${button} hover:bg-white/10`}
      >
        <CurrentCursorIcon size={16} />
        <ChevronUp
          size={16}
          className={`transition-transform ${openMenu === "cursor" ? "rotate-180" : ""}`}
        />
      </button>

      <div className="relative">
        {openMenu === "objects" && (
          <div className="absolute bottom-full left-0 mb-2 w-40 rounded-xl bg-[#1B1B22] p-1">
            {objects.map(({ type, label, icon: Icon }) => (
              <button
                key={type}
                type="button"
                onClick={() => chooseObject(type)}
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
          title="Formes"
          onClick={() => setOpenMenu(openMenu === "objects" ? null : "objects"  )}
          className={`${button} hover:bg-white/10`}
        >
          <CurrentObjectIcon size={16} />
          <ChevronUp
            size={16}
            className={`transition-transform ${openMenu === "objects" ? "rotate-180" : ""}`}
          />
        </button>
      </div>

      <div className="relative">
        {openMenu === "textes" && (
          <div className="absolute bottom-full left-0 mb-2 w-40 rounded-xl bg-[#1B1B22] p-1">
            {textes.map(({ type, label, icon: Icon }) => (
              <button
                key={type}
                type="button"
                onClick={() => chooseText(type)}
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
          title="textes"
          onClick={() => setOpenMenu(openMenu === "textes" ? null : "textes"  )}
          className={`${button} hover:bg-white/10`}
        >
          <CurrentTextIcon size={16} />
          <ChevronUp
            size={16}
            className={`transition-transform ${openMenu === "textes" ? "rotate-180" : ""}`}
          />
        </button>
      </div>

      <div className="relative">
        {openMenu === "Dessin" && (
          <div className="absolute bottom-full left-0 mb-2 w-40 rounded-xl bg-[#1B1B22] p-1">
            {dessin.map(({ type, label, icon: Icon }) => (
              <button
                key={type}
                type="button"
                onClick={() => chooseDessin(type)}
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
          title="plumes"
          onClick={() => setOpenMenu(openMenu === "Dessin" ? null : "Dessin")}
          className={`${button} hover:bg-white/10`}
        >
          <CurrentDessinIcon size={16} />
          <ChevronUp
            size={16}
            className={`transition-transform ${openMenu === "Dessin" ? "rotate-180" : ""}`}
          />
        </button>
      </div>
      <RegionTools />
    </div>
  );
}

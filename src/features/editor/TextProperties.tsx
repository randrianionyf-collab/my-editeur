import type { Shape } from "@/interfaces/editor.types";
import { NumberBox, Row } from "./PropertyControls";

interface Props {
  shape: Shape;
  change: (changes: Partial<Shape>) => void;
}

const FONTS = ["Arial", "Georgia", "Verdana", "Courier New"];
const STYLES = [
  { key: "bold", label: "B" },
  { key: "italic", label: "I" },
  { key: "underline", label: "U" },
  { key: "uppercase", label: "AA" },
] as const;

const field = "w-full rounded-md bg-[#2A2A34] p-2 outline-none";

export default function TextProperties({ shape, change }: Props) {
  return (
    <section className="space-y-2 border-y border-white/10 py-3">
      <h3 className="font-semibold">Texte</h3>

      <textarea rows={2} value={shape.text ?? ""} onChange={(e) => change({ text: e.target.value })} className={field} />

      <select value={shape.fontFamily ?? "Arial"} onChange={(e) => change({ fontFamily: e.target.value })} className={field}>
        {FONTS.map((font) => <option key={font}>{font}</option>)}
      </select>

      <Row label="Taille">
        <NumberBox suffix="px" value={shape.height} onChange={(height) => change({ height })} />
      </Row>
      <Row label="Espacement">
        <NumberBox suffix="px" value={shape.letterSpacing ?? 0} onChange={(letterSpacing) => change({ letterSpacing })} />
      </Row>
      <Row label="Alignement">
        <select value={shape.align ?? "left"} onChange={(e) => change({ align: e.target.value as Shape["align"] })} className={field}>
          <option value="left">Gauche</option>
          <option value="center">Centre</option>
          <option value="right">Droite</option>
          <option value="justify">Justifié</option>
        </select>
      </Row>

      <div className="flex gap-1">
        {STYLES.map(({ key, label }) => (
          <button key={key} type="button" onClick={() => change({ [key]: !shape[key] })}
            className={`flex-1 rounded-md p-2 ${shape[key] ? "bg-[#F4511E]" : "bg-[#2A2A34]"}`}>
            {label}
          </button>
        ))}
      </div>
    </section>
  );
}
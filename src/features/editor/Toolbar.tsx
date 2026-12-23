import { 
    ChevronUp,
    Circle,
    MousePointer2,
    Square,
    Type,
    VectorPolygon,
    Star,
    Image,
    LineStyle,
    ArrowDown
} from "lucide-react";
import { useState } from "react";
import { useEditorStore } from "@/stores/useEditorStore";

const objects = [
    {label : "Rectangle", type : "rect", icon : Square},
    {label : "Ellipse", type : "Ellipse", icon : Circle},
    {label : "Polygon", type : "RegularPolygon", icon : VectorPolygon},
    {label : "Star", type : "Star", icon : Star},
    {label : "Image", type : "Image", icon : Image},
    {label : "Line", type : "Line", icon : LineStyle},
    {label : "Arrow", type : "Arrow", icon : ArrowDown},
] as const;

type objectsType = (typeof objects)[number]["type"];

export default function Toolbar() {
    const { add, select } = useEditorStore();
    const [isOpen, setIsOpen] = useState(false);
    const [ current, setCurrent ] = useState<objectsType>("rect");
    const CurrentIcon = current === "rect" ? Square : current === "Ellipse" ? Circle : current === "RegularPolygon" ? VectorPolygon : current === "Star" ? Star : current === "Image" ? Image : current === "Line" ? LineStyle : ArrowDown;

    const choose = (type : objectsType) => {
        setCurrent(type);
        setIsOpen(false);
        add(type);
    };

    const button = "flex items-center gap-1 rounded-lg p-2 hover:bg-white/10";

    return (
        <div>
            <button
                type="button"
                title = "Curseur"
                onClick={() => select(null)}
                className={button}
            >
                <MousePointer2 size={16} />
            </button>
            <div className="relative">
                {isOpen && (
                    <div>
                        {objects.map((obj) =>{
                            const Icon = obj.icon;
                            return (
                                <button
                                    key={obj.type}
                                    type="button"
                                    title={obj.label}
                                    onClick={() => choose(obj.type)}
                                    className="flex w-full itesms-center gap-2 rounded-lg px-3 py-2 hover:bg-[#F4511E]"
                                >
                                    <Icon size={16} />
                                    {obj.label}
                                </button>
                            );
                        })}
                    </div>
                )}
                <button
                    type="button"
                    title="Objects"
                    onClick={()=> setIsOpen(!isOpen)}
                    className={button} 
                >
                    <CurrentIcon size={16} />
                    <ChevronUp size={16} className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
            </div>
        </div>
    );
}


import type { Shape} from "@/interfaces/editor.types";

const base = {
    visible: true,
    locked: false,
    opacity: 1,
    stroke: "#000000",
    strokeWidth: 2,
};

export const initialShapes: Shape[] = [
    {
        ...base, id: "bg", type: "rect", name: "Background", x: 0, y: 0, width: 800, height: 600, fill: "#ffffff",
        shadowColor: "",
        shadowOffsetX: 0,
        shadowOffsetY: 0,
        shadowBlur: 0,
        numPoints: 5
    },
    {
        ...base, id: "circle", type: "Ellipse", name: "Circle", x: 100, y: 100, width: 100, height: 100, fill: "#ff0000",
        shadowColor: "",
        shadowOffsetX: 0,
        shadowOffsetY: 0,
        shadowBlur: 0,
        numPoints: 5
    },
];


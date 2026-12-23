import type { Shape} from "@/interfaces/editor.types";

const base = {
    visible: true,
    locked: false,
};

export const initialShapes: Shape[] = [
    {...base, id: "bg", type: "rect", name: "Background", x: 0, y: 0, width: 800, height: 600, fill: "#ffffff"},
    {...base, id: "circle", type: "Ellipse", name: "Circle", x: 100, y: 100, width: 100, height: 100, fill: "#ff0000"},
];


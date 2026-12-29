import { create } from "zustand";
import { initialShapes } from "@/constants/editor";
import type { Shape, shapeType } from "@/interfaces/editor.types";
import path from "path";

interface EditorState {
    shapes : (Shape)[];
    selectedId : string | null;
    select : (id :string | null) => void;
    update : (id : string, changes : Partial<Shape>) => void;
    add : (type : shapeType ) => void;
    remove : (id : string ) => void ; 
    duplicate : (id : string) => void;
    bringToFront : (id : string) => void;
    view : {x : number, y : number, zoom : number};
    setView : ( view : { x : number, y : number, zoom : number }) => void;
    viewport: { width: number; height: number };
    setViewport: (viewport: { width: number; height: number }) => void;
    handActive: boolean;
    setHandActive: (handActive: boolean) => void;
    past : (Shape)[][];
    future : (Shape)[][];
    undo : () => void;
    redo : () => void;
    pencilActive : boolean;
    setPencilActive : (pencilActive : boolean) => void;
    addDrawing : (points : number[]) => void;
    penActive : boolean;
    setPenActive : (penActive : boolean) => void;
    addPath : ( path : string, closed : boolean) => void;
    addZone: (type: "frame" | "section" | "slice") => void;
    moveFrame: (id: string, x: number, y: number) => void;    
}

export const useEditorStore = create<EditorState>((set) => {
  const commit = (changes: (state: EditorState) => Partial<EditorState>) =>
    set((state) => {
      const next = changes(state);
      const shapes = next.shapes ?? state.shapes;
      return {
        ...next,
        shapes,
        past: [...state.past, state.shapes],
        future: [],
      };
    });

  return {
    shapes: initialShapes,
    selectedId : null,
    select: (id) => set({ selectedId: id }),
    update: (id, changes) =>
      commit((state) => ({
        shapes: state.shapes.map((shape): Shape =>
          {
            return "id" in shape && shape.id === id
              ? ({ ...shape, ...changes } as Shape)
              : shape;
          }
        ),
      })),
    add: (type) =>
      commit((state) => {
        const width = 100;
        const height = 100;
        const shape: Shape = {
          id: crypto.randomUUID(),
          type,
          name: type,
          x: (state.viewport.width / 2 - state.view.x) / state.view.zoom - width / 2,
          y: (state.viewport.height / 2 - state.view.y) / state.view.zoom - height / 2,
          fill: "#6C5CF0",
          width : type === "Text" ? 100 : width,
          height : type === "Text" ? 32 : height,
          text : type === "Text" ? "New Text" : undefined,
          visible: true,
          locked: false,
          opacity: 1,
          stroke: "#000000",
          strokeWidth: 2,
          shadowColor: "",
          shadowBlur: 0,
          shadowOffsetX: 0,
          shadowOffsetY: 0,
          ...(type === "RegularPolygon" ? { sides: 5 } : {}),
          numPoints: type === "Star" ? 5 : 0,
        };
        return { shapes: [...state.shapes, shape] };
      }),
  
  remove: (id) =>
    commit((state) => ({
      shapes: state.shapes.filter((s) => "id" in s && s.id !== id),
      selectedId: null,
    })),
  
  duplicate: (id) =>
    commit((state) => {
      const shape = state.shapes.find((s) => "id" in s && s.id === id);
      if (!shape) return {};
      const copy = { ...shape, id: crypto.randomUUID(), x: shape.x + 20, y: shape.y + 20, locked: false };
      return { shapes: [...state.shapes, copy], selectedId: copy.id };
    }),
  
  bringToFront: (id) =>
    commit((state) => {
      const shape = state.shapes.find((item) => "id" in item && item.id === id);
      if (!shape || !("id" in shape) || shape.id === "bg") return {};

      return {
        shapes: [
          ...state.shapes.filter((item) => "id" in item && item.id === "bg"),
          ...state.shapes.filter((item) => "id" in item && item.id !== "bg" && item.id !== id),
          shape,
        ],
      };
    }),
  
  view: { x: 0, y: 0, zoom: 1 },
  setView: (view) => set({ view }),
  viewport: { width: 800, height: 600 },
  setViewport: (viewport) => set({ viewport }),

  handActive: false,
  setHandActive: (handActive) => set({ handActive, pencilActive: false, penActive: false }),
  pencilActive: false,
  setPencilActive: () => set({ pencilActive: true, penActive: false, handActive: false, selectedId: null }),
  addDrawing: (points) =>
    commit((state) => ({
      shapes: [...state.shapes, {
        id: crypto.randomUUID(), type: "pencil", name: "Dessin", points,
        x: 0, y: 0, width: 0, height: 0, fill: "#6C5CF0", stroke: "#6C5CF0", strokeWidth: 3,
        visible: true, locked: false, opacity: 1, numPoints: points.length,
        shadowColor: "", shadowBlur: 0, shadowOffsetX: 0, shadowOffsetY: 0,
      }],
    })),
  penActive: false,
  setPenActive: () => set({ penActive: true, pencilActive: false, handActive: false, selectedId: null }),
  addPath: (path, closed) =>
    commit((state) => ({
      shapes: [...state.shapes, {
        id: crypto.randomUUID(), type: "pen", name: "Tracé", path, closed,
        x: 0, y: 0, width: 0, height: 0, fill: "#6C5CF0", stroke: "#6C5CF0", strokeWidth: 3,
        visible: true, locked: false, opacity: 1, numPoints: 0,
        shadowColor: "", shadowBlur: 0, shadowOffsetX: 0, shadowOffsetY: 0,
      }],
    })),
  past: [],
  future: [],
  undo: () =>
    set((state) => {
      if (state.past.length === 0) return state;
      const lastState = state.past[state.past.length - 1];
      return {
        ...state,
        future: [...state.future, state.shapes],
        shapes: lastState,
        past: state.past.slice(0, -1)
      };
    }),
  redo: () =>
    set((state) => {
      if (state.future.length === 0) return state;
      const nextState = state.future[state.future.length - 1];
      return {
        ...state,
        past: [...state.past, state.shapes],
        shapes: nextState,
        future: state.future.slice(0, -1)
      };
    }),
    addZone: (type) =>
      commit((state) => {
        const [width, height] = { frame: [390, 500], section: [500, 350], slice: [200, 200] }[type];
        const zone: Shape = {
          id: crypto.randomUUID(), type, name: type, width, height,
          x: (state.viewport.width / 2 - state.view.x) / state.view.zoom - width / 2,
          y: (state.viewport.height / 2 - state.view.y) / state.view.zoom - height / 2,
          fill: type === "section" ? "#E8E8EE" : "#FFFFFF", stroke: "#999999", strokeWidth: 1,
          visible: true, locked: false, opacity: 1, numPoints: 0,
          shadowColor: "", shadowBlur: 0, shadowOffsetX: 0, shadowOffsetY: 0,
        };
        const shapes = [...state.shapes];
        // frame et section juste au-dessus du fond, slice tout devant
        const index = type === "slice" ? shapes.length : shapes.findIndex((s) => s.id === "bg") + 1;
        shapes.splice(index, 0, zone);
        return { shapes, selectedId: zone.id };
      }),

    moveFrame: (id, x, y) =>
      commit((state) => {
        const f = state.shapes.find((s) => s.id === id)!;
        const inside = (s: Shape) => s.id !== "bg" && !s.locked && !["pencil", "pen"].includes(s.type)
          && s.x >= f.x && s.y >= f.y
          && s.x + s.width <= f.x + f.width && s.y + s.height <= f.y + f.height;
        return {
          shapes: state.shapes.map((s) =>
            s.id === id || inside(s) ? { ...s, x: s.x + x - f.x, y: s.y + y - f.y } : s),
        };
      }),
      };
});
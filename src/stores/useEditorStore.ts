import { create } from "zustand";
import { initialShapes } from "@/constants/editor";
import type { Shape, shapeType, Texte } from "@/interfaces/editor.types";

interface EditorState {
    shapes : (Shape | Texte)[];
    selectedId : string | null;
    select : (id :string | null) => void;
    update : (id : string, changes : Partial<Shape | Texte>) => void;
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
    past : (Shape | Texte)[][];
    future : (Shape | Texte)[][];
    undo : () => void;
    redo : () => void;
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
        shapes: state.shapes.map((shape): Shape | Texte =>
          shape.id === id
            ? ({ ...shape, ...changes } as Shape | Texte)
            : shape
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
          width,
          height,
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
          numPoints: 0
        };
        const texte: Texte = {
          id: crypto.randomUUID(),
          type: "text",
          name: "Texte",
          x: (state.viewport.width / 2 - state.view.x) / state.view.zoom - width / 2,
          y: (state.viewport.height / 2 - state.view.y) / state.view.zoom - height / 2,
          fill: "#000000",
          width,
          height,
          visible: true,
          locked: false,
          opacity: 1,
          text: "Nouveau texte",
          fontFamily: "Arial",
          letterSpacing: 0,
          align: "left",
          bold: false,
          italic: false,
          underline: false,
          uppercase: false,
        };
        return { shapes: [...state.shapes, shape, texte], selectedId: shape.id };
      }),
  
  remove: (id) =>
    commit((state) => ({
      shapes: state.shapes.filter((s) => s.id !== id),
      selectedId: null,
    })),
  
  duplicate: (id) =>
    commit((state) => {
      const shape = state.shapes.find((s) => s.id === id);
      if (!shape) return {};
      const copy = { ...shape, id: crypto.randomUUID(), x: shape.x + 20, y: shape.y + 20, locked: false };
      return { shapes: [...state.shapes, copy], selectedId: copy.id };
    }),
  
  bringToFront: (id) =>
    commit((state) => {
      const shape = state.shapes.find((item) => item.id === id);
      if (!shape || shape.id === "bg") return {};

      return {
        shapes: [
          ...state.shapes.filter((item) => item.id === "bg"),
          ...state.shapes.filter((item) => item.id !== "bg" && item.id !== id),
          shape,
        ],
      };
    }),
  
  view: { x: 0, y: 0, zoom: 1 },
  setView: (view) => set({ view }),
  viewport: { width: 800, height: 600 },
  setViewport: (viewport) => set({ viewport }),

  handActive: false,
  setHandActive: (handActive) => set({ handActive }),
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
  };
});
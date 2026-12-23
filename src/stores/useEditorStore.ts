import { create } from "zustand";
import { initialShapes } from "@/constants/editor";
import type { Shape, shapeType } from "@/interfaces/editor.types";

interface EditorState {
    shapes : Shape[];
    selectedId : string | null;
    select : (id :string | null) => void;
    update : (id : string, changes : Partial<Shape>) => void;
    add : (type : shapeType ) => void;
    remove : (id : string ) => void ; 
    duplicate : (id : string) => void;
    bringToFront : (id : string) => void;
    view : {x : number, y : number, zoom : number};
    setView : ( view : { x : number, y : number, zoom : number }) => void;
}

export const useEditorStore = create<EditorState>((set) => ({
    shapes: initialShapes,
    selectedId : null,
    select: (id) => set({ selectedId: id }),
    update: (id, changes) => set((state) => ({
        shapes: state.shapes.map((shape) =>
            shape.id === id ? { ...shape, ...changes } : shape
        ),
    })),
    add: (type) =>
      set((state) => {
        const shift = (state.shapes.length % 10) * 15;
        const shape: Shape = {
          id: crypto.randomUUID(),
          type,
          name: type,
          x: 350 + shift,
          y: 250 + shift,
          fill: "#6C5CF0",
          width: 100,
          height: 100,
          visible: true,
          locked: false,
        };
        return { shapes: [...state.shapes, shape], selectedId: shape.id };
      }
    ),
  
  remove: (id) =>
    set((state) => ({
      shapes: state.shapes.filter((s) => s.id !== id),
      selectedId: null,
    })),
  
  duplicate: (id) =>
    set((state) => {
      const shape = state.shapes.find((s) => s.id === id);
      if (!shape) return state;
      const copy = { ...shape, id: crypto.randomUUID(), x: shape.x + 20, y: shape.y + 20, locked: false };
      return { shapes: [...state.shapes, copy], selectedId: copy.id };
    }),
  
  bringToFront: (id) =>
    set((state) => ({
      shapes: [...state.shapes].sort((a, b) => Number(a.id === id) - Number(b.id === id)),
    })),
  
  view: { x: 0, y: 0, zoom: 1 },
  setView: (view) => set({ view }),
})); 
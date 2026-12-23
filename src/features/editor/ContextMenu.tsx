import { useEditorStore } from "@/stores/useEditorStore";

export default function ContextMenu({x,y} : {x: number; y : number}) {
    const { 
        shapes, 
        selectedId, 
        update, 
        remove, 
        duplicate ,
        bringToFront,
    } = useEditorStore();

    const shape = shapes.find((s) => s.id === selectedId);

    if(!shape) return null;

    const actions = [
        { label: "Mettre au premier plan", action: () => bringToFront(shape.id) },
        { label: "Dupliquer", action: () => duplicate(shape.id) },
        { label : shape.locked ? "Déverrouillez" : "Verrouiller", action: () => update(shape.id, { locked: !shape.locked }) },
        { label: "Supprimer", action: () => remove(shape.id) },
    ];

    return (
        <div style={{left: x, top : y}} className="fixed z-10 w-48 rounded-xl bg-[#1B1B22] p-1.5 shadow-2xl">
            {actions.map((actions, index) => (
                <button
                    key={actions.label}
                    type = "button"
                    onClick={actions.action}
                    className="block w-full rounded-md px-3 py-2 text-left hover:bg-[#F4511E]"
                >
                    {actions.label}
                </button>
            ))}
        </div>
    );
}
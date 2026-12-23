import { useEditorStore } from "@/stores/useEditorStore";

export default function TestButtond(){
    const { selectedId, add, remove, duplicate, bringToFront } = useEditorStore();

    return (
        <div className="absolute top-2 left-1/2 flex -translate-x-1/2 gap-3 rounded-md bg-black p-2">
            <button onClick={() => add("rect")}>Ajouter
            </button>
            {selectedId && (
                    <>
                        <button onClick={()=> duplicate(selectedId)}>Dupliquer</button>
                        <button onClick={()=> bringToFront(selectedId)}>Premier Plan</button>
                        <button onClick={()=> remove(selectedId)}>Supprimer</button>
                    </>
                )}
        </div>
    );
}
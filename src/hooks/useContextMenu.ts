import { useState } from "react";

export function useContextMenu() {
    const [contextMenu, setContextMenu] = useState<{ x: number; y: number; visible: boolean }>({
        x: 0,
        y: 0,
        visible: false,
    });
    
    const showContextMenu = (x: number, y: number) => {
        setContextMenu({ x, y, visible: true });
    };
    
    const hideContextMenu = () => {
        setContextMenu((prev) => ({ ...prev, visible: false }));
    };
    
    return { contextMenu, showContextMenu, hideContextMenu };
}
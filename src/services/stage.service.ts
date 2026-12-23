import type Konva from 'konva';

export const StageRef : { current: Konva.Stage | null } = { current: null };

export function exportPng() {
    const stage = StageRef.current;
    if (!stage) return ;

    const scale = stage.scaleX();
    const link = document.createElement('a');

    link.href = stage.toDataURL({
        x : stage.x(),
        y : stage.y(),
        width : 800 * scale,
        height : 600 * scale,
        pixelRatio : 2 / scale,
    });

    link.download = 'dessin.png';
    link.click();
}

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

export const handleExportNode = (node: Konva.Node | null, fileName = 'element.png') => {
  if (!node) return;

  const dataUrl = node.toDataURL({
    pixelRatio: 2,
  });

  const link = document.createElement('a');
  link.download = fileName;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export function exportZone(id: string) {
  const stage = StageRef.current;
  const node = stage?.findOne(`#${id}`);
  if (!stage || !node) return;

  const box = node.getClientRect({ skipStroke: true });
  node.hide();
  const link = document.createElement("a");
  link.href = stage.toDataURL({ ...box, pixelRatio: 2 });
  link.download = "slice.png";
  link.click();
  node.show();
}

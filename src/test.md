Je vérifie ton service d'export pour adapter Frame, Section et Slice à ton code.

Voici **Frame**, **Section** et **Slice**, réunis dans un seul bouton de la barre.

**1. `editor.types.ts`** : ajoute `| "frame" | "section" | "slice"` à `shapeType`.

**2. `useEditorStore.ts`** : dans l'interface,

```ts
addZone: (type: "frame" | "section" | "slice") => void;
moveFrame: (id: string, x: number, y: number) => void;
```

et dans le `return` :

```ts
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
```

**3. `services/stage.service.ts`** : ajoute à la fin.

```ts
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
```

**4. `ShapeItem.tsx`** : importe `Group` et `exportZone`, récupère `moveFrame` du store, puis ajoute :

```tsx
case "frame":
case "section":
  return (
    <Group {...common} onDragEnd={(e) => moveFrame(shape.id, e.target.x(), e.target.y())}>
      <Rect width={width} height={height} fill={shape.fill}
        stroke={common.stroke} strokeWidth={common.strokeWidth} />
      <Text text={shape.name} x={8} y={8} fontSize={14} fill="#777" />
    </Group>
  );
case "slice":
  return (
    <Rect {...common} width={width} height={height} fill="rgba(0,0,0,0)"
      stroke="#0D99FF" strokeWidth={1} dash={[6, 4]}
      onDblClick={() => { select(null); setTimeout(() => exportZone(shape.id), 100); }} />
  );
```

**5. `RegionTools.tsx`** : reprends le composant que je t'ai donné, avec ces changements :

```tsx
const addZone = useEditorStore((s) => s.addZone);
const setHandActive = useEditorStore((s) => s.setHandActive);

// dans tools, les trois actions deviennent :
run: () => addZone("frame")
run: () => addZone("section")
run: () => addZone("slice")

// au clic sur une action
onClick={() => { setHandActive(false); run(); setOpen(false); }}
```

Puis place `<RegionTools />` dans `Toolbar.tsx`.

**Teste :** crée un Frame, dépose une forme **entièrement dedans**, puis déplace le Frame. Pour la Slice, place-la et double-clique dessus. Les raccourcis `F` et `S` ne sont pas inclus ici.
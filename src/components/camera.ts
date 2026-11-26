// Shared "camera" over the tablecloth. The page is laid out as a snake of panels
// (right → down → left → down …). Native scroll drives the camera along that path;
// the DOM world and the 3D scene both read from here every frame.

export type Panel = { id: string; left: number; top: number; h: number };

export const cam = {
  x: 0, // camera's top-left corner in world pixels
  y: 0,
  vw: 1,
  vh: 1,
  panels: new Map<string, Panel>(),
  dragging: false, // a 3D prop is being dragged (blocks touch scrolling)
};

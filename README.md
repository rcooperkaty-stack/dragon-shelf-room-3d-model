# dragon-shelf-room-3d-model

An interactive floor plan and 3D model of a home office, two bedrooms and an open living room with its kitchen and dining area. Pick the room at the top left; each keeps its own furniture, inventory and saved layouts. Drag, turn, resize, add or remove furniture, check clearances, and save layouts. Removed items go to an inventory you can put back from.

## Use it

Open https://rcooperkaty-stack.github.io/dragon-shelf-room-3d-model/ or run it yourself.

## Run it

The page uses JavaScript modules, so serve the folder instead of opening the file directly:

```
python3 -m http.server 8000
```

Then open http://localhost:8000. There is no build step. Three.js 0.160.0 loads from the jsDelivr CDN, so you need an internet connection.

The Layouts tab also lists recommended layouts to try. They are defined in `IDEAS` in `data.js`.

Layouts are saved in the browser you use. In the Claude artifact version they are saved with the page instead.

## Files

| File | What it holds |
|---|---|
| `data.js` | Room sizes and shapes, furniture catalog, and where everything sits today (inches) |
| `app.js` | Floor plan, side panel, editing, undo and saving |
| `view3d.js` | 3D scene, camera views, and dragging in 3D |
| `models.js` | The 3D shape of each item |
| `index.html`, `style.css` | Page and styling |
| `poster.jpg`, `drawing.jpg` | Pictures shown on the walls |

## Measurements

### Home office

Measured: dragon wall 65", medal wall 101", window wall 132", ceiling 96".
Estimated from photos: desk wall (about 130"), cross wall (about 27"), doorway, window, and furniture sizes and positions.

### Bedroom

Measured: bed wall from the corner to the door 126", closet wall 78", desk with its shelf tower 46" wide, ceiling 96".

Estimated from photos: whiteboard wall (about 123"), entry nook (about 45" by 28"), doors, window, and furniture sizes and positions. The chest and air purifier use the makers' sizes for the models they look like.

### Main bedroom

Measured: ceiling 9 feet, bed 6 by 7.5 feet, red glass-door bookcase 45" wide by 69" tall.

Estimated from photos, using those as the scale: bed wall (about 160"), window wall (about 194"), the sloped ceiling (about 27" across, down to about 94"), doors, windows, and the other furniture sizes and positions. The ceiling fan and vent were only partly in view, so they are the roughest. The small frame is left blank on purpose.

### Living room, kitchen and dining area

Measured: ceiling 9 feet, TV 57" wide, fireplace section 61" wide, range wall 98", indented part of the green-picture wall 152", TV wall end to back-door wall 162", fireplace face to sofa wall 228", fireplace section and indent both 7" deep, kitchen island 83.5" by 44.5" by 36" high with a 12.5" overhang.

Estimated from photos, using the ceiling and TV as the scale: the rest of the kitchen, the rest of the dining area, doors, windows, and furniture sizes and positions. The passage beside the glass cabinet, the hallway and the far side of the dining area were only partly in view, so they are the roughest. Photo frames are left blank on purpose.

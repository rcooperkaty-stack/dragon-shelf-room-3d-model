# dragon-shelf-room-3d-model

An interactive floor plan and 3D model of a whole house: 13 rooms, from the entry hall to the walk-in closet, and everything in them. Pick a room at the top left, or pick Whole house to see how they connect and tap the one you want; each keeps its own furniture, inventory and saved layouts. Drag, turn, resize, add or remove furniture, check clearances, and save layouts. Removed items go to an inventory you can put back from.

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
| `rooms.js` | The nine rooms added from the walkthrough video, and where every room sits in the house |
| `app.js` | Floor plan, side panel, editing, undo and saving |
| `view3d.js` | 3D scene, camera views, and dragging in 3D |
| `models.js`, `models2.js` | The 3D shape of each item |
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

Estimated from photos, using the ceiling and TV as the scale: the rest of the kitchen, the rest of the dining area, doors, windows, and furniture sizes and positions. The passage beside the glass cabinet is the roughest: it is probably longer than shown. Photo frames are left blank on purpose.

### Rooms from the walkthrough video

Entry hall, front hall bath, back hall, bath 2, bedroom 3, bedroom 4, laundry room, main bathroom and walk-in closet.

Nothing in these rooms was measured with a tape. Camera positions were worked out from the video, scaled with 80" doors and the rooms above, and the walls were then fitted between those rooms so shared doors line up. Expect room sizes to be within about 6 to 10 inches, and more in the places below.

- Best supported: entry hall, bedroom 3, and the main bathroom's vanity, shower and linen wall.
- Fitted to standard sizes and their neighbors, because the video was dark or quick there: front hall bath, bath 2, walk-in closet, toilet room.
- Fitted between neighbors: laundry room and the north side of bedroom 4.
- Ceilings are taken as 9 feet in the entry hall and 8 feet in the other eight rooms.

Closets behind doors, the garage and the outside are not drawn. Posters, photos and labels are simplified on purpose.

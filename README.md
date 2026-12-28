# dragon-shelf-room-3d-model

An interactive floor plan and 3D model of a home office. Drag, turn, resize, add or remove furniture, check clearances, and save layouts. Removed items go to an inventory you can put back from.

## Use it

Open https://rcooperkaty-stack.github.io/dragon-shelf-room-3d-model/ or run it yourself.

## Run it

The page uses JavaScript modules, so serve the folder instead of opening the file directly:

```
python3 -m http.server 8000
```

Then open http://localhost:8000. There is no build step. Three.js 0.160.0 loads from the jsDelivr CDN, so you need an internet connection.

Layouts are saved in the browser you use. In the Claude artifact version they are saved with the page instead.

## Files

| File | What it holds |
|---|---|
| `data.js` | Room size, furniture catalog, and where everything sits today (inches) |
| `app.js` | Floor plan, side panel, editing, undo and saving |
| `view3d.js` | 3D scene, camera views, and dragging in 3D |
| `models.js` | The 3D shape of each item |
| `index.html`, `style.css` | Page and styling |
| `poster.jpg`, `drawing.jpg` | Pictures shown on the walls |

## Measurements

Measured: dragon wall 65", medal wall 101", window wall 132", ceiling 96".
Estimated from photos: desk wall (about 130"), cross wall (about 27"), doorway, window, and furniture sizes and positions.

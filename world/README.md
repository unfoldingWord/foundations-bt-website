# The Tano scroll-world film

One continuous camera flight through an illustrated world, drawn by code (Canvas 2D in headless Chromium) and cut into
clips that the home page scrubs by scroll. No image files, fonts or network assets are used, and the same command always
gives the same bytes. To draw a place, read `AUTHORING.md`.

```
render.mjs          the command line (below)
kit/                core, palette, painter, grade (time of day), time (animation), world (layers, lights, portals),
                    film (timeline, camera path), backdrop, brush, land, water, plants, tea, buildings,
                    interiors, people, props, story (storm motif), night (far lights)
cast.js             the named people, the same in every place
sets/NN_id.js       one file per place, found by file name (sub-folders are allowed: sets/demo/)
film/timeline.js    where each place stands, durations, travel, time of day      film/demo.js  a three-place example
gallery/NAME.js     reference sheets: cast, env_* (land, plants, village, lane, rooms, props, tea, night)
out/                scratch output, not in git
```

## Commands

Run from anywhere with `node world/render.mjs <command>`. Pictures go to `world/out/` unless `--out` says otherwise.

| Command | What it does |
| --- | --- |
| `still --set church --shot hero` | One shot of one place. Shots: `in`, `hero`, `hold`, `out`. |
| `still --t church:0.4` | One moment of the film. Also `--t 12.5` (seconds) or `--t c03:0.5` (travel clip 3, half way). |
| `still --set church --cam 0,0,0` | Any camera, in the set's own coordinates (`x,y,z` or `x,y,z,f`). `0,0,0` is the home camera. |
| `sheet --set church` | The whole pass through one place, both formats, in one picture. |
| `gallery --page cast` | Draws `gallery/cast.js`. People are also on the pages `poses`, `faces`, `groups` and `night`. Add `--tod night` to see it at night. |
| `film --draft` | Fast animatic (480 px, 12 fps, no texture) and a contact sheet. `--from`, `--to`, `--fps`, `--res`, `--textured`, `--cells`, `--cols`. `--out NAME` or `NAME.mp4`; other endings stop with a message. |
| `check` | Flies both cameras and lists ghosts, walls in the way, missed doors, backward flight and jumps. |
| `info` | Origins, clips, frame ranges and camera keys. |
| `bench`, `grain` | Milliseconds per frame; measured strength of the paper grain. |
| `film --publish --aspect d --out DIR` | Final clips. See below. |

Options for every picture: `--aspect d` (16:9) or `m` (9:16), `--res K` (1 = 1920x1080 or 1080x1920), `--film NAME`
(default `timeline`), `--tod NAME` (or 0 to 6), `--only layerA,layerB` (`backdrop` counts as a layer), `--sets DIR` (trial set files in a folder inside `world/`), `--solo` (hide the
neighbouring places), `--guides` (caption zone, subject zone, horizon), `--label`, `--crop x,y,w,h` with `--zoom K`,
`--flat` (no texture).

## Publishing

```
node world/render.mjs film --publish --aspect d --crf 26 --out public/assets/world
node world/render.mjs film --publish --aspect m --crf 29 --out public/assets/world
```

The film in `public/assets/world/` was published with exactly these two commands: 19 clips per format, 51 MB in 16:9 and 24 MB in
9:16, the largest clip 4.5 MB. On this 4-core machine the 16:9 run took about 35 minutes and the 9:16 run about 19.

Each run writes `d/` or `m/` (one mp4 per clip), `first/` (each clip's exact first frame), `still/` (hero pictures), `last/` (the
very last frame of the film, one picture) and `manifest.json`. In the manifest only the last section has the field
`"last": { "d": "last/d/s09.webp", "m": "last/m/s09.webp" }`: the picture to show at the end of the film while its clip loads. Run both formats: the manifest names files for both, whichever was rendered.

- 16:9 is 1920x1080, `-g 8`, CRF 23. 9:16 is 720x1280, `-g 4`, CRF 25. Change the quality with `--crf N`.
- `--workers N` (default 4) browsers draw at once. The number does not change the result.
  Measured on this 4-core machine with the demo film (textured, encoding included): 1920x1080 takes 1420 ms per frame with 1 worker, 830 with 2,
  640 with 3, 630 with 4 (435 over the whole demo); 720x1280 takes 760, 410, 340 and 305 (277). A worker uses about 0.3 GB. Use 4 on an idle machine, 1 while others are drawing.
- Page weight, from the whole 25 s demo scaled to 106 s: 16:9 CRF 23 = 72 MB, 25 = 51, **26 = 44**, 27 = 38, 29 = 28. 9:16 CRF 25 = 35 MB,
  27 = 26, **29 = 20**, 31 = 16. Half the grain saves only 3 to 10 %. A longer GOP saves about 15 % (16:9, `-g 12`) but makes scrubbing backwards slower.
- `--clips s03,c04` renders only some clips of the full film again. `--from` and `--to` are for tests only: they
  shorten the clips and write a manifest that lists only the clips in that range.
- Publishing stops if a place has no file yet (`--allow-placeholder` overrides this and says so in the manifest) or if any
  layer fails to draw.

## Errors

A set file that does not load is replaced by a stand-in house. A layer whose draw function throws is left out. Both are
printed with file and line, and the command exits with code 1. A broken file in one place does not block another.

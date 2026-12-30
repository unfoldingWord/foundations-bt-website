// index.js — the whole kit. Sets import { K, PAL } from '../kit/index.js'.
// To add a kit file, import it here; every file hangs its functions on K.
import './core.js';
import './grade.js';
import './time.js';
import './palette.js';
import './painter.js';
import './brush.js';
import './land.js';
import './water.js';
import './plants.js';
import './buildings.js';
import './tea.js';
import './interiors.js';
import './people.js';
import './props.js';
import './story.js';
import './night.js';
import '../cast.js';
import './backdrop.js';
export { K, PAL } from './palette.js';
export { Painter, TUNE } from './painter.js';
export { World, WorldSet, VIEW } from './world.js';
export { Film, placeholder } from './film.js';

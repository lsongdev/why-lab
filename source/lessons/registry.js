import { starsLesson } from './stars.js';
import { warmAirLesson } from './ac/warm.js';
import { coldAirLesson } from './ac/cold.js';
import { earthLesson } from './earth.js';
import { bikeLesson } from './bike.js';
import { fanLesson } from './fan.js';
export const lessons = [starsLesson,warmAirLesson,coldAirLesson,earthLesson,bikeLesson,fanLesson].sort((a,b)=>b.date.localeCompare(a.date));

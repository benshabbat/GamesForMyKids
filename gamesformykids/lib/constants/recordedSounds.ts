/**
 * The recordings in /public/sounds (see public/sounds/CREDITS.md), one entry per thing a
 * child hears. "מה הצליל?" and the two sound card games ("קולות הטבע", "חיקוי קולות ורעשים")
 * all take their sounds from here, so a dog barks the same everywhere.
 */
import type { SoundFileSpec } from '@/lib/utils/audio/playSoundFile';

const TWICE = [1, 1] as const;
/** A single note played as a rising major chord, so the instrument sounds like music. */
const TUNE = [1, 1.26, 1.5] as const;

export const SOUNDS = {
  // בעלי חיים
  dog: { file: 'dog-bark', rates: TWICE, gap: 0.45 },
  cat: { file: 'cat-meow' },
  cow: { file: 'cow-moo' },
  rooster: { file: 'rooster-crow' },
  sheep: { file: 'sheep-bleat' },
  horse: { file: 'horse-neigh' },
  bee: { file: 'bee-buzz' },
  frog: { file: 'frog-croak', rates: TWICE, gap: 0.7 },
  snake: { file: 'snake-rattle' },
  bird: { file: 'chirp-robin' },
  monkey: { file: 'monkey-screech' },
  lion: { file: 'lion-roar' },
  duck: { file: 'duck-quack', rates: TWICE, gap: 0.45 },
  pig: { file: 'pig-oink', rates: TWICE, gap: 0.6 },
  owl: { file: 'owl-hoot' },
  elephant: { file: 'elephant-trumpet' },
  wolf: { file: 'wolf-howl' },
  cricket: { file: 'night-crickets' },
  // כלי נגינה
  drum: { file: 'drum-roll' },
  guitar: { file: 'note-nylon_guitar', rates: TUNE },
  piano: { file: 'note-felt_piano', rates: TUNE },
  banjo: { file: 'note-banjo', rates: TUNE, gap: 0.3 },
  bell: { file: 'note-hand_bell' },
  // טבע ומזג אוויר
  rain: { file: 'rain-street' },
  thunder: { file: 'thunder-roll' },
  wind: { file: 'wind-gale' },
  sea: { file: 'waves-sand' },
  stream: { file: 'stream-brook' },
  fire: { file: 'fire-camp' },
  ice: { file: 'ice-crack' },
  // בית ורחוב
  clock: { file: 'clock-mechanical', rates: [1, 1, 1, 1], gap: 0.5 },
  phone: { file: 'phone-ring' },
  doorCreak: { file: 'door-creak' },
  doorSlam: { file: 'door-slam' },
  broom: { file: 'broom-sweep' },
  pan: { file: 'pan-sizzle' },
  kettle: { file: 'kettle-whistle' },
  camera: { file: 'camera-shutter' },
  shower: { file: 'shower-run' },
  washingMachine: { file: 'washing_machine-spin' },
  car: { file: 'car_engine-start' },
  train: { file: 'train-horn' },
  airplane: { file: 'pass-jet' },
  motorcycle: { file: 'motorcycle-pass' },
} as const satisfies Record<string, SoundFileSpec>;

/** Card items (by `name`) of the games that play a recording instead of saying the item's name. */
export const ITEM_SOUNDS: Readonly<Record<string, SoundFileSpec>> = {
  // קולות הטבע
  'bird-song': SOUNDS.bird,
  rain: SOUNDS.rain,
  wind: SOUNDS.wind,
  'ocean-waves': SOUNDS.sea,
  thunder: SOUNDS.thunder,
  cricket: SOUNDS.cricket,
  frog: SOUNDS.frog,
  owl: SOUNDS.owl,
  bee: SOUNDS.bee,
  // חיקוי קולות ורעשים
  dog_bark: SOUNDS.dog,
  cat_meow: SOUNDS.cat,
  cow_moo: SOUNDS.cow,
  rooster_crow: SOUNDS.rooster,
  sheep_baa: SOUNDS.sheep,
  horse_neigh: SOUNDS.horse,
  car_engine: SOUNDS.car,
  train_whistle: SOUNDS.train,
  airplane_zoom: SOUNDS.airplane,
  motorcycle_vroom: SOUNDS.motorcycle,
  rain_drops: SOUNDS.rain,
  thunder_roar: SOUNDS.thunder,
  wind_whoosh: SOUNDS.wind,
  ocean_waves: SOUNDS.sea,
  door_slam: SOUNDS.doorSlam,
  clock_tick: SOUNDS.clock,
  phone_ring: SOUNDS.phone,
  bell_ring: SOUNDS.bell,
};

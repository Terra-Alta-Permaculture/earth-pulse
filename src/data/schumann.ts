// Earth's resonance — the Schumann resonance. A genuine, well-established piece
// of geophysics (predicted by Winfried Otto Schumann in 1952, first measured in
// 1954): the standing electromagnetic wave in the cavity between Earth's surface
// and the ionosphere, rung continuously by global lightning. Fits EarthPulse
// literally — it is the planet's electromagnetic "pulse". Curated + cited; no
// live feed (there is no reliable free/keyless one, and the fundamental barely
// moves). Presented science-first, with a clear myth check — this topic attracts
// a lot of pseudoscience and the app's credibility matters.

export const RESONANCE_STATS = {
  fundamentalHz: 7.83, // global average of the fundamental mode
  fundamentalNote: 'the fundamental tone — Earth’s electromagnetic “heartbeat”',
  harmonics: [14, 20, 26, 33], // higher modes (≈14.3, 20.8, 27.3, 33.8 Hz)
  harmonicsNote: 'higher modes above the fundamental (Hz)',
  lightningPerSec: 50, // ~50 lightning flashes worldwide every second
  lightningNote: 'lightning flashes worldwide every second keep it ringing',
  storms: 2000, // ~2,000 thunderstorms active at any moment
  predicted: 1952,
}

// What it actually is (the real science).
export const RESONANCE_FACTS: { title: string; note: string }[] = [
  {
    title: 'A planet-sized instrument',
    note: 'The gap between the ground and the ionosphere (~100 km up) acts like a closed cavity. Its lowest note is set by Earth’s size — the wavelength is about one Earth circumference, giving ~7.83 Hz.',
  },
  {
    title: 'Rung by lightning',
    note: 'Roughly 2,000 thunderstorms and ~50 lightning flashes a second excite the cavity continuously — so the signal is, in effect, a live readout of global thunderstorm activity.',
  },
  {
    title: 'Remarkably steady',
    note: 'The fundamental is very stable. It drifts only by tenths of a hertz with day/night, seasons and solar activity; the amplitude varies more than the frequency.',
  },
  {
    title: 'A window on the whole Earth',
    note: 'Because tropical lightning tracks tropical temperature, scientists use these resonances to monitor global lightning — and even as a proxy for global climate.',
  },
]

// Debunk-first: the honest boundary between the real geophysics and the claims.
export const RESONANCE_MYTH = {
  claim:
    'Online you’ll see that the Schumann resonance is “rising” toward 40+ Hz, and that “spikes” trigger shifts in human consciousness, mood or anxiety.',
  reality:
    'The fundamental is not rising — it’s fixed by Earth’s size and the speed of light. The colourful “spikes” shared from the Tomsk station are ordinary amplitude spectrograms of lightning and ionospheric noise. There is no established mechanism or reproduced evidence for effects on mood or consciousness.',
}

export const RESONANCE_SOURCES: { label: string; url: string }[] = [
  { label: 'Britannica — Schumann resonance', url: 'https://www.britannica.com/science/Schumann-resonance' },
  { label: 'NASA — lightning & the ionosphere', url: 'https://www.nasa.gov/general/nasa-counts-down-to-lightning-season/' },
  { label: 'NOAA — lightning science', url: 'https://www.weather.gov/safety/lightning-science-overview' },
]

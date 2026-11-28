import { RESONANCE_STATS, RESONANCE_FACTS, RESONANCE_MYTH, RESONANCE_SOURCES } from '../data/schumann'
import { InfoDot } from './InfoDot'

const S = RESONANCE_STATS

export function EarthResonance() {
  return (
    <section className="card p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h2 className="font-display text-xl text-sand-100">⚡ Earth’s resonance</h2>
          <InfoDot topic="earth_resonance" label="The Schumann resonance" />
        </div>
        <span className="text-xs text-sand-500">the Schumann resonance</span>
      </div>
      <p className="mt-1 text-sm text-sand-400">
        The planet’s own electromagnetic heartbeat — a standing wave in the shell
        of air between the ground and the edge of space, struck continuously by
        lightning. The literal pulse behind EarthPulse.
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-moss-800/40 bg-moss-950/20 p-4">
          <span className="stat-num block text-3xl text-moss-200">{S.fundamentalHz}<span className="text-lg text-sand-500"> Hz</span></span>
          <span className="mt-1 block text-[0.78rem] leading-snug text-sand-400">{S.fundamentalNote}</span>
        </div>
        <div className="rounded-xl border border-soil-700/50 bg-soil-900/40 p-4">
          <span className="stat-num block text-3xl text-sand-100">~{S.lightningPerSec}<span className="text-lg text-sand-500">/s</span></span>
          <span className="mt-1 block text-[0.78rem] leading-snug text-sand-400">{S.lightningNote}</span>
        </div>
        <div className="rounded-xl border border-soil-700/50 bg-soil-900/40 p-4">
          <span className="stat-num block text-3xl text-sand-100">{S.harmonics.join(' · ')}</span>
          <span className="mt-1 block text-[0.78rem] leading-snug text-sand-400">{S.harmonicsNote}</span>
        </div>
      </div>

      <h3 className="mt-5 text-[0.8rem] uppercase tracking-wide text-sand-500">What it actually is</h3>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        {RESONANCE_FACTS.map((f) => (
          <div key={f.title} className="rounded-lg border border-soil-800 bg-soil-900/40 p-3">
            <span className="text-sm font-medium text-sand-100">{f.title}</span>
            <p className="mt-0.5 text-[0.76rem] leading-snug text-sand-400">{f.note}</p>
          </div>
        ))}
      </div>

      {/* Debunk-first myth check — keep the real science clear of the woo. */}
      <div className="mt-4 rounded-xl border border-ember-800/40 bg-ember-950/20 p-4">
        <span className="text-[0.72rem] font-semibold uppercase tracking-wide text-ember-300">Myth check</span>
        <p className="mt-1 text-[0.8rem] leading-snug text-sand-300">
          <span className="italic text-sand-400">{RESONANCE_MYTH.claim}</span>
        </p>
        <p className="mt-1.5 text-[0.8rem] leading-snug text-sand-200">
          <span className="font-medium text-moss-300">Reality — </span>
          {RESONANCE_MYTH.reality}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="text-[0.7rem] text-sand-600">Sources:</span>
        {RESONANCE_SOURCES.map((s) => (
          <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer"
            className="text-[0.7rem] text-moss-300 underline underline-offset-2 hover:text-moss-200">
            {s.label} ↗
          </a>
        ))}
      </div>
    </section>
  )
}

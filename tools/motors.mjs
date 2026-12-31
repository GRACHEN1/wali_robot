// Quasi-static sizing at the output shaft. SI units throughout, except degrees.
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

export const baseline = Object.freeze({
  massKg: 12, diameterM: 0.1, speedMps: 0.6, accelMps2: 0.5,
  gradeDeg: 5, crr: 0.04, tractionFactor: 0.65, loadedWheels: 3,
  wheelMargin: 1.5, countsPerRev: 1200,
  upperKg: 0.22, upperM: 0.12, elbowKg: 0.10,
  forearmKg: 0.18, forearmM: 0.14, handKg: 0.08, payloadKg: 0,
  headKg: 0.65, pitchOffsetM: 0.045,
  yawInertiaKgM2: 0.006, yawAccelRadS2: 5, cableNm: 0.06, jointMargin: 2
})

export function size(overrides = {}) {
  if (!overrides || typeof overrides !== 'object' || Array.isArray(overrides))
    throw new TypeError('Expected a JSON object')
  const p = { ...baseline, ...overrides }
  for (const [k, v] of Object.entries(p)) {
    if (!Object.hasOwn(baseline, k) || !Number.isFinite(v) || v < 0)
      throw new RangeError('Invalid parameter ' + k)
  }
  if (!p.massKg || !p.diameterM || !p.upperM || !p.forearmM ||
      p.gradeDeg >= 90 || !p.tractionFactor || p.tractionFactor > 1 ||
      !Number.isInteger(p.loadedWheels) || p.loadedWheels < 1 || p.loadedWheels > 4 ||
      !Number.isInteger(p.countsPerRev) || p.countsPerRev < 1 ||
      p.wheelMargin < 1 || p.jointMargin < 1)
    throw new RangeError('Invalid geometry, counts or design margin')
  const g = 9.81
  const angle = p.gradeDeg * Math.PI / 180
  const force = p.massKg * (p.accelMps2 + g * (Math.sin(angle) + p.crr * Math.cos(angle)))
  const wheel = (force * p.diameterM / 2) / (p.loadedWheels * p.tractionFactor)
  const straight = 60 * p.speedMps / (Math.PI * p.diameterM)
  const elbow = g * (p.forearmKg * p.forearmM / 2 + (p.handKg + p.payloadKg) * p.forearmM)
  const shoulder = elbow + g * p.upperM *
    (p.upperKg / 2 + p.elbowKg + p.forearmKg + p.handKg + p.payloadKg)
  return {
    straightRPM: straight, diagonalMaxRPM: straight * Math.SQRT2,
    forceN: force, wheelRawNm: wheel, wheelDesignNm: wheel * p.wheelMargin,
    mmPerCount: Math.PI * p.diameterM * 1000 / p.countsPerRev,
    shoulderStaticNm: shoulder, shoulderDesignNm: shoulder * p.jointMargin,
    elbowStaticNm: elbow, elbowDesignNm: elbow * p.jointMargin,
    pitchDesignNm: p.headKg * g * p.pitchOffsetM * p.jointMargin,
    yawDesignNm: (p.yawInertiaKgM2 * p.yawAccelRadS2 + p.cableNm) * p.jointMargin
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const overrides = process.argv[2] ? JSON.parse(readFileSync(process.argv[2], 'utf8')) : {}
  const result = size(overrides)
  console.table(Object.fromEntries(Object.entries(result).map(([k, v]) => [k, +v.toFixed(4)])))
}

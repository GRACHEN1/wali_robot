import { test } from 'node:test'
import assert from 'node:assert/strict'
import { size } from './motors.mjs'

const near = (x, y) => assert.ok(Math.abs(x-y) < 1e-6, x + ' != ' + y)
test('straight, diagonal and change of wheel size', () => {
  const a = size(), b = size({ diameterM: 0.08 })
  near(a.straightRPM, 360 / Math.PI)
  near(a.diagonalMaxRPM, a.straightRPM * Math.SQRT2)
  near(b.straightRPM, 1.25 * a.straightRPM)
  near(b.wheelDesignNm, 0.8 * a.wheelDesignNm)
  near(a.mmPerCount, 100 * Math.PI / 1200)
})
test('pure acceleration with ideal load sharing', () => {
  near(size({ massKg: 10, accelMps2: 1, gradeDeg: 0, crr: 0,
    loadedWheels: 4, tractionFactor: 1, wheelMargin: 1 }).wheelDesignNm, 0.125)
})
test('horizontal arms, added tool load and head', () => {
  const a = size(), b = size({ payloadKg: 0.1 })
  near(a.shoulderDesignNm, 2 * 9.81 * (0.22*0.06 + 0.10*0.12 + 0.18*0.19 + 0.08*0.26))
  near(a.elbowDesignNm, 2 * 9.81 * (0.18*0.07 + 0.08*0.14))
  near(b.shoulderDesignNm - a.shoulderDesignNm, 2 * 9.81 * 0.1 * 0.26)
  near(b.elbowDesignNm - a.elbowDesignNm, 2 * 9.81 * 0.1 * 0.14)
  near(a.pitchDesignNm, 0.573885)
  near(a.yawDesignNm, 0.18)
})
test('reject unknown keys, nonphysical factors and missing units', () => {
  for (const p of [{ wheel:1 }, { tractionFactor:0 }, { loadedWheels:3.3 },
    { massKg:'12' }, { gradeDeg:90 }, { diameterM:0 }, { payloadKg:-1 }, null])
    assert.throws(() => size(p))
})

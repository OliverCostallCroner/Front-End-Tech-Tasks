import { describe, expect, test } from 'vitest'
import { StringCompare } from '../lib/utils/stringCompare'
import { AddDays } from '../lib/utils/addDays'


describe('Add Days', () => {
    test('Basic Addition', () => {
      expect(
        AddDays( new Date("2026-01-01"), 10).setHours(0,0,0,0)
      ).toStrictEqual(new Date("2026-01-11").setHours(0,0,0,0))

      expect(
        AddDays( new Date("2026-01-04"), -1).setHours(0,0,0,0)
      ).toStrictEqual(new Date("2026-01-03").setHours(0,0,0,0))
     
      expect(
        AddDays( new Date("2026-01-04"), 0).setHours(0,0,0,0)
      ).toStrictEqual(new Date("2026-01-04").setHours(0,0,0,0))
    })
    
    test('Calculation Spans Multiple Months', () => {
      expect(
        AddDays( new Date("2026-01-01"), 100).setHours(0,0,0,0)
      ).toStrictEqual(new Date("2026-04-11").setHours(0,0,0,0))

      expect(
        AddDays( new Date("2026-04-20"), -100).setHours(0,0,0,0)
      ).toStrictEqual(new Date("2026-01-10").setHours(0,0,0,0))
    })
})
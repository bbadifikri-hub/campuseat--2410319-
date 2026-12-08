import {describe,it,expect} from 'vitest'
import {addToRecent} from '../features.js'

const ids = (list) => list.map((i) => i.id)

describe('addToRecent', () => {
    it('put the newest item first', () => {
        const result = addToRecent([{id: 'a'},{id: 'b'}], {id: 'c'})
        expect(ids(result)).toEqual(['c','a','b'])
    })

    it('removes duplicates and moves it to the front', () => {
        const result = addToRecent([{id: 'a'},{id: 'b'}], {id: 'a'})
        expect(ids(result)).toEqual(['a','b'])
    })

    it('keeps at most 5 items (oldest dropped)', () => {
        const five = ['1','2','3','4','5'].map((id) => ({id}))
        const result = addToRecent(five, {id: '6'})
        expect(result).toHaveLength(5)
        expect(ids(result)).toEqual(['6','1','2','3','4'])
    })

    it('works on an empty list and does not change the input', () => {
        const original = []
        const result = addToRecent(original, {id: 'a'})
        expect(ids(result)).toEqual(['a'])
        expect(original).toEqual([])
    })

})
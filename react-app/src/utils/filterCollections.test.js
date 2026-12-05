
import { describe, it, expect } from 'vitest'
import { filterCollections } from './filterCollections'

const mockCollections = [
    {
        id: 1,
        name: 'M1 Garand',
        origin: 'United States',
        category: 'Rifle',
    },
    {
        id: 2,
        name: 'Colt M1911',
        origin: 'United States',
        category: 'Handgun',
    },
    {
        id: 3,
        name: 'Lee-Enfield',
        origin: 'United Kingdom',
        category: 'Rifle',
    },
]

describe('filterCollections', () => {
    it('filters collections by name', () => {
        const result = filterCollections(
            mockCollections,
            'garand',
            'All'
        )

        expect(result).toHaveLength(1)
        expect(result[0].name).toBe('M1 Garand')
    })

    it('filters collections by category', () => {
        const result = filterCollections(
            mockCollections,
            '',
            'Rifle'
        )

        expect(result).toHaveLength(2)
    })

    it('returns an empty array when no collection matches', () => {
        const result = filterCollections(
            mockCollections,
            'unknown',
            'All'
        )

        expect(result).toHaveLength(0)
    })
})


import { describe, it, expect } from 'vitest'
import { cleanSnippet } from './cleanSnippet'

describe('cleanSnippet', () => {
    it('removes HTML tags and decodes HTML entities', () => {
        const result = cleanSnippet(
            '<b>Hello</b>&nbsp;&amp;&nbsp;<i>World</i>'
        )

        expect(result).toBe('Hello & World')
    })

    it('preserves short text', () => {
        const text = 'A short historical description.'

        const result = cleanSnippet(text)

        expect(result).toBe(text)
    })

    it('shortens long text with an ellipsis', () => {
        const text = 'historical '.repeat(25)

        const result = cleanSnippet(text)

        expect(result.endsWith('...')).toBe(true)
        expect(result.length).toBeLessThan(text.length)
    })
})

// @vitest-environment jsdom

import { describe, it, expect, vi, afterEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import useDebounce from './useDebounce'

describe('useDebounce', () => {
    afterEach(() => {
        vi.useRealTimers()
    })

    it('does not update before the delay', () => {
        vi.useFakeTimers()

        const { result, rerender } = renderHook(
            ({ value }) => useDebounce(value, 300),
            { initialProps: { value: 'a' } }
        )

        rerender({ value: 'ab' })

        expect(result.current).toBe('a')

        act(() => {
            vi.advanceTimersByTime(299)
        })

        expect(result.current).toBe('a')
    })

    it('updates after the delay', () => {
        vi.useFakeTimers()

        const { result, rerender } = renderHook(
            ({ value }) => useDebounce(value, 300),
            { initialProps: { value: 'a' } }
        )

        rerender({ value: 'ab' })

        act(() => {
            vi.advanceTimersByTime(300)
        })

        expect(result.current).toBe('ab')
    })

    it('cancels the previous timer when value changes again', () => {
        vi.useFakeTimers()

        const { result, rerender } = renderHook(
            ({ value }) => useDebounce(value, 300),
            { initialProps: { value: 'a' } }
        )

        rerender({ value: 'ab' })

        act(() => {
            vi.advanceTimersByTime(200)
        })

        rerender({ value: 'abc' })

        act(() => {
            vi.advanceTimersByTime(299)
        })

        expect(result.current).toBe('a')

        act(() => {
            vi.advanceTimersByTime(1)
        })

        expect(result.current).toBe('abc')
    })
})
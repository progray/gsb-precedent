import { describe, it, expect, vi } from 'vitest'
import { cn, timeAgo, fetcher, nFormatter, capitalize, truncate } from '../../lib/utils'

describe('utils', () => {
  describe('cn', () => {
    it('should merge class names correctly', () => {
      expect(cn('foo', 'bar')).toBe('foo bar')
      expect(cn('foo', { bar: true })).toBe('foo bar')
      expect(cn('foo', { bar: false })).toBe('foo')
      expect(cn('foo', ['bar', 'baz'])).toBe('foo bar baz')
    })

    it('should handle Tailwind class conflicts', () => {
      expect(cn('px-2', 'px-4')).toBe('px-4')
      expect(cn('text-red-500', 'text-blue-500')).toBe('text-blue-500')
    })
  })

  describe('timeAgo', () => {
    it('should return "never" for falsy timestamp', () => {
      expect(timeAgo(null as any)).toBe('never')
      expect(timeAgo(undefined as any)).toBe('never')
    })

    it('should format time ago correctly', () => {
      const now = Date.now()
      const oneMinuteAgo = new Date(now - 60 * 1000)
      expect(timeAgo(oneMinuteAgo)).toMatch(/\d+m ago/)
      expect(timeAgo(oneMinuteAgo, true)).toMatch(/\d+m/)
    })
  })

  describe('fetcher', () => {
    it('should fetch data successfully', async () => {
      const mockData = { data: 'test' }
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValue(mockData),
      })

      const result = await fetcher('/api/test')
      expect(result).toEqual(mockData)
      expect(fetch).toHaveBeenCalledWith('/api/test', undefined)
    })

    it('should throw error with message when response not ok', async () => {
      const mockError = { error: 'Test error' }
      global.fetch = vi.fn().mockResolvedValue({
        ok: false,
        status: 400,
        json: vi.fn().mockResolvedValue(mockError),
      })

      await expect(fetcher('/api/test')).rejects.toThrow('Test error')
    })

    it('should throw generic error when response not ok and no error message', async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
        json: vi.fn().mockResolvedValue({}),
      })

      await expect(fetcher('/api/test')).rejects.toThrow('An unexpected error occurred')
    })
  })

  describe('nFormatter', () => {
    it('should format numbers correctly', () => {
      expect(nFormatter(0)).toBe('0')
      expect(nFormatter(1000)).toBe('1K')
      expect(nFormatter(1500)).toBe('1.5K')
      expect(nFormatter(1000000)).toBe('1M')
      expect(nFormatter(1000000000)).toBe('1G')
      expect(nFormatter(1000000000000)).toBe('1T')
    })

    it('should handle custom digits', () => {
      expect(nFormatter(1500, 2)).toBe('1.5K')
      expect(nFormatter(1550, 2)).toBe('1.55K')
    })
  })

  describe('capitalize', () => {
    it('should capitalize first letter', () => {
      expect(capitalize('hello')).toBe('Hello')
      expect(capitalize('HELLO')).toBe('HELLO')
      expect(capitalize('')).toBe('')
      expect(capitalize(null as any)).toBeNull()
      expect(capitalize(undefined as any)).toBeUndefined()
    })
  })

  describe('truncate', () => {
    it('should truncate long strings', () => {
      expect(truncate('Hello World', 5)).toBe('Hello...')
      expect(truncate('Hello', 10)).toBe('Hello')
      expect(truncate('', 5)).toBe('')
      expect(truncate(null as any, 5)).toBeNull()
    })
  })
})

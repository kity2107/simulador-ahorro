import { describe, it, expect, vi, beforeEach } from 'vitest'
import { getAccessToken, SCOPE } from './googleAuth'

describe('googleAuth', () => {
  it('scope is spreadsheets.readonly', () => {
    expect(SCOPE).toBe('https://www.googleapis.com/auth/spreadsheets.readonly')
  })

  it('getAccessToken resolves with access_token on success', async () => {
    const mockRequestAccessToken = vi.fn()
    let capturedCallback

    window.google = {
      accounts: {
        oauth2: {
          initTokenClient: vi.fn(({ callback }) => {
            capturedCallback = callback
            return { requestAccessToken: mockRequestAccessToken }
          }),
        },
      },
    }

    const promise = getAccessToken('test-client-id')
    capturedCallback({ access_token: 'tok_123' })
    await expect(promise).resolves.toBe('tok_123')
  })

  it('getAccessToken rejects on error response', async () => {
    let capturedCallback

    window.google = {
      accounts: {
        oauth2: {
          initTokenClient: vi.fn(({ callback }) => {
            capturedCallback = callback
            return { requestAccessToken: vi.fn() }
          }),
        },
      },
    }

    const promise = getAccessToken('test-client-id')
    capturedCallback({ error: 'access_denied' })
    await expect(promise).rejects.toThrow('access_denied')
  })

  it('initTokenClient is called with correct scope', async () => {
    const initSpy = vi.fn(() => ({ requestAccessToken: vi.fn() }))

    window.google = {
      accounts: { oauth2: { initTokenClient: initSpy } },
    }

    getAccessToken('my-client-id')

    expect(initSpy).toHaveBeenCalledWith(
      expect.objectContaining({ scope: SCOPE, client_id: 'my-client-id' })
    )
  })
})

const SCOPE = 'https://www.googleapis.com/auth/spreadsheets.readonly'

export function getAccessToken(clientId) {
  return new Promise((resolve, reject) => {
    const client = window.google.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: SCOPE,
      callback: (response) => {
        if (response.error) {
          reject(new Error(response.error))
        } else {
          resolve(response.access_token)
        }
      },
    })
    client.requestAccessToken()
  })
}

export { SCOPE }

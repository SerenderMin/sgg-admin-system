const TOKEN = 'sgg-v3-ts-token'

export const setToken = (value: string) => {
  localStorage.setItem(TOKEN, value)
  return value
}
export const getToken = () => localStorage.getItem(TOKEN)

export const removeToken = () => localStorage.removeItem(TOKEN)
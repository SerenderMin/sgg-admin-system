const USERNAME: string = 'sgg-vue-ts-username'
const AVATAR: string = 'sgg-vue-ts-avartar'

export const getUsername = () => localStorage.getItem(USERNAME)
export const getAvatar = () => localStorage.getItem(AVATAR)
export const setUsername = (username: string) => {
  localStorage.setItem(USERNAME, username)
  return username
}
export const setAvatar = (avatar: string) => {
  localStorage.setItem(AVATAR, avatar)
  return avatar
}

export const removeUsername = () => {
  localStorage.removeItem(USERNAME)
}

export const removeAvatar = () => {
  localStorage.removeItem(AVATAR)
}
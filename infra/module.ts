import { Auth } from '@fluss/auth'

const myAuth = new Auth()

export const { auth, authoriserFunction } = myAuth.createAuthoriser()
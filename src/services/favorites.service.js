export default class FavoritesService {
  constructor() {
    this.baseURL = 'https://ufoodapi.herokuapp.com'
    this.token = import.meta.env.VITE_APP_TOKEN
  }

  registerToken(token) {
    this.token = token
  }
}

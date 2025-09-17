export default class FavoritesService {
  constructor() {
    this.baseURL = 'https://ufoodapi.herokuapp.com'
    this.token =
      'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiI2OGJhMzBmOTE3ZTlkZTI1MGM5MTkzYTgiLCJleHAiOjE3NTgxNjYzMDV9.CCbjtskUs1x4jim1bPnneeib3jdQTb6co61Fvn2Pklw'
  }

  registerToken(token) {
    this.token = token
  }
}

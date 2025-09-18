export default class VisitService {
  constructor() {
    this.baseURL = 'https://ufoodapi.herokuapp.com'
    this.token =
      'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiI2OGJhMzBmOTE3ZTlkZTI1MGM5MTkzYTgiLCJleHAiOjE3NTgxNjYzMDV9.CCbjtskUs1x4jim1bPnneeib3jdQTb6co61Fvn2Pklw'
  }

  registerToken(token) {
    this.token = token
  }

  async getVisits(userId) {
    const response = await fetch(`${this.baseURL}/users/${userId}/restaurants/visits`, {
      headers: {
        authorization: `${this.token}`,
      },
    })

    return await response.json()
  }
}

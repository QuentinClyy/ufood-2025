import VisitsService from '@/services/visits.service.js'
import RestaurantService from '@/services/restaurant.service.js'
import { router } from '@/router/index.js'
import UserService from '@/services/user.service.js'

const userService = new UserService()
const visitService = new VisitsService()
const restaurantService = new RestaurantService()

export default {
  name: 'UserProfile',
  data() {
    return {
      loading: true,
      user: {},
    }
  },
  methods: {
    async fetchData() {
      try {
        const url = window.location.href
        const id = url.split('/').pop()

        await userService.getUserById(id).then((response) => {
          this.user = response
        })

        this.loading = true
        const visitResponse = await visitService.getVisits(this.user.id)

        this.user.visits = await this.processVisits(visitResponse.items)
      } catch (error) {
        console.error('Error fetching user data or restaurants:', error)
      } finally {
        this.loading = false
      }
    },
    async processVisits(visits) {
      const aggregatedData = visits.reduce((acc, visit) => {
        const existingItemIndex = acc.findIndex(
          (visitToFind) => visitToFind.restaurant_id === visit.restaurant_id,
        )

        if (existingItemIndex > -1) {
          acc[existingItemIndex].count += 1
          acc[existingItemIndex].comments.push(visit.comment)
          acc[existingItemIndex].rating = Number(
            ((acc[existingItemIndex].rating + visit.rating) / 2).toFixed(1),
          )
          acc[existingItemIndex].dates.push(visit.date)
        } else {
          acc.push({
            ...visit,
            comments: [visit.comment],
            dates: [visit.date],
            count: 1,
          })
        }

        return acc
      }, [])

      const restaurantPromises = aggregatedData.map(async (visit) => {
        const restaurant = await restaurantService.getRestaurantById(visit.restaurant_id)
        return { ...visit, restaurantName: restaurant.name }
      })

      return await Promise.all(restaurantPromises)
    },
    goToRestaurant(restaurantId) {
      router.push(`/restaurant/${restaurantId}`)
    },
  },
  mounted() {
    this.fetchData()
  },
}

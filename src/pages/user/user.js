import VisitsService from '@/services/visits.service.js'
import RestaurantService from '@/services/restaurant.service.js'
import { router } from '@/router/index.js'
import UserService from '@/services/user.service.js'
import Rating from '@/components/filters/rating.vue'
import VisitModal from '@/components/modals/visit-modal/visit-modal.vue'
import ExpandButton from '@/components/buttons/expand-button.vue'

const userService = new UserService()
const visitService = new VisitsService()
const restaurantService = new RestaurantService()

export default {
  name: 'UserProfile',
  components: { ExpandButton, VisitModal, Rating },
  data() {
    return {
      user: {},
      loading: true,
      isVisitModalOpen: false,
      selectedVisit: null,
      visitsExpanded: true,
    }
  },
  methods: {
    async init() {
      await this.fetchData()
      this.loading = false
    },
    async fetchData() {
      try {
        const url = window.location.href
        const id = url.split('/').pop()

        await userService.getUserById(id).then((response) => {
          this.user = response
        })
        const visitResponse = await visitService.getVisits(this.user.id)

        this.user.visits = await this.processVisits(visitResponse.items)
      } catch (error) {
        console.error('Error fetching user data or restaurants:', error)
      }
    },
    async processVisits(visits) {
      const restaurantCache = new Map()

      const visitPromises = visits.map(async (visit) => {
        const restaurantId = visit.restaurant_id

        if (!restaurantCache.has(restaurantId)) {
          const restaurantPromise = restaurantService.getRestaurantById(restaurantId)
          restaurantCache.set(restaurantId, restaurantPromise)
        }

        const restaurant = await restaurantCache.get(restaurantId)

        return {
          ...visit,
          restaurantName: restaurant.name,
        }
      })

      return await Promise.all(visitPromises)
    },
    goToRestaurant(restaurantId) {
      router.push(`/restaurant/${restaurantId}`)
    },
    openVisitModal(visit, event) {
      event.stopPropagation()
      this.selectedVisit = visit
      this.isVisitModalOpen = true
    },
    closeVisitModal() {
      this.isVisitModalOpen = false
      this.selectedVisit = null
    },
  },
  mounted() {
    this.init()
  },
}

import UserService from '@/services/user.service.js'
import RestaurantService from '@/services/restaurant.service.js'
import { normalizeString } from '@/util/string.util.js'
import { router } from '@/router/index.js'
import UserIcon from '@/assets/icons/user.icon.vue'

const userService = new UserService()
const restaurantService = new RestaurantService()

export default {
  name: 'Navigation',
  components: { UserIcon },
  data() {
    return {
      userId: null,
      user: null,
      restaurants: [],
      hamburgerOpen: false,
      searchTerm: null,
      showSearchResults: false,
    }
  },
  computed: {
    restaurantsList() {
      let filtered = [...this.restaurants]

      if (this.searchTerm) {
        filtered = filtered.filter((restaurant) => {
          const normalizedName = normalizeString(restaurant.name.toLowerCase())
          const normalizedAddress = normalizeString(restaurant.address.toLowerCase())
          const normalizedSearchTerms = normalizeString(this.searchTerm.toLowerCase()).split(' ')

          return normalizedSearchTerms.every((term) => {
            return normalizedName.includes(term) || normalizedAddress.includes(term)
          })
        })
      }

      return filtered
    },
    shouldShowSearchResults() {
      return this.showSearchResults && this.searchTerm && this.searchTerm.length > 2
    },
  },
  mounted() {
    this.init()
    document.addEventListener('click', this.handleClickOutside)
  },
  beforeUnmount() {
    document.removeEventListener('click', this.handleClickOutside)
  },
  methods: {
    async init() {
      await this.fetchData()
    },
    async fetchData() {
      let data

      try {
        data = await restaurantService.getRestaurants()
      } catch (err) {
        console.error(err)
      }
      this.restaurants = data.items
    },
    async login() {
      this.userId = '6923623cc97ee38ee758bb9f'
      this.user = await userService.getUserById(this.userId)
    },
    async logout() {
      this.userId = null
      this.user = null
    },
    search(event) {
      this.searchTerm = event.target.value
      this.showSearchResults = true
    },
    handleClickOutside(event) {
      const searchContainer = event.target.closest('.search-container')
      if (!searchContainer) {
        this.showSearchResults = false
      }
    },
    goTo(id) {
      this.showSearchResults = false
      this.searchTerm = ''

      router.push(`/restaurant/${id}`)
    },
  },
}

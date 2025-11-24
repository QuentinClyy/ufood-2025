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
      users: [],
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
        const restaurantData = await restaurantService.getRestaurants()
        let userData = { items: [] }

        if (this.user) userData = await userService.getUsers(this.searchTerm)

        data = {
          restaurants: restaurantData.items,
          users: userData.items,
        }
      } catch (err) {
        console.error(err)
      }
      this.restaurants = data.restaurants
      this.users = data.users
    },
    async login() {
      this.userId = '6923623cc97ee38ee758bb9f'
      this.user = await userService.getUserById(this.userId)
      await this.fetchData()
    },
    async logout() {
      this.userId = null
      this.user = null
      await this.fetchData()
    },
    async search(event) {
      if (this.shouldShowSearchResults) await this.fetchData()
      this.searchTerm = event.target.value
      this.showSearchResults = true
    },
    handleClickOutside(event) {
      const searchContainer = event.target.closest('.search-container')
      if (!searchContainer) {
        this.showSearchResults = false
      }
    },
    goTo(id, scope) {
      this.showSearchResults = false
      this.searchTerm = ''

      router.push(`/${scope}/${id}`)
    },
  },
}

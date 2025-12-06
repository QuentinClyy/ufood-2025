import UserService from '@/services/user.service.js'
import RestaurantService from '@/services/restaurant.service.js'
import AuthService from '@/services/auth.service.js'
import { normalizeString } from '@/util/string.util.js'
import { router } from '@/router/index.js'
import UserIcon from '@/assets/icons/user.icon.vue'
import AuthModal from '@/components/modals/auth/auth.modal.vue'
import { showToast } from '@/util/toast-manager.helper.js'
import FavoritesService from '@/services/favorites.service.js'

const userService = new UserService()
const restaurantService = new RestaurantService()
const authService = new AuthService()
const favoriteService = new FavoritesService()

export default {
  name: 'Navigation',
  components: { UserIcon, AuthModal },
  data() {
    return {
      userId: null,
      user: null,
      isAuthenticated: false,
      restaurants: [],
      users: [],
      hamburgerOpen: false,
      searchTerm: null,
      suggestion: '',
      showSearchResults: false,
      isAuthModalOpen: false,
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
    window.addEventListener('auth-updated', this.onAuthUpdated)
  },
  beforeUnmount() {
    document.removeEventListener('click', this.handleClickOutside)
    window.removeEventListener('auth-updated', this.onAuthUpdated)
  },
  methods: {
    async init() {
      this.user = authService.getCurrentUser()
      if (this.user) {
        this.userId = this.user.id
        this.isAuthenticated = await authService.isAuthenticated()
      }
      await this.fetchData()
    },
    async onAuthUpdated() {
      this.user = authService.getCurrentUser()
      if (this.user) {
        this.userId = this.user.id
        this.isAuthenticated = await authService.isAuthenticated()
      } else {
        this.userId = null
        this.isAuthenticated = false
      }
      await this.fetchData()
    },
    async fetchData() {
      let data

      try {
        const restaurantData = await restaurantService.getRestaurants()
        let userData = { items: [] }

        if (this.user && this.isAuthenticated && this.searchTerm)
          userData = await userService.getUsers(this.searchTerm)

        data = {
          restaurants: restaurantData.items,
          users: userData.items,
        }
      } catch (err) {
        showToast('Error while fetching data', 'error')
        console.error(err)
      }
      this.restaurants = data.restaurants
      this.users = data.users
    },
    login() {
      this.isAuthModalOpen = true
    },
    closeAuthModal() {
      this.isAuthModalOpen = false
    },
    async handleLoginSuccess(user) {
      this.user = user
      this.userId = user.id
      this.closeAuthModal()
      window.dispatchEvent(new Event('auth-updated'))
      await this.fetchData()
    },
    async logout() {
      await authService.logout()
      await favoriteService.clearCurrentFavoriteList()
      this.userId = null
      this.user = null
      window.dispatchEvent(new Event('auth-updated'))
      await this.fetchData()
    },
    async search(event) {
      if (this.shouldShowSearchResults) await this.fetchData()
      this.searchTerm = event.target.value
      this.showSearchResults = true
      this.updateSuggestion()
    },
    updateSuggestion() {
      this.suggestion = ''
      if (!this.searchTerm) return

      const term = this.searchTerm.toLowerCase()

      const restaurant = this.restaurants.find((r) => r.name.toLowerCase().startsWith(term))
      if (restaurant) {
        this.suggestion = restaurant.name
        return
      }

      const user = this.users.find((u) => u.name.toLowerCase().startsWith(term))
      if (user) {
        this.suggestion = user.name
      }
    },
    acceptSuggestion(event) {
      if (this.suggestion && this.searchTerm) {
        event.preventDefault()
        this.searchTerm = this.suggestion
        this.suggestion = ''
      }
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

import { router } from '@/router/index.js'
import RestaurantService from '@/services/restaurant.service.js'
import OptionService from '@/services/options.service.js'
import { normalizeString } from '@/util/string.util.js'
import Tag from '@/components/filters/tag.vue'
import Rating from '@/components/filters/rating.vue'
import FavoriteButton from '@/components/buttons/favorite-button.vue'
import FilterIcon from '@/assets/icons/filter.icon.vue'
import CloseIcon from '@/assets/icons/close.icon.vue'
import ToggleButton from '@/components/buttons/toggle-button.vue'
import VisitsService from '@/services/visits.service.js'
import VisitModal from '@/components/modals/visit/visit.modal.vue'
import FavoritesService from '@/services/favorites.service.js'
import DirectionIcon from '@/assets/icons/direction.icon.vue'
import PinIcon from '@/assets/icons/pin.icon.vue'
import GridIcon from '@/assets/icons/grid.icon.vue'
import MapIcon from '@/assets/icons/map.icon.vue'
import Map from '@/components/map/map.vue'
import RestaurantCard from '@/components/cards/restaurant-card.vue'
import AuthService from '@/services/auth.service.js'
import ExpandIcon from '@/assets/icons/expand.icon.vue'
import ExpandButton from '@/components/buttons/expand-button.vue'
import { showToast } from '@/util/toast-manager.helper.js'

const restaurantService = new RestaurantService()
const optionsService = new OptionService()
const visitsService = new VisitsService()
const favoriteService = new FavoritesService()
const authService = new AuthService()

export default {
  name: 'Home',
  components: {
    ExpandButton,
    ExpandIcon,
    RestaurantCard,
    RestaurantMap: Map,
    MapIcon,
    GridIcon,
    PinIcon,
    DirectionIcon,
    ToggleButton,
    FavoriteButton,
    Rating,
    Tag,
    FilterIcon,
    CloseIcon,
    VisitModal,
  },
  data() {
    return {
      sortOptions: [],
      sortKey: '',
      restaurants: [],
      user: null,
      searchTerm: '',
      filterOpenNow: false,
      filterFavorites: false,
      selectedGenres: [],
      selectedPriceRanges: [],
      selectedRating: 0,
      hoverRating: 0,
      isFilterOpen: false,
      perPage: 21,
      isVisitModalOpen: false,
      selectedRestaurantForVisit: null,
      favoriteList: null,
      showMap: false,
      suggestion: '',
    }
  },
  mounted() {
    window.addEventListener('auth-updated', this.initializeFavorites)
    this.init()
  },
  computed: {
    loading() {
      return this.restaurants.length === 0
    },
    currentPage() {
      const page = parseInt(this.$route.query.page)
      return page ? page : 1
    },
    totalPages() {
      if (!this.restaurants) return 1
      return Math.ceil(this.restaurantsQty / this.perPage)
    },
    restaurantsQty() {
      return this.filtered ? this.restaurantsList.length : this.restaurants.length
    },
    filtered() {
      return (
        this.filterOpenNow ||
        this.filterFavorites ||
        !!this.searchTerm ||
        this.selectedGenres.length > 0 ||
        this.selectedPriceRanges.length > 0 ||
        this.selectedRating > 0
      )
    },
    uniqueGenres() {
      if (this.loading) return ['']
      const allGenres = this.restaurants.flatMap((restaurant) => restaurant.genres)
      return [...new Set(allGenres)]
    },
    uniquePriceRange() {
      if (this.loading) return ['']
      const allPriceRanges = this.restaurants.flatMap((restaurant) => restaurant.price_range)
      return [...new Set(allPriceRanges.sort((a, b) => a - b))]
    },
    restaurantsList() {
      let filtered = [...this.restaurants]

      if (this.sortKey.key) {
        filtered.sort((a, b) => {
          let valueA = a[this.sortKey.key]
          let valueB = b[this.sortKey.key]

          if (valueA === undefined || valueB === undefined) {
            return 0
          }

          if (this.sortOptions.some((option) => option.key === this.sortKey.key)) {
            return this.sortKey.order === 1 ? valueB - valueA : valueA - valueB
          }

          return 0
        })
      }

      if (this.filterOpenNow) {
        filtered = filtered.filter((restaurant) => this.isOpenNow(restaurant.opening_hours))
      }

      if (this.filterFavorites) {
        filtered = filtered.filter((restaurant) => restaurant.isFavorite)
      }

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

      if (this.selectedGenres.length > 0) {
        filtered = filtered.filter((restaurant) => {
          return this.selectedGenres.some((genre) => {
            return restaurant.genres.includes(genre)
          })
        })
      }

      if (this.selectedPriceRanges.length > 0) {
        filtered = filtered.filter((restaurant) => {
          return this.selectedPriceRanges.some((priceRange) => {
            return restaurant.price_range === priceRange
          })
        })
      }

      if (this.selectedRating) {
        filtered = filtered.filter((restaurant) => {
          return (
            Number(restaurant.rating.toFixed(1)) >= this.selectedRating &&
            Number(restaurant.rating.toFixed(1)) < this.selectedRating + 1
          )
        })
      }

      return filtered
    },
    restaurantsListPaginated() {
      if (this.loading) return this.perPage

      let paginated = this.restaurantsList

      return paginated.slice((this.currentPage - 1) * this.perPage, this.currentPage * this.perPage)
    },
  },
  methods: {
    async init() {
      this.sortOptions = optionsService.getSortOptions()
      this.sortKey = this.sortOptions[0]

      await this.fetchRestaurants()
      await this.initializeFavorites()
    },
    async fetchRestaurants() {
      let data

      try {
        data = await restaurantService.getRestaurants()
      } catch (err) {
        console.error(err)
        showToast('Error while fetching data', 'error')
      }
      this.restaurants = data.items
    },
    async initializeFavorites() {
      this.user = await authService.getCurrentUser()

      if (!this.user) {
        this.favoriteList = null
        this.restaurants.map((restaurant) => (restaurant.isFavorite = false))
        return
      }
      this.favoriteList = await favoriteService.getOrCreateCurrentFavoriteList(
        this.user.id,
        this.user.email,
      )
      if (!this.favoriteList) return

      this.restaurants = this.restaurants.map((restaurant) => {
        return {
          ...restaurant,
          isFavorite: this.favoriteList.restaurants.some(
            (partialRestaurant) => partialRestaurant.id === restaurant.id,
          ),
        }
      })
    },
    search(event) {
      this.searchTerm = event.target.value
      this.updateSuggestion()
      if (this.currentPage !== 1) router.push({ query: { page: 1 } })
    },
    updateSuggestion() {
      this.suggestion = ''
      if (!this.searchTerm) return

      const term = this.searchTerm.toLowerCase()
      const restaurant = this.restaurants.find((r) => r.name.toLowerCase().startsWith(term))

      if (restaurant) {
        this.suggestion = restaurant.name
      }
    },
    acceptSuggestion(event) {
      if (this.suggestion && this.searchTerm) {
        event.preventDefault()
        this.searchTerm = this.suggestion
        this.suggestion = ''
      }
    },
    toggleGenreFilter(genre) {
      const index = this.selectedGenres.indexOf(genre)
      index === -1 ? this.selectedGenres.push(genre) : this.selectedGenres.splice(index, 1)
      if (this.currentPage !== 1) router.push({ query: { page: 1 } })
    },
    togglePriceRangeFilter(priceRange) {
      const index = this.selectedPriceRanges.indexOf(priceRange)
      index === -1
        ? this.selectedPriceRanges.push(priceRange)
        : this.selectedPriceRanges.splice(index, 1)
      if (this.currentPage !== 1) router.push({ query: { page: 1 } })
    },
    clearFilters() {
      this.selectedPriceRanges = []
      this.selectedGenres = []
      this.selectedRating = 0
      this.filterOpenNow = false
      this.filterFavorites = false
    },
    goToRestaurant(restaurantId) {
      router.push(`/restaurant/${restaurantId}`)
    },
    async handleFavorite(restaurantId) {
      if (!restaurantId) return

      this.favoriteList = favoriteService.getOrCreateCurrentFavoriteList(
        this.user.id,
        this.user.email,
      )

      try {
        this.restaurants.map(async (restaurant) => {
          if (restaurant.id === restaurantId) {
            restaurant.isFavorite
              ? await favoriteService.deleteRestaurantFromFavoriteList(restaurantId)
              : await favoriteService.addRestaurantToFavoriteList(restaurantId)
            restaurant.isFavorite = !restaurant.isFavorite
          }
          return restaurant
        })
      } catch (err) {
        console.error('Could not add restaurant to favorites', err)
        showToast('Could not add restaurant to favorites', 'error')
      }
    },
    isOpenNow(openingHours) {
      const now = new Date()
      let currentDay = now.toLocaleString('en-US', { weekday: 'long' }).toLowerCase()
      const currentTime = now.getHours() * 60 + now.getMinutes()

      const openingDay = openingHours[currentDay]

      if (!openingDay) return false

      const [open, close] = openingDay.split('-')
      if (!open || !close) return false

      const openTime = this.parseTime(open)
      const closeTime = this.parseTime(close)

      return currentTime > openTime && currentTime < closeTime
    },
    parseTime(time) {
      const [hour, minute] = time.split(':').map(Number)
      return hour * 60 + minute
    },
    openVisitModal(restaurantId, event) {
      event.stopPropagation()
      this.selectedRestaurantForVisit = restaurantId
      this.isVisitModalOpen = true
    },
    closeVisitModal() {
      this.isVisitModalOpen = false
      this.selectedRestaurantForVisit = null
    },
    async handleVisitSubmit(visitData) {
      try {
        await visitsService.createVisit(this.user.id, this.selectedRestaurantForVisit, visitData)

        this.closeVisitModal()
      } catch (error) {
        showToast('Error creating visite', 'error')
        console.error('Error creating visit:', error)
      }
    },
  },
  beforeUnmount() {
    window.removeEventListener('auth-updated', this.initializeFavorites)
  },
}

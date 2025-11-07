import { router } from '@/router/index.js'
import RestaurantService from '@/services/restaurant.service.js'
import OptionService from '@/services/options.service.js'
import { normalizeString } from '@/util/string.util.js'
import Tag from '@/components/filters/tag.vue'
import Rating from '@/components/filters/rating.vue'
import FavoriteButton from '@/components/buttons/favorite-button.vue'
import FilterIcon from '@/assets/icons/filter.vue'
import CloseIcon from '@/assets/icons/close.vue'
import ToggleButton from '@/components/buttons/toggle-button.vue'
import VisitsService from '@/services/visits.service.js'
import VisitModal from '@/components/modals/visit-modal/visit-modal.vue'
import FavoritesService from '@/services/favorites.service.js'

const restaurantService = new RestaurantService()
const optionsService = new OptionService()
const visitsService = new VisitsService()
const favoriteService = new FavoritesService()

export default {
  name: 'Home',
  components: {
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
      favoriteList: [],
    }
  },
  mounted() {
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

      return filtered.slice((this.currentPage - 1) * this.perPage, this.currentPage * this.perPage)
    },
  },
  methods: {
    init() {
      this.sortOptions = optionsService.getSortOptions()
      this.sortKey = this.sortOptions[0]

      this.fetchRestaurants()
      this.initializeFavorites()
    },
    async fetchRestaurants() {
      let data

      try {
        data = await restaurantService.getRestaurants()
      } catch (err) {
        console.error(err)
      }
      this.restaurants = data.items
    },
    async initializeFavorites() {
      this.favoriteList = await favoriteService.getFavoriteList('63952a1a5dd5773ca2691539')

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
      if (this.currentPage !== 1) router.push({ query: { page: 1 } })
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
    },
    goToRestaurant(restaurantId) {
      router.push(`/restaurant/${restaurantId}`)
    },
    async handleFavorite(restaurantId) {
      if (!restaurantId) return

      this.restaurants.map(async (restaurant) => {
        if (restaurant.id === restaurantId) {
          restaurant.isFavorite = !restaurant.isFavorite
          restaurant.isFavorite
            ? await favoriteService.addRestaurantToFavorites(this.favoriteList.id, restaurantId)
            : await favoriteService.deleteRestaurantFromFavorites(
                this.favoriteList.id,
                restaurantId,
              )
        }
        return restaurant
      })
    },
    restaurantCity(restaurantAddress) {
      return restaurantAddress.split(',')[1]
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
        // TODO: Replace with actual user ID from auth service
        const userId = '69098b9b4dbbc5ce277f6004'

        await visitsService.createVisit(userId, this.selectedRestaurantForVisit, visitData)

        this.closeVisitModal()

        alert('Visite enregistrée avec succès!')
      } catch (error) {
        console.error('Error creating visit:', error)

        alert("Erreur lors de l'enregistrement de la visite")
      }
    },
  },
}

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

const restaurantService = new RestaurantService()
const optionsService = new OptionService()

export default {
  name: 'Home',
  components: {
    ToggleButton,
    FavoriteButton,
    Rating,
    Tag,
    FilterIcon,
    CloseIcon,
  },
  data() {
    return {
      sortOptions: [],
      sortKey: '',
      restaurants: [],
      user: null,
      searchTerm: '',
      filterOpenNow: false,
      selectedGenres: [],
      selectedPriceRanges: [],
      selectedRating: 0,
      hoverRating: 0,
      isFilterOpen: false,
      perPage: 21,
    }
  },
  mounted() {
    this.init()
  },
  computed: {
    loading() {
      // return true
      return this.restaurants.length === 0
    },
    currentPage() {
      const page = parseInt(this.$route.query.page)
      return page ? page : 1
    },
    totalPages() {
      if (!this.restaurants) return 1
      return Math.ceil(this.restaurants.length / this.perPage)
    },
    restaurantsQty() {
      return this.filtered ? this.restaurantsList.length : this.restaurants.length
    },
    filtered() {
      return (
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
    async init() {
      this.sortOptions = optionsService.getSortOptions()
      this.sortKey = this.sortOptions[0]

      await this.fetchRestaurants()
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
    initializeFavorites() {
      this.restaurants = this.restaurants.map((restaurant) => {
        return {
          ...restaurant,
          isFavorite: false,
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
    toggleIsFavorite(restaurantId) {
      if (!restaurantId) return false
      this.restaurants = this.restaurants.map((restaurant) => {
        if (restaurant.id === restaurantId)
          return {
            ...restaurant,
            isFavorite: !restaurant.isFavorite,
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
  },
}

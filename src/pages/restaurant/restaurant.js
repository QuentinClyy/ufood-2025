import RestaurantService from '@/services/restaurant.service.js'
import { translateDay } from '@/util/translate.util.js'
import Tag from '@/components/filters/tag.vue'
import Rating from '@/components/filters/rating.vue'
import FavoriteButton from '@/components/buttons/favorite-button.vue'
import ToggleButton from '@/components/buttons/toggle-button.vue'
import PinIconIcon from '@/assets/icons/pin.icon.vue'
import DirectionIconIcon from '@/assets/icons/direction.icon.vue'
import PhoneIconIcon from '@/assets/icons/phone.icon.vue'
import ClockIconIcon from '@/assets/icons/clock.icon.vue'
import BookIconIcon from '@/assets/icons/book.icon.vue'
import PriceIconIcon from '@/assets/icons/price.icon.vue'
import VisitsService from '@/services/visits.service.js'
import VisitModal from '@/components/modals/visit/visit.modal.vue'
import FavoritesService from '@/services/favorites.service.js'
import AuthService from '@/services/auth.service.js'
import { showToast } from '@/util/toast-manager.helper.js'
import UserService from '@/services/user.service.js'
import { getGravatarUrl } from '@/services/gravatar.service.js'
import { router } from '@/router/index.js'

const googleMapsApiKey = import.meta.env.VITE_APP_GOOGLE_MAPS_API_KEY

const restaurantService = new RestaurantService()
const visitsService = new VisitsService()
const favoritesService = new FavoritesService()
const authService = new AuthService()
const userService = new UserService()

export default {
  name: 'Restaurant',
  components: {
    FavoriteButton,
    Rating,
    Tag,
    ToggleButton,
    PinIcon: PinIconIcon,
    DirectionIcon: DirectionIconIcon,
    PhoneIcon: PhoneIconIcon,
    ClockIcon: ClockIconIcon,
    BookIcon: BookIconIcon,
    PriceIcon: PriceIconIcon,
    VisitModal,
  },

  data() {
    return {
      user: null,
      currentIndex: 0,
      showDirections: false,
      loading: true,
      isFavorite: false,
      favoriteLists: [],
      selectedListName: null,
      isVisitModalOpen: false,
      userLocation: {
        latitude: null,
        longitude: null,
      },
      restaurant: {},
      visits: [],
      visitCurrentPage: 0,
      totalVisitPages: 0,
      usersCache: new Map(),
    }
  },

  watch: {
    '$route.params.id': {
      async handler() {
        await this.init()
      },
      immediate: true,
    },
  },

  computed: {
    telHref() {
      return `tel:${this.restaurant.tel.replace(/[^0-9+]/g, '') || null}`
    },

    mapHref() {
      const dirUrl = `https://www.google.com/maps/dir/${this.userLocation.latitude},${this.userLocation.longitude}/${encodeURIComponent(this.restaurant.address)}/`
      const locUrl = `https://www.google.com/maps/place/${encodeURIComponent(this.restaurant.address)}/`
      return !this.userLocation.latitude || !this.userLocation.longitude ? locUrl : dirUrl
    },

    embedMapHref() {
      const baseUrl = 'https://www.google.com/maps/embed/v1/'
      const destination = encodeURIComponent(this.restaurant.address)
      const dirUrl = `${baseUrl}directions?key=${googleMapsApiKey}&origin=${this.userLocation.latitude},${this.userLocation.longitude}&destination=${destination}`
      const locUrl = `${baseUrl}place?key=${googleMapsApiKey}&q=${destination}`

      return this.showDirections && this.userLocation.latitude && this.userLocation.longitude
        ? dirUrl
        : locUrl
    },

    currentPhoto() {
      const arr = this.loading ? [] : this.restaurant.pictures
      if (!arr.length) return ''
      return arr[this.currentIndex % arr.length]
    },

    photoCount() {
      return this.loading ? 0 : this.restaurant.pictures.length
    },
  },

  methods: {
    translateDay,

    async init() {
      this.loading = true
      this.initUserLocation()
      this.user = await authService.getCurrentUser()

      await this.fetchRestaurant()
      this.loading = false
    },

    async fetchRestaurant() {
      const id = this.$route.params.id

      const restaurantData = await restaurantService.getRestaurantById(id)
      if (restaurantData) {
        this.restaurant = restaurantData
        this.isFavorite = favoritesService.isInCurrentFavoriteList(id)
        this.selectedListName = favoritesService.getCurrentFavoriteListName()
      }

      await this.processVisits()
    },

    async processVisits() {
      const visitData = await visitsService.getVisitsByRestaurantId(
        this.restaurant.id,
        this.visitCurrentPage,
      )
      if (!visitData) {
        return
      }

      const visits = visitData.items
      this.totalVisitPages = Math.floor(visitData.total / 10)

      const visitPromises = visits.map(async (visit) => {
        const userId = visit.user_id

        if (userId === 'undefined' || userId === 'null') return visit //Why do i need to do that, shitty api

        if (!this.usersCache.has(userId)) {
          const userPromise = userService.getPartialUserById(visit.user_id)
          this.usersCache.set(userId, userPromise)
        }

        const user = await this.usersCache.get(userId)

        if (!user) return visit

        if (visit.rating < 0) visit.rating = 0
        if (visit.rating > 5) visit.rating = 5

        return {
          ...visit,
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
          },
        }
      })

      this.visits = await Promise.all(visitPromises)
    },

    async handleFavorite() {
      try {
        this.isFavorite
          ? await favoritesService.deleteRestaurantFromFavoriteList(this.restaurant.id)
          : await favoritesService.addRestaurantToFavoriteList(this.restaurant.id)
        this.isFavorite = !this.isFavorite
      } catch (error) {
        console.error('Could not add restaurant to favorites', error)
        showToast('Could not add restaurant to favorites', 'error')
      }
    },

    parseOpeningHours(hours) {
      const [open, close] = hours.split('-')
      return `${open} - ${close}`
    },

    initUserLocation() {
      navigator.geolocation.getCurrentPosition((position) => {
        this.userLocation.latitude = position.coords.latitude
        this.userLocation.longitude = position.coords.longitude
      })
    },

    nextPhoto() {
      if (!this.photoCount) return
      this.currentIndex = (this.currentIndex + 1) % this.photoCount
    },
    prevPhoto() {
      if (!this.photoCount) return
      this.currentIndex = (this.currentIndex - 1 + this.photoCount) % this.photoCount
    },
    goTo(i) {
      if (i >= 0 && i < this.photoCount) this.currentIndex = i
    },
    onKey(e) {
      if (e.key === 'ArrowRight') this.nextPhoto()
      else if (e.key === 'ArrowLeft') this.prevPhoto()
    },
    openVisitModal() {
      this.isVisitModalOpen = true
    },
    closeVisitModal() {
      this.isVisitModalOpen = false
    },

    async handleVisitSubmit(visitData) {
      try {
        const restaurantId = this.$route.params.id

        await visitsService.createVisit(this.user.id, restaurantId, visitData)
        this.closeVisitModal()
      } catch (error) {
        showToast('Error creating visit', 'error')
        console.error('Error creating visit:', error)
      }
    },

    gravatarUrl(userEmail) {
      return getGravatarUrl(userEmail, 100)
    },

    goToUser(userId) {
      router.push(`/user/${userId}`)
    },

    async handleNextVisit() {
      if (this.visitCurrentPage >= this.totalVisitPages) return
      this.visitCurrentPage++
      await this.processVisits()
    },

    async handlePrevVisit() {
      if (this.visitCurrentPage <= 0) return
      this.visitCurrentPage--
      await this.processVisits()
    },
  },

  async mounted() {
    window.addEventListener('keydown', this.onKey)
    window.addEventListener('auth-updated', this.init)
    await this.init()
  },

  beforeUnmount() {
    window.removeEventListener('keydown', this.onKey)
    window.removeEventListener('auth-updated', this.init)
  },
}

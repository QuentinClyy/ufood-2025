import RestaurantService from '@/services/restaurant.service.js'
import { translateDay } from '@/util/translate.util.js'
import Tag from '@/components/filters/tag.vue'
import Rating from '@/components/filters/rating.vue'
import FavoriteButton from '@/components/buttons/favorite-button.vue'
import ToggleButton from '@/components/buttons/toggle-button.vue'
import PinIcon from '@/assets/icons/pin.vue'
import DirectionIcon from '@/assets/icons/direction.vue'
import PhoneIcon from '@/assets/icons/phone.vue'
import ClockIcon from '@/assets/icons/clock.vue'
import BookIcon from '@/assets/icons/book.vue'
import PriceIcon from '@/assets/icons/price.vue'
import VisitsService from '@/services/visits.service.js'
import VisitModal from '@/components/modals/visit-modal/visit-modal.vue'
import FavoritesService from '@/services/favorites.service.js'

const googleMapsApiKey = import.meta.env.VITE_APP_GOOGLE_MAPS_API_KEY
const restaurantService = new RestaurantService()
const visitsService = new VisitsService()
const favoriteService = new FavoritesService()

export default {
  name: 'Restaurant',
  components: {
    FavoriteButton,
    Rating,
    Tag,
    ToggleButton,
    PinIcon,
    DirectionIcon,
    PhoneIcon,
    ClockIcon,
    BookIcon,
    PriceIcon,
    VisitModal,
  },
  data() {
    return {
      currentIndex: 0,
      showDirections: false,
      isFavorite: false,
      favoriteListId: '',
      isVisitModalOpen: false,
      userLocation: {
        latitude: null,
        longitude: null,
      },
      restaurant: {},
    }
  },
  watch: {
    '$route.params.id': {
      handler() {
        this.fetchRestaurant()
      },
      immediate: false,
    },
  },
  computed: {
    loading() {
      return Object.keys(this.restaurant).length === 0
    },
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
    init() {
      window.addEventListener('keydown', this.onKey)
      this.initUserLocation()

      this.fetchRestaurant()
      this.initializeFavorite()
    },
    translateDay,
    async fetchRestaurant() {
      const id = this.$route.params.id

      const data = await restaurantService.getRestaurantById(id)
      if (data) {
        this.restaurant = data
      }
    },
    toggleDirections() {
      this.showDirections = !this.showDirections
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
    async initializeFavorite() {
      const favoriteList = await favoriteService.getFavoriteList('63952a1a5dd5773ca2691539')
      this.favoriteListId = favoriteList.id

      if (favoriteList.restaurants.some((restaurant) => restaurant.id === this.restaurant.id))
        this.isFavorite = true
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
    async handleFavorite() {
      this.isFavorite = !this.isFavorite
      this.isFavorite
        ? await favoriteService.addRestaurantToFavorites(this.favoriteListId, this.restaurant.id)
        : await favoriteService.deleteRestaurantFromFavorites(
            this.favoriteListId,
            this.restaurant.id,
          )
    },
    async handleVisitSubmit(visitData) {
      try {
        // TODO: Replace with actual user ID from auth service
        const userId = '69098b9b4dbbc5ce277f6004'
        const restaurantId = this.$route.params.id

        await visitsService.createVisit(userId, restaurantId, visitData)

        // Close modal and show success feedback
        this.closeVisitModal()

        alert('Visite enregistrée avec succès!')
      } catch (error) {
        console.error('Error creating visit:', error)

        alert("Erreur lors de l'enregistrement de la visite")
      }
    },
  },
  mounted() {
    this.init()
  },
  beforeUnmount() {
    window.removeEventListener('keydown', this.onKey)
  },
}

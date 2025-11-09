import VisitsService from '@/services/visits.service.js'
import RestaurantService from '@/services/restaurant.service.js'
import { router } from '@/router/index.js'
import UserService from '@/services/user.service.js'
import Rating from '@/components/filters/rating.vue'
import VisitModal from '@/components/modals/visit-modal/visit-modal.vue'
import ExpandButton from '@/components/buttons/expand-button.vue'
import FavoriteButton from '@/components/buttons/favorite-button.vue'
import FavoritesService from '@/services/favorites.service.js'

const userService = new UserService()
const visitService = new VisitsService()
const restaurantService = new RestaurantService()
const favoritesService = new FavoritesService()

export default {
  name: 'UserProfile',
  components: { FavoriteButton, ExpandButton, VisitModal, Rating },
  data() {
    return {
      user: {},
      loading: true,
      isVisitModalOpen: false,
      selectedVisit: null,
      visitsExpanded: true,
      favoriteLists: [],
      expandedLists: {},
      editingListId: null,
      editingListName: '',
      newListName: '',
    }
  },

  methods: {
    async init() {
      try {
        await this.fetchData()
        await this.loadFavoritesLists()
      } catch (e) {
        console.error('Error during user init: ', e)
      } finally {
        this.loading = false
      }
    },

    async fetchData() {
      try {
        //const url = window.location.href
        //const id = url.split('/').pop()
        const userId = favoritesService.getCurrentUserId()
        this.user = await userService.getUserById(userId)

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
      if (!restaurantId) return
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

    async loadFavoritesLists() {
      const { lists } = await favoritesService.getAllLists()
      this.favoriteLists = lists

      this.expandedLists = {}
      lists.forEach((l) => {
        this.expandedLists[l.id] = true
      })
    },

    toggleList(listId) {
      this.expandedLists[listId] = !this.expandedLists[listId]
    },

    startRenameList(list) {
      this.editingListId = list.id
      this.editingListName = list.name
    },

    async saveRenameList(list) {
      if (!this.editingListId) return

      const newName = this.editingListName.trim() || list.name
      const updatedLists = await favoritesService.renameList(this.editingListId, newName)

      this.favoriteLists = updatedLists
      this.editingListId = null
      this.editingListName = ''
    },

    async createList() {
      const name = this.newListName.trim()
      if (!name) return

      const newList = await favoritesService.createList(name)
      this.favoriteLists.push(newList)
      this.expandedLists[newList.id] = true
      this.newListName = ''
    },

    async deleteList(list) {
      const updated = await favoritesService.deleteList(list.id)
      this.favoriteLists = updated

      const newExpanded = {}
      this.favoriteLists.forEach((l) => {
        newExpanded[l.id] = this.expandedLists[l.id] ?? true
      })
      this.expandedLists = newExpanded
    },

    async removeFavorite(list, restaurantId) {
      const updatedList = await favoritesService.removeRestaurantFromList(list.id, restaurantId)
      this.favoriteLists = this.favoriteLists.map((l) => (l.id === list.id ? updatedList : l))
    },

    startEditFavoritesTitle() {
      this.favoritesTitleDraft = this.favoritesTitle
      this.editingFavoritesTitle = true
    },

    async saveFavoritesTitle() {
      const name = (this.favoritesTitleDraft || '').trim() || 'Restaurants favoris'
      const updated = await favoritesService.updateFavoriteList({
        id: favoritesService.getCurrentUserId(),
        name,
        restaurants: this.favorites,
      })

      this.favoritesTitle = updated.name
      this.editingFavoritesTitle = false
    },
  },

  mounted() {
    this.init()
  },
}

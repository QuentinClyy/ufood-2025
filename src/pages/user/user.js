import VisitsService from '@/services/visits.service.js'
import RestaurantService from '@/services/restaurant.service.js'
import { router } from '@/router/index.js'
import UserService from '@/services/user.service.js'
import Rating from '@/components/filters/rating.vue'
import VisitModal from '@/components/modals/visit/visit.modal.vue'
import ExpandButton from '@/components/buttons/expand-button.vue'
import FavoriteButton from '@/components/buttons/favorite-button.vue'
import FavoritesService from '@/services/favorites.service.js'
import UserListModal from '@/components/modals/user-list/user-list.modal.vue'
import AuthService from '@/services/auth.service.js'
import { showToast } from '@/util/toast-manager.helper.js'
import { getGravatarUrl } from '@/services/gravatar.service.js'

const userService = new UserService()
const visitService = new VisitsService()
const restaurantService = new RestaurantService()
const favoritesService = new FavoritesService()
const authService = new AuthService()

export default {
  components: { UserListModal, FavoriteButton, ExpandButton, VisitModal, Rating },
  data() {
    return {
      user: null,
      loading: true,
      isVisitModalOpen: false,
      isFollowingModalOpen: false,
      isFollowersModalOpen: false,
      isFollowing: false,
      isCurrentUser: false,
      isAuthenticated: false,
      userList: [],
      userListTitle: '',
      selectedVisit: null,
      visitsExpanded: true,
      visitCurrentPage: 0,
      totalVisitPages: 0,
      restaurantsCache: new Map(),
      favoriteLists: [],
      expandedLists: {},
      selectedFavoriteListId: null,
      editingListId: null,
      editingListName: '',
      newListName: '',
    }
  },
  watch: {
    selectedFavoriteListId: {
      handler() {},
      deep: true,
    },
    '$route.params.id': {
      async handler() {
        const currentUser = await authService.getCurrentUser()
        if (currentUser && currentUser.id === this.$route.params.id) {
          await router.push(`/user/me`)
        } else {
          await this.init()
        }
      },
      immediate: true,
    },
  },
  computed: {
    gravatarUrl() {
      return getGravatarUrl(this.user.email, 100)
    },
  },
  methods: {
    async init() {
      try {
        this.loading = true
        this.isAuthenticated = await authService.isAuthenticated()
        await this.fetchData()
      } catch (e) {
        showToast('Error during user init', 'error')
        console.error('Error during user init: ', e)
      }
    },

    async fetchData() {
      try {
        this.loading = true
        const url = window.location.href
        const userId = url.split('/').pop()
        const currentUser = await authService.getCurrentUser()

        this.isCurrentUser = userId === 'me'

        if (!currentUser) {
          this.user = null
          this.loading = false
          return
        }

        this.user = this.isCurrentUser
          ? await userService.getUserById(currentUser.id)
          : await userService.getUserById(userId)

        if (!this.user) {
          this.loading = false
          return
        }

        this.isFollowing = this.isCurrentUser
          ? false
          : await userService.isFollowingUserById(this.user.id)

        const visitResponse = await visitService.getVisitsByUserId(this.user.id)
        this.totalVisitPages = Math.floor(visitResponse.total / 10)
        this.user.visits = await this.processVisits(visitResponse.items)

        await this.loadFavoritesLists()
        this.loading = false
      } catch (error) {
        showToast('Error fetching data', 'error')
        console.error('Error fetching user data or restaurants:', error)
      }
    },

    async processVisits(visits) {
      const visitPromises = visits.map(async (visit) => {
        const restaurantId = visit.restaurant_id

        if (!this.restaurantsCache.has(restaurantId)) {
          const restaurantPromise = restaurantService.getRestaurantById(restaurantId)
          this.restaurantsCache.set(restaurantId, restaurantPromise)
        }

        const restaurant = await this.restaurantsCache.get(restaurantId)

        if (visit.rating < 0) visit.rating = 0
        if (visit.rating > 5) visit.rating = 5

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

    openFollowingModal(event) {
      event.stopPropagation()
      this.isFollowingModalOpen = true
      this.userList = this.user.following
      this.userListTitle = 'Abonnements'
    },

    openFollowersModal(event) {
      event.stopPropagation()
      this.isFollowersModalOpen = true
      this.userList = this.user.followers
      this.userListTitle = 'Abonnés'
    },

    closeUserListModal() {
      this.isFollowersModalOpen = false
      this.isFollowingModalOpen = false
      this.userList = []
      this.userListTitle = ''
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
      const defaultList = await favoritesService.getOrCreateCurrentFavoriteList(
        this.user.id,
        this.user.email,
      )
      if (this.isCurrentUser) this.selectedFavoriteListId = defaultList.id
      const lists = await favoritesService.getFavoriteListsByUserId(this.user.id)

      if (!lists) {
        this.favoriteLists = [defaultList]
        return
      }

      const favoritesPromises = lists.map(async (favoriteList) => {
        favoriteList.restaurants = await Promise.all(
          favoriteList.restaurants.map(async (restaurant) => {
            if (!this.restaurantsCache.has(restaurant.id)) {
              const restaurantPromise = restaurantService.getRestaurantById(restaurant.id)
              this.restaurantsCache.set(restaurant.id, restaurantPromise)
            }

            return await this.restaurantsCache.get(restaurant.id)
          }),
        )
        return favoriteList
      })

      this.favoriteLists = await Promise.all(favoritesPromises)

      this.expandedLists = {}
      lists.forEach((l) => {
        this.expandedLists[l.id] = true
      })
    },

    toggleList(listId) {
      this.expandedLists[listId] = !this.expandedLists[listId]
    },

    startRenameList(list) {
      if (this.isCurrentUser) {
        this.editingListId = list.id
        this.editingListName = list.name
      }
    },

    cancelRenameList() {
      this.editingListId = null
      this.editingListName = ''
    },

    async saveRenameList() {
      if (!this.editingListId) return

      const newName = this.editingListName.trim()

      try {
        await favoritesService.updateFavoriteListById(this.editingListId, newName)
      } catch (error) {
        console.error('Could not rename list', error)
        showToast('Could not rename list', 'error')
        return
      }

      this.favoriteLists = this.favoriteLists.map((l) =>
        l.id === this.editingListId ? { ...l, name: newName } : l,
      )
      this.editingListId = null
      this.editingListName = ''
    },

    async createList() {
      const name = this.newListName.trim()
      if (!name) return

      let newList

      try {
        newList = await favoritesService.createFavoriteList(this.user.email, name, [])
      } catch (error) {
        console.error('Could not create list', error)
        showToast('Error creating list', 'error')
        return
      }

      this.favoriteLists.push(newList)
      this.expandedLists[newList.id] = true
      this.newListName = ''
    },

    async deleteList(list) {
      if (list.id === this.selectedFavoriteListId) {
        const newSelectedFavoriteList = this.favoriteLists[0] || null
        this.selectedFavoriteListId = newSelectedFavoriteList.id
        favoritesService.setCurrentFavoriteList(newSelectedFavoriteList)
      }

      try {
        await favoritesService.deleteFavoriteListById(list.id)
      } catch (error) {
        console.error('Could not delete this list', error)
        showToast('Error deleting this list', 'error')
        return
      }

      this.favoriteLists = this.favoriteLists.filter((l) => l.id !== list.id)

      const newExpanded = {}
      this.favoriteLists.forEach((l) => {
        newExpanded[l.id] = this.expandedLists[l.id] ?? true
      })
      this.expandedLists = newExpanded
    },

    async removeFavorite(list, restaurantId) {
      try {
        await favoritesService.deleteRestaurantFromFavoriteList(restaurantId, list.id)
      } catch (error) {
        console.error('Could not delete restaurant from this list', error)
        showToast('Could not delete restaurant from this list', 'error')
        return
      }

      this.favoriteLists = this.favoriteLists.map((l) => {
        if (l.id === list.id) {
          return {
            ...l,
            restaurants: l.restaurants.filter((r) => r.id !== restaurantId),
          }
        }
        return l
      })
    },
    selectFavoriteList(list) {
      this.selectedFavoriteListId = list.id
      favoritesService.setCurrentFavoriteList(list)
    },
    async handleFollow() {
      try {
        const currentUser = await authService.getCurrentUser()

        if (this.isFollowing) {
          await userService.unfollowUserById(this.user.id)
          this.user.followers = this.user.followers.filter((f) => f.id !== currentUser.id)
        } else {
          await userService.followUserById(this.user.id)
          this.user.followers.push(currentUser)
        }

        this.isFollowing = !this.isFollowing
        showToast(
          `${this.isFollowing ? 'Followed' : 'Unfollowed'} this user successfully`,
          'success',
        )
      } catch (error) {
        showToast(
          `Error while trying to ${this.isFollowing ? 'unfollow' : 'follow'} this user`,
          'error',
        )
        console.error(error)
      }
    },
    async handleNextVisit() {
      if (this.visitCurrentPage >= this.totalVisitPages) return
      this.visitCurrentPage++
      const visitData = await visitService.getVisitsByUserId(this.user.id, this.visitCurrentPage)
      this.totalVisitPages = Math.floor(visitData.total / 10)
      this.user.visits = await this.processVisits(visitData.items)
    },
    async handlePrevVisit() {
      if (this.visitCurrentPage === 0) return
      this.visitCurrentPage--
      const visitData = await visitService.getVisitsByUserId(this.user.id, this.visitCurrentPage)
      this.totalVisitPages = Math.floor(visitData.total / 10)
      this.user.visits = await this.processVisits(visitData.items)
    },
  },
  mounted() {
    window.addEventListener('auth-updated', this.init)
    this.init()
  },
  beforeUnmount() {
    window.removeEventListener('auth-updated', this.init)
  },
}

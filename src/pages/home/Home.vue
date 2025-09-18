<template>
  <!-- Page background -->
  <div class="min-h-screen bg-gray-100 dark:bg-zinc-900">
    <div class="mx-auto max-w-none px-4 sm:px-6 lg:px-16 xl:px-24 2xl:px-32 py-10">
      <!-- Main layout grid -->
      <div class="grid grid-cols-1 gap-8 lg:grid-cols-5">
        <!-- Search bar -->
        <div class="lg:col-span-5 flex items-center justify-between space-x-2">
          <button
            class="p-2 rounded-lg text-zinc-600 dark:text-zinc-400 hover:bg-gray-200 dark:hover:bg-zinc-700"
            @click="isFilterOpen = !isFilterOpen"
          >
            <svg
              v-if="!isFilterOpen"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="w-6 h-6 fill-none"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="m14.08,14.93c0-1.25,0-1.87.28-2.4.2-.38.52-.66,
                1.07-1.04.22-.15.47-.32.77-.52l3.6-2.4c.26-.17.39-.26.46-.39.07-.13.07-.29.07-.6v-2.34c0-.56,
                0-.84-.17-1.02-.17-.17-.45-.17-1.02-.17h-7.73s1.2,0,1.2,0h-7.73c-.56,
                0-.84,0-1.02.17-.17.17-.17.45-.17,1.02v2.34c0,.31,0,.47.07.6.07.13.2.22.46.39l3.6,
                2.4c1.04.69,1.56,1.04,1.84,1.56.28.53.28,1.15.28,2.4v5.78l4.16-2.08v-3.7c0-1.25,
                0-1.87.28-2.4.16-.3.39-.54.76-.81"
              />
            </svg>
            <svg
              v-else
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="w-6 h-6"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <input
            placeholder="Search..."
            class="w-full rounded-2xl bg-gradient-to-r dark:from-gray-700 dark:to-gray-700 px-5 py-3 text-sm font-semibold dark:text-white shadow-sm from-white to-zinc-100 text-gray-900"
            @input="search($event)"
          />
        </div>
        <aside
          v-if="isFilterOpen"
          class="lg:col-span-1 relative rounded-3xl bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-800 shadow-sm p-6"
        >
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-bold text-zinc-900 dark:text-white">Filters</h2>
            <button
              class="p-2 rounded-lg text-zinc-600 dark:text-zinc-400 hover:bg-gray-200 dark:hover:bg-zinc-700"
              @click="clearFilters()"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="w-6 h-6">
                <path
                  class="fill-zinc-600 dark:fill-zinc-400"
                  d="m19.73,7.24s0,0,0,0c0,.06,0,.12,0,.17,0,.04,0,.08,0,.08-.03.03-.16.12-.28.2l-.5.33-3.1,
                  2.06c-.3.2-.56.37-.75.51-.42.26-.94.65-1.27,1.27-.35.66-.35,1.37-.35,
                  2.68v3.33l-1.58.79h0l-1.4.7v-2.92s-1.19,1.19-1.19,1.19v2.69c0,.21.11.4.28.51.1.06.2.09.31.09.09,0,
                  .18-.02.27-.06l4.16-2.08c.2-.1.33-.31.33-.53v-3.7c0-1.15,
                  0-1.72.21-2.12.15-.29.41-.54.87-.83.21-.15.46-.32.75-.51l3.6-2.4s.05-.03.07-.05h0c.25-.17.45-.31.58-.55.14-.26.14-.52.14-.88v-1.15l-1.19,1.19Z"
                />
                <path
                  class="fill-zinc-600 dark:fill-zinc-400"
                  d="m3.88,8.68l3.6,2.4c.75.5,1.17.79,1.42,
                  1.06l.84-.84c-.36-.38-.86-.72-1.6-1.21l-3.6-2.4c-.12-.08-.25-.17-.25-.15-.01-.04-.01-.2-.01-.34v-2.34c0-.22,
                  0-.46.02-.58.12-.02.36-.02.58-.02h11.9l1.19-1.19H4.87c-.65,0-1.09,0-1.44.35-.35.35-.35.78-.35,1.44v2.34c0,
                  .36,0,.62.14.88.14.26.35.4.65.6Z"
                />
                <line
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.5"
                  stroke="currentColor"
                  x1="2.62"
                  y1="21.38"
                  x2="21.38"
                  y2="2.62"
                />
              </svg>
            </button>
          </div>
          <div class="mt-4 mb-6">
            <h3 class="font-semibold text-zinc-800 dark:text-zinc-200">Rating</h3>
            <div class="mt-2 flex items-start -space-x-0.5">
              <button
                v-for="index in 5"
                :key="index"
                class="px-1 font-bold transition-colors duration-200 cursor-pointer"
                :class="{
                  'text-yellow-500': index <= (hoverRating > 0 ? hoverRating : selectedRating),
                  'text-gray-600 hover:text-yellow-500 ':
                    index > (hoverRating > 0 ? hoverRating : selectedRating),
                }"
                @click="selectedRating = index"
                @mouseenter="hoverRating = index"
                @mouseleave="hoverRating = 0"
              >
                ★
              </button>
            </div>
          </div>
          <div class="mt-4 mb-6">
            <h3 class="font-semibold text-zinc-800 dark:text-zinc-200">Price Range</h3>
            <div class="mt-2 flex flex-wrap gap-2">
              <button
                v-for="priceRange in uniquePriceRange"
                :key="priceRange"
                class="flex-grow rounded-full px-3 py-1 text-xs font-medium transition-colors duration-200 cursor-pointer"
                :class="{
                  'bg-emerald-500/50 text-white hover:bg-emerald-500/30':
                    selectedPriceRanges.includes(priceRange),
                  'bg-emerald-500/20 text-emerald-700 hover:bg-emerald-500/30 dark:text-emerald-300':
                    !selectedPriceRanges.includes(priceRange),
                }"
                @click="togglePriceRangeFilter(priceRange)"
              >
                {{ '$'.repeat(priceRange) }}
              </button>
            </div>
            <div>
              <h3 class="font-semibold text-zinc-800 dark:text-zinc-200">Genres</h3>
              <div class="mt-2 flex flex-wrap gap-2">
                <button
                  v-for="genre in uniqueGenres"
                  :key="genre"
                  class="flex-grow rounded-full px-3 py-1 text-xs font-medium transition-colors duration-200 cursor-pointer"
                  :class="{
                    'bg-rose-500/50 text-white hover:bg-rose-500/30':
                      selectedGenres.includes(genre),
                    'bg-rose-500/20 text-rose-700 hover:bg-rose-500/30 dark:text-rose-300':
                      !selectedGenres.includes(genre),
                  }"
                  @click="toggleGenreFilter(genre)"
                >
                  {{ genre.charAt(0).toUpperCase() + genre.slice(1) }}
                </button>
              </div>
            </div>
          </div>
        </aside>
        <section
          :class="isFilterOpen ? 'lg:col-span-4' : 'lg:col-span-5'"
          class="relative overflow-hidden rounded-3xl from-rose-50 via-white to-amber-50 dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-800 shadow-sm"
        >
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div
              v-for="restaurant in restaurantsList"
              :key="restaurant.id"
              class="relative rounded-xl border border-gray-200/60 bg-white/60 p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800"
            >
              <div
                class="aspect-[3/2] lg:aspect-[2/1] bg-gray-100 dark:bg-zinc-800 select-none relative overflow-hidden rounded-2xl ring-1 ring-gray-200 dark:ring-zinc-700"
              >
                <img :src="restaurant.pictures[0]" :alt="restaurant.name" />
              </div>
              <div class="flex items-center justify-between space-x-2 mt-2">
                <div class="flex items-center justify-start space-x-2">
                  <h2
                    class="text-lg font-semibold text-zinc-900 dark:text-white hover:underline cursor-pointer"
                    @click="goToRestaurant(restaurant.id)"
                  >
                    {{ restaurant.name }}
                  </h2>
                  <button
                    type="button"
                    class="cursor-pointer inline-flex items-center justify-center w-7 h-7 rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:bg-gray-50 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:hover:bg-zinc-700"
                    @click="toggleIsFavorite(restaurant.id)"
                    :aria-pressed="restaurant.isFavorite"
                    aria-label="Toggle favorite"
                  >
                    <svg
                      v-if="!restaurant.isFavorite"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      class="w-5 h-5 fill-none stroke-rose-500 dark:stroke-rose-400 transition-colors duration-200"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M4.318 6.318a4.5 4.5 0 0 1 6.364 0L12 7.636l1.318-1.318a4.5
                           4.5 0 0 1 6.364 6.364L12 21.364l-7.682-7.682a4.5
                           4.5 0 0 1 0-6.364z"
                      />
                    </svg>

                    <!-- filled heart -->
                    <svg
                      v-else
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      class="w-5 h-5 fill-rose-500 dark:fill-rose-400 transition-colors duration-200"
                    >
                      <path
                        d="M4.318 6.318a4.5 4.5 0 0 1 6.364 0L12 7.636l1.318-1.318a4.5
                               4.5 0 0 1 6.364 6.364L12 21.364l-7.682-7.682a4.5
                               4.5 0 0 1 0-6.364z"
                      />
                    </svg>
                  </button>
                </div>
                <span
                  v-if="isOpenNow(restaurant.opening_hours)"
                  class="relative flex justify-center items-center h-4 w-4"
                >
                  <span
                    class="absolute inline-flex h-full w-full animate-pulse rounded-full bg-emerald-300/80 dark:bg-emerald-500/50"
                  ></span>
                  <span
                    class="relative inline-flex h-2 w-2 rounded-full bg-emerald-500/50 dark:bg-emerald-300/80"
                  ></span>
                </span>
              </div>
              <div class="flex items-center justify-between">
                <p class="text-sm text-gray-500 dark:text-gray-300">
                  {{ restaurantCity(restaurant.address) }}
                </p>
                <div class="flex items-center justify-end">
                  <span
                    v-for="genre in restaurant.genres"
                    :key="genre"
                    class="ml-2 inline-flex items-center gap-1 rounded-full select-none bg-rose-500/20 px-2 py-0.5 text-xs font-medium text-rose-700 ring-1 ring-rose-500/20 dark:text-rose-300"
                  >
                    {{ genre.charAt(0).toUpperCase() + genre.slice(1) }}
                  </span>
                </div>
              </div>
              <div class="flex items-center justify-between">
                <div class="flex items-center -space-x-0.5">
                  <span
                    v-for="i in Math.round(restaurant.rating)"
                    :key="i"
                    class="text-yellow-500 px-1 font-bold select-none"
                    >★</span
                  >
                  <span
                    v-for="i in 5 - Math.round(restaurant.rating)"
                    :key="i"
                    class="text-gray-600 px-1 font-bold select-none"
                    >★</span
                  >
                  <span class="px-2 dark:text-white"> {{ restaurant.rating.toFixed(1) }}/5 </span>
                </div>
                <div class="flex items-center justify-end">
                  <span
                    class="ml-2 inline-flex items-center gap-1 rounded-full select-none bg-emerald-500/20 px-2 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-emerald-500/20 dark:text-emerald-300"
                  >
                    {{ '$'.repeat(restaurant.price_range) }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<style></style>
<script>
import { router } from '@/router/index.js'
import { isValidFloatingPointNumber } from 'jsdom/lib/jsdom/living/helpers/strings.js'
import RestaurantService from '@/services/restaurant.service.js'
import { normalizeString } from '@/util/string.util.js'

const restaurantService = new RestaurantService()

export default {
  name: 'Home',
  data() {
    return {
      sortOrder: 1,
      sortKey: '',
      restaurants: [],
      user: null,
      searchTerm: '',
      selectedGenres: [],
      selectedPriceRanges: [],
      selectedRating: null,
      hoverRating: 0,
      isFilterOpen: false,
    }
  },
  mounted() {
    this.fetchRestaurants()
  },
  computed: {
    uniqueGenres() {
      const allGenres = this.restaurants.flatMap((restaurant) => restaurant.genres)
      return [...new Set(allGenres)]
    },
    uniquePriceRange() {
      const allPriceRanges = this.restaurants.flatMap((restaurant) => restaurant.price_range)
      return [...new Set(allPriceRanges)]
    },
    restaurantsList() {
      let filtered = this.restaurants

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
            restaurant.rating >= this.selectedRating && restaurant.rating <= this.selectedRating + 1
          )
        })
      }

      if (this.sortKey) {
        filtered.sort((a, b) => {
          let valueA = a[this.sortKey]
          let valueB = b[this.sortKey]

          if (valueA === undefined || valueB === undefined) {
            return 0
          }

          if (!isValidFloatingPointNumber(valueA) || !isValidFloatingPointNumber(valueB)) {
            valueA = Number(valueA.replace(/[^0-9]/g, ''))
            valueB = Number(valueB.replace(/[^0-9]/g, ''))
          }

          if (valueA > valueB) {
            return this.sortOrder === 1 ? 1 : -1
          }
          if (valueA < valueB) {
            return this.sortOrder === 1 ? -1 : 1
          }
          return 0
        })
      }

      return filtered
    },
  },
  methods: {
    async fetchRestaurants() {
      const data = await restaurantService.getRestaurants()
      this.restaurants = data.items
      this.initializeFavorites()
    },
    initializeFavorites() {
      this.restaurants = this.restaurants.map((restaurant) => {
        return {
          ...restaurant,
          isFavorite: false,
        }
      })
    },
    sort(key) {
      this.sortOrder *= -1
      this.sortKey = key
    },
    search(event) {
      this.searchTerm = event.target.value
    },
    toggleGenreFilter(genre) {
      const index = this.selectedGenres.indexOf(genre)
      index === -1 ? this.selectedGenres.push(genre) : this.selectedGenres.splice(index, 1)
    },
    togglePriceRangeFilter(priceRange) {
      const index = this.selectedPriceRanges.indexOf(priceRange)
      index === -1
        ? this.selectedPriceRanges.push(priceRange)
        : this.selectedPriceRanges.splice(index, 1)
    },
    clearFilters() {
      this.selectedPriceRanges = []
      this.selectedGenres = []
      this.selectedRating = null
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
</script>

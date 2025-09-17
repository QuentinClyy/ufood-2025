<template>
  <!-- Page background -->
  <div class="min-h-screen bg-gray-100 dark:bg-zinc-900">
    <div class="mx-auto max-w-none px-4 sm:px-6 lg:px-16 xl:px-24 2xl:px-32 py-10">
      <!-- Main layout grid -->
      <div class="grid grid-cols-1 gap-8 lg:grid-cols-6">
        <!-- Search bar -->
        <div class="lg:col-span-6">
          <input
            placeholder="Search..."
            class="w-full rounded-2xl bg-gradient-to-r dark:from-gray-700 dark:to-gray-700 px-5 py-3 text-sm font-semibold dark:text-white shadow-sm from-white to-zinc-100 text-gray-900"
            @input="search($event)"
          />
        </div>
        <!-- Restaurant List -->
        <section
          class="lg:col-span-6 relative overflow-x-scroll border border-gray-200/60 bg-gradient-to-br from-rose-50 via-white to-amber-50 dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-800 shadow-sm"
        >
          <table class="border-t border-gray-200 text-center table-auto w-full">
            <thead>
              <tr
                class="border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-800 shadow-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
              >
                <th class="px-4 py-2 select-none">Nom</th>
                <th class="px-4 py-2 select-none">Adresse</th>
                <th class="px-4 py-2 select-none">Téléphone</th>
                <th class="px-4 py-2 cursor-pointer select-none" @click="sort('rating')">
                  Évaluation
                  <span v-if="sortKey === 'rating'"> {{ sortOrder === 1 ? '🠕' : '🠗' }} </span>
                </th>
                <th class="px-4 py-2 select-none">Genres</th>
                <th class="px-4 py-2 cursor-pointer select-none" @click="sort('price_range')">
                  Prix
                  <span v-if="sortKey === 'price_range'"> {{ sortOrder === 1 ? '🠕' : '🠗' }} </span>
                </th>
                <th class="px-4 py-2 select-none">Ouvert</th>
                <th class="px-4 py-2 select-none"></th>
              </tr>
            </thead>
            <tbody>
              <template v-for="(restaurant, index) in restaurantsList" :key="index">
                <tr
                  type="button"
                  class="dark:text-white hover:cursor-pointer"
                  @click="goToRestaurant(restaurant.id)"
                >
                  <td class="px-4 py-2 min-w-30 max-w-60">
                    {{ restaurant.name }}
                  </td>
                  <td class="px-4 py-2 max-w-80 min-w-80">
                    {{ restaurant.address }}
                  </td>
                  <td class="px-4 py-2 min-w-50">
                    {{ restaurant.tel }}
                  </td>
                  <td class="px-4 py-2">
                    <div class="flex items-center -space-x-0.5">
                      <span
                        v-for="i in Math.round(restaurant.rating)"
                        :key="i"
                        class="text-yellow-500 px-1 font-bold"
                        >★</span
                      >
                      <span
                        v-for="i in 5 - Math.round(restaurant.rating)"
                        :key="i"
                        class="text-gray-600 px-1 font-bold"
                        >★</span
                      >
                    </div>
                    {{ restaurant.rating.toFixed(1) }}/5
                  </td>
                  <td class="px-4 py-2 max-w-80 min-w-50">
                    <span
                      v-for="genre in restaurant.genres"
                      :key="genre"
                      class="ml-2 inline-flex items-center gap-1 rounded-full bg-fuchsia-500/10 px-2 py-0.5 text-xs font-medium text-fuchsia-700 ring-1 ring-fuchsia-500/20 dark:text-fuchsia-300"
                    >
                      {{ genre.charAt(0).toUpperCase() + genre.slice(1) }}
                    </span>
                  </td>
                  <td class="px-4 py-2 min-w-20">
                    <span
                      class="ml-2 inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-emerald-500/20 dark:text-emerald-300"
                    >
                      {{ restaurant.price_range }}
                    </span>
                  </td>
                  <td class="px-4 py-2">
                    {{ isOpenNow(restaurant.opening_hours) ? 'Oui' : 'Non' }}
                  </td>
                  <td class="px-4 py-2">
                    <button
                      @click.stop="toggleExpand(restaurant.id)"
                      class="px-2 inline-flex items-center gap-1 rounded-full bg-gray-600 text-gray-500 hover:text-gray-900 dark:text-zinc-300 dark:hover:text-white transition-colors duration-200"
                    >
                      {{ expandedRestaurant === restaurant.id ? '−' : '+' }}
                    </button>
                  </td>
                </tr>
                <tr v-if="expandedRestaurant === restaurant.id" class="bg-gray-50 dark:bg-zinc-800">
                  <td colspan="8" class="px-4 py-4 text-gray-700 dark:text-zinc-300">
                    <div class="flex flex-col gap-2">
                      <!--                        <ul class="">-->
                      <!--                          <li v-for="hour in restaurant.hours" :key="hour.day">-->
                      <!--                            {{ hour.day }}: {{ hour.open }} - {{ hour.close }}-->
                      <!--                          </li>-->
                      <!--                        </ul>-->
                      <!--                        <div class="">-->
                      <!--                          <img-->
                      <!--                            :src="restaurant.photos[0]"-->
                      <!--                            alt="Restaurant photo"-->
                      <!--                            class="h-60 w-auto rounded-lg"-->
                      <!--                          />-->
                      <!--                        </div>-->
                    </div>
                  </td>
                </tr>
              </template>
            </tbody>
          </table>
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

const restaurantService = new RestaurantService()

export default {
  name: 'Home',
  data() {
    return {
      sortOrder: 1,
      sortKey: '',
      expandedRestaurant: null,
      restaurantsList: [],
      restaurants: [],
    }
  },
  mounted() {
    this.fetchRestaurants()
  },
  methods: {
    async fetchRestaurants() {
      const data = await restaurantService.getRestaurants()
      this.restaurants = data.items
      this.restaurantsList = this.restaurants
    },
    sort(key) {
      this.restaurantsList.sort((a, b) => {
        let valueA = a[key]
        let valueB = b[key]

        if (valueA === undefined || valueB === undefined) {
          return 0
        }

        if (!isValidFloatingPointNumber(valueA) || !isValidFloatingPointNumber(valueB)) {
          valueA = Number(valueA.replace(/[^0-9]/g, ''))
          valueB = Number(valueB.replace(/[^0-9]/g, ''))
        }

        if (valueA < valueB) {
          return this.sortOrder === 1 ? 1 : -1
        }
        if (valueA > valueB) {
          return this.sortOrder === 1 ? -1 : 1
        }
        return 0
      })

      this.sortOrder *= -1
      this.sortKey = key
    },
    search(event) {
      const searchTerm = event.target.value

      this.restaurantsList = this.restaurants.filter((restaurant) => {
        const nameMatches = restaurant.name.toLowerCase().includes(searchTerm.toLowerCase())
        const priceRangeMatches = restaurant.price_range === Number(searchTerm)

        const genreMatches = restaurant.genres.some((genre) => {
          return genre.toLowerCase().includes(searchTerm.toLowerCase())
        })

        return nameMatches || priceRangeMatches || genreMatches
      })
    },
    goToRestaurant(restaurantId) {
      router.push(`/restaurant/${restaurantId}`)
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
    toggleExpand(restaurantId) {
      this.expandedRestaurant === restaurantId
        ? (this.expandedRestaurant = null)
        : (this.expandedRestaurant = restaurantId)
    },
  },
}
</script>

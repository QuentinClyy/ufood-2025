<template>
  <!-- Page background -->
  <div class="min-h-screen bg-gray-100 dark:bg-zinc-900">
    <div class="mx-auto max-w-none px-4 sm:px-6 lg:px-16 xl:px-24 2xl:px-32 py-10">
      <!-- Main layout grid -->
      <div class="grid grid-cols-1 gap-8 lg:grid-cols-6">
        <!-- Search bar -->
        <div class="lg:col-span-6">
          <input
            class="w-full rounded-2xl bg-gradient-to-r from-gray-900 to-gray-700 px-5 py-3 text-sm font-semibold text-white shadow-sm dark:from-white dark:to-zinc-200 dark:text-gray-900"
            @input="search($event)"
          />
        </div>
        <!-- Restaurant List -->
        <section
          class="lg:col-span-6 relative overflow-hidden border border-gray-200/60 bg-gradient-to-br from-rose-50 via-white to-amber-50 dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-800 shadow-sm"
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
                <th class="px-4 py-2 cursor-pointer select-none" @click="sort('priceRange')">
                  Prix
                  <span v-if="sortKey === 'priceRange'"> {{ sortOrder === 1 ? '🠕' : '🠗' }} </span>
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
                  @click="goToRestaurant(restaurant.name)"
                >
                  <td class="px-4 py-2 min-w-30">
                    {{ restaurant.name }}
                  </td>
                  <td class="px-4 py-2 max-w-80 min-w-80">
                    {{ restaurant.address }}
                  </td>
                  <td class="px-4 py-2 min-w-30">
                    {{ restaurant.phone }}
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
                    {{ restaurant.rating }}/5
                    <small class="text-gray-500 dark:text-zinc-400">
                      ({{ restaurant.reviewCount }} avis)
                    </small>
                  </td>
                  <td class="px-4 py-2 max-w-80 min-w-80">
                    {{ restaurant.genres.join(', ') }}
                  </td>
                  <td class="px-4 py-2">
                    <span
                      class="ml-2 inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-emerald-500/20 dark:text-emerald-300"
                    >
                      {{ restaurant.priceRange }}
                    </span>
                  </td>
                  <td class="px-4 py-2">
                    {{ isOpenNow(restaurant.hours) ? 'Oui' : 'Non' }}
                  </td>
                  <td class="px-4 py-2">
                    <button
                      @click.stop="toggleExpand(restaurant.name)"
                      class="px-2 inline-flex items-center gap-1 rounded-full bg-gray-600 text-gray-500 hover:text-gray-900 dark:text-zinc-300 dark:hover:text-white transition-colors duration-200"
                    >
                      {{ expandedRestaurant === restaurant.name ? '−' : '+' }}
                    </button>
                  </td>
                </tr>
                <tr
                  v-if="expandedRestaurant === restaurant.name"
                  class="bg-gray-50 dark:bg-zinc-800"
                >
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
import Api from '@/services/api.js'

const api = new Api()

export default {
  name: 'Home',
  data() {
    return {
      sortOrder: 1,
      sortKey: '',
      expandedRestaurant: null,
      restaurantsList: [],
      restaurants: [
        {
          name: 'Laurie Raphaël',
          address: '117 Rue Dalhousie, Québec, QC G1K 9C8',
          phone: '(418) 692-4555',
          rating: 4.8,
          reviewCount: 792,
          genres: ['Haute gastronomie'],
          priceRange: '100$+',
          photos: [
            'https://laurieraphael.com/wp-content/uploads/2025/04/Publication-LR-1080-x-1350-px-1-1-e1746043496322-700x543.png',
            'https://laurieraphael.com/wp-content/uploads/2021/08/lr-img-home-header-min.jpg',
            'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/30/04/2f/ea/ravioli-ouvert-d-omble.jpg?w=900&h=500&s=1',
            'https://sp-ao.shortpixel.ai/client/to_webp,q_glossy,ret_img/https://sgda.ca/wp-content/uploads/2021/06/Steve-Girard-designer_Laurie-Raphael_4.2_Optiquephoto-marjorieroy_03-copie-1600x1067.jpg',
            'https://laurieraphael.com/wp-content/uploads/2021/08/lr-img-menus-cocktails-min-2-920x920.jpg',
          ],
          hours: [
            { day: 'Lundi', open: '12:00', close: '22:00' },
            { day: 'Mardi', open: '12:00', close: '22:00' },
            { day: 'Mercredi', open: '12:00', close: '22:00' },
            { day: 'Jeudi', open: '12:00', close: '22:00' },
            { day: 'Vendredi', open: '12:00', close: '23:00' },
            { day: 'Samedi', open: '12:00', close: '23:00' },
            { day: 'Dimanche', open: '12:00', close: '21:00' },
          ],
        },
        {
          name: 'Restaurant2',
          address: '123 rue, Québec, QC A1B 2C3',
          phone: '(418) 232-4323',
          rating: 3.4,
          reviewCount: 792,
          genres: [
            'Haute gastronomie',
            'Genre 2',
            'Genre 3',
            'Genre 2',
            'Genre 3',
            'Genre 2',
            'Genre 3',
            'Genre 2',
            'Genre 3',
          ],
          priceRange: '50$+',
          photos: [
            'https://laurieraphael.com/wp-content/uploads/2025/04/Publication-LR-1080-x-1350-px-1-1-e1746043496322-700x543.png',
            'https://laurieraphael.com/wp-content/uploads/2021/08/lr-img-home-header-min.jpg',
            'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/30/04/2f/ea/ravioli-ouvert-d-omble.jpg?w=900&h=500&s=1',
            'https://sp-ao.shortpixel.ai/client/to_webp,q_glossy,ret_img/https://sgda.ca/wp-content/uploads/2021/06/Steve-Girard-designer_Laurie-Raphael_4.2_Optiquephoto-marjorieroy_03-copie-1600x1067.jpg',
            'https://laurieraphael.com/wp-content/uploads/2021/08/lr-img-menus-cocktails-min-2-920x920.jpg',
          ],
          hours: [
            { day: 'Lundi', open: '12:00', close: '22:00' },
            { day: 'Mardi', open: '12:00', close: '22:00' },
            { day: 'Mercredi', open: '12:00', close: '22:00' },
            { day: 'Jeudi', open: '12:00', close: '22:00' },
            { day: 'Vendredi', open: '12:00', close: '23:00' },
            { day: 'Samedi', open: '12:00', close: '23:00' },
            { day: 'Dimanche', open: '12:00', close: '21:00' },
          ],
        },
      ],
    }
  },
  mounted() {
    this.fetchRestaurants()
  },
  methods: {
    async fetchRestaurants() {
      this.restaurants = this.restaurants ? this.restaurants : await api.foo()
      this.restaurantsList = this.restaurants
    },
    sort(key) {
      this.restaurants.sort((a, b) => {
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
        const priceRangeMatches = restaurant.priceRange
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
        const genreMatches = restaurant.genres.some((genre) => {
          return genre.toLowerCase().includes(searchTerm.toLowerCase())
        })

        return nameMatches || priceRangeMatches || genreMatches
      })
    },
    goToRestaurant(restaurantName) {
      console.log(restaurantName)
      router.push(`/restaurant`)
    },
    isOpenNow(hours) {
      const now = new Date()
      let currentDay = now.toLocaleString('fr-CA', { weekday: 'long' })
      currentDay = currentDay.charAt(0).toUpperCase() + currentDay.slice(1).toLowerCase()
      const currentTime = now.getHours() * 60 + now.getMinutes()

      const { open, close } = hours.find((day) => day.day === currentDay)
      if (!open || !close) return false

      const openTime = this.parseTime(open)
      const closeTime = this.parseTime(close)

      return currentTime > openTime && currentTime < closeTime
    },
    parseTime(time) {
      const [hour, minute] = time.split(':').map(Number)
      return hour * 60 + minute
    },
    toggleExpand(restaurantName) {
      console.error('expanded', restaurantName)
      if (this.expandedRestaurant === restaurantName) {
        this.expandedRestaurant = null
      } else {
        this.expandedRestaurant = restaurantName
      }
    },
  },
}
</script>

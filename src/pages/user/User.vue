<template>
  <div class="min-h-screen bg-gray-100 dark:bg-zinc-900" v-if="!this.loading">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10">
      <!-- User Header -->
      <section
        class="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm dark:border-zinc-700 dark:bg-zinc-900"
      >
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <h1 class="text-3xl font-bold text-gray-900 dark:text-white">
              {{ user.name }}
            </h1>
            <p class="mt-2 text-gray-600 dark:text-zinc-300">
              Score :
              <span class="font-semibold text-emerald-600 dark:text-emerald-400">
                {{ user.rating }}
              </span>
            </p>
          </div>
        </div>
      </section>

      <!-- Recent Visits -->
      <section class="mt-10">
        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Restaurants visités récemment
        </h2>

        <!-- If visits exist -->
        <div v-if="user.visits && user.visits.length">
          <ul class="space-y-4">
            <li
              v-for="(visit, index) in user.visits"
              :key="index"
              class="flex justify-between items-center rounded-xl border border-gray-200 bg-white p-4 shadow-sm hover:shadow-md transition dark:border-zinc-700 dark:bg-zinc-800"
            >
              <div>
                <p class="text-lg font-semibold text-gray-900 dark:text-white">
                  {{ visit.restaurantName }}
                </p>
                <p class="text-sm text-gray-500 dark:text-zinc-400">Note: {{ visit.rating }}/5</p>
                <div class="flex items-center -space-x-0.5">
                  <span
                    v-for="i in Math.round(visit.rating)"
                    :key="i"
                    class="text-yellow-500 px-1 font-bold"
                    >★</span
                  >
                  <span
                    v-for="i in 5 - Math.round(visit.rating)"
                    :key="i"
                    class="text-gray-600 px-1 font-bold"
                    >★</span
                  >
                </div>
              </div>
              <a
                @click="this.goToRestaurant(visit.restaurant_id)"
                class="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                Voir le restaurant
              </a>
            </li>
          </ul>
        </div>

        <!-- If no visits -->
        <div v-else class="text-center text-gray-600 dark:text-zinc-400 mt-6">
          <p>Aucune visite enregistrée.</p>
          <a
            href="/public"
            class="mt-4 inline-block rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
          >
            Aller à l'accueil
          </a>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
import VisitService from '@/services/visit.service.js'
import RestaurantService from '@/services/restaurant.service.js'
import { router } from '@/router/index.js'
import UserService from '@/services/user.service.js'

const userService = new UserService()
const visitService = new VisitService()
const restaurantService = new RestaurantService()

export default {
  name: 'UserProfile',
  data() {
    return {
      loading: true,
      user: {},
    }
  },
  methods: {
    async fetchData() {
      try {
        const url = window.location.href
        const id = url.split('/').pop()

        await userService.getUserById(id).then((response) => {
          this.user = response
        })

        this.loading = true
        const visitResponse = await visitService.getVisits(this.user.id)

        this.user.visits = await this.processVisits(visitResponse.items)
      } catch (error) {
        console.error('Error fetching user data or restaurants:', error)
      } finally {
        this.loading = false
      }
    },
    async processVisits(visits) {
      const aggregatedData = visits.reduce((acc, visit) => {
        const existingItemIndex = acc.findIndex(
          (visitToFind) => visitToFind.restaurant_id === visit.restaurant_id,
        )

        if (existingItemIndex > -1) {
          acc[existingItemIndex].count += 1
          acc[existingItemIndex].comments.push(visit.comment)
          acc[existingItemIndex].rating = Number(
            ((acc[existingItemIndex].rating + visit.rating) / 2).toFixed(1),
          )
          acc[existingItemIndex].dates.push(visit.date)
        } else {
          acc.push({
            ...visit,
            comments: [visit.comment],
            dates: [visit.date],
            count: 1,
          })
        }

        return acc
      }, [])

      const restaurantPromises = aggregatedData.map(async (visit) => {
        const restaurant = await restaurantService.getRestaurantById(visit.restaurant_id)
        return { ...visit, restaurantName: restaurant.name }
      })

      return await Promise.all(restaurantPromises)
    },
    goToRestaurant(restaurantId) {
      router.push(`/restaurant/${restaurantId}`)
    },
  },
  mounted() {
    this.fetchData()
  },
}
</script>

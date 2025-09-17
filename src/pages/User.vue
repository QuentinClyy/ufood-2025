<template>
  <div class="min-h-screen bg-gray-100 dark:bg-zinc-900">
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
                {{ user.score }}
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
                <p class="text-lg font-semibold text-gray-900 dark:text-white"></p>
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
import { router } from '@/router/index.js'

export default {
  name: 'UserProfile',
  data() {
    return {
      loading: true,
      user: {
        id: '5f7cdeee53299a0004b87424',
        name: 'Alice Dupont',
        score: 1200,
        visits: [
          {
            restaurant_id: '5f31fc7155d7790550c08b02',
            user_id: '5f7cdeee53299a0004b87424',
            comment: 'Mon chien a adoré!',
            rating: 5,
            date: '2004-03-03T00:00:00.000Z',
            id: '5f9890f6d4ade30004a5ddd0',
          },
        ],
      },
    }
  },
  methods: {
    goToRestaurant(restaurantId) {
      router.push(`/restaurant/${restaurantId}`)
    },
  },
}
</script>

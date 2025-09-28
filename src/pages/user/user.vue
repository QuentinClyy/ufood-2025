<template>
  <div class="min-h-screen bg-gray-100 dark:bg-zinc-900">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10">
      <!-- User Header -->
      <section
        class="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm dark:border-zinc-700 dark:bg-zinc-900"
      >
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div class="flex flex-col flex-grow">
            <div
              v-if="loading"
              class="flex-grow rounded-xl border border-gray-200 bg-white p-4 shadow-sm animate-pulse dark:border-zinc-700 dark:bg-zinc-800"
            ></div>
            <h1 v-else class="text-3xl font-bold text-gray-900 dark:text-white">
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
        <div v-if="loading">
          <div class="space-y-4">
            <div
              v-for="n in 3"
              :key="n"
              class="h-24 rounded-xl border border-gray-200 bg-white p-4 shadow-sm animate-pulse dark:border-zinc-700 dark:bg-zinc-800"
            ></div>
          </div>
        </div>
        <div v-else>
          <div v-if="user.visits && user.visits.length > 0">
            <ul class="space-y-4">
              <li
                v-for="(visit, index) in user.visits"
                :key="index"
                class="flex justify-between items-center rounded-xl border border-gray-200 bg-white p-4 shadow-sm hover:shadow-md transition dark:border-zinc-700 dark:bg-zinc-800"
              >
                <div>
                  <div class="flex flex-row justify-start items-center">
                    <p class="text-lg font-semibold text-gray-900 dark:text-white">
                      {{ visit.restaurantName }}
                    </p>
                    <span class="p-2 text-sm text-gray-600 dark:text-gray-400">
                      ({{ visit.count }} fois)
                    </span>
                  </div>
                  <rating :rating="visit.rating" :loading="loading" />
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

          <div v-else class="text-center text-gray-600 dark:text-zinc-400 mt-6">
            <p>Aucune visite enregistrée.</p>
            <a
              href="/"
              class="mt-4 inline-block rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
            >
              Aller à l'accueil
            </a>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
import user from './user'
//Visual studio souligne "home" en rouge mais le code fonctionne
export default user
</script>

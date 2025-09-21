<template>
  <!-- Page background -->
  <div class="min-h-screen bg-gray-100 dark:bg-zinc-900">
    <div class="mx-auto max-w-none px-4 sm:px-6 lg:px-16 xl:px-24 2xl:px-32 py-10">
      <!-- Main layout grid -->
      <div class="grid grid-cols-1 gap-8 lg:grid-cols-5">
        <!-- Search bar -->
        <div class="lg:col-span-5 flex items-center justify-between space-x-2">
          <button
            class="p-2 rounded-lg text-zinc-600 dark:text-zinc-400 hover:bg-gray-200 dark:hover:bg-zinc-700 cursor-pointer"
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
        <!-- Filter -->
        <aside
          v-if="isFilterOpen"
          class="lg:col-span-1 p-6 relative rounded-3xl border-gray-200/60 bg-white/60 dark:border-zinc-700 dark:bg-zinc-800 shadow-sm self-start"
        >
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-bold text-zinc-900 dark:text-white">Filters</h2>
            <button
              class="p-2 rounded-lg text-zinc-600 dark:text-zinc-400 hover:bg-gray-200 dark:hover:bg-zinc-700 cursor-pointer"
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
              <rating v-model:rating="selectedRating" :clickable="true" :loading="loading" />
            </div>
          </div>
          <div class="mt-4 mb-6">
            <h3 class="font-semibold text-zinc-800 dark:text-zinc-200">Price Range</h3>
            <div class="my-2 flex flex-wrap gap-2">
              <tag
                v-for="priceRange in uniquePriceRange"
                :key="priceRange"
                :text="'$'.repeat(priceRange)"
                :clickable="true"
                :color="'emerald'"
                :active="selectedPriceRanges.includes(priceRange)"
                :loading="loading"
                :class="'flex-grow'"
                @click="togglePriceRangeFilter(priceRange)"
              />
            </div>
            <div>
              <h3 class="font-semibold text-zinc-800 dark:text-zinc-200">Genres</h3>
              <div class="mt-2 flex flex-wrap gap-2">
                <tag
                  v-for="genre in uniqueGenres"
                  :key="genre"
                  :text="genre.charAt(0).toUpperCase() + genre.slice(1)"
                  :clickable="true"
                  :active="selectedGenres.includes(genre)"
                  :loading="loading"
                  :class="'flex-grow'"
                  @click="toggleGenreFilter(genre)"
                />
              </div>
            </div>
          </div>
        </aside>
        <!-- Main grid -->
        <section
          :class="isFilterOpen ? 'lg:col-span-4' : 'lg:col-span-5'"
          class="relative overflow-hidden rounded-3xl from-gray-50 via-white to-gray-50 dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-800 shadow-sm"
        >
          <!-- Sort Header -->
          <div
            class="flex items-center justify-between relative overflow-hidden rounded-xl border-gray-200/60 bg-white/60 p-6 mb-6 dark:border-zinc-700 dark:bg-zinc-800"
          >
            <p class="justify-start text-gray-700 dark:text-gray-300">
              {{ restaurantsQty }} résultats
            </p>
            <div class="justify-end text-gray-700 dark:text-gray-300">
              <div class="relative flex items-center justify-between space-x-2">
                <p>Trier par:</p>
                <select
                  v-model="sortKey"
                  class="px-5 py-1 rounded-xl border border-gray-400 bg-gray-100 dark:border-gray-700 dark:bg-gray-700 dark:text-white text-gray-900"
                >
                  <option
                    v-for="sortOption in sortOptions"
                    :key="sortOption.key"
                    :value="sortOption"
                  >
                    {{ sortOption.label }}
                  </option>
                </select>
              </div>
            </div>
          </div>
          <!-- Restaurants grid -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <template v-if="loading">
              <div
                v-for="n in perPage"
                :key="n"
                class="relative rounded-xl border border-gray-200/60 bg-white/60 p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800 animate-pulse"
              >
                <div
                  class="aspect-[3/2] lg:aspect-[2/1] bg-gray-200 dark:bg-zinc-700 rounded-2xl"
                ></div>

                <div class="flex items-center justify-between space-x-2 mt-2">
                  <div class="h-6 bg-gray-200 dark:bg-zinc-700 rounded w-3/4"></div>
                  <div class="h-7 w-7 bg-gray-200 dark:bg-zinc-700 rounded-full"></div>
                </div>

                <div class="flex items-center justify-between mt-2">
                  <div class="h-4 bg-gray-200 dark:bg-zinc-700 rounded w-1/2"></div>
                  <div class="h-4 w-1/4 bg-gray-200 dark:bg-zinc-700 rounded"></div>
                </div>

                <div class="flex items-center justify-between mt-2">
                  <div class="h-4 bg-gray-200 dark:bg-zinc-700 rounded w-1/3"></div>
                  <div class="h-4 w-1/4 bg-gray-200 dark:bg-zinc-700 rounded"></div>
                </div>
              </div>
            </template>
            <template v-else>
              <div
                v-for="restaurant in restaurantsList"
                :key="restaurant.id"
                @click="goToRestaurant(restaurant.id)"
                class="relative rounded-xl border border-gray-200/60 bg-white/60 p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:bg-gray-100/50 dark:hover:bg-zinc-700/50 cursor-pointer"
              >
                <div
                  class="aspect-[3/2] lg:aspect-[2/1] bg-gray-100 dark:bg-zinc-800 select-none relative overflow-hidden rounded-2xl ring-1 ring-gray-200 dark:ring-zinc-700"
                >
                  <img :src="restaurant.pictures[0]" :alt="restaurant.name" />
                </div>
                <div class="flex items-center justify-between space-x-2 mt-2">
                  <div class="flex items-center justify-start space-x-2">
                    <h2 class="text-lg font-semibold text-zinc-900 dark:text-white">
                      {{ restaurant.name }}
                    </h2>
                    <favorite-button
                      :isFavorite="restaurant.isFavorite || false"
                      @click="toggleIsFavorite(restaurant.id)"
                    />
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
                    <tag
                      v-for="genre in restaurant.genres"
                      :key="genre"
                      :loading="loading"
                      :text="genre.charAt(0).toUpperCase() + genre.slice(1)"
                      color="rose"
                    />
                  </div>
                </div>
                <div class="flex items-center justify-between my-2">
                  <rating :rating="restaurant.rating" />
                  <div class="flex items-center justify-end">
                    <tag
                      :text="'$'.repeat(restaurant.price_range)"
                      :loading="loading"
                      :color="'emerald'"
                    />
                  </div>
                </div>
              </div>
            </template>
          </div>
          <!-- Page selector -->
          <section
            class="relative overflow-hidden rounded-3xl from-gray-50 via-white to-gray-50 dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-800 shadow-sm"
          >
            <div class="mt-8 flex justify-center space-x-2">
              <router-link
                :to="{ query: { page: currentPage - 1 } }"
                :class="{ 'opacity-50 pointer-events-none': currentPage === 1 }"
                class="px-4 py-2 rounded-full border border-gray-400 bg-gray-100 dark:border-gray-700 dark:bg-gray-700 dark:text-white text-gray-900"
              >
                Prev
              </router-link>
              <router-link
                :to="{ query: { page: currentPage + 1 } }"
                :class="{ 'opacity-50 pointer-events-none': currentPage >= totalPages }"
                class="px-4 py-2 rounded-full border border-gray-400 bg-gray-100 dark:border-gray-700 dark:bg-gray-700 dark:text-white text-gray-900"
              >
                Next
              </router-link>
            </div>
          </section>
        </section>
      </div>
    </div>
  </div>
</template>

<style></style>
<script>
import home from './home.js'

export default home
</script>

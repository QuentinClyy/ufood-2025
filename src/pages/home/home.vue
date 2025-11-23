<template>
  <!-- Page background -->
  <div class="min-h-screen bg-gray-100 dark:bg-zinc-900">
    <div class="mx-auto max-w-none px-4 sm:px-6 lg:px-16 xl:px-24 2xl:px-32 py-10">
      <!-- Main layout grid -->
      <div class="grid grid-cols-1 gap-8 lg:grid-cols-5">
        <!-- Search bar -->
        <div class="lg:col-span-5 flex items-center justify-between space-x-2">
          <button
            class="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-zinc-700 cursor-pointer"
            @click="isFilterOpen = !isFilterOpen"
          >
            <FilterIcon v-if="!isFilterOpen" />
            <CloseIcon v-else />
          </button>
          <input
            placeholder="Search a restaurant..."
            class="w-full rounded-2xl bg-gradient-to-r dark:from-gray-700 dark:to-gray-700 px-5 py-3 text-sm font-semibold dark:text-white shadow-sm from-white to-zinc-100 text-gray-900"
            @input="search($event)"
          />
          <toggle-button :toggled="showMap" @update:toggled="showMap = $event">
            <template v-slot:active-icon>
              <MapIcon :color="'blue'" />
            </template>
            <template v-slot:inactive-icon>
              <GridIcon />
            </template>
          </toggle-button>
        </div>
        <!-- Filter -->
        <aside
          v-if="isFilterOpen"
          class="lg:col-span-1 p-6 relative rounded-3xl border-gray-200/60 bg-white/60 dark:border-zinc-700 dark:bg-zinc-800 shadow-sm self-start"
        >
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-bold text-zinc-900 dark:text-white">Filters</h2>
            <button
              class="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-zinc-700 cursor-pointer"
              @click="clearFilters()"
            >
              <FilterIcon :clear-filter="true" />
            </button>
          </div>
          <div class="my-2 flex items-center">
            <span class="pr-2 font-semibold text-zinc-800 dark:text-zinc-200"> Open now: </span>
            <ToggleButton
              :toggled="filterOpenNow"
              @update:toggled="filterOpenNow = $event"
              :size="'w-8 h-4'"
              :dot-size="'w-3 h-3'"
              :left-position="'left-4'"
            />
          </div>
          <div class="my-2 flex items-center">
            <span class="pr-2 font-semibold text-zinc-800 dark:text-zinc-200">
              Show favorites:
            </span>
            <ToggleButton
              :toggled="filterFavorites"
              @update:toggled="filterFavorites = $event"
              :size="'w-8 h-4'"
              :dot-size="'w-3 h-3'"
              :left-position="'left-4'"
            />
          </div>
          <div class="my-2">
            <h3 class="font-semibold text-zinc-800 dark:text-zinc-200">Rating</h3>

            <div class="mt-2 flex items-start -space-x-0.5">
              <rating v-model:rating="selectedRating" :clickable="true" :loading="loading" />
            </div>
          </div>
          <div class="mt-2 mb-6">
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
            <!--Temp button-->
            <button
              class="rounded-full p-2 dark:border-gray-400 dark:bg-gray-100 border-gray-700 bg-gray-700"
              @click="fetchUser()"
            >
              temp
            </button>
            <div v-if="!showMap" class="justify-end text-gray-700 dark:text-gray-300">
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
          <section v-if="!showMap">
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
                  v-for="restaurant in restaurantsListPaginated"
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
                        v-if="favoriteList"
                        :isFavorite="restaurant.isFavorite || false"
                        @click="handleFavorite(restaurant.id)"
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
                  <button
                    v-if="user"
                    type="button"
                    @click="openVisitModal(restaurant.id, $event)"
                    class="w-full mt-3 rounded-xl bg-gradient-to-r from-gray-900 to-gray-700 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:from-gray-800 hover:to-gray-600 hover:shadow-md dark:from-white dark:to-zinc-200 dark:text-gray-900 dark:hover:from-zinc-100 dark:hover:to-zinc-300 cursor-pointer"
                  >
                    Enregistrer une visite
                  </button>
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
          <RestaurantMap v-if="showMap" :restaurants="restaurantsList" />
        </section>
      </div>
    </div>
    <visit-modal
      :is-open="isVisitModalOpen"
      :restaurant-id="selectedRestaurantForVisit"
      @close="closeVisitModal"
      @submit="handleVisitSubmit"
    />
  </div>
</template>

<script>
import home from './home.js'
export default home
</script>

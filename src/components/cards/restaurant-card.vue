<template>
  <div
    class="relative rounded-xl border border-gray-200/60 bg-white/60 p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800"
    :class="[
      loading
        ? 'animate-pulse'
        : 'transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:bg-gray-100/50 dark:hover:bg-zinc-700/50 cursor-pointer',
    ]"
  >
    <div v-if="loading" class="animate-pulse">
      <div class="aspect-[3/2] lg:aspect-[2/1] bg-gray-200 dark:bg-zinc-700 rounded-2xl"></div>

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
    <div v-else>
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
            @click="
              favoriteList
                ? handleFavorite(restaurant.id)
                : showToast('Veuillez vous connecter pour ajouter aux favoris.', 'error')
            "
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
            class="mx-0.5"
          />
        </div>
      </div>
      <div class="flex items-center justify-between my-2">
        <rating :rating="restaurant.rating" />
        <div class="flex items-center justify-end">
          <tag :text="'$'.repeat(restaurant.price_range)" :loading="loading" :color="'emerald'" />
        </div>
      </div>
      <button
        type="button"
        @click.stop="
          user
            ? openVisitModal(restaurant.id, $event)
            : showToast('Veuillez vous connecter pour enregistrer une visite.', 'error')
        "
        class="w-full mt-3 rounded-xl bg-gradient-to-r from-gray-900 to-gray-700 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:from-gray-800 hover:to-gray-600 hover:shadow-md dark:from-white dark:to-zinc-200 dark:text-gray-900 dark:hover:from-zinc-100 dark:hover:to-zinc-300 cursor-pointer"
      >
        Enregistrer une visite
      </button>
    </div>
  </div>
</template>

<script>
import { defineComponent } from 'vue'
import FavoriteButton from '@/components/buttons/favorite-button.vue'
import Tag from '@/components/filters/tag.vue'
import Rating from '@/components/filters/rating.vue'
import { showToast } from '@/util/toast-manager.helper.js'

export default defineComponent({
  name: 'RestaurantCard',
  components: { Rating, Tag, FavoriteButton },
  props: {
    restaurant: {
      type: Object,
      required: false,
    },
    loading: {
      type: Boolean,
      default: false,
    },
    favoriteList: {
      type: Object,
      default: null,
    },
    user: {
      type: Object,
      default: null,
    },
  },
  emits: ['toggle-favorite', 'open-visit-modal'],
  watch: {
    restaurant: {
      handler() {},
      deep: true,
    },
    user: {
      handler() {},
      deep: true,
    },
    favoriteList: {
      handler() {},
      deep: true,
    },
    loading: {
      handler() {},
      deep: true,
    },
  },
  methods: {
    showToast,
    handleFavorite(restaurantId) {
      this.$emit('toggle-favorite', restaurantId)
    },
    openVisitModal(restaurantId, event) {
      event.stopPropagation()
      this.$emit('open-visit-modal', restaurantId, event)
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
})
</script>

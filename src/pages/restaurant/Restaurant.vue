<template>
  <!-- Page background -->
  <div class="min-h-screen bg-gray-100 dark:bg-zinc-900" v-if="!this.loading">
    <div class="mx-auto max-w-none px-4 sm:px-6 lg:px-16 xl:px-24 2xl:px-32 py-10">
      <!-- Main layout grid -->
      <div class="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <!-- Hero / Header -->
        <section
          class="lg:col-span-2 relative overflow-hidden rounded-3xl border border-gray-200/60 bg-gradient-to-br from-rose-50 via-white to-amber-50 dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-800 shadow-sm"
        >
          <!-- decorative glow -->
          <div
            class="pointer-events-none absolute -top-20 -left-20 h-56 w-56 rounded-full bg-rose-200/50 blur-3xl"
          ></div>
          <div
            class="pointer-events-none absolute -bottom-24 -right-10 h-72 w-72 rounded-full bg-amber-200/60 blur-3xl"
          ></div>

          <div class="relative flex flex-col gap-6 p-6 sm:p-8 lg:p-10">
            <div
              class="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between"
            >
              <div>
                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="item in restaurant.genres"
                    :key="item"
                    class="inline-flex items-center rounded-full bg-rose-600/10 px-3 py-1 text-xs font-semibold text-rose-700 ring-1 ring-rose-600/20 dark:text-rose-300"
                  >
                    {{ item }}
                  </span>
                </div>
                <h1
                  class="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white"
                >
                  {{ restaurant.name }}
                </h1>

                <div class="mt-3 flex flex-wrap items-center gap-3 text-sm">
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
                  <span
                    class="inline-flex items-center rounded-full bg-white/70 px-2.5 py-1 font-medium text-gray-900 ring-1 ring-gray-200 backdrop-blur-sm dark:bg-zinc-800/60 dark:text-zinc-100 dark:ring-zinc-700"
                  >
                    {{ restaurant.rating.toFixed(1) }}/5
                  </span>
                  <span class="text-gray-500 dark:text-zinc-400">
                    ({{ restaurant.reviewCount }} avis)
                  </span>
                  <span
                    class="ml-2 inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-emerald-500/20 dark:text-emerald-300"
                  >
                    • {{ restaurant.price_range }}
                  </span>
                </div>
              </div>

              <!-- Quick actions -->
              <div class="flex gap-3">
                <button
                  type="button"
                  class="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:bg-gray-50 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:hover:bg-zinc-700"
                  @click="isFavorite = !isFavorite"
                  :aria-pressed="isFavorite.toString()"
                  aria-label="Toggle favorite"
                >
                  <!-- outline heart -->
                  <svg
                    v-if="!isFavorite"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    class="w-5 h-5 text-rose-500 dark:text-rose-400 transition-colors duration-200"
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
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    class="w-5 h-5 text-rose-500 dark:text-rose-400 transition-colors duration-200"
                  >
                    <path
                      d="M4.318 6.318a4.5 4.5 0 0 1 6.364 0L12 7.636l1.318-1.318a4.5
                             4.5 0 0 1 6.364 6.364L12 21.364l-7.682-7.682a4.5
                             4.5 0 0 1 0-6.364z"
                    />
                  </svg>
                </button>
                <!--
                <a
                  :href="telHref"
                  class="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-800 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
                  >📞 Appeler</a
                  -->
              </div>
            </div>

            <!-- Featured image with slideshow controls -->
            <div
              class="relative overflow-hidden rounded-2xl ring-1 ring-gray-200 dark:ring-zinc-700"
            >
              <div
                class="aspect-[3/2] lg:aspect-[2/1] bg-gray-100 dark:bg-zinc-800 select-none"
                role="region"
                aria-label="Galerie d'images"
                @keydown.left.prevent="prevPhoto"
                @keydown.right.prevent="nextPhoto"
                tabindex="0"
              >
                <img
                  :src="currentPhoto"
                  :alt="`${restaurant.name} photo ${currentIndex + 1} sur ${photoCount}`"
                  class="h-full w-full object-cover transition duration-500"
                  :key="currentPhoto"
                />
              </div>

              <!-- Prev button -->
              <button
                type="button"
                class="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/90 backdrop-blur-md shadow-lg ring-1 ring-gray-200/50 transition-all duration-200 hover:bg-white hover:scale-110 hover:shadow-xl focus:outline-none dark:bg-zinc-800/90 dark:ring-zinc-600/50 dark:hover:bg-zinc-700 group"
                aria-label="Image précédente"
                @click="prevPhoto"
                v-if="photoCount > 1"
              >
                <svg
                  class="w-5 h-5 text-gray-700 dark:text-zinc-200 transition-transform group-hover:-translate-x-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2.5"
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>

              <!-- Next button -->
              <button
                type="button"
                class="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/90 backdrop-blur-md shadow-lg ring-1 ring-gray-200/50 transition-all duration-200 hover:bg-white hover:scale-110 hover:shadow-xl focus:outline-none dark:bg-zinc-800/90 dark:ring-zinc-600/50 dark:hover:bg-zinc-700 group"
                aria-label="Image suivante"
                @click="nextPhoto"
                v-if="photoCount > 1"
              >
                <svg
                  class="w-5 h-5 text-gray-700 dark:text-zinc-200 transition-transform group-hover:translate-x-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2.5"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>

              <!-- Dots -->
              <div
                v-if="photoCount > 1"
                class="absolute inset-x-0 bottom-4 flex justify-center gap-2"
              >
                <button
                  v-for="(p, i) in restaurant.pictures"
                  :key="i"
                  type="button"
                  class="transition-all duration-200 focus:outline-none"
                  :class="i === currentIndex ? 'w-8 h-2' : 'w-2 h-2'"
                  @click="goTo(i)"
                  :aria-label="`Aller à l'image ${i + 1}`"
                >
                  <div
                    class="w-full h-full rounded-full transition-all duration-200"
                    :class="
                      i === currentIndex
                        ? 'bg-white shadow-lg ring-2 ring-white/30'
                        : 'bg-white/60 hover:bg-white/80 hover:scale-125'
                    "
                  ></div>
                </button>
              </div>
            </div>
          </div>
        </section>

        <!-- Sidebar with details -->
        <aside class="lg:sticky lg:top-6 lg:self-start">
          <div class="flex flex-col gap-6">
            <!-- General Info -->
            <div
              class="rounded-2xl border border-gray-200/70 bg-white/80 p-6 shadow-sm backdrop-blur-md dark:border-zinc-700/70 dark:bg-zinc-900/70"
            >
              <h2 class="text-lg font-semibold text-gray-900 dark:text-white">
                Informations générales
              </h2>
              <div class="mt-4 space-y-4 text-gray-700 dark:text-zinc-300">
                <div class="flex items-start gap-3">
                  <svg
                    class="w-5 h-5 text-gray-600 dark:text-zinc-400 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span class="leading-6">{{ restaurant.address }}</span>
                </div>
                <div class="flex items-start gap-3">
                  <svg
                    class="w-5 h-5 text-gray-600 dark:text-zinc-400 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <a :href="telHref" class="leading-6 hover:underline">{{ restaurant.tel }}</a>
                </div>
                <div class="flex items-start gap-3">
                  <svg
                    class="w-5 h-5 text-gray-600 dark:text-zinc-400 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <div class="w-full">
                    <div
                      v-for="[day, hours] in Object.entries(restaurant.opening_hours)"
                      :key="day"
                      class="grid grid-cols-2 items-center gap-y-2 py-1 text-sm sm:text-base"
                    >
                      <strong class="text-gray-900 dark:text-zinc-100">{{
                        translateDay(day.charAt(0).toUpperCase() + day.slice(1))
                      }}</strong>
                      <span v-if="hours" class="text-gray-700 dark:text-zinc-300">{{
                        parseOpeningHours(hours)
                      }}</span>
                      <span v-else class="text-gray-700 dark:text-zinc-300">Fermé</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Details -->
            <div
              class="rounded-2xl border border-gray-200/70 bg-white/80 p-6 shadow-sm backdrop-blur-md dark:border-zinc-700/70 dark:bg-zinc-900/70"
            >
              <h2 class="text-lg font-semibold text-gray-900 dark:text-white">Détails</h2>
              <div class="mt-4 space-y-4 text-gray-700 dark:text-zinc-300">
                <div class="flex items-start gap-3">
                  <svg
                    class="w-5 h-5 text-gray-600 dark:text-zinc-400 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                  <span class="leading-6"
                    ><strong class="text-gray-900 dark:text-zinc-100">Genres: </strong>
                    {{
                      restaurant.genres
                        .map(
                          (genre) => genre.charAt(0).toUpperCase() + genre.slice(1).toLowerCase(),
                        )
                        .join(', ')
                    }}
                  </span>
                </div>
                <div class="flex items-start gap-3">
                  <svg
                    class="w-5 h-5 text-gray-600 dark:text-zinc-400 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span class="leading-6"
                    ><strong class="text-gray-900 dark:text-zinc-100">Fourchette de prix:</strong>
                    {{ restaurant.price_range }}</span
                  >
                </div>
              </div>
            </div>

            <!-- CTA -->
            <button
              type="button"
              class="w-full rounded-2xl bg-gradient-to-r from-gray-900 to-gray-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:from-white dark:to-zinc-200 dark:text-gray-900"
            >
              Réserver une table
            </button>
          </div>
        </aside>
      </div>

      <!-- Gallery section -->
      <section class="mt-10">
        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">Galerie photos</h2>
        <!-- Gallery thumbs -->
        <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          <button
            v-for="(picture, index) in restaurant.pictures"
            :key="index"
            type="button"
            class="group relative overflow-hidden rounded-2xl ring-1 ring-gray-200 transition hover:shadow-md dark:ring-zinc-700"
            @click="goTo(index)"
            :aria-label="`Voir l'image ${index + 1}`"
          >
            <div class="aspect-[4/3] bg-gray-100 dark:bg-zinc-800">
              <img
                :src="picture"
                :alt="`${restaurant.name} miniature ${index + 1}`"
                class="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <span
              class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 transition group-hover:opacity-100"
            ></span>
            <span
              v-if="index === currentIndex"
              class="pointer-events-none absolute inset-0 ring-2 ring-rose-400/70 rounded-2xl"
            ></span>
          </button>
        </div>
      </section>

      <!-- Map section -->
      <section class="mt-10">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white">Localisation</h2>
          <div class="flex items-center gap-3">
            <span class="text-sm font-medium text-gray-700 dark:text-zinc-300">
              {{ showDirections ? 'Itinéraire' : 'Emplacement' }}
            </span>
            <label class="relative inline-block cursor-pointer">
              <input
                type="checkbox"
                :checked="showDirections"
                @change="toggleDirections"
                class="sr-only"
              />
              <div
                class="w-16 h-8 rounded-full transition-all duration-300 shadow-inner"
                :class="showDirections ? 'bg-blue-500' : 'bg-gray-300 dark:bg-gray-600'"
              >
                <div
                  class="absolute top-0.5 w-7 h-7 bg-white rounded-full shadow-md transition-all duration-300 flex items-center justify-center"
                  :class="showDirections ? 'left-8' : 'left-0.5'"
                >
                  <!-- Location Pin Icon -->
                  <svg
                    v-if="!showDirections"
                    class="w-4 h-4 text-gray-600"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
                    />
                  </svg>

                  <!-- Directions Icon -->
                  <svg
                    v-if="showDirections"
                    class="w-4 h-4 text-blue-600"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M21.71 11.29l-9-9a.996.996 0 00-1.41 0l-9 9a1.003 1.003 0 000 1.42l9 9a1.003 1.003 0 001.42 0l9-9a1.003 1.003 0 000-1.42zM14 14.5V12h-4v3H8v-4c0-.55.45-1 1-1h5V7.5l3.5 3.5-3.5 3.5z"
                    />
                  </svg>
                </div>
              </div>
            </label>
          </div>
        </div>

        <!-- Map placeholder -->
        <div
          class="relative overflow-hidden rounded-2xl border border-gray-200/70 bg-white shadow-sm dark:border-zinc-700/70 dark:bg-zinc-900"
        >
          <iframe
            :src="this.embedMapHref"
            width="100%"
            height="100%"
            class="aspect-[16/9] lg:aspect-[21/9] bg-gray-100 dark:bg-zinc-800 flex items-center justify-center"
            style="border: 0"
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          >
          </iframe>

          <!-- Overlay with address info -->
          <div class="absolute bottom-4 left-4 right-4">
            <div class="rounded-xl bg-white/90 p-4 shadow-lg backdrop-blur-sm dark:bg-zinc-900/90">
              <div class="flex items-start gap-3">
                <div class="mt-0.5">
                  <svg
                    class="w-5 h-5 text-gray-600 dark:text-zinc-400"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
                    />
                  </svg>
                </div>
                <div>
                  <p class="font-medium text-gray-900 dark:text-white">{{ restaurant.name }}</p>
                  <p class="text-sm text-gray-600 dark:text-zinc-300">{{ restaurant.address }}</p>
                  <p class="text-xs text-gray-500 dark:text-zinc-400 mt-1">
                    {{
                      showDirections
                        ? "Mode Itinéraire activé - utilisez le toggle pour revenir à l'emplacement"
                        : 'Mode Emplacement activé - utilisez le toggle pour voir les directions'
                    }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
  <div v-else>Restaurant not found</div>
</template>

<script>
import RestaurantService from '@/services/restaurant.service.js'
import { translateDay } from '@/util/translate.js'

const googleMapsApiKey = import.meta.env.VITE_APP_GOOGLE_MAPS_API_KEY
const restaurantService = new RestaurantService()

export default {
  name: 'Restaurant',
  data() {
    return {
      loading: true,
      currentIndex: 0,
      showDirections: false,
      isFavorite: false,
      userLocation: {
        latitude: null,
        longitude: null,
      },
      restaurant: {},
    }
  },
  computed: {
    telHref() {
      return `tel:${this.restaurant.tel.replace(/[^0-9+]/g, '')}`
    },
    mapHref() {
      const dirUrl = `https://www.google.com/maps/dir/${this.userLocation.latitude},${this.userLocation.longitude}/${encodeURIComponent(this.restaurant.address)}/`
      const locUrl = `https://www.google.com/maps/place/${encodeURIComponent(this.restaurant.address)}/`
      return !this.userLocation.latitude || !this.userLocation.longitude ? locUrl : dirUrl
    },
    embedMapHref() {
      const baseUrl = 'https://www.google.com/maps/embed/v1/'
      const destination = encodeURIComponent(this.restaurant.address)
      const dirUrl = `${baseUrl}directions?key=${googleMapsApiKey}&origin=${this.userLocation.latitude},${this.userLocation.longitude}&destination=${destination}`
      const locUrl = `${baseUrl}place?key=${googleMapsApiKey}&q=${destination}`

      return this.showDirections && this.userLocation.latitude && this.userLocation.longitude
        ? dirUrl
        : locUrl
    },
    currentPhoto() {
      const arr = this.restaurant.pictures
      if (!arr.length) return ''
      return arr[this.currentIndex % arr.length]
    },
    photoCount() {
      return this.restaurant.pictures.length
    },
  },
  methods: {
    translateDay,
    async fetchRestaurant() {
      const url = window.location.href
      const id = url.split('/').pop()

      const data = await restaurantService.getRestaurantById(id)
      if (data) {
        this.loading = false
        this.restaurant = data
        console.error(this.restaurant)
      }
    },
    toggleDirections() {
      this.showDirections = !this.showDirections
    },
    parseOpeningHours(hours) {
      const [open, close] = hours.split('-')
      return `${open} - ${close}`
    },
    initUserLocation() {
      navigator.geolocation.getCurrentPosition((position) => {
        this.userLocation.latitude = position.coords.latitude
        this.userLocation.longitude = position.coords.longitude
      })
    },
    nextPhoto() {
      if (!this.photoCount) return
      this.currentIndex = (this.currentIndex + 1) % this.photoCount
    },
    prevPhoto() {
      if (!this.photoCount) return
      this.currentIndex = (this.currentIndex - 1 + this.photoCount) % this.photoCount
    },
    goTo(i) {
      if (i >= 0 && i < this.photoCount) this.currentIndex = i
    },
    onKey(e) {
      if (e.key === 'ArrowRight') this.nextPhoto()
      else if (e.key === 'ArrowLeft') this.prevPhoto()
    },
  },
  mounted() {
    // Optional global keyboard control
    window.addEventListener('keydown', this.onKey)
    this.initUserLocation()
    this.fetchRestaurant()
  },
  beforeUnmount() {
    window.removeEventListener('keydown', this.onKey)
  },
}
</script>

<style>
/* nothing needed */
</style>

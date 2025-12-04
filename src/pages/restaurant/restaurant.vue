<template>
  <!-- Page background -->
  <div class="min-h-screen bg-gray-100 dark:bg-zinc-900">
    <div class="mx-auto max-w-none px-4 sm:px-6 lg:px-16 xl:px-24 2xl:px-32 py-10">
      <!-- Main layout grid -->
      <div class="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <!-- Hero / Header -->
        <section
          class="lg:col-span-2 relative overflow-hidden rounded-3xl border border-gray-200/60 bg-gradient-to-br from-rose-50 via-white to-amber-50 dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-800 shadow-sm"
        >
          <!-- decorative glow -->
          <div
            class="pointer-events-none absolute -top-20 -left-20 h-56 w-56 rounded-full bg-slate-400/30 dark:bg-slate-600 blur-3xl"
          ></div>
          <div
            class="pointer-events-none absolute -bottom-24 -right-10 h-72 w-72 rounded-full bg-indigo-400/20 dark:bg-indigo-600/30 blur-3xl"
          ></div>

          <div class="relative flex flex-col gap-6 p-6 sm:p-8 lg:p-10">
            <div
              class="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between"
            >
              <div>
                <div class="flex" v-if="loading">
                  <tag :loading="loading" />
                </div>
                <div class="flex gap-2">
                  <tag
                    v-for="genre in restaurant.genres"
                    :key="genre"
                    :loading="loading"
                    :text="genre.charAt(0).toUpperCase() + genre.slice(1)"
                    color="rose"
                  />
                </div>
                <h1
                  class="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white"
                  :class="
                    loading
                      ? 'h-10 w-60 rounded-full bg-gray-200 dark:bg-zinc-700 animate-pulse'
                      : ''
                  "
                >
                  {{ loading ? '' : restaurant.name }}
                </h1>

                <div class="mt-3 flex items-center gap-3 text-sm">
                  <rating :rating="loading ? 0 : restaurant.rating" :loading="loading" />
                  <tag
                    :loading="loading"
                    :text="`$`.repeat(restaurant.price_range)"
                    color="emerald"
                  />
                </div>
              </div>

              <!-- Quick actions -->
              <div v-if="user" class="flex flex-col items-end gap-2">
                <div class="flex items-center gap-2">
                  <span class="text-sm text-gray-900 dark:text-white">{{ selectedListName }}</span>
                  <favorite-button :isFavorite="isFavorite" @click="handleFavorite()" />
                </div>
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
                <div
                  v-if="loading"
                  class="h-full w-full bg-gray-200 dark:bg-zinc-700 animate-pulse"
                />
                <img
                  v-else
                  :src="currentPhoto"
                  class="h-full w-full object-cover transition duration-500"
                  :key="currentPhoto"
                  alt=""
                />
              </div>

              <!-- Prev button -->
              <button
                type="button"
                class="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/90 backdrop-blur-md shadow-lg ring-1 ring-gray-200/50 transition-all duration-200 hover:bg-white hover:scale-110 hover:shadow-xl focus:outline-none dark:bg-zinc-800/90 dark:ring-zinc-600/50 dark:hover:bg-zinc-700 group cursor-pointer"
                aria-label="Image précédente"
                @click="prevPhoto"
                v-if="photoCount > 1"
              >
                <svg
                  class="w-5 h-5 stroke-gray-700 dark:stroke-zinc-200 transition-transform group-hover:-translate-x-0.5"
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
                class="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/90 backdrop-blur-md shadow-lg ring-1 ring-gray-200/50 transition-all duration-200 hover:bg-white hover:scale-110 hover:shadow-xl focus:outline-none dark:bg-zinc-800/90 dark:ring-zinc-600/50 dark:hover:bg-zinc-700 group cursor-pointer"
                aria-label="Image suivante"
                @click="nextPhoto"
                v-if="photoCount > 1"
              >
                <svg
                  class="w-5 h-5 stroke-gray-700 dark:stroke-zinc-200 transition-transform group-hover:translate-x-0.5"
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
                v-if="photoCount > 1 && !loading"
                class="absolute inset-x-0 bottom-4 flex justify-center gap-2"
              >
                <button
                  v-for="(p, i) in restaurant.pictures"
                  :key="i"
                  type="button"
                  class="transition-all duration-200 focus:outline-none cursor-pointer"
                  :class="i === currentIndex ? 'w-8 h-2' : 'w-2 h-2'"
                  @click="goTo(i)"
                  :aria-label="`Aller à l'image ${i + 1}`"
                >
                  <span
                    class="w-full h-full rounded-full transition-all duration-200"
                    :class="
                      i === currentIndex
                        ? 'bg-white shadow-lg ring-2 ring-white/30'
                        : 'bg-white/60 hover:bg-white/80 hover:scale-125'
                    "
                  ></span>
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
                  <PinIcon />
                  <span
                    v-if="loading"
                    class="w-full h-4 rounded-full leading-6 bg-gray-200 dark:bg-zinc-700 animate-pulse"
                  ></span>
                  <span v-else class="leading-6">{{ restaurant.address }}</span>
                </div>
                <div class="flex items-start gap-3">
                  <PhoneIcon />
                  <span
                    v-if="loading"
                    class="w-full h-4 rounded-full leading-6 bg-gray-200 dark:bg-zinc-700 animate-pulse"
                  ></span>
                  <a v-else :href="telHref" class="leading-6 hover:underline">{{
                    restaurant.tel
                  }}</a>
                </div>
                <div class="flex items-start gap-3">
                  <ClockIcon />
                  <div v-if="loading" class="w-full">
                    <div
                      v-for="i in 7"
                      :key="i"
                      class="my-2 h-4 rounded-full leading-6 bg-gray-200 dark:bg-zinc-700 animate-pulse"
                    />
                  </div>
                  <div v-else class="w-full">
                    <div
                      v-for="[day, hours] in Object.entries(restaurant.opening_hours)"
                      :key="day"
                      class="grid grid-cols-2 items-center gap-y-2 py-1 text-sm sm:text-base"
                    >
                      <strong class="text-gray-900 dark:text-zinc-100">
                        {{ translateDay(day.charAt(0).toUpperCase() + day.slice(1)) }}
                      </strong>
                      <span v-if="hours" class="text-gray-700 dark:text-zinc-300">
                        {{ parseOpeningHours(hours) }}
                      </span>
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
                  <BookIcon />
                  <div class="leading-6">
                    <strong class="text-gray-900 dark:text-zinc-100">Genres: </strong>
                    <div v-if="!loading">
                      {{
                        restaurant.genres
                          .map(
                            (genre) => genre.charAt(0).toUpperCase() + genre.slice(1).toLowerCase(),
                          )
                          .join(', ')
                      }}
                    </div>
                  </div>
                </div>
                <div class="flex items-start gap-3">
                  <PriceIcon />
                  <div class="leading-6">
                    <strong class="text-gray-900 dark:text-zinc-100">Fourchette de prix:</strong>
                    <div v-if="!loading">
                      {{ '$'.repeat(restaurant.price_range) }}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Visit -->
            <button
              v-if="user"
              type="button"
              @click="openVisitModal"
              class="w-full rounded-2xl bg-gradient-to-r from-gray-900 to-gray-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:from-white dark:to-zinc-200 dark:text-gray-900 cursor-pointer"
            >
              Enregistrer une visite
            </button>
          </div>
        </aside>
      </div>

      <!-- Gallery section -->
      <section class="mt-10">
        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">Galerie photos</h2>
        <!-- Gallery thumbs -->
        <div v-if="loading">
          <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            <span
              v-for="i in 6"
              :key="i"
              class="relative aspect-[3/2] lg:aspect-[2/1] bg-gray-200 dark:bg-zinc-700 rounded-2xl mb-3 animate-pulse"
            />
          </div>
        </div>
        <div v-else class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          <div
            v-for="(picture, index) in restaurant.pictures"
            :key="index"
            type="button"
            class="group relative overflow-hidden rounded-2xl ring-1 ring-gray-200 transition hover:shadow-md dark:ring-zinc-700 cursor-pointer"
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
          </div>
        </div>
      </section>

      <!-- Review sections -->
      <div
        class="mt-6 rounded-2xl border border-gray-200/70 bg-white/80 p-6 shadow-sm backdrop-blur-md dark:border-zinc-700/70 dark:bg-zinc-900/70"
      >
        <h2 class="text-2xl mb-2 font-bold text-gray-900 dark:text-white">Visites</h2>
        <div class="pr-2 space-y-3">
          <div v-if="loading">
            <span
              v-for="i in 6"
              :key="i"
              class="flex flex-col h-20 my-3 w-full rounded-xl border border-gray-200 bg-white dark:border-zinc-700 dark:bg-zinc-800 animate-pulse"
            />
          </div>
          <div
            v-else
            v-for="visit in visits"
            :key="visit.id"
            :class="{ 'pointer-events-none': !visit.user }"
            @click="goToUser(visit.user.id)"
            class="flex justify-between p-4 rounded-xl border border-gray-200 bg-white dark:border-zinc-700 dark:bg-zinc-800 gap-6 transition duration-200 hover:shadow-md hover:-translate-y-0.5 hover:bg-gray-100/50 dark:hover:bg-zinc-700/50 cursor-pointer"
          >
            <div class="flex gap-3">
              <div v-if="visit.user" class="flex items-center gap-2">
                <img :src="gravatarUrl(visit.user.email)" alt="" class="w-10 h-10 rounded-full" />
                <p class="text-sm text-gray-900 dark:text-white font-medium">
                  {{ visit.user.name }}
                </p>
              </div>
              <div class="flex flex-col">
                <p class="text-xs text-gray-500 dark:text-gray-400">
                  {{ new Date(visit.date).toLocaleDateString() }}
                </p>
                <p class="text-sm text-gray-700 dark:text-gray-300 mt-2">
                  {{ visit.comment }}
                </p>
              </div>
            </div>
            <Rating :rating="visit.rating" />
          </div>
        </div>
        <section
          class="relative overflow-hidden rounded-3xl from-gray-50 via-white to-gray-50 dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-800 shadow-sm"
        >
          <div class="mt-8 flex justify-center space-x-2">
            <button
              @click="handlePrevVisit"
              :class="{ 'opacity-50 pointer-events-none': visitCurrentPage === 1 }"
              class="px-4 py-2 rounded-full border border-gray-400 bg-gray-100 dark:border-gray-700 dark:bg-gray-700 dark:text-white text-gray-900 cursor-pointer"
            >
              Prev
            </button>
            <button
              @click="handleNextVisit"
              :class="{ 'opacity-50 pointer-events-none': visitCurrentPage === totalVisitPages }"
              class="px-4 py-2 rounded-full border border-gray-400 bg-gray-100 dark:border-gray-700 dark:bg-gray-700 dark:text-white text-gray-900 cursor-pointer"
            >
              Next
            </button>
          </div>
        </section>
      </div>

      <!-- Map section -->
      <section class="mt-10" v-if="!loading">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white">Localisation</h2>
          <div class="flex items-center gap-3">
            <span class="text-sm font-medium text-gray-700 dark:text-zinc-300">
              {{ showDirections ? 'Itinéraire' : 'Emplacement' }}
            </span>
            <toggle-button :toggled="showDirections" @update:toggled="showDirections = $event">
              <template v-slot:active-icon>
                <DirectionIcon :color="'blue'" />
              </template>
              <template v-slot:inactive-icon>
                <PinIcon :small="true" :size="' w-4 h-4 '" />
              </template>
            </toggle-button>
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
                  <svg class="w-5 h-5 fill-gray-600 dark:fill-zinc-400" viewBox="0 0 24 24">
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
    <visit-modal
      :isOpen="isVisitModalOpen"
      :restaurantId="$route.params.id"
      @close="closeVisitModal"
      @submit="handleVisitSubmit"
    />
  </div>
</template>

<script>
import restaurant from './restaurant.js'

export default restaurant
</script>

<template>
  <header class="sticky top-0 z-50 bg-white/80 dark:bg-zinc-900/80 backdrop-blur">
    <nav class="w-full px-4 sm:px-6">
      <div class="flex h-14 items-center justify-between">
        <div class="flex md:w-1/2 lg:w-1/3 gap-3">
          <button
            class="md:hidden inline-flex items-center justify-center rounded-xl p-2 hover:bg-gray-100/50 dark:hover:bg-zinc-800 focus:outline-none focus-visible:ring focus-visible:ring-indigo-500 text-gray-900 dark:text-zinc-100 cursor-pointer"
            :aria-expanded="hamburgerOpen ? 'true' : 'false'"
            aria-controls="mobile-menu"
            @click="hamburgerOpen = !hamburgerOpen"
            title="Menu"
          >
            <span class="sr-only">Ouvrir le menu</span>
            <svg
              v-if="!hamburgerOpen"
              xmlns="http://www.w3.org/2000/svg"
              class="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
            <svg
              v-else
              xmlns="http://www.w3.org/2000/svg"
              class="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          <RouterLink
            to="/"
            class="inline-flex items-center gap-2 rounded-xl px-2 py-1 focus:outline-none focus-visible:ring focus-visible:ring-indigo-500 text-gray-900 dark:text-zinc-100"
          >
            <span class="inline-block h-3 w-3 rounded-full bg-indigo-500"></span>
            <span class="font-semibold tracking-tight select-none">UFood</span>
          </RouterLink>

          <div class="mx-4 w-full hidden md:block search-container relative">
            <div
              class="relative w-full rounded-2xl bg-gradient-to-r dark:from-gray-700 dark:to-gray-700 shadow-sm from-white to-zinc-100"
            >
              <input
                type="text"
                class="absolute inset-0 w-full h-full rounded-2xl px-5 py-2 text-sm font-semibold text-gray-400 bg-transparent border-none pointer-events-none"
                :value="
                  suggestion && searchTerm
                    ? searchTerm + suggestion.substring(searchTerm.length)
                    : ''
                "
                disabled
              />
              <input
                v-model="searchTerm"
                placeholder="Search..."
                class="relative z-10 w-full h-full rounded-2xl px-5 py-2 text-sm font-semibold dark:text-white text-gray-900 bg-transparent focus:outline-none"
                @input="search($event)"
                @focus="showSearchResults = true"
                @keydown.tab="acceptSuggestion"
                @keydown.right="acceptSuggestion"
              />
            </div>

            <div
              v-if="shouldShowSearchResults"
              class="absolute z-60 w-1/2 bg-white/90 dark:bg-zinc-800/90 rounded-2xl shadow-lg mt-2 overflow-hidden"
            >
              <div class="p-2">
                <span class="px-2 text-lg font-semibold text-gray-900 dark:text-white">
                  Restaurants
                </span>
                <ul class="py-1">
                  <li
                    v-for="item in restaurantsList.slice(0, 5)"
                    :key="item.id"
                    class="px-5 py-2 text-sm text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-zinc-700 cursor-pointer"
                    @click="goTo(item.id, 'restaurant')"
                  >
                    {{ item.name }}, {{ item.address }}
                  </li>
                </ul>
                <span
                  v-if="restaurantsList.length === 0"
                  class="ml-2 px-2 text-sm text-gray-900 dark:text-white"
                >
                  Aucun résultat
                </span>
              </div>
              <div class="p-2">
                <span class="px-2 text-lg font-semibold text-gray-900 dark:text-white">
                  Utilisateurs
                </span>
                <ul class="py-1">
                  <li
                    v-for="item in users.slice(0, 5)"
                    :key="item.id"
                    class="px-5 py-2 text-sm text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-zinc-700 cursor-pointer"
                    @click="goTo(item.id, 'user')"
                  >
                    {{ item.name }}
                  </li>
                </ul>
                <span
                  v-if="users.length === 0"
                  class="ml-2 px-2 text-sm text-gray-900 dark:text-white"
                >
                  {{
                    this.user ? 'Aucun résultat' : 'Connectez-vous pour rechercher des utilisateurs'
                  }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div class="flex items-center gap-2 sm:gap-3">
          <RouterLink
            v-if="user"
            :to="`/user/me`"
            class="hidden md:inline-flex items-center gap-2 rounded-xl px-3 py-1.5 text-sm hover:bg-gray-100/50 dark:hover:bg-zinc-800 text-gray-900 dark:text-zinc-100"
          >
            <UserIcon />
            <span>{{ user.name || 'Utilisateur' }}</span>
          </RouterLink>

          <button
            class="hidden md:inline-flex items-center gap-2 rounded-xl border border-gray-300/80 dark:border-zinc-700 px-3 py-1.5 text-sm font-medium focus:outline-none focus-visible:ring focus-visible:ring-indigo-500 text-gray-900 dark:text-zinc-100 cursor-pointer"
            :class="
              user
                ? 'hover:bg-red-50 hover:text-red-600 hover:border-red-200 dark:hover:bg-red-900/20 dark:hover:text-red-400 dark:hover:border-red-800'
                : 'hover:bg-gray-100/50 dark:hover:bg-zinc-800'
            "
            @click="this.user ? logout() : login()"
          >
            {{ user ? 'Se déconnecter' : 'Se connecter' }}
          </button>
        </div>
      </div>

      <!-- PANNEAU MOBILE -->
      <div
        id="mobile-menu"
        class="md:hidden overflow-hidden transition-all duration-300"
        :class="hamburgerOpen ? 'max-h-96 py-3' : 'max-h-0 py-0'"
      >
        <div class="flex flex-col mx-2 gap-3 border-t border-gray-200/70 dark:border-zinc-800 pt-3">
          <div class="search-container">
            <input
              v-model="searchTerm"
              placeholder="Search..."
              class="w-full rounded-2xl bg-gradient-to-r dark:from-gray-700 dark:to-gray-700 px-5 py-2 text-sm font-semibold dark:text-white shadow-sm from-white to-zinc-100 text-gray-900"
              @input="search($event)"
              @focus="showSearchResults = true"
            />

            <div
              v-if="shouldShowSearchResults"
              class="absolute z-60 w-3/4 bg-white/90 dark:bg-zinc-800/90 rounded-2xl shadow-lg mt-2 overflow-hidden"
            >
              <div class="p-2">
                <span class="px-2 text-lg font-semibold text-gray-900 dark:text-white">
                  Restaurants
                </span>
                <ul class="py-1">
                  <li
                    v-for="item in restaurantsList.slice(0, 10)"
                    :key="item.id"
                    class="px-5 py-2 text-sm text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-zinc-700 cursor-pointer"
                    @click="goTo(item.id, 'restaurant')"
                  >
                    {{ item.name }}, {{ item.address }}
                  </li>
                </ul>
                <span
                  v-if="restaurantsList.length === 0"
                  class="ml-2 px-2 text-sm text-gray-900 dark:text-white"
                >
                  Aucun résultat
                </span>
              </div>
              <div class="p-2">
                <span class="px-2 text-lg font-semibold text-gray-900 dark:text-white">
                  Utilisateurs
                </span>
                <ul class="py-1">
                  <li
                    v-for="item in users.slice(0, 10)"
                    :key="item.id"
                    class="px-5 py-2 text-sm text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-zinc-700 cursor-pointer"
                    @click="goTo(item.id, 'user')"
                  >
                    {{ item.name }}
                  </li>
                </ul>
                <span
                  v-if="users.length === 0"
                  class="ml-2 px-2 text-sm text-gray-900 dark:text-white"
                >
                  Aucun résultat
                </span>
              </div>
            </div>
          </div>

          <div class="flex justify-between">
            <RouterLink
              v-if="user"
              :to="`/user/me`"
              class="inline-flex items-center gap-2 rounded-xl px-3 py-1.5 text-sm hover:bg-gray-100/50 dark:hover:bg-zinc-800 text-gray-900 dark:text-zinc-100"
            >
              <UserIcon />
              <span>{{ user.name || 'Utilisateur' }}</span>
            </RouterLink>
            <button
              class="inline-flex gap-2 rounded-xl border border-gray-300/80 dark:border-zinc-700 px-3 py-1.5 text-sm font-medium focus:outline-none focus-visible:ring focus-visible:ring-indigo-500 text-gray-900 dark:text-zinc-100 cursor-pointer"
              :class="
                user
                  ? 'hover:bg-red-50 hover:text-red-600 hover:border-red-200 dark:hover:bg-red-900/20 dark:hover:text-red-400 dark:hover:border-red-800'
                  : 'hover:bg-gray-100/50 dark:hover:bg-zinc-800'
              "
              @click="this.user ? logout() : login()"
            >
              {{ user ? 'Se déconnecter' : 'Se connecter' }}
            </button>
            <RouterLink
              v-if="user"
              :to="`/user/me`"
              class="inline-flex gap-2 text-sm px-3 py-1.5 text-gray-900 dark:text-zinc-100"
            >
              <user-icon />
              <span>{{ user.name || 'Utilisateur' }}</span>
            </RouterLink>
          </div>
        </div>
      </div>
    </nav>
    <auth-modal
      :isOpen="isAuthModalOpen"
      @close="closeAuthModal"
      @login-success="handleLoginSuccess"
    />
  </header>
</template>

<script>
import navigation from './navigation.js'
export default navigation
</script>

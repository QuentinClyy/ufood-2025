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
      <section
        class="mt-10 rounded-3xl border border-gray-200 bg-white p-8 shadow-sm dark:border-zinc-700 dark:bg-zinc-900"
      >
        <div class="flex justify-between space-x-4">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white">
            Visites de restaurants enregistrées
          </h2>
          <ExpandButton :isExpanded="visitsExpanded" @click="visitsExpanded = !visitsExpanded" />
        </div>

        <!-- If visits exist -->
        <div v-if="visitsExpanded" class="mt-4">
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
                  class="flex justify-between items-center rounded-xl border border-gray-200 bg-white p-4 shadow-sm hover:shadow-md transition dark:border-zinc-700 dark:bg-zinc-800 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:bg-gray-100/50 dark:hover:bg-zinc-700/50 cursor-pointer"
                  @click="goToRestaurant(visit.restaurant_id)"
                >
                  <div>
                    <div class="flex flex-row justify-start items-center">
                      <p class="text-lg font-semibold text-gray-900 dark:text-white">
                        {{ visit.restaurantName }}
                      </p>
                    </div>
                    <rating :rating="visit.rating" :loading="loading" />
                  </div>
                  <button
                    @click.stop="openVisitModal(visit, $event)"
                    class="mt-3 rounded-xl bg-gradient-to-r from-gray-900 to-gray-700 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:from-gray-800 hover:to-gray-600 hover:shadow-md dark:from-white dark:to-zinc-200 dark:text-gray-900 dark:hover:from-zinc-100 dark:hover:to-zinc-300 cursor-pointer"
                  >
                    Voir visite
                  </button>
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
        </div>
      </section>

      <!--Liste de favoris-->
      <section
        class="mt-10 rounded-3xl border border-gray-200 bg-white p-8 shadow-sm dark:border-zinc-700 dark:bg-zinc-900"
      >
        <div class="flex items-center justify-between gap-4 mb-4">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white">Listes de favoris</h2>

          <div class="flex items-center gap-2">
            <input
              v-model="newListName"
              type="text"
              placeholder="Nouvelle liste"
              class="px-3 py-1 text-sm rounded-xl border border-gray-300 dark:bg-zinc-800 dark:text-white dark:border-zinc-600"
              @keyup.enter="createList"
            />
            <button
              @click="createList"
              class="px-3 py-1 text-xs rounded-xl bg-gray-900 text-white hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-zinc-200"
            >
              Ajouter
            </button>
          </div>
        </div>

        <div v-if="loading">
          <div class="space-y-3">
            <div
              v-for="n in 2"
              :key="n"
              class="h-16 rounded-xl border border-gray-200 bg-white p-4 shadow-sm animate-pulse dark:border-zinc-700 dark:bg-zinc-800"
            ></div>
          </div>
        </div>

        <div v-else>
          <div
            v-for="list in favoriteLists"
            :key="list.id"
            class="mb-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-900"
          >
            <div class="flex items-center justify-between gap-3">
              <div class="flex items-center gap-2">
                <span
                  v-if="editingListId !== list.id"
                  class="text-lg font-semibold text-gray-900 dark:text-white cursor-pointer"
                  @click="startRenameList(list)"
                >
                  {{ list.name }}
                </span>
                <input
                  v-else
                  v-model="editingListName"
                  class="px-2 py-1 text-sm rounded-xl border border-gray-300 dark:bg-zinc-800 dark:text-white dark:border-zinc-600"
                  @keyup.enter="saveRenameList(list)"
                  @blur="saveRenameList(list)"
                  autofocus
                />
              </div>

              <div class="flex items-center gap-2">
                <button
                  @click="deleteList(list)"
                  class="text-[10px] px-2 py-1 rounded-lg border border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition"
                >
                  Supprimer
                </button>

                <ExpandButton :isExpanded="expandedLists[list.id]" @click="toggleList(list.id)" />
              </div>
            </div>

            <div v-if="expandedLists[list.id]" class="mt-3">
              <div v-if="list.restaurants && list.restaurants.length">
                <ul class="space-y-2">
                  <li
                    v-for="restaurant in list.restaurants"
                    :key="restaurant.id"
                    class="flex items-center justify-between px-3 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-100/60 hover:shadow-sm transition dark:border-zinc-700 dark:bg-zinc-800 dark:hover:bg-zinc-700/60 cursor-pointer"
                    @click="goToRestaurant(restaurant.id)"
                  >
                    <span class="text-sm font-medium text-gray-900 dark:text-white">
                      {{ restaurant.name }}
                    </span>
                    <button
                      @click.stop="removeFavorite(list, restaurant.id)"
                      class="text-[10px] px-2 py-1 rounded-lg border border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition"
                    >
                      Retirer
                    </button>
                  </li>
                </ul>
              </div>
              <div v-else class="text-xs text-gray-500 dark:text-zinc-400 mt-1">
                Aucun restaurant dans cette liste.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>

    <visit-modal
      :is-open="isVisitModalOpen"
      :visit="selectedVisit"
      :read-only="true"
      @close="closeVisitModal"
    />
  </div>
</template>

<script>
import user from './user'
export default user
</script>

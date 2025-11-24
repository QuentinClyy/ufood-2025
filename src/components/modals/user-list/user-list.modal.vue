<template>
  <Transition name="modal">
    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      @click.self="closeModal"
    >
      <div
        class="relative w-full max-w-md rounded-2xl border border-gray-200/70 bg-white shadow-xl dark:border-zinc-700/70 dark:bg-zinc-900"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <!-- Close button -->
        <button
          type="button"
          class="absolute right-4 top-4 rounded-lg p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-zinc-800 dark:hover:text-zinc-300 cursor-pointer"
          @click="closeModal"
          aria-label="Fermer"
        >
          <CloseIcon />
        </button>

        <!-- Modal content -->
        <div class="p-6">
          <h2 id="modal-title" class="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            {{ title }}
          </h2>

          <div class="space-y-4">
            <div v-if="users.length === 0" class="flex justify-center items-center">
              <span class="text-md text-gray-900 dark:text-white mb-2"> Aucun utilisateur </span>
            </div>
            <div v-else v-for="user in users" :key="user.id">
              <router-link
                :to="`/user/${user.id}`"
                @click="closeModal"
                class="flex items-center p-3 gap-4 rounded-xl border border-gray-200 bg-white hover:bg-gray-100/60 hover:shadow-sm transition dark:border-zinc-700 dark:bg-zinc-800 dark:hover:bg-zinc-700/60 cursor-pointer"
              >
                <img
                  v-if="user.avatar"
                  :src="user.avatar"
                  :alt="`Avatar de ${user.name}`"
                  class="w-10 h-10 rounded-full object-cover"
                />
                <UserIcon v-else class="text-gray-900 dark:text-white" />
                <div>
                  <p class="text-sm font-medium text-gray-900 dark:text-white">{{ user.name }}</p>
                  <p class="text-xs text-gray-500 dark:text-gray-400">{{ user.email }}</p>
                </div>
              </router-link>
            </div>
          </div>

          <!--          &lt;!&ndash; Link to restaurant page &ndash;&gt;-->
          <!--          <router-link-->
          <!--            v-if="restaurantId || visit.restaurant_id"-->
          <!--            :to="`/restaurant/${restaurantId || visit.restaurant_id}`"-->
          <!--            class="inline-flex items-center gap-1.5 text-sm text-rose-600 hover:text-rose-700 dark:text-rose-400 dark:hover:text-rose-300 transition mb-6 group"-->
          <!--            @click="closeModal"-->
          <!--          >-->
          <!--            <RightArrowIcon class="w-4 h-4 transition group-hover:translate-x-0.5" />-->
          <!--            <span class="group-hover:underline">Voir la page du restaurant</span>-->
          <!--          </router-link>-->
        </div>
      </div>
    </div>
  </Transition>
</template>

<script>
import userModal from '@/components/modals/user-list/user-list.modal.js'
export default userModal
</script>

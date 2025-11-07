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
          <close-icon />
        </button>

        <!-- Modal content -->
        <div class="p-6">
          <h2 id="modal-title" class="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            {{ readOnly ? `${visit.restaurantName}` : 'Enregistrer une visite' }}
          </h2>

          <form @submit.prevent="handleSubmit" class="space-y-5">
            <!-- Date of visit -->
            <div>
              <label
                for="visit-date"
                class="block text-sm font-medium text-gray-700 dark:text-zinc-300 mb-2"
              >
                Date de la visite <span v-if="!readOnly" class="text-rose-500">*</span>
              </label>
              <input
                v-if="!readOnly"
                id="visit-date"
                type="date"
                v-model="formData.date"
                :max="todayDate"
                required
                class="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 shadow-sm transition focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:focus:border-rose-400"
              />
              <span
                class="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 shadow-sm dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
                v-else
              >
                {{ visit.date.split('T')[0] }}
              </span>
            </div>

            <!-- Rating -->
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-zinc-300 mb-2">
                Note <span v-if="!readOnly" class="text-rose-500">*</span>
              </label>
              <rating v-if="!readOnly" v-model:rating="formData.rating" :clickable="true" />
              <rating v-else :rating="visit.rating" />
              <p v-if="!readOnly" class="mt-1 text-sm text-gray-500 dark:text-zinc-400">
                {{
                  formData.rating
                    ? `${formData.rating} étoile${formData.rating > 1 ? 's' : ''}`
                    : 'Sélectionnez une note'
                }}
              </p>
            </div>

            <!-- Comment (optional) -->
            <div>
              <label
                v-if="!readOnly || visit.comment"
                for="visit-comment"
                class="block text-sm font-medium text-gray-700 dark:text-zinc-300 mb-2"
              >
                Commentaire <span v-if="!readOnly" class="text-gray-400 text-xs">(optionnel)</span>
              </label>
              <textarea
                id="visit-comment"
                v-model="commentValue"
                rows="4"
                :readonly="readOnly"
                placeholder="Partagez votre expérience..."
                class="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 shadow-sm transition dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder-zinc-500 resize-none"
                :class="{
                  'focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/20 dark:focus:border-rose-400':
                    !readOnly,
                  'focus:ring-0 focus:outline-none focus:shadow-none': readOnly,
                }"
              />
            </div>
            <!-- Link to restaurant page -->
            <router-link
              v-if="restaurantId || visit.restaurant_id"
              :to="`/restaurant/${restaurantId || visit.restaurant_id}`"
              class="inline-flex items-center gap-1.5 text-sm text-rose-600 hover:text-rose-700 dark:text-rose-400 dark:hover:text-rose-300 transition mb-6 group"
              @click="closeModal"
            >
              <right-arrow-icon class="w-4 h-4 transition group-hover:translate-x-0.5" />
              <span class="group-hover:underline">Voir la page du restaurant</span>
            </router-link>

            <!-- Action buttons -->
            <div v-if="!readOnly" class="flex gap-3 pt-2">
              <button
                type="button"
                @click="closeModal"
                class="flex-1 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700 cursor-pointer"
              >
                Annuler
              </button>
              <button
                type="submit"
                :disabled="!isFormValid || isSubmitting"
                class="flex-1 rounded-xl bg-gradient-to-r from-rose-500 to-rose-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:from-rose-600 hover:to-rose-700 hover:shadow-md disabled:from-gray-300 disabled:to-gray-300 disabled:cursor-not-allowed dark:disabled:from-zinc-700 dark:disabled:to-zinc-700 cursor-pointer"
              >
                {{ isSubmitting ? 'Enregistrement...' : 'Enregistrer' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script>
import visitModal from '@/components/modals/visit-modal/visit-modal.js'
export default visitModal
</script>

<style></style>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="isOpen"
        class="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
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
              {{ isLogin ? 'Connexion' : 'Inscription' }}
            </h2>

            <form @submit.prevent="handleSubmit" class="space-y-5">
              <!-- Name (Register only) -->
              <div v-if="!isLogin">
                <label
                  for="auth-name"
                  class="block text-sm font-medium text-gray-700 dark:text-zinc-300 mb-2"
                >
                  Nom <span class="text-rose-500">*</span>
                </label>
                <input
                  id="auth-name"
                  type="text"
                  v-model="formData.name"
                  required
                  class="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 shadow-sm transition focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:focus:border-rose-400"
                  placeholder="Votre nom"
                />
              </div>

              <!-- Email -->
              <div>
                <label
                  for="auth-email"
                  class="block text-sm font-medium text-gray-700 dark:text-zinc-300 mb-2"
                >
                  Courriel <span class="text-rose-500">*</span>
                </label>
                <input
                  id="auth-email"
                  type="text"
                  v-model="formData.email"
                  required
                  class="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 shadow-sm transition focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:focus:border-rose-400"
                  placeholder="exemple@email.com"
                />
              </div>

              <!-- Password -->
              <div>
                <label
                  for="auth-password"
                  class="block text-sm font-medium text-gray-700 dark:text-zinc-300 mb-2"
                >
                  Mot de passe <span class="text-rose-500">*</span>
                </label>
                <input
                  id="auth-password"
                  type="password"
                  v-model="formData.password"
                  required
                  class="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 shadow-sm transition focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:focus:border-rose-400"
                  placeholder="••••••••"
                />
              </div>

              <!-- Confirm Password -->
              <div v-if="!isLogin">
                <label
                  for="auth-confirm-password"
                  class="block text-sm font-medium text-gray-700 dark:text-zinc-300 mb-2"
                >
                  Mot de passe <span class="text-rose-500">*</span>
                </label>
                <input
                  id="auth-confirm-password"
                  type="password"
                  v-model="formData.confirmPassword"
                  required
                  class="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 shadow-sm transition focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:focus:border-rose-400"
                  placeholder="••••••••"
                />
              </div>

              <!-- Error Message -->
              <div
                v-if="errorMessage"
                class="rounded-lg bg-rose-50 p-3 text-sm text-rose-600 dark:bg-rose-900/20 dark:text-rose-400"
              >
                {{ errorMessage }}
              </div>

              <!-- Toggle Mode -->
              <div class="text-sm text-center text-gray-600 dark:text-zinc-400">
                {{ isLogin ? 'Pas encore de compte ?' : 'Déjà un compte ?' }}
                <button
                  type="button"
                  class="font-medium text-rose-600 hover:text-rose-500 dark:text-rose-400 dark:hover:text-rose-300 cursor-pointer"
                  @click="toggleMode"
                >
                  {{ isLogin ? "S'inscrire" : 'Se connecter' }}
                </button>
              </div>

              <!-- Action buttons -->
              <div class="flex gap-3 pt-2">
                <button
                  type="button"
                  @click="closeModal"
                  class="flex-1 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700 cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  :disabled="isSubmitting"
                  class="flex-1 rounded-xl bg-gradient-to-r from-rose-500 to-rose-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:from-rose-600 hover:to-rose-700 hover:shadow-md disabled:from-gray-300 disabled:to-gray-300 disabled:cursor-not-allowed dark:disabled:from-zinc-700 dark:disabled:to-zinc-700 cursor-pointer"
                >
                  {{ isSubmitting ? 'Chargement...' : isLogin ? 'Se connecter' : "S'inscrire" }}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script>
import authModal from './auth.modal.js'
export default authModal
</script>

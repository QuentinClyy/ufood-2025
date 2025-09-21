<template>
  <button
    type="button"
    class="cursor-pointer inline-flex items-center justify-center w-7 h-7 rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:bg-gray-50 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:hover:bg-zinc-700"
    :aria-pressed="isFavorite"
    aria-label="Toggle favorite"
    @click.stop="$emit('click')"
  >
    <svg
      v-if="!isFavorite"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      stroke="currentColor"
      class="w-5 h-5 fill-none stroke-rose-500 dark:stroke-rose-400 transition-colors duration-200"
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
    <svg
      v-else
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      class="w-5 h-5 fill-rose-500 dark:fill-rose-400 transition-colors duration-200"
    >
      <path
        d="M4.318 6.318a4.5 4.5 0 0 1 6.364 0L12 7.636l1.318-1.318a4.5
                                   4.5 0 0 1 6.364 6.364L12 21.364l-7.682-7.682a4.5
                                   4.5 0 0 1 0-6.364z"
      />
    </svg>
  </button>
</template>
<script>
export default {
  name: 'favorite-button',
  props: {
    isFavorite: {
      type: Boolean,
      required: true,
    },
  },
  emits: ['click'],
}
</script>

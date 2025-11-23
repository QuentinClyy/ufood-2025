<template>
  <button
    type="button"
    class="cursor-pointer inline-flex items-center justify-center w-7 h-7 rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:bg-gray-50 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:hover:bg-zinc-700"
    :aria-pressed="isFavorite"
    :disabled="disabled"
    aria-label="Toggle favorite"
    @click.stop="$emit('click')"
  >
    <HeartIcon :filled="isFavorite" :color="'rose'" />
  </button>
</template>
<script>
import HeartIconIcon from '@/assets/icons/heart.icon.vue'

export default {
  name: 'favorite-button',
  components: { HeartIcon: HeartIconIcon },
  props: {
    isFavorite: {
      type: Boolean,
      required: true,
    },
    disabled: {
      type: Boolean,
      required: false,
    },
  },
  emits: ['click'],
}
</script>

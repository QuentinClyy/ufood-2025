<template>
  <button
    type="button"
    class="cursor-pointer inline-flex items-center justify-center w-7 h-7 rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:bg-gray-50 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:hover:bg-zinc-700"
    :aria-pressed="isExpanded"
    :disabled="disabled"
    aria-label="Toggle favorite"
    @click.stop="$emit('click')"
  >
    <ExpandIcon :isExpanded="isExpanded" />
  </button>
</template>
<script>
import ExpandIconIcon from '@/assets/icons/expand.icon.vue'

export default {
  name: 'expand-button',
  components: { ExpandIcon: ExpandIconIcon },
  props: {
    isExpanded: {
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

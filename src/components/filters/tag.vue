<template>
  <span
    v-if="loading"
    class="flex flex-grow h-4 rounded-full bg-gray-200 dark:bg-zinc-700 animate-pulse"
  />
  <span
    v-else
    class="flex justify-center gap-1 rounded-full select-none px-2 py-0.5 text-xs font-medium ring-1"
    :class="classes"
    @click="clickable ? $emit('click') : null"
  >
    {{ text }}
  </span>
</template>

<script>
export default {
  name: 'tag',
  props: {
    loading: {
      type: Boolean,
      default: true,
    },
    text: {
      type: String,
      required: false,
    },
    color: {
      type: String,
      default: 'rose',
    },
    clickable: {
      type: Boolean,
      default: false,
    },
    active: {
      type: Boolean,
      default: false,
    },
  },
  emits: ['click'],
  computed: {
    classes() {
      const baseColors = {
        [`bg-${this.color}-500/20`]: true,
        [`text-${this.color}-700`]: true,
        [`ring-${this.color}-500/20`]: true,
        [`dark:text-${this.color}-300`]: true,
      }

      const clickableBaseClasses = {
        'cursor-pointer': true,
        'transition-colors duration-200': true,
        [`hover:bg-${this.color}-500/30`]: true,
      }

      if (this.active) {
        return {
          ...clickableBaseClasses,
          [`bg-${this.color}-500/50`]: true,
          'text-white': true,
          [`ring-${this.color}-500/20`]: true,
        }
      } else if (this.clickable) {
        return {
          ...baseColors,
          ...clickableBaseClasses,
        }
      } else {
        return baseColors
      }
    },
  },
}
</script>

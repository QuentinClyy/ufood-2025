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
const baseColors = {
  rose: `bg-rose-500/20 text-rose-700 ring-rose-500/20 dark:text-rose-300`,
  emerald: `bg-emerald-500/20 text-emerald-700 ring-emerald-500/20 dark:text-emerald-300`,
}

const clickableColors = {
  rose: `hover:bg-rose-500/30`,
  emerald: `hover:bg-emerald-500/30`,
}

const activeColors = {
  rose: `bg-rose-500/50 text-white ring-rose-500/20`,
  emerald: `bg-emerald-500/50 text-white ring-emerald-500/20`,
}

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
      let classList = baseColors[this.color]
      const classClickable = ' cursor-pointer transition-colors duration-200 '

      if (this.active) {
        classList = classClickable + activeColors[this.color]
      } else if (this.clickable) {
        classList += classClickable + clickableColors[this.color]
      }

      return classList
    },
  },
}
</script>

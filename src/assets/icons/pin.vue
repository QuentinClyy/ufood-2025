<template>
  <svg v-if="small" :class="size + classes" viewBox="0 0 24 24">
    <path
      d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
    />
  </svg>
  <svg v-else class="w-5 h-5 fill-none stroke-gray-600 dark:stroke-zinc-400" viewBox="0 0 24 24">
    <path
      stroke-linecap="round"
      stroke-linejoin="round"
      stroke-width="2"
      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
    />
    <path
      stroke-linecap="round"
      stroke-linejoin="round"
      stroke-width="2"
      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
    />
  </svg>
</template>

<script>
export default {
  name: 'PinIcon',
  props: {
    small: {
      type: Boolean,
      default: false,
    },
    darkMode: {
      type: Boolean,
      default: false,
    },
    size: {
      type: String,
      default: ' w-5 h-5 ',
    },
  },
  computed: {
    classes() {
      return this.darkMode ? ' dark:fill-zinc-400 mt-0.5 ' : ''
    },
  },
}
</script>

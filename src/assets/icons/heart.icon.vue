<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    class="w-5 h-5 transition-colors duration-200"
    :class="classes"
  >
    <path
      d="M4.318 6.318a4.5 4.5 0 0 1 6.364 0L12 7.636l1.318-1.318a4.5
                                   4.5 0 0 1 6.364 6.364L12 21.364l-7.682-7.682a4.5
                                   4.5 0 0 1 0-6.364z"
    />
  </svg>
</template>
<script>
const strokeColorClasses = {
  rose: 'fill-none stroke-rose-500 dark:stroke-rose-400',
}

const filledColorClasses = {
  rose: 'fill-rose-500 dark:fill-rose-400',
}

export default {
  name: 'HeartIcon',
  props: {
    color: {
      type: String,
      default: 'rose',
    },
    filled: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    classes() {
      return this.filled ? filledColorClasses[this.color] : strokeColorClasses[this.color]
    },
  },
}
</script>

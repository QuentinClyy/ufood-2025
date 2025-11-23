<template>
  <svg class="w-4 h-4" :class="classColor" viewBox="0 0 24 24">
    <path
      d="M21.71 11.29l-9-9a.996.996 0 00-1.41 0l-9 9a1.003 1.003 0 000 1.42l9 9a1.003 1.003 0 001.42 0l9-9a1.003 1.003 0 000-1.42zM14 14.5V12h-4v3H8v-4c0-.55.45-1 1-1h5V7.5l3.5 3.5-3.5 3.5z"
    />
  </svg>
</template>

<script>
const classColors = {
  blue: ' fill-blue-600 ',
  gray: ' fill-gray-600 ',
}

export default {
  name: 'DirectionIcon',
  props: {
    color: {
      type: String,
      default: 'blue',
      validator: (value) => ['blue', 'gray'].includes(value),
    },
  },
  computed: {
    classColor() {
      return classColors[this.color]
    },
  },
}
</script>

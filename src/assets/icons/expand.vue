<template>
  <svg class="w-5 h-5 stroke-gray-600 dark:stroke-zinc-400 mt-0.5" viewBox="0 0 24 24">
    <polyline
      v-if="!isExpanded"
      points="5 8.5 12 15.5 19 8.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      stroke-width="2"
    />

    <polyline
      v-else
      points="5 15.5 12 8.5 19 15.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      stroke-width="2"
    />
  </svg>
</template>

<script>
export default {
  name: 'ExpandIcon',
  props: {
    isExpanded: {
      type: Boolean,
      required: true,
    },
  },
}
</script>

<template>
  <span
    v-if="loading"
    class="h-4 flex flex-grow rounded-full bg-gray-200 dark:bg-zinc-700 animate-pulse"
  />
  <div v-else class="flex items-center select-none">
    <div v-if="clickable" class="flex items-center">
      <span
        v-for="index in 5"
        :key="index"
        class="px-1 font-bold transition-colors duration-200 cursor-pointer"
        :class="{
          'fill-yellow-500': index <= (hoverRating > 0 ? hoverRating : selectedRating),
          'fill-gray-600 hover:fill-yellow-500':
            index > (hoverRating > 0 ? hoverRating : selectedRating),
        }"
        @click="selectedRating = index"
        @mouseenter="hoverRating = index"
        @mouseleave="hoverRating = 0"
      >
        <StarIcon />
      </span>
    </div>
    <div v-else class="flex items-center">
      <span v-for="i in filledStars" :key="i" class="px-0.5 fill-yellow-500 select-none">
        <StarIcon />
      </span>
      <span v-for="i in emptyStars" :key="i" class="fill-gray-600 px-0.5 select-none">
        <StarIcon />
      </span>
      <span
        class="ml-2 inline-flex items-center rounded-full bg-white/70 px-2.5 py-1 font-medium text-gray-900 ring-1 ring-gray-200 backdrop-blur-sm dark:bg-zinc-800/60 dark:text-zinc-100 dark:ring-zinc-700"
      >
        {{ displayRating }}/5
      </span>
    </div>
  </div>
</template>

<script>
import StarIconIcon from '@/assets/icons/star.icon.vue'

export default {
  name: 'rating',
  components: {
    StarIcon: StarIconIcon,
  },
  props: {
    rating: {
      type: Number || undefined,
      required: true,
      validator: (value) => value >= 0 && value <= 5,
    },
    clickable: {
      type: Boolean,
      default: false,
    },
    loading: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      hoverRating: 0,
      selectedRating: this.rating,
    }
  },
  emits: ['update:rating'],
  watch: {
    rating(newRating) {
      this.selectedRating = newRating
    },
    selectedRating(newRating) {
      this.$emit('update:rating', newRating)
    },
  },
  computed: {
    filledStars() {
      return Math.round(this.clickable ? this.selectedRating : this.rating)
    },
    emptyStars() {
      return 5 - Math.round(this.clickable ? this.selectedRating : this.rating)
    },
    displayRating() {
      const roundedValue = Math.round(this.rating * 10) / 10
      return roundedValue % 1 === 0 ? roundedValue : roundedValue.toFixed(1)
    },
  },
}
</script>

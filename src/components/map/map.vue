<template>
  <div
    class="relative overflow-hidden rounded-2xl border border-gray-200/70 bg-white shadow-sm dark:border-zinc-700/70 dark:bg-zinc-900"
  >
    <div
      id="mapContainer"
      class="aspect-[16/9] lg:aspect-[21/9] bg-gray-100 dark:bg-zinc-800 flex items-center justify-center"
      style="border: 0"
    />
    <div class="absolute bottom-4 left-4">
      <ToggleButton :toggled="showFullMap" @update:toggled="toggleShowFullMap($event)">
      </ToggleButton>
    </div>
  </div>
</template>

<script>
import map from './map.js'
export default map
</script>

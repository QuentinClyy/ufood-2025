<template>
  <div id="app">
    <Navigation></Navigation>
    <router-view></router-view>
    <ToastContainer ref="toastContainer"></ToastContainer>
  </div>
</template>

<script setup>
import Navigation from './components/navigation/navigation.vue'
import ToastContainer from '@/components/toasts/toast.vue'
import { registerToast } from '@/util/toast-manager.helper.js'
import { onMounted, ref } from 'vue'

const toastContainer = ref(null)

onMounted(() => {
  registerToast(toastContainer.value)
})
</script>

<style></style>

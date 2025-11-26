<template>
  <div
    class="fixed top-4 left-1/2 -translate-x-1/2 z-[9999] flex flex-col gap-3 w-auto px-4 pointer-events-none select-none"
  >
    <TransitionGroup name="toastContainer" tag="div">
      <div
        v-for="toast in toasts"
        :key="toast.id"
        class="rounded-3xl px-4 py-3 shadow-lg text-white whitespace-nowrap my-1"
        :class="toastsClasses[toast.type]"
      >
        {{ toast.message }}
      </div>
    </TransitionGroup>
  </div>
</template>

<script>
export default {
  name: 'ToastContainer',
  data() {
    return {
      toasts: [],
      toastsClasses: {
        success: 'bg-emerald-700',
        error: 'bg-red-700',
        warning: 'bg-amber-700',
      },
    }
  },
  methods: {
    addToast(message, type = 'success') {
      const id = Date.now()
      this.toasts.push({ id, message, type })

      if (this.toasts.length > 3) this.toasts.splice(0, this.toasts.length - 3)

      setTimeout(() => {
        this.toasts = this.toasts.filter((t) => t.id !== id)
      }, 3000)
    },
  },
}
</script>

<style>
.toastContainer-enter-from {
  opacity: 0;
  transform: translateY(-20px);
}

.toastContainer-enter-to {
  opacity: 1;
  transform: translateY(0);
}

.toastContainer-enter-active {
  transition: all 0.25s ease-out;
}

.toastContainer-leave-from {
  opacity: 1;
  transform: translateY(0);
}

.toastContainer-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

.toastContainer-leave-active {
  transition: all 0.25s ease-in;
}
</style>

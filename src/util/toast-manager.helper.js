let toastRef = null

export function registerToast(ref) {
  toastRef = ref
}

export function showToast(message, type = 'success') {
  toastRef?.addToast(message, type)
}

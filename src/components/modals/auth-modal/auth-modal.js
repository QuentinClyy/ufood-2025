import CloseIcon from '@/assets/icons/close.icon.vue'
import AuthService from '@/services/auth.service.js'

const authService = new AuthService()

export default {
  name: 'AuthModal',
  components: { CloseIcon },
  props: {
    isOpen: {
      type: Boolean,
      required: true,
    },
  },
  emits: ['close', 'login-success'],
  data() {
    return {
      isLogin: true,
      formData: {
        name: '',
        email: '',
        password: '',
      },
      isSubmitting: false,
      errorMessage: '',
    }
  },
  methods: {
    closeModal() {
      if (!this.isSubmitting) {
        this.$emit('close')
        this.resetForm()
      }
    },
    resetForm() {
      this.formData = {
        name: '',
        email: '',
        password: '',
      }
      this.isLogin = true
      this.errorMessage = ''
    },
    toggleMode() {
      this.isLogin = !this.isLogin
      this.errorMessage = ''
    },
    async handleSubmit() {
      this.isSubmitting = true
      this.errorMessage = ''

      try {
        let user
        if (this.isLogin) {
          user = await authService.login(this.formData.email, this.formData.password)
        } else {
          user = await authService.signup(
            this.formData.name,
            this.formData.email,
            this.formData.password,
          )
        }

        this.$emit('login-success', user)
        this.closeModal()
      } catch (error) {
        console.error('Auth error:', error)
        this.errorMessage = this.isLogin
          ? 'Combinaison courriel et mot de passe invalide.'
          : "Erreur lors de l'inscription. Veuillez réessayer."
      } finally {
        this.isSubmitting = false
      }
    },
  },
  watch: {
    isOpen(newVal) {
      if (newVal) {
        this.resetForm()
      }
    },
  },
}

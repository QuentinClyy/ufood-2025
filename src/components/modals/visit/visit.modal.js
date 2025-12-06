import Rating from '@/components/filters/rating.vue'
import CloseIcon from '@/assets/icons/close.icon.vue'
import RightArrowIcon from '@/assets/icons/right-arrow.icon.vue'
import rating from '@/components/filters/rating.vue'
import { showToast } from '@/util/toast-manager.helper.js'

export default {
  name: 'VisitModal',
  components: { RightArrowIcon, CloseIcon, Rating },
  props: {
    isOpen: {
      type: Boolean,
      required: true,
    },
    restaurantId: {
      type: String,
      required: false,
    },
    readOnly: {
      type: Boolean,
      default: false,
    },
    visit: {
      type: Object,
      required: false,
    },
  },
  emits: ['close', 'submit'],
  data() {
    return {
      formData: {
        date: '',
        rating: 0,
        comment: '',
      },
      isSubmitting: false,
    }
  },
  computed: {
    rating() {
      return rating
    },
    todayDate() {
      return new Date().toISOString().split('T')[0]
    },
    isFormValid() {
      return this.formData.date && this.formData.rating > 0
    },
    commentValue: {
      get() {
        return this.readOnly ? this.visit.comment : this.formData.comment
      },
      set(newValue) {
        if (!this.readOnly) {
          this.formData.comment = newValue
        }
      },
    },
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
        date: '',
        rating: 0,
        comment: '',
      }
    },
    async handleSubmit() {
      if (!this.isFormValid || this.isSubmitting) return

      const todayStr = new Date().toISOString().split('T')[0]
      if (this.formData.date > todayStr) {
        showToast('La date ne peut pas être dans le futur', 'error')
        return
      }

      this.isSubmitting = true

      try {
        await this.$emit('submit', { ...this.formData })
        this.resetForm()
      } catch (error) {
        showToast('Error submitting visit', 'error')
        console.error('Error submitting visit:', error)
      } finally {
        this.isSubmitting = false
      }
    },
  },
  watch: {
    isOpen(newVal) {
      if (newVal) {
        // Set default date to today when modal opens
        this.formData.date = this.todayDate
      }
    },
  },
}

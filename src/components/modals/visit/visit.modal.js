import Rating from '@/components/filters/rating.vue'
import CloseIconIcon from '@/assets/icons/close.icon.vue'
import RightArrowIconIcon from '@/assets/icons/right-arrow.icon.vue'
import rating from '@/components/filters/rating.vue'

export default {
  name: 'VisitModal',
  components: { RightArrowIcon: RightArrowIconIcon, CloseIcon: CloseIconIcon, Rating },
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

      this.isSubmitting = true

      try {
        await this.$emit('submit', { ...this.formData })
        this.resetForm()
      } catch (error) {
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

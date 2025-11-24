import CloseIcon from '@/assets/icons/close.icon.vue'
import RightArrowIcon from '@/assets/icons/right-arrow.icon.vue'
import UserIcon from '@/assets/icons/user.icon.vue'

export default {
  name: 'UserListModal',
  components: { UserIcon, RightArrowIcon, CloseIcon },
  props: {
    isOpen: {
      type: Boolean,
      required: true,
    },
    users: {
      type: Array,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
  },
  emits: ['close', 'goToUser'],
  methods: {
    closeModal() {
      this.$emit('close')
    },
  },
}

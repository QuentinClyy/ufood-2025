// tests/unit/components/auth.modal.test.js
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'

// ⚠️ Ces mocks sont "hoisted" pour être dispo dans vi.mock
const { loginMock, signupMock } = vi.hoisted(() => ({
  loginMock: vi.fn(),
  signupMock: vi.fn(),
}))

vi.mock('@/services/auth.service.js', () => {
  const AuthServiceMock = vi.fn().mockImplementation(() => ({
    login: loginMock,
    signup: signupMock,
  }))

  return {
    default: AuthServiceMock,
  }
})

vi.mock('@/util/toast-manager.helper.js', () => ({
  showToast: vi.fn(),
}))

import AuthModal from '@/components/modals/auth/auth.modal.js'

describe('AuthModal', () => {
  const factory = (props = {}) =>
    mount(AuthModal, {
      props: {
        isOpen: true,
        ...props,
      },
    })

  beforeEach(() => {
    loginMock.mockReset()
    signupMock.mockReset()
  })

  it('toggleMode inverse le mode login/signup', async () => {
    const wrapper = factory()

    expect(wrapper.vm.isLogin).toBe(true)

    await wrapper.vm.toggleMode()
    expect(wrapper.vm.isLogin).toBe(false)

    await wrapper.vm.toggleMode()
    expect(wrapper.vm.isLogin).toBe(true)
  })

  it('affiche une erreur si les mots de passe ne correspondent pas en signup', async () => {
    const wrapper = factory()

    // passer en mode signup
    await wrapper.vm.toggleMode()
    expect(wrapper.vm.isLogin).toBe(false)

    wrapper.vm.formData.name = 'Test'
    wrapper.vm.formData.email = 'test@example.com'
    wrapper.vm.formData.password = '123456'
    wrapper.vm.formData.confirmPassword = '654321'

    await wrapper.vm.handleSubmit()

    expect(wrapper.vm.errorMessage).toBe('Les mots de passe ne correspondent pas.')
    expect(signupMock).not.toHaveBeenCalled()
  })
})

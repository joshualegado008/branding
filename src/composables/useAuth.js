// src/composables/useAuth.js
// ─────────────────────────────────────────────
// All authentication logic for SLU Branding
// Inventory Management System
// ─────────────────────────────────────────────

import { ref, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { USERS, MAX_ATTEMPTS, LOCKOUT_SECS, SESSION_KEY } from '@/constants/users'

export function useAuth() {
  const router = useRouter()

  // ── Form state ────────────────────────────
  const form = ref({ username: '', password: '' })
  const errors = ref({ username: '', password: '' })
  const globalError = ref('')
  const focusedField = ref('')
  const showPassword = ref(false)
  const rememberMe = ref(false)

  // ── UI state ──────────────────────────────
  const isLoading = ref(false)
  const loginSuccess = ref(false)
  const loggedInUser = ref('')

  // ── Lockout state ─────────────────────────
  const loginAttempts = ref(0)
  const isLockedOut = ref(false)
  const lockoutCountdown = ref(0)

  // ── Toast state ───────────────────────────
  const toast = ref({ show: false, message: '' })

  // ── Timers ────────────────────────────────
  let lockoutTimer = null
  let toastTimer = null

  // ── Clear field errors on input ───────────
  // These are single-call methods used by @input
  // so the template never needs multi-line expressions

  function clearUsernameError() {
    errors.value.username = ''
    globalError.value = ''
  }

  function clearPasswordError() {
    errors.value.password = ''
    globalError.value = ''
  }

  // ── Quick-fill from chips ─────────────────
  function fillCredentials(username, password) {
    form.value.username = username
    form.value.password = password
    errors.value.username = ''
    errors.value.password = ''
    globalError.value = ''
  }

  // ── Toast ─────────────────────────────────
  function showToast(message, duration = 3500) {
    if (toastTimer) clearTimeout(toastTimer)
    toast.value = { show: true, message }
    toastTimer = setTimeout(() => {
      toast.value.show = false
    }, duration)
  }

  function handleForgotPassword() {
    showToast('Please contact your system administrator to reset your password.')
  }

  // ── Lockout ───────────────────────────────
  function startLockout() {
    isLockedOut.value = true
    lockoutCountdown.value = LOCKOUT_SECS

    lockoutTimer = setInterval(() => {
      lockoutCountdown.value--
      if (lockoutCountdown.value <= 0) {
        clearInterval(lockoutTimer)
        isLockedOut.value = false
        loginAttempts.value = 0
        globalError.value = ''
      }
    }, 1000)
  }

  // ── Validation ────────────────────────────
  function validate() {
    let valid = true
    errors.value.username = ''
    errors.value.password = ''
    globalError.value = ''

    if (!form.value.username.trim()) {
      errors.value.username = 'Username is required'
      valid = false
    }

    if (!form.value.password) {
      errors.value.password = 'Password is required'
      valid = false
    } else if (form.value.password.length < 6) {
      errors.value.password = 'Password must be at least 6 characters'
      valid = false
    }

    return valid
  }

  // ── Submit ────────────────────────────────
  async function submit() {
    if (isLoading.value || isLockedOut.value) return
    if (!validate()) return

    isLoading.value = true

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1200))

    const matchedUser = USERS.find(
      (u) => u.username === form.value.username.trim() && u.password === form.value.password,
    )

    if (matchedUser) {
      // Success — persist session
      const session = {
        username: matchedUser.username,
        name: matchedUser.name,
        role: matchedUser.role,
        loggedInAt: new Date().toISOString(),
      }

      if (rememberMe.value) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(session))
      } else {
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(session))
      }

      isLoading.value = false
      loginAttempts.value = 0
      loggedInUser.value = matchedUser.name
      loginSuccess.value = true

      setTimeout(() => router.push('/dashboard'), 1800)
    } else {
      // Failure — track attempts
      isLoading.value = false
      loginAttempts.value++

      if (loginAttempts.value >= MAX_ATTEMPTS) {
        globalError.value = 'Too many failed attempts. Account temporarily locked.'
        startLockout()
      } else {
        globalError.value = `Incorrect username or password. (${loginAttempts.value}/${MAX_ATTEMPTS} attempts)`
      }
    }
  }

  // ── Cleanup ───────────────────────────────
  onUnmounted(() => {
    if (lockoutTimer) clearInterval(lockoutTimer)
    if (toastTimer) clearTimeout(toastTimer)
  })

  // ── Exposed API ───────────────────────────
  return {
    form,
    errors,
    globalError,
    focusedField,
    showPassword,
    rememberMe,
    isLoading,
    loginSuccess,
    loggedInUser,
    loginAttempts,
    isLockedOut,
    lockoutCountdown,
    toast,
    maxAttempts: MAX_ATTEMPTS,
    // methods
    clearUsernameError,
    clearPasswordError,
    fillCredentials,
    handleForgotPassword,
    submit,
  }
}

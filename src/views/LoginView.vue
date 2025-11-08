<template>
  <div class="min-vh-100 d-flex align-items-center justify-content-center gradient-bg">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-md-5">
          <div class="card shadow-lg border-0 rounded-4">
            <div class="card-body p-5">
              <div class="text-center mb-4">
                <div class="mb-3">
                  <Sparkles :size="48" class="text-primary" />
                </div>
                <h2 class="fw-bold">Квиз, плиз!</h2>
                <p class="text-muted">Платформа для викторин<br>г. Ростов-на-Дону</p>
              </div>

              <form @submit.prevent="handleLogin">
                <div class="mb-3">
                  <label class="form-label">Логин</label>
                  <div class="input-group">
                    <span class="input-group-text">
                      <User :size="20" />
                    </span>
                    <input
                      v-model="username"
                      type="text"
                      class="form-control"
                      placeholder="Введите логин"
                      required
                    />
                  </div>
                </div>

                <div class="mb-4">
                  <label class="form-label">Пароль</label>
                  <div class="input-group">
                    <span class="input-group-text">
                      <Lock :size="20" />
                    </span>
                    <input
                      v-model="password"
                      type="password"
                      class="form-control"
                      placeholder="Введите пароль"
                      required
                    />
                  </div>
                </div>

                <div v-if="error" class="alert alert-danger" role="alert">
                  <AlertCircle :size="20" class="me-2" />
                  {{ error }}
                </div>

                <button type="submit" class="btn btn-gradient w-100 py-2 fw-semibold">
                  Войти
                </button>
              </form>

              <div class="mt-4 text-center">
                <p class="mb-0">
                  Нет аккаунта?
                  <router-link to="/register" class="text-primary fw-semibold">Зарегистрироваться</router-link>
                </p>
              </div>

              <div class="mt-3 p-3 bg-light rounded">
                <p class="small mb-2 fw-semibold">Тестовые аккаунты:</p>
                <p class="small mb-1"><strong>Администратор:</strong> admin / admin123</p>
                <p class="small mb-0"><strong>Участник:</strong> participant / participant123</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { User, Lock, Sparkles, AlertCircle } from 'lucide-vue-next'

const router = useRouter()
const authStore = useAuthStore()

const username = ref('')
const password = ref('')
const error = ref('')

function handleLogin() {
  error.value = ''
  
  if (authStore.login(username.value, password.value)) {
    const role = authStore.user.role
    router.push({ name: role === 'admin' ? 'admin' : 'participant' })
  } else {
    error.value = 'Неверный логин или пароль'
  }
}
</script>

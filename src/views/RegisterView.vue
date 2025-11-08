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
                <h2 class="fw-bold">Регистрация</h2>
                <p class="text-muted">Создайте аккаунт для участия в викторинах</p>
              </div>

              <form @submit.prevent="handleRegister">
                <div class="mb-3">
                  <label class="form-label">Имя</label>
                  <div class="input-group">
                    <span class="input-group-text">
                      <User :size="20" />
                    </span>
                    <input
                      v-model="name"
                      type="text"
                      class="form-control"
                      placeholder="Введите ваше имя"
                      required
                    />
                  </div>
                </div>

                <div class="mb-3">
                  <label class="form-label">Email</label>
                  <div class="input-group">
                    <span class="input-group-text">
                      <Mail :size="20" />
                    </span>
                    <input
                      v-model="email"
                      type="email"
                      class="form-control"
                      placeholder="Введите email"
                      required
                    />
                  </div>
                </div>

                <div class="mb-3">
                  <label class="form-label">Логин</label>
                  <div class="input-group">
                    <span class="input-group-text">
                      <UserCheck :size="20" />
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
                  Зарегистрироваться
                </button>
              </form>

              <div class="mt-4 text-center">
                <p class="mb-0">
                  Уже есть аккаунт?
                  <router-link to="/" class="text-primary fw-semibold">Войти</router-link>
                </p>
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
import { User, Lock, Sparkles, AlertCircle, Mail, UserCheck } from 'lucide-vue-next'

const router = useRouter()
const authStore = useAuthStore()

const name = ref('')
const email = ref('')
const username = ref('')
const password = ref('')
const error = ref('')

function handleRegister() {
  error.value = ''

  if (authStore.register(username.value, password.value, name.value, email.value)) {
    router.push({ name: 'login' })
  } else {
    error.value = 'Пользователь с таким логином или email уже существует'
  }
}
</script>
<template>
  <div class="min-vh-100 gradient-bg">
    <nav class="navbar navbar-dark bg-dark shadow-sm">
      <div class="container-fluid">
        <span class="navbar-brand mb-0 h1">
          <Sparkles :size="24" class="me-2" />
          Квиз, плиз! - Участник
        </span>
        <div class="d-flex align-items-center gap-3">
          <span class="text-white">
            <User :size="20" class="me-1" />
            {{ authStore.user?.name }}
          </span>
          <button @click="handleLogout" class="btn btn-outline-danger btn-sm">
            <LogOut :size="18" class="me-1" />
            Выйти
          </button>
        </div>
      </div>
    </nav>

    <div class="container py-5">
      <h2 class="text-white fw-bold mb-4">Доступные мероприятия</h2>

      <div class="row mb-4">
        <div class="col-md-4">
          <button
            @click="activeTab = 'available'"
            class="btn w-100"
            :class="activeTab === 'available' ? 'btn-light' : 'btn-outline-light'"
          >
            <Calendar :size="20" class="me-2" />
            Доступные
          </button>
        </div>
        <div class="col-md-4">
          <button
            @click="activeTab = 'my'"
            class="btn w-100"
            :class="activeTab === 'my' ? 'btn-light' : 'btn-outline-light'"
          >
            <CheckCircle :size="20" class="me-2" />
            Мои викторины
          </button>
        </div>
        <div class="col-md-4">
          <button
            @click="activeTab = 'completed'"
            class="btn w-100"
            :class="activeTab === 'completed' ? 'btn-light' : 'btn-outline-light'"
          >
            <Trophy :size="20" class="me-2" />
            Пройденные
          </button>
        </div>
      </div>

      <!-- Available Events -->
      <div v-if="activeTab === 'available'">
        <div v-if="availableToJoin.length === 0" class="text-center py-5">
          <div class="card shadow-lg border-0 rounded-4 p-5">
            <Calendar :size="64" class="mx-auto mb-3 text-muted" />
            <h4 class="text-muted">Нет доступных мероприятий</h4>
          </div>
        </div>
        <div v-else class="row g-4">
          <div v-for="event in availableToJoin" :key="event.id" class="col-md-6 col-lg-4">
            <div class="quiz-card card-hover h-100">
              <img
                :src="event.image"
                class="card-img-top"
                style="height: 200px; object-fit: cover;"
                alt="Изображение"
              />
              <div class="card-body d-flex flex-column">
                <h5 class="card-title fw-bold">{{ event.title }}</h5>
                <p class="card-text text-muted flex-grow-1">{{ event.description }}</p>
                
                <div class="mb-3">
                  <div class="d-flex align-items-center text-muted mb-2">
                    <Calendar :size="16" class="me-2" />
                    <small>{{ formatDate(event.date) }} в {{ event.time }}</small>
                  </div>
                  <div class="d-flex align-items-center text-muted mb-2">
                    <Users :size="16" class="me-2" />
                    <small>Мест: {{ event.maxParticipants - event.participants.length }}</small>
                  </div>
                  <div class="d-flex align-items-center text-muted">
                    <HelpCircle :size="16" class="me-2" />
                    <small>Вопросов: {{ event.questions.length }}</small>
                  </div>
                </div>

                <button
                  @click="joinEvent(event.id)"
                  class="btn btn-gradient w-100"
                  :disabled="event.participants.length >= event.maxParticipants"
                >
                  <UserPlus :size="16" class="me-1" />
                  Записаться
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- My Events -->
      <div v-if="activeTab === 'my'">
        <div v-if="myJoinedEvents.length === 0" class="text-center py-5">
          <div class="card shadow-lg border-0 rounded-4 p-5">
            <CheckCircle :size="64" class="mx-auto mb-3 text-muted" />
            <h4 class="text-muted">Вы еще не записались ни на одно мероприятие</h4>
          </div>
        </div>
        <div v-else class="row g-4">
          <div v-for="event in myJoinedEvents" :key="event.id" class="col-md-6 col-lg-4">
            <div class="quiz-card card-hover h-100">
              <img
                :src="event.image"
                class="card-img-top"
                style="height: 200px; object-fit: cover;"
                alt="Изображение"
              />
              <div class="card-body d-flex flex-column">
                <h5 class="card-title fw-bold">{{ event.title }}</h5>
                <p class="card-text text-muted flex-grow-1">{{ event.description }}</p>
                
                <button
                  @click="router.push({ name: 'take-quiz', params: { id: event.id } })"
                  class="btn btn-primary w-100"
                >
                  <Play :size="16" class="me-1" />
                  Пройти викторину
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Completed Events -->
      <div v-if="activeTab === 'completed'">
        <div v-if="completedEvents.length === 0" class="text-center py-5">
          <div class="card shadow-lg border-0 rounded-4 p-5">
            <Trophy :size="64" class="mx-auto mb-3 text-muted" />
            <h4 class="text-muted">Вы еще не прошли ни одной викторины</h4>
          </div>
        </div>
        <div v-else class="row g-4">
          <div v-for="event in completedEvents" :key="event.id" class="col-md-6 col-lg-4">
            <div class="quiz-card h-100">
              <img
                :src="event.image"
                class="card-img-top"
                style="height: 200px; object-fit: cover;"
                alt="Изображение"
              />
              <div class="card-body">
                <h5 class="card-title fw-bold">{{ event.title }}</h5>
                
                <div class="mt-3 p-3 bg-light rounded">
                  <div class="d-flex justify-content-between mb-2">
                    <span class="fw-semibold">Ваш результат:</span>
                    <span class="fw-bold text-primary">
                      {{ getMyResult(event.id)?.score }} / {{ event.questions.length }}
                    </span>
                  </div>
                  <div class="progress" style="height: 25px;">
                    <div
                      class="progress-bar"
                      :class="getResultColor(event.id, event.questions.length)"
                      :style="{ width: getResultPercentage(event.id, event.questions.length) + '%' }"
                    >
                      {{ getResultPercentage(event.id, event.questions.length) }}%
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useEventsStore } from '@/stores/events'
import {
  Sparkles, User, LogOut, Calendar, Users, HelpCircle,
  UserPlus, CheckCircle, Trophy, Play
} from 'lucide-vue-next'

const router = useRouter()
const authStore = useAuthStore()
const eventsStore = useEventsStore()

const activeTab = ref('available')

const availableToJoin = computed(() => {
  return eventsStore.events.filter(event => {
    return !event.participants.includes(authStore.user?.id) &&
           event.questions.length > 0
  })
})

const myJoinedEvents = computed(() => {
  return eventsStore.events.filter(event => {
    const hasResult = event.results.some(r => r.participantId === authStore.user?.id)
    return event.participants.includes(authStore.user?.id) && !hasResult
  })
})

const completedEvents = computed(() => {
  return eventsStore.events.filter(event => {
    return event.results.some(r => r.participantId === authStore.user?.id)
  })
})

function joinEvent(eventId) {
  if (eventsStore.joinEvent(eventId, authStore.user?.id)) {
    alert('Вы успешно записались на мероприятие!')
  } else {
    alert('Не удалось записаться на мероприятие')
  }
}

function getMyResult(eventId) {
  const event = eventsStore.getEventById(eventId)
  return event?.results.find(r => r.participantId === authStore.user?.id)
}

function getResultPercentage(eventId, totalQuestions) {
  const result = getMyResult(eventId)
  if (!result) return 0
  return Math.round((result.score / totalQuestions) * 100)
}

function getResultColor(eventId, totalQuestions) {
  const percentage = getResultPercentage(eventId, totalQuestions)
  if (percentage >= 80) return 'bg-success'
  if (percentage >= 60) return 'bg-info'
  if (percentage >= 40) return 'bg-warning'
  return 'bg-danger'
}

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
}

function handleLogout() {
  authStore.logout()
  router.push({ name: 'login' })
}
</script>

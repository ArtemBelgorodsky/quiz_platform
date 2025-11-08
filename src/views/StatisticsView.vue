<template>
  <div class="min-vh-100 gradient-bg">
    <nav class="navbar navbar-dark bg-dark shadow-sm">
      <div class="container-fluid">
        <button @click="router.back()" class="btn btn-outline-light btn-sm">
          <ArrowLeft :size="18" class="me-1" />
          Назад
        </button>
        <span class="navbar-brand mb-0 h1">
          <BarChart3 :size="24" class="me-2" />
          Статистика мероприятий
        </span>
        <div style="width: 80px;"></div>
      </div>
    </nav>

    <div class="container py-5">
      <!-- Overall Stats -->
      <div class="row g-4 mb-5">
        <div class="col-md-3">
          <div class="stat-card">
            <div class="d-flex align-items-center mb-2">
              <Calendar :size="24" class="text-primary me-2" />
              <h6 class="mb-0 text-muted">Всего мероприятий</h6>
            </div>
            <h2 class="fw-bold mb-0">{{ myEvents.length }}</h2>
          </div>
        </div>
        <div class="col-md-3">
          <div class="stat-card">
            <div class="d-flex align-items-center mb-2">
              <Users :size="24" class="text-success me-2" />
              <h6 class="mb-0 text-muted">Участников</h6>
            </div>
            <h2 class="fw-bold mb-0">{{ totalParticipants }}</h2>
          </div>
        </div>
        <div class="col-md-3">
          <div class="stat-card">
            <div class="d-flex align-items-center mb-2">
              <HelpCircle :size="24" class="text-warning me-2" />
              <h6 class="mb-0 text-muted">Вопросов</h6>
            </div>
            <h2 class="fw-bold mb-0">{{ totalQuestions }}</h2>
          </div>
        </div>
        <div class="col-md-3">
          <div class="stat-card">
            <div class="d-flex align-items-center mb-2">
              <CheckCircle :size="24" class="text-info me-2" />
              <h6 class="mb-0 text-muted">Завершено</h6>
            </div>
            <h2 class="fw-bold mb-0">{{ totalCompleted }}</h2>
          </div>
        </div>
      </div>

      <!-- Events Stats -->
      <div class="card shadow-lg border-0 rounded-4">
        <div class="card-body p-4">
          <h4 class="fw-bold mb-4">Детальная статистика</h4>

          <div v-if="myEvents.length === 0" class="text-center py-5 text-muted">
            <BarChart3 :size="64" class="mb-3" />
            <p>Нет данных для отображения</p>
          </div>

          <div v-else>
            <div v-for="event in myEvents" :key="event.id" class="mb-4 pb-4 border-bottom">
              <h5 class="fw-bold mb-3">{{ event.title }}</h5>
              
              <div class="row mb-3">
                <div class="col-md-4">
                  <small class="text-muted">Дата проведения</small>
                  <p class="mb-0">{{ formatDate(event.date) }}</p>
                </div>
                <div class="col-md-4">
                  <small class="text-muted">Участников</small>
                  <p class="mb-0">{{ event.participants.length }} / {{ event.maxParticipants }}</p>
                </div>
                <div class="col-md-4">
                  <small class="text-muted">Вопросов</small>
                  <p class="mb-0">{{ event.questions.length }}</p>
                </div>
              </div>

              <div v-if="event.results.length > 0">
                <h6 class="fw-semibold mb-3">Результаты участников:</h6>
                <div class="table-responsive">
                  <table class="table table-hover">
                    <thead>
                      <tr>
                        <th>Участник</th>
                        <th>Правильных ответов</th>
                        <th>Процент</th>
                        <th>Дата прохождения</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="result in event.results" :key="result.participantId">
                        <td>{{ getParticipantName(result.participantId) }}</td>
                        <td>{{ result.score }} / {{ event.questions.length }}</td>
                        <td>
                          <div class="d-flex align-items-center">
                            <div class="progress flex-grow-1 me-2" style="height: 20px;">
                              <div
                                class="progress-bar"
                                :class="getScoreColor(result.score, event.questions.length)"
                                :style="{ width: getScorePercentage(result.score, event.questions.length) + '%' }"
                              >
                                {{ getScorePercentage(result.score, event.questions.length) }}%
                              </div>
                            </div>
                          </div>
                        </td>
                        <td>{{ formatDateTime(result.completedAt) }}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div v-else class="alert alert-info">
                <Info :size="20" class="me-2" />
                Пока нет завершенных попыток
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useEventsStore } from '@/stores/events'
import {
  ArrowLeft, BarChart3, Calendar, Users, HelpCircle,
  CheckCircle, Info
} from 'lucide-vue-next'

const router = useRouter()
const authStore = useAuthStore()
const eventsStore = useEventsStore()

const myEvents = computed(() => {
  return eventsStore.events.filter(e => e.createdBy === authStore.user?.id)
})

const totalParticipants = computed(() => {
  return myEvents.value.reduce((sum, event) => sum + event.participants.length, 0)
})

const totalQuestions = computed(() => {
  return myEvents.value.reduce((sum, event) => sum + event.questions.length, 0)
})

const totalCompleted = computed(() => {
  return myEvents.value.reduce((sum, event) => sum + event.results.length, 0)
})

function getParticipantName(participantId) {
  const user = authStore.users.find(u => u.id === participantId)
  return user ? user.name : 'Неизвестный'
}

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
}

function formatDateTime(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  })
}

function getScorePercentage(score, total) {
  return Math.round((score / total) * 100)
}

function getScoreColor(score, total) {
  const percentage = (score / total) * 100
  if (percentage >= 80) return 'bg-success'
  if (percentage >= 60) return 'bg-info'
  if (percentage >= 40) return 'bg-warning'
  return 'bg-danger'
}
</script>

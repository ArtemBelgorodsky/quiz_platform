<template>
  <div class="min-vh-100 gradient-bg">
    <nav class="navbar navbar-dark bg-dark shadow-sm">
      <div class="container-fluid">
        <span class="navbar-brand mb-0 h1">
          <Sparkles :size="24" class="me-2" />
          Квиз, плиз! - Панель администратора
        </span>
        <div class="d-flex align-items-center gap-3">
          <span class="text-white">
            <User :size="20" class="me-1" />
            {{ authStore.user?.name }}
          </span>
          <button @click="router.push({ name: 'statistics' })" class="btn btn-outline-light btn-sm">
            <BarChart3 :size="18" class="me-1" />
            Статистика
          </button>
          <button @click="handleLogout" class="btn btn-outline-danger btn-sm">
            <LogOut :size="18" class="me-1" />
            Выйти
          </button>
        </div>
      </div>
    </nav>

    <div class="container py-5">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2 class="text-white fw-bold">Мои мероприятия</h2>
        <button @click="router.push({ name: 'create-event' })" class="btn btn-light btn-lg shadow">
          <Plus :size="20" class="me-2" />
          Создать мероприятие
        </button>
      </div>

      <div v-if="myEvents.length === 0" class="text-center py-5">
        <div class="card shadow-lg border-0 rounded-4 p-5">
          <Calendar :size="64" class="mx-auto mb-3 text-muted" />
          <h4 class="text-muted">У вас пока нет мероприятий</h4>
          <p class="text-muted">Создайте первую викторину для участников</p>
        </div>
      </div>

      <div v-else class="row g-4">
        <div v-for="event in myEvents" :key="event.id" class="col-md-6 col-lg-4">
          <div class="quiz-card card-hover h-100">
            <img 
              :src="event.image" 
              class="card-img-top" 
              style="height: 200px; object-fit: cover;"
              alt="Изображение мероприятия"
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
                  <small>Участников: {{ event.participants.length }} / {{ event.maxParticipants }}</small>
                </div>
                <div class="d-flex align-items-center text-muted">
                  <HelpCircle :size="16" class="me-2" />
                  <small>Вопросов: {{ event.questions.length }}</small>
                </div>
              </div>

              <div class="d-flex gap-2">
                <button 
                  @click="router.push({ name: 'edit-event', params: { id: event.id } })" 
                  class="btn btn-primary flex-grow-1"
                >
                  <Edit :size="16" class="me-1" />
                  Редактировать
                </button>
                <button 
                  @click="deleteEvent(event.id)" 
                  class="btn btn-outline-danger"
                >
                  <Trash2 :size="16" />
                </button>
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
  Sparkles, User, LogOut, Plus, Calendar, Users, 
  HelpCircle, Edit, Trash2, BarChart3
} from 'lucide-vue-next'

const router = useRouter()
const authStore = useAuthStore()
const eventsStore = useEventsStore()

const myEvents = computed(() => {
  return eventsStore.events.filter(e => e.createdBy === authStore.user?.id)
})

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString('ru-RU', { 
    day: 'numeric', 
    month: 'long', 
    year: 'numeric' 
  })
}

function deleteEvent(eventId) {
  if (confirm('Вы уверены, что хотите удалить это мероприятие?')) {
    eventsStore.deleteEvent(eventId)
  }
}

function handleLogout() {
  authStore.logout()
  router.push({ name: 'login' })
}
</script>

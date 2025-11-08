<template>
  <div class="min-vh-100 gradient-bg">
    <nav class="navbar navbar-dark bg-dark shadow-sm">
      <div class="container-fluid">
        <button @click="router.back()" class="btn btn-outline-light btn-sm">
          <ArrowLeft :size="18" class="me-1" />
          Назад
        </button>
        <span class="navbar-brand mb-0 h1">Создание мероприятия</span>
        <div style="width: 80px;"></div>
      </div>
    </nav>

    <div class="container py-5">
      <div class="row justify-content-center">
        <div class="col-lg-8">
          <div class="card shadow-lg border-0 rounded-4">
            <div class="card-body p-4">
              <form @submit.prevent="handleSubmit">
                <div class="mb-4">
                  <label class="form-label fw-semibold">Название мероприятия *</label>
                  <input
                    v-model="form.title"
                    type="text"
                    class="form-control form-control-lg"
                    placeholder="Например: Викторина по истории"
                    required
                  />
                </div>

                <div class="mb-4">
                  <label class="form-label fw-semibold">Описание</label>
                  <textarea
                    v-model="form.description"
                    class="form-control"
                    rows="3"
                    placeholder="Краткое описание мероприятия"
                  ></textarea>
                </div>

                <div class="row mb-4">
                  <div class="col-md-6">
                    <label class="form-label fw-semibold">Дата проведения *</label>
                    <input
                      v-model="form.date"
                      type="date"
                      class="form-control"
                      required
                    />
                  </div>
                  <div class="col-md-6">
                    <label class="form-label fw-semibold">Время начала *</label>
                    <input
                      v-model="form.time"
                      type="time"
                      class="form-control"
                      required
                    />
                  </div>
                </div>

                <div class="mb-4">
                  <label class="form-label fw-semibold">Максимум участников *</label>
                  <input
                    v-model.number="form.maxParticipants"
                    type="number"
                    class="form-control"
                    min="1"
                    required
                  />
                </div>

                <div class="mb-4">
                  <label class="form-label fw-semibold">URL изображения</label>
                  <input
                    v-model="form.image"
                    type="url"
                    class="form-control"
                    placeholder="https://example.com/image.jpg"
                  />
                  <small class="text-muted">Ссылка на обложку мероприятия</small>
                </div>

                <div class="d-flex gap-3">
                  <button type="submit" class="btn btn-gradient btn-lg flex-grow-1">
                    <Save :size="20" class="me-2" />
                    Создать мероприятие
                  </button>
                  <button type="button" @click="router.back()" class="btn btn-outline-secondary btn-lg">
                    Отмена
                  </button>
                </div>
              </form>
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
import { useEventsStore } from '@/stores/events'
import { ArrowLeft, Save } from 'lucide-vue-next'

const router = useRouter()
const authStore = useAuthStore()
const eventsStore = useEventsStore()

const form = ref({
  title: '',
  description: '',
  date: '',
  time: '',
  maxParticipants: 20,
  image: 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=800',
  createdBy: authStore.user?.id
})

function handleSubmit() {
  const newEvent = eventsStore.createEvent(form.value)
  router.push({ name: 'edit-event', params: { id: newEvent.id } })
}
</script>

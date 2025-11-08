<template>
  <div class="min-vh-100 gradient-bg">
    <nav class="navbar navbar-dark bg-dark shadow-sm">
      <div class="container-fluid">
        <button @click="router.back()" class="btn btn-outline-light btn-sm">
          <ArrowLeft :size="18" class="me-1" />
          К мероприятиям
        </button>
        <span class="navbar-brand mb-0 h1">{{ event?.title }}</span>
        <div style="width: 120px;"></div>
      </div>
    </nav>

    <div v-if="event" class="container py-5">
      <!-- Event Info -->
      <div class="card shadow-lg border-0 rounded-4 mb-4">
        <div class="card-body p-4">
          <h4 class="fw-bold mb-4">Информация о мероприятии</h4>
          <div class="row">
            <div class="col-md-6 mb-3">
              <label class="form-label fw-semibold">Название</label>
              <input v-model="event.title" type="text" class="form-control" />
            </div>
            <div class="col-md-6 mb-3">
              <label class="form-label fw-semibold">Дата и время</label>
              <div class="d-flex gap-2">
                <input v-model="event.date" type="date" class="form-control" />
                <input v-model="event.time" type="time" class="form-control" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Questions Section -->
      <div class="card shadow-lg border-0 rounded-4">
        <div class="card-body p-4">
          <div class="d-flex justify-content-between align-items-center mb-4">
            <h4 class="fw-bold mb-0">
              <HelpCircle :size="28" class="me-2" />
              Вопросы ({{ event.questions.length }})
            </h4>
            <button @click="showQuestionModal = true" class="btn btn-primary">
              <Plus :size="20" class="me-1" />
              Добавить вопрос
            </button>
          </div>

          <div v-if="event.questions.length === 0" class="text-center py-5 text-muted">
            <HelpCircle :size="48" class="mb-3 mx-auto" />
            <p>Добавьте первый вопрос для викторины</p>
          </div>

          <div v-else class="accordion" id="questionsAccordion">
            <div
              v-for="(question, index) in event.questions"
              :key="question.id"
              class="accordion-item mb-3 border rounded-3"
            >
              <h2 class="accordion-header">
                <button
                  class="accordion-button"
                  type="button"
                  :class="{ collapsed: index !== 0 }"
                  data-bs-toggle="collapse"
                  :data-bs-target="`#question-${question.id}`"
                >
                  <strong class="me-2">Вопрос {{ index + 1 }}:</strong>
                  {{ question.text }}
                </button>
              </h2>
              <div
                :id="`question-${question.id}`"
                class="accordion-collapse collapse"
                :class="{ show: index === 0 }"
              >
                <div class="accordion-body">
                  <div v-if="question.image" class="mb-3">
                    <img :src="question.image" alt="Вопрос" class="img-fluid rounded" style="max-height: 200px;" />
                  </div>
                  
                  <div class="list-group mb-3">
                    <div
                      v-for="answer in question.answers"
                      :key="answer.id"
                      class="list-group-item"
                      :class="{ 'list-group-item-success': answer.isCorrect }"
                    >
                      <div class="d-flex align-items-center">
                        <CheckCircle v-if="answer.isCorrect" :size="20" class="me-2 text-success" />
                        <Circle v-else :size="20" class="me-2 text-muted" />
                        {{ answer.text }}
                      </div>
                    </div>
                  </div>

                  <button
                    @click="deleteQuestion(question.id)"
                    class="btn btn-outline-danger btn-sm"
                  >
                    <Trash2 :size="16" class="me-1" />
                    Удалить вопрос
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Add Question Modal -->
    <div
      v-if="showQuestionModal"
      class="modal show d-block"
      tabindex="-1"
      style="background: rgba(0,0,0,0.5);"
    >
      <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Добавить вопрос</h5>
            <button @click="closeQuestionModal" type="button" class="btn-close"></button>
          </div>
          <div class="modal-body">
            <div class="mb-3">
              <label class="form-label fw-semibold">Текст вопроса *</label>
              <textarea
                v-model="questionForm.text"
                class="form-control"
                rows="3"
                placeholder="Введите вопрос"
                required
              ></textarea>
            </div>

            <div class="mb-4">
              <label class="form-label fw-semibold">URL изображения (необязательно)</label>
              <input
                v-model="questionForm.image"
                type="url"
                class="form-control"
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div class="mb-3">
              <label class="form-label fw-semibold">Варианты ответов</label>
              <div v-for="(answer, index) in questionForm.answers" :key="index" class="mb-2">
                <div class="input-group">
                  <div class="input-group-text">
                    <input
                      v-model="answer.isCorrect"
                      type="radio"
                      :name="'correct-answer'"
                      class="form-check-input mt-0"
                    />
                  </div>
                  <input
                    v-model="answer.text"
                    type="text"
                    class="form-control"
                    :placeholder="`Вариант ${index + 1}`"
                  />
                </div>
              </div>
              <small class="text-muted">Отметьте правильный ответ</small>
            </div>
          </div>
          <div class="modal-footer">
            <button @click="closeQuestionModal" type="button" class="btn btn-secondary">
              Отмена
            </button>
            <button @click="addQuestion" type="button" class="btn btn-primary">
              Добавить вопрос
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useEventsStore } from '@/stores/events'
import {
  ArrowLeft, Plus, HelpCircle, Trash2, CheckCircle, Circle
} from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()
const eventsStore = useEventsStore()

const event = computed(() => eventsStore.getEventById(route.params.id))

const showQuestionModal = ref(false)
const questionForm = ref({
  text: '',
  image: '',
  answers: [
    { id: 1, text: '', isCorrect: true },
    { id: 2, text: '', isCorrect: false },
    { id: 3, text: '', isCorrect: false },
    { id: 4, text: '', isCorrect: false }
  ]
})

function addQuestion() {
  if (!questionForm.value.text) {
    alert('Введите текст вопроса')
    return
  }

  const hasAnswers = questionForm.value.answers.some(a => a.text.trim())
  if (!hasAnswers) {
    alert('Добавьте хотя бы один вариант ответа')
    return
  }

  eventsStore.addQuestion(event.value.id, questionForm.value)
  closeQuestionModal()
}

function closeQuestionModal() {
  showQuestionModal.value = false
  questionForm.value = {
    text: '',
    image: '',
    answers: [
      { id: 1, text: '', isCorrect: true },
      { id: 2, text: '', isCorrect: false },
      { id: 3, text: '', isCorrect: false },
      { id: 4, text: '', isCorrect: false }
    ]
  }
}

function deleteQuestion(questionId) {
  if (confirm('Удалить этот вопрос?')) {
    eventsStore.deleteQuestion(event.value.id, questionId)
  }
}
</script>

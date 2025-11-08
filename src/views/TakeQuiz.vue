<template>
  <div class="min-vh-100 gradient-bg">
    <nav class="navbar navbar-dark bg-dark shadow-sm">
      <div class="container-fluid">
        <button @click="router.back()" class="btn btn-outline-light btn-sm">
          <ArrowLeft :size="18" class="me-1" />
          Назад
        </button>
        <span class="navbar-brand mb-0 h1">{{ event?.title }}</span>
        <div class="badge bg-light text-dark">
          Вопрос {{ currentQuestionIndex + 1 }} из {{ event?.questions.length }}
        </div>
      </div>
    </nav>

    <div v-if="event && !submitted" class="container py-5">
      <div class="row justify-content-center">
        <div class="col-lg-8">
          <div class="card shadow-lg border-0 rounded-4">
            <div class="card-body p-5">
              <div class="progress mb-4" style="height: 10px;">
                <div
                  class="progress-bar bg-success"
                  :style="{ width: progressPercentage + '%' }"
                ></div>
              </div>

              <div v-if="currentQuestion">
                <h3 class="fw-bold mb-4">{{ currentQuestion.text }}</h3>

                <div v-if="currentQuestion.image" class="mb-4 text-center">
                  <img
                    :src="currentQuestion.image"
                    alt="Вопрос"
                    class="img-fluid rounded shadow"
                    style="max-height: 300px;"
                  />
                </div>

                <div class="d-grid gap-3">
                  <button
                    v-for="answer in currentQuestion.answers"
                    :key="answer.id"
                    @click="selectAnswer(answer.id)"
                    class="btn btn-outline-primary btn-lg text-start p-4"
                    :class="{ 'active': selectedAnswers[currentQuestionIndex] === answer.id }"
                  >
                    <div class="d-flex align-items-center">
                      <div
                        class="me-3"
                        style="width: 30px; height: 30px; border-radius: 50%; border: 2px solid currentColor;"
                        :style="{
                          background: selectedAnswers[currentQuestionIndex] === answer.id ? 'currentColor' : 'transparent'
                        }"
                      ></div>
                      <span>{{ answer.text }}</span>
                    </div>
                  </button>
                </div>

                <div class="d-flex gap-3 mt-4">
                  <button
                    v-if="currentQuestionIndex > 0"
                    @click="previousQuestion"
                    class="btn btn-outline-secondary btn-lg"
                  >
                    <ChevronLeft :size="20" class="me-1" />
                    Назад
                  </button>
                  
                  <button
                    v-if="currentQuestionIndex < event.questions.length - 1"
                    @click="nextQuestion"
                    class="btn btn-primary btn-lg flex-grow-1"
                    :disabled="selectedAnswers[currentQuestionIndex] === null"
                  >
                    Далее
                    <ChevronRight :size="20" class="ms-1" />
                  </button>

                  <button
                    v-else
                    @click="submitQuiz"
                    class="btn btn-success btn-lg flex-grow-1"
                    :disabled="!allQuestionsAnswered"
                  >
                    <CheckCircle :size="20" class="me-1" />
                    Завершить
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Results -->
    <div v-if="submitted && result" class="container py-5">
      <div class="row justify-content-center">
        <div class="col-lg-6">
          <div class="card shadow-lg border-0 rounded-4 text-center">
            <div class="card-body p-5">
              <Trophy :size="80" class="text-warning mb-4" />
              <h2 class="fw-bold mb-3">Викторина завершена!</h2>
              
              <div class="mb-4">
                <h1 class="display-3 fw-bold text-primary mb-2">
                  {{ result.score }} / {{ event.questions.length }}
                </h1>
                <p class="text-muted fs-5">
                  Правильных ответов: {{ resultPercentage }}%
                </p>
              </div>

              <div class="progress mb-4" style="height: 30px;">
                <div
                  class="progress-bar"
                  :class="resultColor"
                  :style="{ width: resultPercentage + '%' }"
                >
                  {{ resultPercentage }}%
                </div>
              </div>

              <p class="text-muted mb-4">{{ resultMessage }}</p>

              <button
                @click="router.push({ name: 'participant' })"
                class="btn btn-primary btn-lg"
              >
                Вернуться к мероприятиям
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useEventsStore } from '@/stores/events'
import {
  ArrowLeft, ChevronLeft, ChevronRight, CheckCircle, Trophy
} from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const eventsStore = useEventsStore()

const event = computed(() => eventsStore.getEventById(route.params.id))

const currentQuestionIndex = ref(0)
const selectedAnswers = ref([])
const submitted = ref(false)
const result = ref(null)

const currentQuestion = computed(() => {
  return event.value?.questions[currentQuestionIndex.value]
})

const progressPercentage = computed(() => {
  return ((currentQuestionIndex.value + 1) / event.value?.questions.length) * 100
})

const allQuestionsAnswered = computed(() => {
  return selectedAnswers.value.every(answer => answer !== null)
})

const resultPercentage = computed(() => {
  if (!result.value) return 0
  return Math.round((result.value.score / event.value.questions.length) * 100)
})

const resultColor = computed(() => {
  const percentage = resultPercentage.value
  if (percentage >= 80) return 'bg-success'
  if (percentage >= 60) return 'bg-info'
  if (percentage >= 40) return 'bg-warning'
  return 'bg-danger'
})

const resultMessage = computed(() => {
  const percentage = resultPercentage.value
  if (percentage >= 80) return 'Отличный результат! Вы настоящий эксперт!'
  if (percentage >= 60) return 'Хороший результат! Продолжайте в том же духе!'
  if (percentage >= 40) return 'Неплохо! Но есть над чем поработать.'
  return 'Не расстраивайтесь! В следующий раз обязательно получится лучше!'
})

function selectAnswer(answerId) {
  selectedAnswers.value[currentQuestionIndex.value] = answerId
}

function nextQuestion() {
  if (currentQuestionIndex.value < event.value.questions.length - 1) {
    currentQuestionIndex.value++
  }
}

function previousQuestion() {
  if (currentQuestionIndex.value > 0) {
    currentQuestionIndex.value--
  }
}

function submitQuiz() {
  if (!allQuestionsAnswered.value) {
    alert('Пожалуйста, ответьте на все вопросы')
    return
  }

  result.value = eventsStore.submitQuizResults(
    event.value.id,
    authStore.user.id,
    selectedAnswers.value
  )
  submitted.value = true
}

// Initialize selectedAnswers array with null values based on event questions length
if (event.value) {
  selectedAnswers.value = new Array(event.value.questions.length).fill(null)
}
</script>

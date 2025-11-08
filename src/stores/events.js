import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useEventsStore = defineStore('events', () => {
  const events = ref([
    {
      id: 1,
      title: 'Викторина по истории России',
      description: 'Проверьте свои знания по истории нашей страны',
      date: '2025-11-15',
      time: '18:00',
      maxParticipants: 50,
      createdBy: 1,
      image:
        'https://pic.rutubelist.ru/video/df/b1/dfb102432209dd4875aa8036e31010c9.jpg?size=l',
      questions: [
        {
          id: 1,
          text: 'В каком году был основан Ростов-на-Дону?',
          image: null,
          answers: [
            { id: 1, text: '1749', isCorrect: true },
            { id: 2, text: '1825', isCorrect: false },
            { id: 3, text: '1903', isCorrect: false },
            { id: 4, text: '1723', isCorrect: false },
          ],
        },
        {
          id: 2,
          text: 'Кто был первым императором России?',
          image:
            'https://i.pinimg.com/originals/44/18/2e/44182e71454029052c58468d041ec3f7.jpg',
          answers: [
            { id: 1, text: 'Петр I', isCorrect: true },
            { id: 2, text: 'Иван IV', isCorrect: false },
            { id: 3, text: 'Александр I', isCorrect: false },
            { id: 4, text: 'Николай II', isCorrect: false },
          ],
        },
        {
          id: 3,
          text: 'Какое событие произошло в 1917 году в России?',
          image: null,
          answers: [
            { id: 1, text: 'Октябрьская революция', isCorrect: true },
            { id: 2, text: 'Вторая мировая война', isCorrect: false },
            { id: 3, text: 'Распад СССР', isCorrect: false },
            { id: 4, text: 'Крещение Руси', isCorrect: false },
          ],
        },
        {
          id: 4,
          text: 'Кто написал "Войну и мир"?',
          image: null,
          answers: [
            { id: 1, text: 'Лев Толстой', isCorrect: true },
            { id: 2, text: 'Федор Достоевский', isCorrect: false },
            { id: 3, text: 'Александр Пушкин', isCorrect: false },
            { id: 4, text: 'Антон Чехов', isCorrect: false },
          ],
        },
        {
          id: 5,
          text: 'Какой город является столицей России?',
          image: null,
          answers: [
            { id: 1, text: 'Москва', isCorrect: true },
            { id: 2, text: 'Санкт-Петербург', isCorrect: false },
            { id: 3, text: 'Ростов-на-Дону', isCorrect: false },
            { id: 4, text: 'Екатеринбург', isCorrect: false },
          ],
        },
      ],
      participants: [],
      results: [],
    },
    {
      id: 2,
      title: 'Квиз: Мировая география',
      description: 'Путешествие по странам и континентам',
      date: '2025-11-20',
      time: '19:00',
      maxParticipants: 30,
      createdBy: 1,
      image:
        'https://avatars.mds.yandex.net/i?id=a3b389145453add99aba5b47e5f2cc33_l-5342131-images-thumbs&n=13',
      questions: [
        {
          id: 1,
          text: 'Какая самая длинная река в мире?',
          image: null,
          answers: [
            { id: 1, text: 'Нил', isCorrect: true },
            { id: 2, text: 'Амазонка', isCorrect: false },
            { id: 3, text: 'Янцзы', isCorrect: false },
            { id: 4, text: 'Миссисипи', isCorrect: false },
          ],
        },
        {
          id: 2,
          text: 'Какой океан самый большой?',
          image: null,
          answers: [
            { id: 1, text: 'Тихий океан', isCorrect: true },
            { id: 2, text: 'Атлантический океан', isCorrect: false },
            { id: 3, text: 'Индийский океан', isCorrect: false },
            { id: 4, text: 'Северный Ледовитый океан', isCorrect: false },
          ],
        },
        {
          id: 3,
          text: 'Какая страна имеет самую большую площадь?',
          image: null,
          answers: [
            { id: 1, text: 'Россия', isCorrect: true },
            { id: 2, text: 'Канада', isCorrect: false },
            { id: 3, text: 'Китай', isCorrect: false },
            { id: 4, text: 'США', isCorrect: false },
          ],
        },
        {
          id: 4,
          text: 'Какой континент самый маленький?',
          image: null,
          answers: [
            { id: 1, text: 'Австралия', isCorrect: true },
            { id: 2, text: 'Европа', isCorrect: false },
            { id: 3, text: 'Африка', isCorrect: false },
            { id: 4, text: 'Южная Америка', isCorrect: false },
          ],
        },
        {
          id: 5,
          text: 'Какая гора самая высокая в мире?',
          image:
            'https://avatars.mds.yandex.net/i?id=2be8d3878bf4af5bfb54007acd933915_l-8185147-images-thumbs&n=13',
          answers: [
            { id: 1, text: 'Эверест', isCorrect: true },
            { id: 2, text: 'Килиманджаро', isCorrect: false },
            { id: 3, text: 'Фудзи', isCorrect: false },
            { id: 4, text: 'Эльбрус', isCorrect: false },
          ],
        },
      ],
      participants: [],
      results: [],
    },
    {
      id: 3,
      title: 'Викторина по естественным наукам',
      description: 'Проверьте свои знания в области биологии, химии и физики',
      date: '2025-11-25',
      time: '17:00',
      maxParticipants: 40,
      createdBy: 1,
      image:
        'https://cdn.culture.ru/images/8944a92f-a6ec-5f5f-88a2-752f393de3c3',
      questions: [
        {
          id: 11,
          text: 'Какой элемент имеет атомный номер 1?',
          image:
            'https://cdn.culture.ru/images/3194069e-0deb-522f-a6b1-1e48b585337b',
          answers: [
            { id: 1, text: 'Водород', isCorrect: true },
            { id: 2, text: 'Гелий', isCorrect: false },
            { id: 3, text: 'Литий', isCorrect: false },
            { id: 4, text: 'Бериллий', isCorrect: false },
          ],
        },
        {
          id: 12,
          text: 'Какой орган отвечает за перекачку крови в организме?',
          image: null,
          answers: [
            { id: 1, text: 'Сердце', isCorrect: true },
            { id: 2, text: 'Легкие', isCorrect: false },
            { id: 3, text: 'Печень', isCorrect: false },
            { id: 4, text: 'Мозг', isCorrect: false },
          ],
        },
        {
          id: 13,
          text: 'Какой закон Ньютона описывает действие равно силе противодействия?',
          image: null,
          answers: [
            { id: 1, text: 'Третий закон', isCorrect: true },
            { id: 2, text: 'Первый закон', isCorrect: false },
            { id: 3, text: 'Второй закон', isCorrect: false },
            { id: 4, text: 'Четвертый закон', isCorrect: false },
          ],
        },
        {
          id: 14,
          text: 'Какой газ необходим для фотосинтеза?',
          image:
            'https://www.ok-t.ru/studopediaru/baza4/2181399049.files/image716.gif',
          answers: [
            { id: 1, text: 'Углекислый газ', isCorrect: true },
            { id: 2, text: 'Кислород', isCorrect: false },
            { id: 3, text: 'Азот', isCorrect: false },
            { id: 4, text: 'Водород', isCorrect: false },
          ],
        },
        {
          id: 15,
          text: 'Какой металл является самым легким?',
          image: null,
          answers: [
            { id: 1, text: 'Литий', isCorrect: true },
            { id: 2, text: 'Натрий', isCorrect: false },
            { id: 3, text: 'Калий', isCorrect: false },
            { id: 4, text: 'Рубидий', isCorrect: false },
          ],
        },
      ],
      participants: [],
      results: [],
    },
    {
      id: 4,
      title: 'Викторина по мировому кино',
      description: 'Проверьте свои знания о знаменитых фильмах и режиссерах',
      date: '2025-11-30',
      time: '20:00',
      maxParticipants: 35,
      createdBy: 1,
      image:
        'https://m.media-amazon.com/images/M/MV5BN2NjYmMwN2ItYmE0OS00YTM3LWE5OWMtOWI2OTY0NWI0ZGQ1XkEyXkFqcGc@._V1_.jpg',
      questions: [
        {
          id: 16,
          text: 'Кто режиссер фильма "Крестный отец"?',
          image:
            'https://cdn.lifehacker.ru/wp-content/uploads/2016/11/10-luchshix-filmov-za-vsyu-istoriyu-kino-po-versii-358-rezhissyorov_1480673001.jpg',
          answers: [
            { id: 1, text: 'Фрэнсис Форд Коппола', isCorrect: true },
            { id: 2, text: 'Мартин Скорсезе', isCorrect: false },
            { id: 3, text: 'Стивен Спилберг', isCorrect: false },
            { id: 4, text: 'Кристофер Нолан', isCorrect: false },
          ],
        },
        {
          id: 17,
          text: 'Какой фильм получил Оскар за лучший фильм в 2020 году?',
          image: null,
          answers: [
            { id: 1, text: 'Зеленая книга', isCorrect: true },
            { id: 2, text: '1917', isCorrect: false },
            { id: 3, text: 'Джокер', isCorrect: false },
            { id: 4, text: 'Однажды в Голливуде', isCorrect: false },
          ],
        },
        {
          id: 18,
          text: 'Кто сыграл роль Гарри Поттера в первых фильмах?',
          image:
            'https://static0.srcdn.com/wordpress/wp-content/uploads/2018/08/Daniel-Radcliffe-in-Harry-Potter-and-The-Sorcerers-Stone.jpg?q=50&fit=crop&w=825&dpr=1.5',
          answers: [
            { id: 1, text: 'Дэниел Рэдклифф', isCorrect: true },
            { id: 2, text: 'Руперт Гринт', isCorrect: false },
            { id: 3, text: 'Эмма Уотсон', isCorrect: false },
            { id: 4, text: 'Том Фелтон', isCorrect: false },
          ],
        },
        {
          id: 19,
          text: 'Какой фильм считается самым кассовым в истории?',
          image: null,
          answers: [
            { id: 1, text: 'Аватар', isCorrect: true },
            { id: 2, text: 'Мстители: Финал', isCorrect: false },
            { id: 3, text: 'Титаник', isCorrect: false },
            {
              id: 4,
              text: 'Звездные войны: Пробуждение силы',
              isCorrect: false,
            },
          ],
        },
        {
          id: 20,
          text: 'Кто режиссер трилогии "Властелин колец"?',
          image:
            'https://static3.go3.tv/scale/go3/imagesVOD/148649525.jpg?dsth=1080&dstw=1920&srcmode=0&quality=65&srcx=0&srcy=0&srcw=1/1&srch=1/1&type=1',
          answers: [
            { id: 1, text: 'Питер Джексон', isCorrect: true },
            { id: 2, text: 'Джеймс Кэмерон', isCorrect: false },
            { id: 3, text: 'Джордж Лукас', isCorrect: false },
            { id: 4, text: 'Ридли Скотт', isCorrect: false },
          ],
        },
      ],
      participants: [],
      results: [],
    },
  ]);

  const nextEventId = ref(5);
  const nextQuestionId = ref(21);

  function createEvent(eventData) {
    const newEvent = {
      id: nextEventId.value++,
      ...eventData,
      questions: [],
      participants: [],
      results: [],
    };
    events.value.push(newEvent);
    return newEvent;
  }

  function updateEvent(eventId, eventData) {
    const index = events.value.findIndex((e) => e.id === eventId);
    if (index !== -1) {
      events.value[index] = { ...events.value[index], ...eventData };
    }
  }

  function deleteEvent(eventId) {
    const index = events.value.findIndex((e) => e.id === eventId);
    if (index !== -1) {
      events.value.splice(index, 1);
    }
  }

  function getEventById(eventId) {
    return events.value.find((e) => e.id === Number.parseInt(eventId));
  }

  function addQuestion(eventId, questionData) {
    const event = getEventById(eventId);
    if (event) {
      const newQuestion = {
        id: nextQuestionId.value++,
        ...questionData,
      };
      event.questions.push(newQuestion);
    }
  }

  function updateQuestion(eventId, questionId, questionData) {
    const event = getEventById(eventId);
    if (event) {
      const index = event.questions.findIndex((q) => q.id === questionId);
      if (index !== -1) {
        event.questions[index] = { ...event.questions[index], ...questionData };
      }
    }
  }

  function deleteQuestion(eventId, questionId) {
    const event = getEventById(eventId);
    if (event) {
      const index = event.questions.findIndex((q) => q.id === questionId);
      if (index !== -1) {
        event.questions.splice(index, 1);
      }
    }
  }

  function joinEvent(eventId, participantId) {
    const event = getEventById(eventId);
    if (event && !event.participants.includes(participantId)) {
      if (event.participants.length < event.maxParticipants) {
        event.participants.push(participantId);
        return true;
      }
    }
    return false;
  }

  function submitQuizResults(eventId, participantId, answers) {
    const event = getEventById(eventId);
    if (event) {
      let score = 0;
      answers.forEach((answerId, index) => {
        const question = event.questions[index];
        const answer = question.answers.find((a) => a.id === answerId);
        if (answer && answer.isCorrect) {
          score++;
        }
      });

      const result = {
        participantId,
        score,
        completedAt: new Date().toISOString(),
        answers,
      };

      const existingResultIndex = event.results.findIndex(
        (r) => r.participantId === participantId
      );
      if (existingResultIndex !== -1) {
        event.results[existingResultIndex] = result;
      } else {
        event.results.push(result);
      }

      return result;
    }
    return null;
  }

  const availableEvents = computed(() => {
    return events.value.filter((event) => {
      const eventDate = new Date(event.date + 'T' + event.time);
      return eventDate > new Date();
    });
  });

  return {
    events,
    availableEvents,
    createEvent,
    updateEvent,
    deleteEvent,
    getEventById,
    addQuestion,
    updateQuestion,
    deleteQuestion,
    joinEvent,
    submitQuizResults,
  };
});

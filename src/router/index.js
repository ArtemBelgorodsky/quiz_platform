import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'login',
      component: () => import('@/views/LoginView.vue'),
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('@/views/RegisterView.vue'),
    },
    {
      path: '/admin',
      name: 'admin',
      component: () => import('@/views/AdminDashboard.vue'),
      meta: { requiresAuth: true, role: 'admin' },
    },
    {
      path: '/admin/event/create',
      name: 'create-event',
      component: () => import('@/views/CreateEvent.vue'),
      meta: { requiresAuth: true, role: 'admin' },
    },
    {
      path: '/admin/event/:id',
      name: 'edit-event',
      component: () => import('@/views/EditEvent.vue'),
      meta: { requiresAuth: true, role: 'admin' },
    },
    {
      path: '/admin/statistics',
      name: 'statistics',
      component: () => import('@/views/StatisticsView.vue'),
      meta: { requiresAuth: true, role: 'admin' },
    },
    {
      path: '/participant',
      name: 'participant',
      component: () => import('@/views/ParticipantDashboard.vue'),
      meta: { requiresAuth: true, role: 'participant' },
    },
    {
      path: '/participant/event/:id',
      name: 'take-quiz',
      component: () => import('@/views/TakeQuiz.vue'),
      meta: { requiresAuth: true, role: 'participant' },
    },
  ],
});

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next({ name: 'login' });
  } else if (to.meta.role && authStore.user?.role !== to.meta.role) {
    next({ name: authStore.user?.role === 'admin' ? 'admin' : 'participant' });
  } else {
    next();
  }
});

export default router;

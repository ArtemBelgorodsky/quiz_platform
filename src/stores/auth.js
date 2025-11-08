import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null);
  const users = ref([
    {
      id: 1,
      username: 'admin',
      password: 'admin123',
      role: 'admin',
      name: 'Администратор',
      email: 'admin@quizplease.ru',
    },
    {
      id: 2,
      username: 'participant',
      password: 'participant123',
      role: 'participant',
      name: 'Иван Петров',
      email: 'ivan@example.com',
    },
    {
      id: 3,
      username: 'maria',
      password: 'maria123',
      role: 'participant',
      name: 'Мария Сидорова',
      email: 'maria@example.com',
    },
  ]);

  const isAuthenticated = computed(() => !!user.value);

  function login(username, password) {
    const foundUser = users.value.find(
      (u) => u.username === username && u.password === password
    );

    if (foundUser) {
      const { password, ...userWithoutPassword } = foundUser;
      user.value = userWithoutPassword;
      localStorage.setItem('user', JSON.stringify(userWithoutPassword));
      return true;
    }
    return false;
  }

  function register(username, password, name, email) {
    const existingUser = users.value.find(
      (u) => u.username === username || u.email === email
    );
    if (existingUser) {
      return false; // Username or email already exists
    }

    const newUser = {
      id: users.value.length + 1,
      username,
      password,
      role: 'participant',
      name,
      email,
    };

    users.value.push(newUser);
    return true;
  }

  function logout() {
    user.value = null;
    localStorage.removeItem('user');
  }

  function checkAuth() {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      user.value = JSON.parse(savedUser);
    }
  }

  return {
    user,
    users,
    isAuthenticated,
    login,
    logout,
    checkAuth,
    register,
  };
});

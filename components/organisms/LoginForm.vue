<template>
    <form @submit.prevent="onLogin">
      <FormInput label="Username" v-model="username" />
      <FormInput label="Password" type="password" v-model="password" />
      <Button type="submit">Login</Button>
      <p v-if="error" class="error">{{ error }}</p>
    </form>
  </template>
  
  <script setup lang="ts">
  import Button from '~/components/atoms/Button.vue'
  import FormInput from '~/components/molecules/FormInput.vue'
  import { useAuthStore } from '~/stores/auth'
  
  const auth = useAuthStore()
  const username = ref('')
  const password = ref('')
  const error = ref('')
  
  function onLogin() {
    if (auth.login(username.value, password.value)) {
      navigateTo('/dashboard')
    } else {
      error.value = 'Invalid credentials'
    }
  }
  </script>
  
  <style scoped>
  form {
    max-width: 300px;
    margin: 50px auto;
    text-align: center;
  }
  .error {
    color: red;
    margin-top: 10px;
  }
  </style>
  
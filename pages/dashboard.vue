<template>
  <div class="dashboard">
    <h1>Dashboard</h1>
    <p>Welcome, {{ auth.user?.name }}</p>
    <Button @click="logout">Logout</Button>
  </div>
</template>

<script setup lang="ts">
import Button from '~/components/atoms/Button.vue'
import { useAuthStore } from '~/stores/auth'

const auth = useAuthStore()

function logout() {
  auth.logout()
  navigateTo('/login')
}

definePageMeta({ middleware: 'auth' })
</script>

<style scoped>
.dashboard {
  text-align: center;
  margin-top: 50px;
}
</style>
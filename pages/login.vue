<template>
    <div class="login-page">
        <h1>Login</h1>
        <LoginForm />
    </div>
</template>

<script setup lang="ts">
import LoginForm from '../components/organisms/LoginForm.vue'
definePageMeta({ middleware: 'guest' })
</script>

<style scoped>
.login-page {
    text-align: center;
}
</style>
<template>
    <div class="form-input">
      <label>{{ label }}</label>
      <input :type="type" v-model="model" />
    </div>
  </template>
  
  <script setup lang="ts">
  const model = defineModel<string>()
  defineProps({
    label: String,
    type: { type: String, default: 'text' },
  })
  </script>
  
  <style scoped>
  .form-input {
    display: flex;
    flex-direction: column;
    margin-bottom: 15px;
  }
  input {
    padding: 8px;
    border: 1px solid #ccc;
    border-radius: 4px;
  }
  </style>
  
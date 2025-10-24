<template>
  <button :type="type" class="btn" @click="$emit('click')">
    <slot />
  </button>
</template>

<script setup lang="ts">
interface ButtonProps {
  type?: string
}

const props = defineProps<ButtonProps>()
const type = props.type ?? 'button'
</script>

<style scoped>
.btn {
  background-color: #007bff;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
}
.btn:hover {
  background-color: #0056b3;
}
</style>

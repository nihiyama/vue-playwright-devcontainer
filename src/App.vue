<script setup lang="ts">
import { ref } from 'vue'

const showMessage = ref(false)
</script>

<template>
  <h1>You did it!</h1>
  <p>
    Visit <a href="https://vuejs.org/" target="_blank" rel="noopener">vuejs.org</a> to read the
    documentation
  </p>
  <button @click="showMessage = true">Click me</button>
  <p v-if="showMessage">true</p>
</template>

<style scoped></style>

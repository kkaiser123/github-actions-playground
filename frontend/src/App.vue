<script setup>
import { onMounted, ref } from 'vue'

// A built Tauri app has no Vite proxy, so it calls the backend directly.
const apiBase = import.meta.env.PROD && '__TAURI_INTERNALS__' in window ? 'http://localhost:8080' : ''

const message = ref('Loading...')
const count = ref(0)

// The backend may still be starting, so retry for a while before giving up.
onMounted(async () => {
  for (let attempt = 0; attempt < 60; attempt++) {
    try {
      const response = await fetch(`${apiBase}/api/hello`)
      if (response.ok) {
        message.value = (await response.json()).message
        return
      }
    } catch {
      // not reachable yet
    }
    await new Promise((resolve) => setTimeout(resolve, 1000))
  }
  message.value = 'Backend not reachable'
})
</script>

<template>
  <main>
    <h1>GitHub Actions Playground</h1>
    <p data-testid="message">{{ message }}</p>
    <button @click="count++">Clicked {{ count }} times</button>
  </main>
</template>

<style>
body {
  font-family: system-ui, sans-serif;
  text-align: center;
  margin-top: 4rem;
}
</style>

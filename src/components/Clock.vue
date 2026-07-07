<template>
  <div class="clock-chip">{{ now }}</div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const now = ref('')
let timer
const tick = () => {
  now.value = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

onMounted(() => {
  tick()
  timer = setInterval(tick, 1000)
})

onBeforeUnmount(() => clearInterval(timer))
</script>

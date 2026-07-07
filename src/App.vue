<template>
  <main :class="['app-shell', { sleeping, shutdown }]" @click="wakeIfSleeping">
    <TerminalBoot v-if="phase === 'boot'" @complete="phase = 'desktop'" />
    <DesktopEnvironment v-else @sleep="sleeping = true" @shutdown="runShutdown" />
  </main>
</template>

<script setup>
import { ref } from 'vue'
import TerminalBoot from './components/TerminalBoot.vue'
import DesktopEnvironment from './components/DesktopEnvironment.vue'
import { useViewportHeight } from './composables/useViewportHeight'

useViewportHeight()

const phase = ref('boot')
const sleeping = ref(false)
const shutdown = ref(false)

function wakeIfSleeping() {
  if (sleeping.value) sleeping.value = false
}

function runShutdown() {
  shutdown.value = true
  setTimeout(() => {
    phase.value = 'boot'
    shutdown.value = false
  }, 1050)
}
</script>

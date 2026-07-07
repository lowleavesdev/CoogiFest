<template>
  <section class="terminal-screen" @click="handleClick">
    <div class="terminal-frame">
      <div class="terminal-topbar">
        <span>SYSTEM BOOT</span>
        <span>{{ time }}</span>
      </div>

      <pre class="terminal-lines"><span v-for="(line, lineIndex) in visibleLines" :key="lineIndex" :class="line.type">{{ line.text }}
</span><span v-if="!done" class="cursor">█</span></pre>

      <div class="terminal-actions">
        <button class="boot-button" @click.stop="enterDesktop">
          {{ done ? 'ENTER DESKTOP' : 'SKIP BOOT' }}
        </button>
        <p class="boot-help">click anywhere, press Enter, or wait for the boot sequence.</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const emit = defineEmits(['complete'])
const index = ref(1)
const done = ref(false)
const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
let tickTimer
let autoTimer

const lines = [
  { text: 'Festival v5.5.5', type: 'green' },
  { text: 'Copyright (C) King Coogi', type: 'dim' },
  { text: 'Main processor: @eight52am', type: 'dim' },
  { text: 'Checking Memory ................. OK', type: 'green' },
  { text: 'Loading uhhh ............... OK', type: 'green' },
  { text: 'Mothafucking uhhhh ....... OK', type: 'green' },
  { text: 'Loading a fucking uhhh .......... OK', type: 'green' },
  { text: 'Something here .......... OK', type: 'green' },
  { text: 'Type shit ....... OK', type: 'yellow' },
  { text: 'COOGIFEST 2026', type: 'title' },
  { text: 'READY.', type: 'green' },
]

const visibleLines = computed(() => lines.slice(0, index.value))

function finishBoot() {
  done.value = true
}

function enterDesktop() {
  emit('complete')
}

function handleClick() {
  if (done.value) enterDesktop()
}

function onKeydown(event) {
  if (event.key === 'Enter') enterDesktop()
}

onMounted(() => {
  tickTimer = setInterval(() => {
    index.value += 1
    if (index.value >= lines.length) {
      clearInterval(tickTimer)
      finishBoot()
    }
  }, 220)

  autoTimer = setTimeout(enterDesktop, 4200)
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  clearInterval(tickTimer)
  clearTimeout(autoTimer)
  window.removeEventListener('keydown', onKeydown)
})
</script>

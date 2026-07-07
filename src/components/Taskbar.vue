<template>
  <footer class="taskbar">
    <button class="start-button" @click="menuOpen = !menuOpen">Menu</button>

    <nav v-if="menuOpen" class="start-menu">
      <button v-for="win in windows" :key="win.id" @click="launch(win.id)">
        <span>{{ win.icon }}</span> {{ win.title }}
      </button>
      <hr />
      <button @click="$emit('sleep')">Sleep</button>
      <button @click="$emit('shutdown')">Restart</button>
    </nav>

    <div class="task-items">
      <button
        v-for="win in windows.filter(w => w.open)"
        :key="win.id"
        :class="['task-item', { active: activeId === win.id }]"
        @click="$emit('focus', win.id)"
      >
        {{ win.title }}
      </button>
    </div>

    <Clock />
  </footer>
</template>

<script setup>
import { ref } from 'vue'
import Clock from './Clock.vue'

const props = defineProps({
  windows: { type: Array, required: true },
  activeId: String,
})
const emit = defineEmits(['open', 'focus', 'sleep', 'shutdown'])
const menuOpen = ref(false)

function launch(id) {
  menuOpen.value = false
  emit('open', id)
}
</script>

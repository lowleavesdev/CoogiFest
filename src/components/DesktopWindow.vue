<template>
  <article
    class="window"
    :class="{ active }"
    :style="style"
    @mousedown="$emit('focus')"
    @touchstart="$emit('focus')"
  >
    <header class="window-titlebar" @mousedown.prevent="drag" @touchstart.prevent="drag">
      <div class="window-title">
        <span class="window-dot" />
        {{ window.title }}
      </div>
      <div class="window-controls">
        <button @click.stop="$emit('minimize')">_</button>
        <button @click.stop="$emit('close')">×</button>
      </div>
    </header>
    <section class="window-content scrollbar">
      <slot />
    </section>
    <button class="resize-handle" aria-label="Resize window" @mousedown.prevent="resize" @touchstart.prevent="resize" />
  </article>
</template>

<script setup>
import { computed } from 'vue'
import { startDrag, startResize } from '../composables/useDragResize'

const props = defineProps({
  window: { type: Object, required: true },
  active: Boolean,
})
const emit = defineEmits(['focus', 'close', 'minimize', 'update'])

const style = computed(() => ({
  left: `${props.window.x}px`,
  top: `${props.window.y}px`,
  width: `${props.window.w}px`,
  height: `${props.window.h}px`,
  zIndex: props.window.z,
}))

function drag(event) {
  emit('focus')
  startDrag(event, props.window, (next) => emit('update', next))
}

function resize(event) {
  emit('focus')
  startResize(event, props.window, (next) => emit('update', next))
}
</script>

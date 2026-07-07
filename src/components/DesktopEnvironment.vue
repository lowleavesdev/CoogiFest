<template>
  <section class="desktop coogifest-hero">
    <div class="burst-bg"></div>

    <img v-if="logoSrc" class="coogifest-logo" :src="logoSrc" alt="Coogifest" />

    <div class="grid-floor" />
    <div class="scanlines" />

    <div class="desktop-icons">
      <button
        v-for="app in apps.filter((app) => app.id !== 'credits')"
        :key="app.id"
        class="desktop-icon"
        @dblclick="openApp(app.id)"
        @click="selectApp(app.id)"
      >
        <span class="icon-glyph">{{ app.icon }}</span>
        <span>{{ app.title }}</span>
      </button>
    </div>

    <DesktopWindow
      v-for="win in openWindows"
      :key="win.id"
      :window="win"
      :active="activeId === win.id"
      @focus="focus(win.id)"
      @close="closeApp(win.id)"
      @minimize="minimizeApp(win.id)"
      @update="updateWindow"
    >
      <component :is="components[win.component]" />
    </DesktopWindow>

    <!-- Ad windows (spawned randomly) -->
    <DesktopWindow
      v-for="ad in adWindows"
      :key="ad.id"
      :window="ad"
      :active="activeId === ad.id"
      @focus="focus(ad.id)"
      @close="removeAd(ad.id)"
      @minimize="minimizeApp(ad.id)"
      @update="updateWindow"
    >
      <div class="ad-content">
        <img v-if="ad.image" :src="ad.image" class="ad-image" alt="ad" />
        <div class="ad-body" v-html="ad.body"></div>
      </div>
    </DesktopWindow>

    <Taskbar
      :windows="windows"
      :active-id="activeId"
      @open="openApp"
      @focus="focus"
      @sleep="$emit('sleep')"
      @shutdown="$emit('shutdown')"
    />
  </section>
</template>

<script setup>
import { computed, markRaw, reactive, ref, onMounted, onBeforeUnmount } from 'vue'
import { apps as appDefinitions } from '../data/apps'
import DesktopWindow from './DesktopWindow.vue'
import Taskbar from './Taskbar.vue'
import AboutWindow from './windows/AboutWindow.vue'
import ScheduleWindow from './windows/ScheduleWindow.vue'
import LineupWindow from './windows/LineupWindow.vue'
import ShopWindow from './windows/ShopWindow.vue'
import CreditsWindow from './windows/CreditsWindow.vue'

const components = markRaw({ AboutWindow, ScheduleWindow, LineupWindow, ShopWindow, CreditsWindow })
const apps = appDefinitions
const z = ref(10)
const activeId = ref('about')
const logoSrc = '/coogifest-text-transparent.png'

const windows = reactive(
  apps.map((app, i) => ({
    ...app,
    open: i < 2,
    minimized: false,
    z: 10 + i,
  }))
)

// Ad windows (separate pool so they can be non-repeating)
const adWindows = reactive([])
const adTemplates = [
  {
    title: 'Elevate Your Coogifest Experience With A Black & Mild',
    image: '/public/blacknmild.png',
  },
  {
    title: 'May Contain Trace Amounts Of Coogi',
    image: '/public/coogi-os.png',
  },
  {
    title: 'Now Showing At Coogifest 2026',
    image: '/public/coogiator.png',
  },
  {
    title: 'Click Here',
    image: '/public/coogi-games.png',
  }
]
let remainingAdTemplates = [...adTemplates]
const adWindowSize = { w: 460, h: 460 }
const maxActiveAds = 2
let adTimer = null

const openWindows = computed(() => windows.filter((win) => win.open && !win.minimized).sort((a, b) => a.z - b.z))

function selectApp(id) {
  activeId.value = id
}

function findWindow(id) {
  let win = windows.find((item) => item.id === id)
  if (win) return win
  return adWindows.find((item) => item.id === id)
}

function openApp(id) {
  const win = windows.find((item) => item.id === id)
  if (!win) return
  win.open = true
  win.minimized = false
  focus(id)
}

function closeApp(id) {
  const win = windows.find((item) => item.id === id)
  if (win) win.open = false
}

function removeAd(id) {
  const idx = adWindows.findIndex((a) => a.id === id)
  if (idx !== -1) adWindows.splice(idx, 1)
}

function minimizeApp(id) {
  const win = findWindow(id)
  if (win) win.minimized = true
}

function focus(id) {
  const win = findWindow(id)
  if (!win) return
  win.z = ++z.value
  activeId.value = id
}

function updateWindow(next) {
  const win = findWindow(next.id)
  if (win) Object.assign(win, next)
}

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function createAd() {
  try {
    if (adWindows.length >= maxActiveAds) return
    if (remainingAdTemplates.length === 0) remainingAdTemplates = [...adTemplates]
    const index = Math.floor(Math.random() * remainingAdTemplates.length)
    const tpl = remainingAdTemplates.splice(index, 1)[0]
    const id = `ad-${Date.now()}-${Math.floor(Math.random() * 1000)}`
    const ad = {
      id,
      title: tpl.title,
      x: randomBetween(40, 480),
      y: randomBetween(40, 300),
      w: adWindowSize.w,
      h: adWindowSize.h,
      z: ++z.value,
      open: true,
      minimized: false,
      isAd: true,
      body: tpl.body,
      image: tpl.image,
    }
    adWindows.push(ad)
    focus(id)
  } catch (e) {
    // safe guard
    console.error('createAd error', e)
  }
}

function scheduleAd() {
  const delay = randomBetween(18000, 30000)
  adTimer = setTimeout(() => {
    createAd()
    scheduleAd()
  }, delay)
}

onMounted(() => {
  scheduleAd()
})

onBeforeUnmount(() => {
  if (adTimer) clearTimeout(adTimer)
})
</script>

<style scoped>
.coogifest-hero {
  position: relative;
  width: 100%;
  min-height: 100vh;
  overflow: hidden;
  background: #000;
}

.burst-bg {
  position: absolute;
  inset: 0;
  z-index: 0;

  background-image: url('/coogifest-background.png');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  opacity: 0;
  transform: scale(1.18) rotate(-2deg);
  filter: blur(10px) brightness(0.75) saturate(0.8);

  animation: bgComeIn 1.6s ease-out forwards, bgPulse 8s ease-in-out 1.6s;
}

.coogifest-logo {
  position: absolute;
  z-index: 1;

  left: 50%;
  top: 50%;

  width: min(82vw, 900px);

  opacity: 0;
  transform: translate(-50%, calc(-50% + 40px)) scale(0.85);

  pointer-events: none;

  filter: drop-shadow(20px 28px 8px rgba(0, 0, 0, 0.65));

  animation: logoComeIn 1.1s ease-out 0.6s forwards, logoFloat 4s ease-in-out 1.8s infinite;
}

.grid-floor,
.scanlines,
.desktop-icons,
:deep(.desktop-window) {
  position: relative;
  z-index: 2;
}

.ad-content {
  display: flex;
  /* align-items: stretch; */
  justify-content: center;
  width: 100%;
  height: 100%;
  overflow: hidden;
  padding: 0;
  margin: 0;
}

.ad-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 0;
}

.ad-body {
  font-size: 13px;
  line-height: 1.3;
}

@keyframes bgComeIn {
  0% {
    opacity: 0;
    transform: scale(1.18) rotate(-2deg);
    filter: blur(10px) brightness(0.75) saturate(0.8);
  }

  100% {
    opacity: 1;
    transform: scale(1) rotate(0deg);
    filter: blur(0) brightness(1) saturate(1);
  }
}

@keyframes bgPulse {
  0%,
  100% {
    transform: scale(1);
  }

  50% {
    transform: scale(1.04);
  }
}

@keyframes logoComeIn {
  0% {
    opacity: 0;
    transform: translate(-50%, calc(-50% + 40px)) scale(0.85);
  }

  100% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
}

@keyframes logoFloat {
  0%,
  100% {
    transform: translate(-50%, -50%) scale(1);
  }

  50% {
    transform: translate(-50%, calc(-50% - 10px)) scale(1.02);
  }
}
</style>
import { onMounted, onBeforeUnmount } from 'vue'

export function useViewportHeight() {
  const setVh = () => {
    document.documentElement.style.setProperty('--vh', `${window.innerHeight * 0.01}px`)
  }

  onMounted(() => {
    setVh()
    window.addEventListener('resize', setVh)
  })

  onBeforeUnmount(() => window.removeEventListener('resize', setVh))
}

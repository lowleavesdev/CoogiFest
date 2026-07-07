export function startDrag(event, target, onUpdate) {
  const pointer = event.touches?.[0] ?? event
  const startX = pointer.clientX
  const startY = pointer.clientY
  const initial = { ...target }

  const move = (moveEvent) => {
    const p = moveEvent.touches?.[0] ?? moveEvent
    onUpdate({
      ...target,
      x: Math.max(8, initial.x + p.clientX - startX),
      y: Math.max(8, initial.y + p.clientY - startY),
    })
  }

  const up = () => {
    window.removeEventListener('mousemove', move)
    window.removeEventListener('mouseup', up)
    window.removeEventListener('touchmove', move)
    window.removeEventListener('touchend', up)
  }

  window.addEventListener('mousemove', move)
  window.addEventListener('mouseup', up)
  window.addEventListener('touchmove', move)
  window.addEventListener('touchend', up)
}

export function startResize(event, target, onUpdate) {
  const pointer = event.touches?.[0] ?? event
  const startX = pointer.clientX
  const startY = pointer.clientY
  const initial = { ...target }

  const move = (moveEvent) => {
    const p = moveEvent.touches?.[0] ?? moveEvent
    onUpdate({
      ...target,
      w: Math.max(280, initial.w + p.clientX - startX),
      h: Math.max(220, initial.h + p.clientY - startY),
    })
  }

  const up = () => {
    window.removeEventListener('mousemove', move)
    window.removeEventListener('mouseup', up)
    window.removeEventListener('touchmove', move)
    window.removeEventListener('touchend', up)
  }

  window.addEventListener('mousemove', move)
  window.addEventListener('mouseup', up)
  window.addEventListener('touchmove', move)
  window.addEventListener('touchend', up)
}

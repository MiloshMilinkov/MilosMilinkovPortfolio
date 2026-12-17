import { onBeforeUnmount, onMounted, ref } from 'vue'
import { SECTION_IDS, type SectionId } from '../data/nav.ts'

/** Track the section near the top of the viewport, including short sections at the end. */
export function useActiveSection() {
  const active = ref<SectionId>('top')
  let frame = 0
  let sections: { id: SectionId; el: HTMLElement | null }[] = []

  function measure() {
    frame = 0
    const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
    const current = sections.find(({ el }) => el && el.getBoundingClientRect().top <= window.innerHeight / 3)
    const id = bottom ? 'contact' : current?.id ?? 'top'
    active.value = id === 'process' || id === 'hosting' ? 'services' : id
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(measure)
  }

  onMounted(() => {
    sections = SECTION_IDS.map((id) => ({ id, el: document.getElementById(id) })).reverse()
    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
  })

  onBeforeUnmount(() => {
    cancelAnimationFrame(frame)
    window.removeEventListener('scroll', schedule)
    window.removeEventListener('resize', schedule)
  })

  return active
}

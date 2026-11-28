import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue'

type UseInViewOptions = {
  /** Only trigger once, then keep the element marked as visible (matches framer's viewport.once). */
  once?: boolean
  /** rootMargin passed straight to IntersectionObserver, mirrors framer's viewport.margin. */
  margin?: string
  threshold?: number | number[]
}

/**
 * Recreates framer-motion's `whileInView` behaviour using a native IntersectionObserver.
 * Returns a template ref to attach to the element, and a boolean ref that flips to
 * true once the element scrolls into view.
 */
export function useInView(options: UseInViewOptions = {}): { target: Ref<HTMLElement | null>; isVisible: Ref<boolean> } {
  const { once = true, margin = '0px 0px -60px 0px', threshold = 0.15 } = options
  const target = ref<HTMLElement | null>(null)
  const isVisible = ref(false)
  let observer: IntersectionObserver | null = null

  onMounted(() => {
    if (!target.value) return

    if (typeof IntersectionObserver === 'undefined') {
      isVisible.value = true
      return
    }

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            isVisible.value = true
            if (once && observer) {
              observer.disconnect()
            }
          } else if (!once) {
            isVisible.value = false
          }
        })
      },
      { root: null, rootMargin: margin, threshold }
    )
    observer.observe(target.value)
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
  })

  return { target, isVisible }
}

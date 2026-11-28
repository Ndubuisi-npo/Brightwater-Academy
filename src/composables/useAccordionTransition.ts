/**
 * JS transition hooks for Vue's <Transition>, used to animate an element's
 * height from 0 to its natural (scrollHeight) height and back — the same
 * effect framer-motion's `animate={{ height: 'auto' }}` produces.
 */
export function useAccordionTransition() {
  const onEnter = (el: Element) => {
    const element = el as HTMLElement
    element.style.height = '0px'
    // force reflow so the transition triggers
    void element.offsetHeight
    element.style.height = `${element.scrollHeight}px`
  }

  const onAfterEnter = (el: Element) => {
    const element = el as HTMLElement
    element.style.height = 'auto'
  }

  const onLeave = (el: Element) => {
    const element = el as HTMLElement
    element.style.height = `${element.scrollHeight}px`
    void element.offsetHeight
    element.style.height = '0px'
  }

  return { onEnter, onAfterEnter, onLeave }
}

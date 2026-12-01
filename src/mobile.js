export function isMobileDevice() {
  const mobileUserAgent = /Android|iPhone|iPad|iPod|IEMobile|Mobile/i.test(navigator.userAgent)
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches
  const narrowScreen = window.matchMedia('(max-width: 768px)').matches

  return mobileUserAgent || (coarsePointer && narrowScreen)
}

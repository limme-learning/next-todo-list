export default function ModalLoading() {
  // Guards against inheriting the parent tasks/loading.tsx (a full list
  // skeleton) for this slot: that fallback isn't a dialog, so it would
  // render as a stray flex item instead of a modal. Any real loading UI
  // for this slot's content lives inside RouteDialog's own Suspense
  // boundary instead, where it's actually portaled/fixed-positioned.
  return null
}

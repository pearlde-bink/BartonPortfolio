// Ghi nhớ vị trí cuộn ở trang chủ để nút "Back to Projects" quay lại đúng chỗ
const POSITION = "projects-scroll-y";
const PENDING = "projects-scroll-restore";

export function saveScroll() {
  sessionStorage.setItem(POSITION, String(window.scrollY));
}

export function requestRestore() {
  if (!sessionStorage.getItem(POSITION)) return false;
  sessionStorage.setItem(PENDING, "1");
  return true;
}

export function restoreIfRequested() {
  if (!sessionStorage.getItem(PENDING)) return;
  sessionStorage.removeItem(PENDING);
  const top = Number(sessionStorage.getItem(POSITION));
  requestAnimationFrame(() => window.scrollTo({ top, behavior: "instant" }));
}

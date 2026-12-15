export const PROGRAMS_PATH = "/admin/programs";

export function navigateToPrograms(programId?: number) {
  const href = programId === undefined ? PROGRAMS_PATH : `${PROGRAMS_PATH}?id=${programId}`;

  // The static App Router cache can replay the first bookmarked ID on later visits.
  if (window.location.pathname !== PROGRAMS_PATH) {
    window.location.assign(href);
    return;
  }

  window.history.pushState(null, "", href);
  window.scrollTo(0, 0);
}

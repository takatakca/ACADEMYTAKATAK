import { courses } from "./catalog";
import { programs } from "./programs";

export const publicOrigin = "https://academy.takatak.ca";

// Signed-in, private-link and API areas that crawlers should not visit.
export const privatePaths = ["/account", "/api/", "/auth/", "/instructor/", "/organizations/dashboard", "/portfolio", "/shared/", "/verify/"];

// Only overview pages: lesson and exam pages are access-controlled and stay out of the sitemap.
export function publicPaths() {
  return [
    "/", "/programs", "/pricing", "/campus", "/resources", "/universe", "/partners", "/organizations", "/dashboard-guide",
    ...courses.map(course => "/courses/" + course.slug),
    ...programs.map(program => "/programs/" + program.slug),
  ];
}

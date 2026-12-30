/** How far from the top of the window a section has to reach to count as current. */
const READING_LINE = 160;

/**
 * Lights up the menu link for the section being read.
 *
 * Checks the section positions on every scroll and marks the matching link
 * with aria-current, which CSS use to change its light green.
 */
export function initLinkLights() {
  const links = [...document.querySelectorAll(".nav-links a")];
  const sections = links.map((link) => document.querySelector(link.hash));

  function updateLights() {
    let current = -1;

    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= READING_LINE) current = index;
    });

    const pageBottom = document.documentElement.scrollHeight;
    const windowBottom = window.scrollY + window.innerHeight;

    if (windowBottom >= pageBottom - 2) current = links.length - 1;

    links.forEach((link, index) => {
      if (index === current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  window.addEventListener("scroll", updateLights, { passive: true });
  updateLights();
}

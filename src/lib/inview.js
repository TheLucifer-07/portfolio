// One shared IntersectionObserver for every scroll reveal. It only toggles a class on the element, so
// revealing content never re-renders React.
let observer;
export function reveal(element) {
  if (!element) return undefined;
  if (typeof IntersectionObserver === "undefined") {
    element.classList.add("is-in");
    return undefined;
  }
  observer ??= new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      }),
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
  observer.observe(element);
  return () => observer.unobserve(element);
}

import { browser } from '$app/environment';

export function reveal(node: HTMLElement, options: { delay?: number } = {}) {
  if (!browser) return {};

  node.classList.add('reveal');
  node.style.setProperty('--reveal-delay', `${options.delay ?? 0}ms`);

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry?.isIntersecting) {
        node.classList.add('is-visible');
        observer.unobserve(node);
      }
    },
    { threshold: 0.18, rootMargin: '0px 0px -8% 0px' }
  );

  observer.observe(node);

  return {
    destroy() {
      observer.disconnect();
    }
  };
}

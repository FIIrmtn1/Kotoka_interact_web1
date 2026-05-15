import gsap from 'gsap';

/**
 * Global animation controller for standardizing transitions.
 */
export const animationController = {
  fadeIn: (element: string | Element, delay = 0) => {
    return gsap.from(element, {
      opacity: 0,
      y: 20,
      duration: 1,
      delay,
      ease: 'power3.out'
    });
  },
  
  parallax: (element: string | Element, strength = 50) => {
    return gsap.to(element, {
      y: -strength,
      scrollTrigger: {
        trigger: element,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    });
  }
};

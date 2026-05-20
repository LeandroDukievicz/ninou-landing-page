import { nextIndex, normalizeIndex } from '../lib/carousel.js';

const root = document.querySelector('[data-demo-carousel]');

if (root) {
  const screens = [...root.querySelectorAll('[data-demo-screen]')];
  const buttons = [...root.querySelectorAll('[data-demo-screen-button]')];
  const device = root.querySelector('[data-demo-device]');
  const list = root.querySelector('[data-demo-shortcuts]');
  const intervalMs = 3000;
  let activeIndex = 0;
  let paused = false;
  let timer = null;

  const sync = (index) => {
    activeIndex = normalizeIndex(index, screens.length);

    screens.forEach((screen, currentIndex) => {
      const isActive = currentIndex === activeIndex;
      screen.classList.toggle('is-active', isActive);
      screen.setAttribute('aria-hidden', isActive ? 'false' : 'true');
    });

    buttons.forEach((button, currentIndex) => {
      const isActive = currentIndex === activeIndex;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-current', isActive ? 'true' : 'false');
    });

    const activeScreen = screens[activeIndex];
    if (activeScreen) {
      root.style.setProperty('--demo-accent', activeScreen.dataset.accent || '#5F2CFF');
      root.style.setProperty('--demo-accent-soft', activeScreen.dataset.accentSoft || 'rgba(95, 44, 255, 0.18)');
      root.style.setProperty('--demo-orb', activeScreen.dataset.orb || 'rgba(255, 185, 70, 0.2)');
    }
  };

  const schedule = () => {
    window.clearTimeout(timer);
    if (paused) return;
    timer = window.setTimeout(() => {
      sync(nextIndex(activeIndex, screens.length));
      schedule();
    }, intervalMs);
  };

  const pause = () => {
    paused = true;
    window.clearTimeout(timer);
  };

  const resume = () => {
    if (!paused) return;
    paused = false;
    schedule();
  };

  const setFromButton = (index) => {
    sync(index);
    schedule();
  };

  if (device) {
    device.addEventListener('pointerenter', pause);
    device.addEventListener('pointerleave', resume);
  }

  if (list) {
    list.addEventListener('pointerenter', pause);
    list.addEventListener('pointerleave', resume);
  }

  buttons.forEach((button, index) => {
    button.addEventListener('pointerenter', () => {
      pause();
      sync(index);
    });

    button.addEventListener('click', () => {
      pause();
      setFromButton(index);
    });
  });

  sync(0);
  schedule();
}

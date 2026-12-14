import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import App from './App';
import Hero from './components/Hero/Hero';
import Icon from './components/Icon/Icon';
import FloatingButtons from './components/FloatingButtons/FloatingButtons';

global.IS_REACT_ACT_ENVIRONMENT = true;

beforeAll(() => {
  if (!window.matchMedia) {
    window.matchMedia = (query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    });
  }

  if (!window.IntersectionObserver) {
    window.IntersectionObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
});

function renderIntoContainer(element) {
  const container = document.createElement('div');
  document.body.appendChild(container);
  let root;
  act(() => {
    root = createRoot(container);
    root.render(element);
  });
  return {
    container,
    unmount: () => {
      act(() => {
        root.unmount();
      });
      container.remove();
    },
  };
}

describe('Portfolio SEO, Accessibility & Regression Tests', () => {
  test('renders App with main landmark and Hero h1 heading', () => {
    const { container, unmount } = renderIntoContainer(<App />);
    const main = container.querySelector('main');
    const h1 = container.querySelector('h1');
    expect(main).not.toBeNull();
    expect(h1).not.toBeNull();
    expect(h1.textContent).toMatch(/Pritish Jadhav/i);
    unmount();
  });

  test('renders Hero profile photo with high fetchpriority, eager loading, and explicit dimensions', () => {
    const { container, unmount } = renderIntoContainer(<Hero />);
    const img = container.querySelector('img.profile-photo');
    expect(img).not.toBeNull();
    expect(img.getAttribute('alt')).toMatch(/Pritish Jadhav - Full Stack Developer and Software Developer/i);
    expect(img.getAttribute('fetchpriority')).toBe('high');
    expect(img.getAttribute('loading')).toBe('eager');
    expect(img.getAttribute('width')).toBe('300');
    expect(img.getAttribute('height')).toBe('380');
    expect(container.querySelector('picture source[type="image/webp"]')).not.toBeNull();
    unmount();
  });

  test('Icon renders inline SVG for primary icons, aliases, and safely ignores unknown icons', () => {
    const first = renderIntoContainer(<Icon name="fab fa-whatsapp" />);
    expect(first.container.querySelector('svg')).not.toBeNull();
    expect(first.container.querySelector('i').getAttribute('aria-hidden')).toBe('true');
    first.unmount();

    const alias = renderIntoContainer(<Icon name="fas fa-times" />);
    expect(alias.container.querySelector('svg')).not.toBeNull();
    alias.unmount();

    const missing = renderIntoContainer(<Icon name="fas fa-nonexistent-icon" />);
    expect(missing.container.querySelector('svg')).toBeNull();
    missing.unmount();
  });

  test('FloatingButtons preserves WhatsApp pre-filled chat link and email link', () => {
    const { container, unmount } = renderIntoContainer(<FloatingButtons />);
    const waLink = container.querySelector('a[aria-label="Chat on WhatsApp"]');
    const emailLink = container.querySelector('a[aria-label="Send Email"]');
    expect(waLink).not.toBeNull();
    expect(waLink.getAttribute('href')).toContain('https://wa.me/918605720415?text=');
    expect(waLink.getAttribute('href')).toContain(
      encodeURIComponent('Hey Pritish! I visited your portfolio website and would like to connect with you.')
    );
    expect(emailLink).not.toBeNull();
    expect(emailLink.getAttribute('href')).toBe('mailto:pritishjadhav2006@gmail.com');
    unmount();
  });
});

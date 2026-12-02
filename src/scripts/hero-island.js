// The hero island: mounts one hero component with window.HeroLab[NAME].mount(root) and unmounts it on teardown.
// Teardown is the slot leaving the document or the page being hidden (navigation, or entering the back-forward cache).
// A page restored from that cache mounts a fresh copy of the hero's markup.
// When the component's script has not run yet, the island waits for window load. Leaving the document cancels that
// wait, and an island outside the document never mounts, so a component never receives a detached root.
class HeroIsland extends HTMLElement {
  #handle = null;
  #pristine = null;
  #onHide = () => this.unmount();
  #onShow = (event) => {
    if (event.persisted) this.mount();
  };
  #onLoad = () => this.mount();

  get heroName() {
    return this.dataset.heroName || '';
  }

  connectedCallback() {
    const root = this.#root();
    if (root) this.#pristine = root.cloneNode(true);
    window.addEventListener('pagehide', this.#onHide);
    window.addEventListener('pageshow', this.#onShow);
    this.mount();
  }

  disconnectedCallback() {
    window.removeEventListener('pagehide', this.#onHide);
    window.removeEventListener('pageshow', this.#onShow);
    window.removeEventListener('load', this.#onLoad);
    this.unmount();
  }

  #root() {
    return this.heroName ? this.querySelector(`[data-hero="${this.heroName}"]`) : null;
  }

  mount() {
    if (!this.isConnected || !this.heroName || this.#handle) return this.#handle;
    const lab = window.HeroLab && window.HeroLab[this.heroName];
    if (!lab) {
      if (document.readyState !== 'complete') {
        // The same listener is added at most once, and disconnectedCallback removes it.
        window.addEventListener('load', this.#onLoad, { once: true });
      } else {
        this.dataset.state = 'no-component';
      }
      return null;
    }
    let root = this.#root();
    if (!root && this.#pristine) {
      root = this.#pristine.cloneNode(true);
      this.append(root);
    }
    if (!root) {
      this.dataset.state = 'no-markup';
      return null;
    }
    try {
      this.#handle = lab.mount(root);
      this.dataset.state = 'mounted';
    } catch (error) {
      this.dataset.state = 'error';
      console.error(error);
    }
    return this.#handle;
  }

  unmount() {
    if (!this.#handle) return;
    try {
      this.#handle.unmount();
    } finally {
      this.#handle = null;
      // The next mount starts again from a fresh copy of the markup.
      this.#root()?.remove();
      this.dataset.state = 'unmounted';
    }
  }

  // A work drawing has started: hold a running hero, as the hero's own Pause does. Nothing on the page resumes it,
  // and a hero whose handle has no pause() is left as it is.
  pause() {
    this.#handle?.pause?.();
  }
}

if (!customElements.get('hero-island')) customElements.define('hero-island', HeroIsland);

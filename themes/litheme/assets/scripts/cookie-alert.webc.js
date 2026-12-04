if (!customElements.get('cookie-alert')) {
  /**
   * Custom element for cookie consent alert.
   * Only shows/hides the notice: the rule (window.li_cookies.pendente) and the storage of the
   * choice (window.li_cookies.registrar) live in the platform.
   * @class CookieAlert
   * @extends HTMLElement
   */
  class CookieAlert extends HTMLElement {
    constructor() {
      super();
      /** @type {boolean} */
      this._open = false;
    }

    /**
     * Gets the open state of the cookie alert
     * @returns {boolean} The open state
     */
    get open() {
      return this._open;
    }

    /**
     * Sets the open state of the cookie alert
     * @param {boolean} value - The new open state
     */
    set open(value) {
      this._open = value;
      this.toggleVisibility();
    }

    /**
     * Toggles the visibility of the cookie alert based on open state
     * @returns {void}
     */
    toggleVisibility() {
      if (this._open) {
        this.classList.add('block');
        this.classList.remove('hidden');
      } else {
        this.classList.add('hidden');
        this.classList.remove('block');
      }
    }

    /**
     * Called when element is connected to the DOM
     * @returns {void}
     */
    connectedCallback() {
      this.initTimeout();
    }

    /**
     * Initializes the timeout to show the cookie alert
     * @returns {void}
     */
    initTimeout() {
      if (!window.li_cookies?.pendente()) return;

      setTimeout(() => {
        this.open = true;
      }, 5000);
    }

    /**
     * Handles the close action for the cookie alert
     * @param {'granted'|'denied'} consent - Customer choice
     * @returns {void}
     */
    onClose(consent = 'granted') {
      window.li_cookies?.registrar(consent);
      this.open = false;
    }
  }
  customElements.define('cookie-alert', CookieAlert);
}

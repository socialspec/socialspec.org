class HeadingLinks extends HTMLElement {
    connectedCallback() {
        const selectors = this.getAttribute('selectors') || ':is(article,main) :where(h2, h3, h4, h5, h6)[id]';
        for (const heading of document.querySelectorAll(selectors)) {
            if (heading.querySelector('.heading-link')) continue;
            const link = document.createElement('a');
            link.className = 'heading-link';
            link.href = `#${encodeURIComponent(heading.id)}`;
            link.setAttribute('aria-label', `Link to ${heading.textContent.trim()}`);
            link.textContent = '¶';
            heading.append(' ', link);
        }
    }
}

if (!customElements.get('heading-links')) customElements.define('heading-links', HeadingLinks);

class DetailsList extends HTMLElement {
    connectedCallback() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', this, { once: true });
        } else {
            this.render();
        }
    }

    handleEvent(event) {
        if (event.type === 'DOMContentLoaded') this.render();
    }

    render() {
        for (const list of this.querySelectorAll(':scope > dl')) {
            const groups = [];
            let terms = [];
            let descriptions = [];
            for (const child of list.children) {
                if (child.tagName === 'DT') {
                    if (descriptions.length) {
                        groups.push({ terms, descriptions });
                        terms = [];
                        descriptions = [];
                    }
                    terms.push(child);
                } else if (child.tagName === 'DD' && terms.length) {
                    descriptions.push(child);
                } else {
                    return;
                }
            }
            if (!terms.length || !descriptions.length) continue;
            groups.push({ terms, descriptions });

            const fragment = document.createDocumentFragment();
            for (const group of groups) {
                const details = document.createElement('details');
                const summary = document.createElement('summary');
                if (this.getAttribute('name')) details.setAttribute('name', this.getAttribute('name'));
                group.terms.forEach((term, index) => {
                    if (index) summary.append(', ');
                    summary.append(...term.childNodes);
                });
                details.append(summary);
                for (const description of group.descriptions) {
                    const content = document.createElement('div');
                    content.className = 'details-list-content';
                    content.append(...description.childNodes);
                    details.append(content);
                }
                fragment.append(details);
            }
            list.replaceWith(fragment);
        }
        requestAnimationFrame(revealLinkedDetails);
    }
}

function revealLinkedDetails() {
    if (!location.hash) return;
    let id;
    try {
        id = decodeURIComponent(location.hash.slice(1));
    } catch {
        return;
    }
    const target = document.getElementById(id);
    const details = target?.closest('details-list details');
    if (!details) return;
    details.open = true;
    target.scrollIntoView({ block: 'start' });
}

window.addEventListener('hashchange', revealLinkedDetails);
document.addEventListener('click', (event) => {
    const link = event.target.closest?.('a[href^="#"]');
    if (link && link.hash === location.hash) requestAnimationFrame(revealLinkedDetails);
});

if (!customElements.get('details-list')) customElements.define('details-list', DetailsList);

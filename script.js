    const toggle = document.querySelector('.menu-toggle');
    const links = document.querySelector('.nav-links');

    toggle.addEventListener('click', () => {
        const isOpen = links.classList.toggle('open');
        toggle.classList.toggle('open', isOpen);
        toggle.setAttribute('aria-expanded', isOpen);
    });

     document.addEventListener('DOMContentLoaded', () => {
        const filters = document.querySelectorAll('.filter');
        const cards = document.querySelectorAll('.news-card');

        filters.forEach(filter => {
            filter.addEventListener('click', (e) => {
                e.preventDefault(); // stops the page from jumping to #racing

                // move the active style to the clicked filter
                filters.forEach(f => f.classList.remove('active-filter'));
                filter.classList.add('active-filter');

                const selected = filter.dataset.filter;

                cards.forEach(card => {
                    const categories = card.dataset.category.split(' ');
                    const show = selected === 'all' || categories.includes(selected);
                    card.classList.toggle('hide', !show);
                });
            });
        });
    });

    const sortBtn = document.getElementById('sort-btn');
const grid = document.querySelector('.news-large-grid');

function sortCards(order) {
    const sorted = Array.from(grid.querySelectorAll('.news-card'));

    sorted.sort((a, b) => {
        const diff = new Date(a.dataset.date) - new Date(b.dataset.date);
        return order === 'newest' ? -diff : diff;
    });

    // re-appending moves each card into its new position
    sorted.forEach(card => grid.appendChild(card));
}

sortBtn.addEventListener('click', () => {
    const next = sortBtn.dataset.order === 'newest' ? 'oldest' : 'newest';
    sortBtn.dataset.order = next;
    sortBtn.textContent = next === 'newest' ? 'NEWEST FIRST ↓' : 'OLDEST FIRST ↑';
    sortCards(next);
});

// sort newest first when the page loads
sortCards('newest');
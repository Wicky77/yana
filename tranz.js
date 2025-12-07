document.addEventListener('DOMContentLoaded', function () {
    const menuItems = document.querySelectorAll('.s1-link, .side-link');
    const transactionsCard = document.querySelector('.transactions-card');

    menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault(); // не даём ссылке перезагружать страницу
            menuItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            // Показываем карточку при клике на "Мои транзакции"
            if (item.textContent.trim() === 'Периодические транзакции') {
                transactionsCard.style.display = 'flex';
            } else {
                transactionsCard.style.display = 'none';
            }
            
        });
    });

    // Сортировка
    const sortItems = document.querySelectorAll('.sort-item');
    const rows = document.querySelectorAll('.transaction-row');

    sortItems.forEach(item => {
        item.addEventListener('click', () => {
            sortItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            const sort = item.dataset.sort;
            const sortedRows = Array.from(rows).sort((a, b) => {
                if (sort === 'date') {
                    return new Date(a.dataset.date) - new Date(b.dataset.date);
                } else if (sort === 'amount') {
                    return parseFloat(b.dataset.amount) - parseFloat(a.dataset.amount);
                }
                return 0;
            });

            const container = document.querySelector('.transactions-list');
            sortedRows.forEach(row => container.appendChild(row));
        });
    });
});
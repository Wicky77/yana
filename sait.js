document.addEventListener('DOMContentLoaded', function () {
  const tabs = document.querySelectorAll('.tab');
  const rows = document.querySelectorAll('.row');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.dataset.filter;

      rows.forEach(row => {
        const amount = parseFloat(row.dataset.amount);
        let show = false;

        switch (filter) {
          case 'all': show = true; break;
          case 'expense': show = amount < 0; break;
          case 'income': show = amount >= 0; break;
          case 'asc':
          case 'desc':
            show = true;
            break;
          default: show = true;
        }

        row.style.display = show ? '' : 'none';
      });

      // Сортировка
      if (filter === 'asc' || filter === 'desc') {
        const visible = Array.from(rows).filter(row => row.style.display !== 'none');
        visible.sort((a, b) => {
          const aVal = parseFloat(a.dataset.amount) || 0;
          const bVal = parseFloat(b.dataset.amount) || 0;
          return filter === 'asc' ? aVal - bVal : bVal - aVal;
        });

        const table = document.querySelector('.data-table');
        visible.forEach(row => table.appendChild(row));
      }
    });
  });
});
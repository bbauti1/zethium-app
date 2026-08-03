// Año actual dinámico en Footer
document.addEventListener('DOMContentLoaded', () => {
  const yearSpan = document.getElementById('current-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
});

// Selección de Integrante en el Dashboard
function selectMember(element, memberName) {
  const cards = document.querySelectorAll('.member-card');
  cards.forEach(card => card.classList.remove('active'));
  element.classList.add('active');

  const titleSpan = document.querySelector('#tableTitle span');
  if (titleSpan) {
    titleSpan.textContent = memberName;
  }

  const rows = document.querySelectorAll('#tableBody tr');
  let count = 0;

  rows.forEach(row => {
    if (memberName === 'Todos' || row.getAttribute('data-reporter') === memberName) {
      row.style.display = '';
      count++;
    } else {
      row.style.display = 'none';
    }
  });

  const statsCount = document.getElementById('statsCount');
  if (statsCount) {
    statsCount.textContent = `${count} registros`;
  }
}

// Actualizar colores dinámicos de select en tablas
function updateSelectColor(selectElement) {
  selectElement.classList.remove('status-ok', 'status-error', 'status-warning');
  if (selectElement.value === 'ok') {
    selectElement.classList.add('status-ok');
  } else if (selectElement.value === 'error') {
    selectElement.classList.add('status-error');
  } else if (selectElement.value === 'duda') {
    selectElement.classList.add('status-warning');
  }
}

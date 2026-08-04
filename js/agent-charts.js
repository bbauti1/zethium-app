document.addEventListener('DOMContentLoaded', () => {
  const agentPlatformCtx = document.getElementById('agentPlatformChart');
  const agentTrendCtx = document.getElementById('agentTrendChart');

  if (agentPlatformCtx && typeof Chart !== 'undefined') {
    new Chart(agentPlatformCtx, {
      type: 'doughnut',
      data: {
        labels: ['Expedia', 'Booking', 'TripAdvisor', 'Google Reviews'],
        datasets: [{
          data: [45, 30, 15, 10],
          backgroundColor: ['#9d4edf', '#7b2cbf', '#e0aaff', '#c77dff'],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { color: '#c4b5fd' } }
        }
      }
    });
  }

  if (agentTrendCtx && typeof Chart !== 'undefined') {
    new Chart(agentTrendCtx, {
      type: 'line',
      data: {
        labels: ['Semana 1', 'Semana 2', 'Semana 3', 'Semana 4'],
        datasets: [{
          label: 'Efectividad (%)',
          data: [96, 97.5, 99, 98.5],
          borderColor: '#10b981',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          fill: true,
          tension: 0.3
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { color: '#c4b5fd' } }
        },
        scales: {
          x: { ticks: { color: '#8b80b6' }, grid: { display: false } },
          y: { min: 90, max: 100, ticks: { color: '#8b80b6' }, grid: { color: 'rgba(157, 78, 223, 0.1)' } }
        }
      }
    });
  }
});
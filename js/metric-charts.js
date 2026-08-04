document.addEventListener('DOMContentLoaded', () => {
  const platformCtx = document.getElementById('platformChart');
  const activityCtx = document.getElementById('activityChart');

  // Gráfico de Torta: Distribución Global por Plataforma
  if (platformCtx && typeof Chart !== 'undefined') {
    new Chart(platformCtx, {
      type: 'doughnut',
      data: {
        labels: ['Expedia', 'Booking', 'TripAdvisor', 'Airbnb', 'Google Reviews'],
        datasets: [{
          data: [35, 25, 20, 10, 10],
          backgroundColor: ['#9d4edf', '#7b2cbf', '#e0aaff', '#c77dff', '#5a189a'],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { 
            position: 'bottom', 
            labels: { color: '#c4b5fd', padding: 15, font: { family: 'Inter' } } 
          }
        }
      }
    });
  }

  // Gráfico de Barras: Comparativa Semanal de Errores Críticos vs. Leves
  if (activityCtx && typeof Chart !== 'undefined') {
    new Chart(activityCtx, {
      type: 'bar',
      data: {
        labels: ['Semana 1', 'Semana 2', 'Semana 3', 'Semana 4'],
        datasets: [
          {
            label: 'Errores Críticos',
            data: [3, 1, 0, 2],
            backgroundColor: '#ef4444',
            borderRadius: 4
          }, 
          {
            label: 'Errores Leves',
            data: [5, 8, 4, 7],
            backgroundColor: '#f59e0b',
            borderRadius: 4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { 
            position: 'bottom', 
            labels: { color: '#c4b5fd', padding: 15, font: { family: 'Inter' } } 
          }
        },
        scales: {
          x: { 
            ticks: { color: '#8b80b6' }, 
            grid: { display: false } 
          },
          y: { 
            ticks: { color: '#8b80b6', stepSize: 2 }, 
            grid: { color: 'rgba(157, 78, 223, 0.1)' } 
          }
        }
      }
    });
  }
});
const FEED_URL = 'https://curio-lesmateriaal.github.io/futureevents/events.json';

document.addEventListener('DOMContentLoaded', function() {
  fetch(FEED_URL)
    .then(res => res.json())
    .then(json => {
      const items = json.evenementen || [];

      // Top 10 by ticketsVerkocht
      const sorted = items.slice().sort((a,b) => (b.ticketsVerkocht||0) - (a.ticketsVerkocht||0));
      const top = sorted.slice(0,10);
      const labels = top.map(i => i.title.substring(0, 20)); // truncate long titles
      const ticketsData = top.map(i => i.ticketsVerkocht || 0);

      const maxTickets = Math.max(...ticketsData) || 100;
      const ticketsCtx = document.getElementById('ticketsChart').getContext('2d');
      new Chart(ticketsCtx, {
        type: 'bar',
        data: {
          labels,
          datasets: [{
            label: 'Tickets verkocht',
            data: ticketsData,
            backgroundColor: [
              '#3b82f6', '#1d4ed8', '#2563eb', '#1e40af', '#1e3a8a',
              '#0c4a6e', '#164e63', '#065f46', '#064e3b', '#0f766e'
            ],
            borderRadius: 6
          }]
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: true,
          animation: false,
          plugins: {
            legend: { display: false }
          },
          scales: {
            x: {
              beginAtZero: true,
              max: maxTickets * 1.2
            }
          }
        }
      });

      // Scatter: tickets vs socialBuzz
      const scatterPoints = items.map(i => ({
        x: i.ticketsVerkocht || 0,
        y: i.socialBuzz || 0,
        title: i.title
      }));
      const maxBuzz = Math.max(...scatterPoints.map(p => p.y)) || 100;
      const maxScatterX = Math.max(...scatterPoints.map(p => p.x)) || 100;
      
      const scatterCtx = document.getElementById('scatterChart').getContext('2d');
      new Chart(scatterCtx, {
        type: 'scatter',
        data: {
          datasets: [{
            label: 'Events',
            data: scatterPoints,
            backgroundColor: 'rgba(239, 68, 68, 0.7)',
            borderColor: 'rgba(239, 68, 68, 1)',
            borderWidth: 1,
            pointRadius: 5
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: true,
          animation: false,
          plugins: {
            legend: { display: true, position: 'top' },
            tooltip: {
              backgroundColor: 'rgba(0,0,0,0.8)',
              padding: 10,
              callbacks: {
                title: ctx => ctx[0].raw.title,
                label: ctx => `Tickets: ${ctx.raw.x} | Buzz: ${ctx.raw.y}`
              }
            }
          },
          scales: {
            x: {
              type: 'linear',
              title: { display: true, text: 'Tickets verkocht' },
              min: 0,
              max: maxScatterX * 1.15
            },
            y: {
              title: { display: true, text: 'Social Buzz' },
              min: 0,
              max: maxBuzz * 1.15
            }
          }
        }
      });
    })
    .catch(err => console.error('Failed to load dashboard data', err));
});

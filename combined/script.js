const FEED_URL = 'https://curio-lesmateriaal.github.io/futureevents/events.json';
let leafletMap = null;

document.addEventListener('DOMContentLoaded', function() {
  fetch(FEED_URL)
    .then(res => res.json())
    .then(json => {
      const items = json.evenementen || [];
      
      const events = items.map(ev => ({
        id: ev.id,
        title: ev.title,
        start: ev.start,
        end: ev.end,
        extendedProps: {
          locatieNaam: ev.locatieNaam,
          latlng: ev.latlng,
          ticketsVerkocht: ev.ticketsVerkocht,
          socialBuzz: ev.socialBuzz
        }
      }));

      let calendarEl = document.getElementById('calendar');
      let calendar = new FullCalendar.Calendar(calendarEl, {
        initialView: 'timeGridWeek',
        headerToolbar: { left: 'prev,next today', center: 'title', right: 'dayGridMonth,dayGridWeek,dayGridDay' },
        events: events,
        eventClick: function(info) {
          info.jsEvent.preventDefault();
          showEventModal(info.event);
        }
      });

      calendar.render();
    })
    .catch(err => console.error('Failed to load events', err));
});

function showEventModal(event) {
  const modal = document.getElementById('eventModal');
  document.getElementById('modalTitle').textContent = event.title || '';
  document.getElementById('modalLocation').textContent = event.extendedProps.locatieNaam || '';
  const start = event.start ? new Date(event.start) : null;
  const end = event.end ? new Date(event.end) : null;
  document.getElementById('modalTime').textContent = start && end ? `${start.toLocaleString()} — ${end.toLocaleString()}` : (start ? start.toLocaleString() : '');
  document.getElementById('modalDescription').textContent = `Tickets verkocht: ${event.extendedProps.ticketsVerkocht || 0} · Social buzz: ${event.extendedProps.socialBuzz || 0}`;

  modal.classList.remove('hidden');

  const latlng = event.extendedProps.latlng;
  const mapContainer = document.getElementById('eventMap');
  mapContainer.innerHTML = ''; 
  if (leafletMap) {
    try { leafletMap.remove(); } catch (e) { /* ignore */ }
    leafletMap = null;
  }

  if (Array.isArray(latlng) && latlng.length >= 2) {
    const [lat, lng] = latlng;
    leafletMap = L.map('eventMap').setView([lat, lng], 13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(leafletMap);
    L.marker([lat, lng]).addTo(leafletMap).bindPopup(`<strong>${event.title}</strong><br>${event.extendedProps.locatieNaam || ''}`).openPopup();
  }
}

function closeModal() {
  const modal = document.getElementById('eventModal');
  modal.classList.add('hidden');
  if (leafletMap) {
    try { leafletMap.remove(); } catch (e) { /* ignore */ }
    leafletMap = null;
  }
}

document.addEventListener('click', (e) => {
  if (e.target && e.target.id === 'closeModal') closeModal();
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
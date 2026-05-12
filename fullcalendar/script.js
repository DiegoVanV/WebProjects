document.addEventListener('DOMContentLoaded', function() {
        let calendarEl = document.getElementById('calendar');
        let calendar = new FullCalendar.Calendar(calendarEl, {
          initialView: 'timeGridWeek',
          events: [
            { 
              title: 'k_web', 
              startTime: '09:30:00',
              endTime: '12:45:00',
              daysOfWeek: [4],
              backgroundColor: 'green'
            },
            { 
              title: 'pra',
              startTime: '13:15:00',
              endTime: '16:30:00',
              daysOfWeek: [4],
              backgroundColor: 'blue'
            },
            { 
              title: 'web',
              startTime: '09:30:00',
              endTime: '11:45:00',
              daysOfWeek: [5],
              backgroundColor: 'yellow'
            },
            { 
              title: 'pro',
              startTime: '11:45:00',
              endTime: '12:45:00',
              daysOfWeek: [5],
              backgroundColor: 'orange'
            },
            { 
              title: 'Minecraft',
              startTime: '13:45:00',
              endTime: '17:00:00',
              daysOfWeek: [5],
              backgroundColor: 'red'
            }
          ],
        });


        calendar.render();

        calendar.addEvent(events);
      });
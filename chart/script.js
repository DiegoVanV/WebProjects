const ctx = document.getElementById('myChart');
const radarCtx = document.getElementById('myRadarChart');
const barCtx = document.getElementById('myBarChart');

fetch('https://curio-lesmateriaal.github.io/futureevents/grades.json')
  .then(response => response.json())
  .then(apiData => {
    console.log("API data:", apiData);

    new Chart(ctx, {
      type: 'pie',
      data: {
        labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
        datasets: [{
          label: '# of Votes',
          data: [12, 19, 3, 5, 2, 3],
          borderWidth: 1
        }]
      },
      options: {}
    });
    const radarData = {
      labels: ['HTML/CSS', 'PHP', 'C#', 'JavaScript', 'Git', 'Python'],
      datasets: [{
        label: 'Mijn skills',
        data: [72, 65, 35, 41, 66, 40],
        fill: true,
        backgroundColor: 'rgba(255, 99, 132, 0.2)',
        borderColor: 'rgb(255, 99, 132)',
        pointBackgroundColor: 'rgb(255, 99, 132)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgb(255, 99, 132)'
      }]
    };

    new Chart(radarCtx, {
      type: 'radar',
      data: radarData,
      options: {
        elements: {
          line: {
            borderWidth: 3
          }
        }
      }
    });

    const subjects = apiData.subject_averages.map(item => item.subject);
    const averages = apiData.subject_averages.map(item => item.average);

    new Chart(barCtx, {
      type: 'bar',
      data: {
        labels: subjects,
        datasets: [{
          label: 'Gemiddelde cijfer per vak',
          data: averages,
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        scales: {
          y: {
            suggestedMin: 0,
            suggestedMax: 10
          }
        }
      }
    });

  })
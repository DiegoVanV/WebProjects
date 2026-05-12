document.getElementById('pokemon-button')
    .addEventListener('click', function() {
        let pokemonName = document.getElementById('pokemon-input').value;

        fetch('https://pokeapi.co/api/v2/pokemon/' + pokemonName)
    .then(response => response.json())
    .then(function(data){

        document.getElementById('pokemon-name').innerText = data.name;
        document.getElementById('pokemon-input').value = '';

        if (data.sprites.versions['generation-v']['black-white'].animated.front_default === null) {
            document.getElementById('pokemon-img').src = data.sprites.front_default;
            return;
        }
        document.getElementById('pokemon-img').src = data.sprites.versions['generation-v']['black-white'].animated.front_default;
        document.getElementById('pokemon-sound').src = '' + data.name + '.mp3';
        document.getElementById('pokemon-sound').play();
    })

    .catch(function(error) {
        console.log('There was an error: ' + error);
        alert('Pokemon not found!');
    });
    
    });
document.getElementById('search-button').addEventListener('click', function() {
  const ingredient = document.getElementById('ingredient-select').value;
  const resultsContainer = document.getElementById('cocktail-results');
  resultsContainer.innerHTML = ''; // Clear previous results

  if (!ingredient) {
    alert('Please select an ingredient first!');
    return;
  }

  fetch(`https://www.thecocktaildb.com/api/json/v1/1/filter.php?i=${ingredient}`)
    .then(response => response.json())
    .then(data => {
      if (!data.drinks) {
        resultsContainer.innerHTML = `<p class="text-center text-lg text-gray-700 col-span-full">No cocktails found with ${ingredient} 😢</p>`;
        return;
      }

      data.drinks.forEach(drink => {
        const card = document.createElement('div');
        card.className = 'bg-white p-4 rounded-xl shadow-lg hover:scale-105 transition transform duration-200';
        card.innerHTML = `
          <img src="${drink.strDrinkThumb}" alt="${drink.strDrink}" class="w-full h-48 object-cover rounded-lg mb-3">
          <h3 class="text-xl font-semibold text-gray-800 mb-2">${drink.strDrink}</h3>
          <button class="bg-pink-500 hover:bg-pink-600 text-white px-3 py-1 rounded-lg view-btn" data-id="${drink.idDrink}">View Recipe</button>
        `;
        resultsContainer.appendChild(card);
      });

      // Add event listener for "View Recipe" buttons
      document.querySelectorAll('.view-btn').forEach(button => {
        button.addEventListener('click', function() {
          const id = this.getAttribute('data-id');
          showCocktailDetails(id);
        });
      });
    })
    .catch(error => {
      console.error('Error:', error);
      alert('Something went wrong. Please try again later.');
    });
});

function showCocktailDetails(id) {
  fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`)
    .then(response => response.json())
    .then(data => {
      const drink = data.drinks[0];
      const ingredients = [];

      for (let i = 1; i <= 15; i++) {
        const ingredient = drink[`strIngredient${i}`];
        const measure = drink[`strMeasure${i}`];
        if (ingredient) ingredients.push(`${measure || ''} ${ingredient}`);
      }

      // Modal-like popup
      const modal = document.createElement('div');
      modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
      modal.innerHTML = `
        <div class="bg-white p-6 rounded-2xl shadow-2xl max-w-md w-full relative">
          <button id="close-modal" class="absolute top-2 right-3 text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
          <img src="${drink.strDrinkThumb}" class="w-full h-56 object-cover rounded-lg mb-3">
          <h2 class="text-2xl font-bold mb-2">${drink.strDrink}</h2>
          <p class="text-gray-700 mb-3"><strong>Category:</strong> ${drink.strCategory}</p>
          <p class="text-gray-700 mb-3"><strong>Alcoholic:</strong> ${drink.strAlcoholic}</p>
          <p class="text-gray-700 mb-3"><strong>Glass:</strong> ${drink.strGlass}</p>
          <p class="text-gray-800 mb-3"><strong>Ingredients:</strong> ${ingredients.join(', ')}</p>
          <p class="text-gray-600 text-sm">${drink.strInstructions}</p>
        </div>
      `;
      document.body.appendChild(modal);

      // Close modal
      document.getElementById('close-modal').addEventListener('click', () => modal.remove());
      modal.addEventListener('click', e => {
        if (e.target === modal) modal.remove();
      });
    })
    .catch(error => console.error('Error:', error));
}

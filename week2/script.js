let products = [
    { emoji: '🍏', name: 'Appel', price: 1.20, clicks: 0, stock: 5 },
    { emoji: '🍌', name: 'Banaan', price: 0.80, clicks: 0, stock: 8 },
    { emoji: '🍇', name: 'Druiven', price: 2.50, clicks: 0, stock: 3 },
    { emoji: '🍊', name: 'Sinaasappel', price: 1.00, clicks: 0, stock: 6 },
    { emoji: '🍐', name: 'Peer', price: 1.50, clicks: 0, stock: 4 },
    { emoji: '🍑', name: 'Perzik', price: 1.70, clicks: 0, stock: 7 },
    { emoji: '🍓', name: 'Aardbei', price: 3.00, clicks: 0, stock: 10 },
    { emoji: '🫐', name: 'Blauwe bes', price: 2.80, clicks: 0, stock: 2 },
    { emoji: '🥝', name: 'Kiwi', price: 1.10, clicks: 0, stock: 5 }
];

products.forEach(product => {
    let item = document.createElement('div');
    item.className = 'flex flex-col items-center justify-center text-4xl border rounded-lg p-4 bg-green-200 cursor-pointer';

    // Voorraad-element apart zodat we het later kunnen bijwerken
    let stockElement = document.createElement('div');
    stockElement.className = 'text-sm text-red-600 font-bold';
    stockElement.textContent = `Voorraad: ${product.stock}`;

    item.innerHTML = `
        <div class="text-6xl">${product.emoji}</div>
        <div class="text-lg font-bold">${product.name}</div>
        <div class="text-sm text-gray-700">€ ${product.price.toFixed(2)}</div>
    `;
    item.appendChild(stockElement);

    // Klik-event
    item.addEventListener('click', () => {
        if (product.stock > 0) {
            product.clicks++;
            product.stock--;
            stockElement.textContent = `Voorraad: ${product.stock}`;
            alert(`Je koos: ${product.name} ${product.emoji}
Prijs: €${product.price.toFixed(2)}
Aantal keer geklikt: ${product.clicks}
Voorraad over: ${product.stock}`);
        } else {
            alert(`${product.name} is uitverkocht! ❌`);
        }
    });

    document.getElementById('product-stand').appendChild(item);
});

// Stripe event blijft hetzelfde
let stripe = document.getElementById('stripe');
stripe.addEventListener('mouseout', () => {
    stripe.style.backgroundColor = 'red';
    alert('Game over!');

});

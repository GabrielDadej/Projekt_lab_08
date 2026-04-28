// --- LOGIKA STUDENTA A ---

// 1. Funkcja dodawania produktu do localStorage
function addToCart(name, price) {
    // Pobieramy aktualny stan koszyka lub tworzymy nową tablicę
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Tworzymy obiekt produktu
    const product = {
        id: Date.now(), // Unikalne ID na podstawie czasu
        name: name,
        price: parseFloat(price)
    };

    // Dodajemy do tablicy i zapisujemy
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));

    alert(`Dodano ${name} do koszyka!`);
}

// 2. Logika dla podstrony Zamówienie (wywoływana po potwierdzeniu)
function clearCartAndFinish() {
    alert("Zamówienie przyjęte! Czyścimy koszyk...");
    localStorage.removeItem('cart');
    window.location.href = 'index.html'; // Powrót na stronę główną
}

// Eksponujemy funkcję globalnie, żebyś mógł jej użyć w swoim order.html
window.clearCartAndFinish = clearCartAndFinish;

// --- LOGIKA STUDENTA B ---

// 1. Wyświetlanie zawartości koszyka
function renderCart() {
    const cartContainer = document.getElementById('cart-container');
    const totalPriceElement = document.getElementById('total-price');
    
    // Pobieramy dane zapisane przez Studenta A
    const cart = JSON.parse(localStorage.getItem('cart')) || [];

    if (cart.length === 0) {
        cartContainer.innerHTML = "<p>Twój koszyk jest pusty.</p>";
        totalPriceElement.textContent = "0.00";
        return;
    }

    cartContainer.innerHTML = ""; // Czyścimy przed ponownym renderem
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `
            <div>
                <strong>${item.name}</strong> - ${item.price.toFixed(2)} zł
            </div>
            <button class="btn-danger" onclick="removeFromCart(${index})">Usuń</button>
        `;
        cartContainer.appendChild(itemDiv);
    });

    totalPriceElement.textContent = total.toFixed(2);
}

// 2. Usuwanie konkretnego produktu
function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Usuwamy element o danym indeksie
    cart.splice(index, 1);
    
    // Zapisujemy zaktualizowaną tablicę z powrotem w localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Odświeżamy widok
    renderCart();
}

// Uruchomienie renderowania, jeśli jesteśmy na stronie koszyka
if (document.getElementById('cart-container')) {
    renderCart();
}
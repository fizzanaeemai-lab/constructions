  document.querySelector(".btn").addEventListener("click", () => {
  alert("Redirecting to Shop 🛒");
});
function Product(id, name, price, volume, image) {
      this.id = id;
      this.name = name;
      this.price = price;
      this.volume = volume;
      this.image = image;
    }

    // ==================== PRODUCTS DATA ====================
    const products = [
      new Product(1, "Luxurious Elixir Rough", 160.00, "100ml", "https://milestone-4-ecomerce-api.vercel.app/perfume2.png"),
      new Product(2, "The Golden Legacy", 250.00, "100ml", "https://milestone-4-ecomerce-api.vercel.app/perfume3.png"),
      new Product(3, "Luxurious Elixir fough", 260.00, "100ml", "https://milestone-4-ecomerce-api.vercel.app/perfume4.png"),
      new Product(4, "Luxurious Essence", 220.00, "100ml", "https://milestone-4-ecomerce-api.vercel.app/perfume1.png")
    ];

    let cart = [];

    // ==================== RENDER PRODUCTS ====================
    function renderProducts() {
      const container = document.getElementById('productsContainer');
      container.innerHTML = '';

      products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
          <img src="${product.image}" alt="${product.name}">
          <h3>${product.name}</h3>
          <p class="price">$${product.price}.00</p>
          <p>${product.volume}</p>
          <button class="add-to-cart" onclick="addToCart(${product.id})">
            Add to Cart
          </button>
        `;
        container.appendChild(card);
      });
    }

    // ==================== ADD TO CART ====================
    window.addToCart = function(id) {
      const product = products.find(p => p.id === id);
      
      // Check if already in cart
      const existingItem = cart.find(item => item.id === id);
      
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        cart.push({ ...product, quantity: 1 });
      }

      updateCartCount();
      
      // SweetAlert
      Swal.fire({
        title: "Added to Cart!",
        html: `<strong>${product.name}</strong><br>$${product.price}.00`,
        icon: "success",
        confirmButtonColor: "#ff9900",
        timer: 2000,
        showConfirmButton: false
      });
    };

    function updateCartCount() {
      const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
      document.getElementById('cartCount').textContent = totalItems;
    }

    // Initialize
    renderProducts();
class Perfume {
  constructor(image, name, rating, reviews, price, currency) {
    this.image = image;
    this.name = name;
    this.rating = rating;
    this.reviews = reviews;
    this.price = price;
    this.currency = currency;
  }
}

const perfumes = [
  new Perfume(
    "https://milestone-4-ecomerce-api.vercel.app/_next/image?url=%2Fp1.png&w=384&q=75",
    "Luxurious Noir Rouge",
    "★★★★★",
    156,
    1500,
    "USD"
  ),
  new Perfume(
    "https://milestone-4-ecomerce-api.vercel.app/_next/image?url=%2Fp1.png&w=384&q=75",
    "The Golden Legacy",
    "★★★★★",
    142,
    1650,
    "USD"
  ),
  new Perfume(
    "https://milestone-4-ecomerce-api.vercel.app/_next/image?url=%2Fp3.png&w=384&q=75",
    "Luxurious Noir",
    "★★★★★",
    168,
    1750,
    "USD"
  ),
  new Perfume(
    "https://milestone-4-ecomerce-api.vercel.app/_next/image?url=%2Fp4.png&w=384&q=75",
    "Luxurious Essence",
    "★★★★★",
    189,
    1450,
    "USD"
  ),
  new Perfume(
    "https://milestone-4-ecomerce-api.vercel.app/_next/image?url=%2Fp5.png&w=384&q=75",
    "Ayrum Aura",
    "★★★★★",
    189,
    1560,
    "USD"
  ),
  new Perfume(
    "https://milestone-4-ecomerce-api.vercel.app/_next/image?url=%2Fp6.png&w=384&q=75",
    "Gleaming Gift",
    "★★★★★",
    189,
    1990,
    "USD"
  ),
  new Perfume(
    "https://milestone-4-ecomerce-api.vercel.app/_next/image?url=%2Fp7.png&w=384&q=75",
    "Global Elite Rouge",
    "★★★★★",
    189,
    17990,
    "USD"
  ),
  new Perfume(
    "https://milestone-4-ecomerce-api.vercel.app/_next/image?url=%2Fp8.png&w=384&q=75",
    "Ayrum Aura",
    "★★★★★",
    189,
    1560,
    "USD"
  ),
  new Perfume(
    "https://milestone-4-ecomerce-api.vercel.app/_next/image?url=%2Fp5.png&w=384&q=75",
    "Ayrum Aura",
    "★★★★★",
    189,
    1560,
    "USD"
  ),
  new Perfume(
    "https://milestone-4-ecomerce-api.vercel.app/_next/image?url=%2Fp5.png&w=384&q=75",
    "Ayrum Aura",
    "★★★★★",
    189,
    1560,
    "USD"
  ),
];



let cards = document.getElementById("cards");

perfumes.forEach((item) => {
  cards.innerHTML += `
  
        <div class="card">
      <img src="${item.image}" width="150">
      
      <h3>${item.name}</h3>
      
      <p class="rating">
        ${item.rating} (${item.reviews})
      </p>
      
      <div class="price-box">
        <h2>$${item.price}.00</h2>
        <span>${item.currency}</span>
      </div>
    </div>

  `;
});
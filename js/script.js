const apoMockUrl = 'data:application/json;charset=utf-8,' + encodeURIComponent(JSON.stringify([
  {
    name: 'Notebook Gamer RTX',
    price: 'R$ 4.999',
    img: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=500&q=80'
  },
  {
    name: 'PC Gamer Completo',
    price: 'R$ 8.499',
    img: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=500&q=80'
  },
  {
    name: 'Mouse RGB Pro',
    price: 'R$ 109',
    img: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=500&q=80'
  },
  {
    name: 'Teclado Mecânico Switch Red',
    price: 'R$ 599',
    img: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=500&q=80'
  }
]));

async function loadProductsFromAPI() {
  const container = document.getElementById('carousel-products-container');
  
  try {
    const response = await fetch(apoMockUrl);
    const products = await response.json();
    container.innerHTML = `
      <div class="carousel-item active">
        <div class="row g-4 justify-content-center px-5">
          ${renderProductCard(products[0])}
          ${renderProductCard(products[1])}
        </div>
      </div>
      <div class="carousel-item">
        <div class="row g-4 justify-content-center px-5">
          ${renderProductCard(products[2])}
          ${renderProductCard(products[3])}
        </div>
      </div>
    `;
  } catch (error) {
    console.error("Erro ao carregar dados do CMS/API: ", error);
    container.innerHTML = '<div class="text-center text-danger py-4">Erro ao conectar com o servidor do CMS.</div>';
  }
}


function renderProductCard(p) {
  return `
    <div class="col-sm-6 col-lg-5 col-xl-4">
      <div class="card product-card h-100 border-0 shadow-sm">
        <div class="product-img-wrapper">
          <img src="${p.img}" class="product-img" alt="${p.name}">
        </div>
        <div class="card-body d-flex flex-column justify-content-between p-4">
          <div>
            <h5 class="fw-bold card-title mb-1 fs-6">${p.name}</h5>
            <p class="brand-accent fw-bold mb-3 fs-5">${p.price}</p>
          </div>
          <button class="btn btn-custom-orange w-100 rounded-pill fw-bold py-2 mt-2">Comprar</button>
        </div>
      </div>
    </div>
  `;
}

document.addEventListener('DOMContentLoaded', loadProductsFromAPI);

const darkModeButton = document.getElementById('darkMode');
darkModeButton.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark-mode');
  darkModeButton.classList.toggle('active', isDark);
  if(isDark) {
    darkModeButton.textContent = "Modo Claro";
  } else {
    darkModeButton.textContent = "Modo Escuro";
  }
});

const navLinks = document.querySelectorAll('.navbar .nav-link');
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    navLinks.forEach(l => l.classList.remove('active-link'));
    e.currentTarget.classList.add('active-link');
  });
});
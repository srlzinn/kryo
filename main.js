// ===== CONFIGURAÇÕES =====
const CONFIG = {
  whatsappNumber: '5586981532377',
  whatsappMessage: 'Olá! Vim pelo site da Le\' Gust Salgaderia e gostaria de fazer um pedido.'
};

// ===== CARRINHO =====
let cart = [];

// ===== FUNÇÃO AUXILIAR PARA FORMATAR PREÇO =====
function parsePrice(price) {
  if (typeof price === 'number') return price;
  if (typeof price === 'string') {
    return parseFloat(price.replace('.', '').replace(',', '.'));
  }
  return 0;
}

// ===== FUNÇÕES DO CARRINHO =====
function addToCart(product) {
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
  showToast(`${product.name} adicionado ao carrinho!`);
  openCart();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCartUI();
}

function updateQty(productId, delta) {
  const item = cart.find(item => item.id === productId);
  if (item) {
    item.qty += delta;
    if (item.qty <= 0) {
      removeFromCart(productId);
    } else {
      updateCartUI();
    }
  }
}

function getCartTotal() {
  return cart.reduce((total, item) => total + (parsePrice(item.price) * item.qty), 0);
}

function clearCart() {
  cart = [];
  updateCartUI();
}

// ===== FUNÇÃO PARA GERAR RECIBO DO PEDIDO =====
function generateOrderReceipt(customerName) {
  if (cart.length === 0) return null;

  const items = cart.map(item => {
    const itemTotal = (parsePrice(item.price) * item.qty).toFixed(2).replace('.', ',');
    return `${item.name}\n${item.qty}x R$ ${item.price} = R$ ${itemTotal}`;
  }).join('\n\n');

  const total = getCartTotal().toFixed(2).replace('.', ',');
  
  const message = 
`*PEDIDO LE' GUST SALGADERIA*

*CLIENTE:* ${customerName}

*ITENS DO PEDIDO:*

${items}

──────────────────
*TOTAL: R$ ${total}*

*FORMA DE PAGAMENTO:*
• Dinheiro
• Pix
• Cartão de Crédito/Débito
• Transferência

*RETIRADA:*
R. São Benedito, 475 - Planalto
Parnaíba - PI, 64207-570

*ENTREGA:*
Consulte disponibilidade

*CONFIRMAR PEDIDO?*
Digite "CONFIRMO" para prosseguir.`;

  return message;
}
// ===== FUNÇÃO PARA FINALIZAR PEDIDO =====
function checkout() {
  if (cart.length === 0) {
    showToast('Seu carrinho está vazio!');
    return;
  }

  const nameInput = document.getElementById('customerName');
  const customerName = nameInput ? nameInput.value.trim() : '';

  if (!customerName) {
    showToast('Por favor, digite seu nome!');
    if (nameInput) {
      nameInput.focus();
      nameInput.style.borderColor = '#e63946';
    }
    return;
  }

  // Restaura a cor da borda caso tenha sido pintada de vermelho
  if (nameInput) nameInput.style.borderColor = '#ccc';

  const receipt = generateOrderReceipt(customerName);
  if (receipt) {
    const url = `https://api.whatsapp.com/send?phone=${CONFIG.whatsappNumber}&text=${encodeURIComponent(receipt)}`;
    window.open(url, '_blank');
    clearCart();
    closeCart();
    if (nameInput) nameInput.value = ''; // Limpa o nome para o próximo pedido
    showToast('Pedido enviado com sucesso!');
  }
}
// ===== TOAST (MENSAGEM NA TELA) =====
function showToast(message) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `${message}`;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('show');
  }, 10);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 2500);
}

// ===== TOAST =====
function showToast(message) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span class="toast-icon">✅</span> ${message}`;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('show');
  }, 10);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 2500);
}

// ===== UI DO CARRINHO =====
function updateCartUI() {
  const body = document.getElementById('cartBody');
  const footer = document.getElementById('cartFooter');
  const total = document.getElementById('cartTotal');
  const badge = document.getElementById('cartBadge');
  const nameField = document.getElementById('cartCustomerField');

  if (!body) return;

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  if (badge) badge.textContent = totalItems;

  if (cart.length === 0) {
    body.innerHTML = `
        <div class="cart-empty">
            <p>Seu carrinho está vazio</p>
            <span>Adicione seus salgados favoritos!</span>
        </div>
    `;
    if (footer) footer.style.display = 'none';
    if (nameField) nameField.style.display = 'none'; // Esconde a caixinha se o carrinho tiver vazio
    return;
  }

  if (footer) footer.style.display = 'block';
  if (nameField) nameField.style.display = 'block'; // Mostra a caixinha do nome quando tiver itens

  body.innerHTML = cart.map(item => `
      <div class="cart-item">
          <div class="cart-item-info">
              <div class="cart-item-name">${item.name}</div>
              <div class="cart-item-detail">${item.desc || ''}</div>
              <div class="cart-item-price">R$ ${item.price}</div>
          </div>
          <div class="cart-item-actions">
              <button class="cart-item-qty-btn" onclick="updateQty(${item.id}, -1)">−</button>
              <span class="cart-item-qty">${item.qty}</span>
              <button class="cart-item-qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
              <button class="cart-item-remove" onclick="removeFromCart(${item.id})">✕</button>
          </div>
      </div>
  `).join('');

  if (total) total.textContent = `R$ ${getCartTotal().toFixed(2).replace('.', ',')}`;
}
// ===== CARRINHO - ABRIR/FECHAR =====
function openCart() {
  const sidebar = document.getElementById('cartSidebar');
  if (sidebar) sidebar.classList.add('open');
}

function closeCart() {
  const sidebar = document.getElementById('cartSidebar');
  if (sidebar) sidebar.classList.remove('open');
}

// ===== DADOS DO CARDÁPIO REAL =====
const menuItems = [
  // SALGADOS
  { id: 1, name: 'Bolinha de queijo', desc: '25 unidades', lactose: 'Contém Lactose', price: '17,00', category: 'salgados', img: 'https://images.unsplash.com/photo-1625938144755-5b0d6c5e4f3b?w=400&q=80' },
  { id: 2, name: 'Mix Le\'gust', desc: '25 unidades variadas', lactose: 'Contém Lactose', price: '17,00', category: 'salgados', img: 'https://images.unsplash.com/photo-1625938144755-5b0d6c5e4f3b?w=400&q=80' },
  { id: 3, name: 'Bolinho de carne seca', desc: '25 unidades', lactose: 'Contém Lactose', price: '17,00', category: 'salgados', img: 'https://images.unsplash.com/photo-1625938144755-5b0d6c5e4f3b?w=400&q=80' },
  { id: 4, name: 'Travesseiro de presunto e queijo', desc: '25 unidades', lactose: 'Contém Lactose', price: '17,00', category: 'salgados', img: 'https://images.unsplash.com/photo-1625938144755-5b0d6c5e4f3b?w=400&q=80' },
  { id: 5, name: 'Enroladinho de salsicha', desc: '25 unidades', lactose: 'Contém Lactose', price: '17,00', category: 'salgados', img: 'https://images.unsplash.com/photo-1625938144755-5b0d6c5e4f3b?w=400&q=80' },
  { id: 6, name: 'Pastel de carne moída', desc: '25 unidades', lactose: 'Sem lactose', price: '17,00', category: 'salgados', img: 'https://images.unsplash.com/photo-1625938144755-5b0d6c5e4f3b?w=400&q=80' },
  { id: 7, name: 'Mini churros de doce de leite', desc: '25 unidades', lactose: 'Contém Lactose', price: '17,00', category: 'salgados', img: 'https://images.unsplash.com/photo-1625938144755-5b0d6c5e4f3b?w=400&q=80' },
  { id: 8, name: 'Quibe com queijo e catupiry', desc: '25 unidades', lactose: 'Contém Lactose', price: '17,00', category: 'salgados', img: 'https://images.unsplash.com/photo-1625938144755-5b0d6c5e4f3b?w=400&q=80' },
  { id: 9, name: 'Cigarrete de calabresa', desc: '25 unidades', lactose: 'Contém Lactose', price: '17,00', category: 'salgados', img: 'https://images.unsplash.com/photo-1625938144755-5b0d6c5e4f3b?w=400&q=80' },
  { id: 10, name: 'Bolinho de carne moída', desc: '25 unidades', lactose: 'Contém Lactose', price: '17,00', category: 'salgados', img: 'https://images.unsplash.com/photo-1625938144755-5b0d6c5e4f3b?w=400&q=80' },
  { id: 11, name: 'Coxinha de frango', desc: '25 unidades', lactose: 'Contém Lactose', price: '17,00', category: 'salgados', img: 'https://images.unsplash.com/photo-1625938144755-5b0d6c5e4f3b?w=400&q=80' },
  // CONGELADOS
  { id: 12, name: 'Pão de queijo congelado', desc: '50 unidades', lactose: 'Contém Lactose', price: '30,00', category: 'congelados', img: 'https://images.unsplash.com/photo-1625938144755-5b0d6c5e4f3b?w=400&q=80' },
  // BEBIDAS
  { id: 13, name: 'Coca-Cola tradicional', desc: '2 Litros', lactose: '', price: '13,00', category: 'bebidas', img: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&q=80' },
  { id: 14, name: 'Coca-Cola Zero', desc: '2 Litros', lactose: '', price: '13,00', category: 'bebidas', img: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&q=80' },
  { id: 15, name: 'Guaraná Antarctica', desc: '2 litros', lactose: '', price: '11,00', category: 'bebidas', img: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&q=80' },
  { id: 16, name: 'Guaraná Antarctica', desc: '1 litro', lactose: '', price: '8,00', category: 'bebidas', img: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&q=80' },
  { id: 17, name: 'Coca-Cola tradicional', desc: '1 litro', lactose: '', price: '9,00', category: 'bebidas', img: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&q=80' },
  { id: 18, name: 'Coca-Cola Zero', desc: '1 litro', lactose: '', price: '9,00', category: 'bebidas', img: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&q=80' }
];

const destaquesItems = menuItems.filter(item => [1, 2, 6, 11].includes(item.id));

const combosItems = [
  { id: 100, name: 'Combo Salgados', desc: '50 unidades variadas', price: '34,00', img: 'https://images.unsplash.com/photo-1625938144755-5b0d6c5e4f3b?w=400&q=80' },
  { id: 101, name: 'Combo Salgados + Bebidas', desc: '50 salgados + 2 refrigerantes 2L', price: '60,00', img: 'https://images.unsplash.com/photo-1625938144755-5b0d6c5e4f3b?w=400&q=80' },
  { id: 102, name: 'Combo Eventos', desc: '100 salgados variados', price: '68,00', img: 'https://images.unsplash.com/photo-1625938144755-5b0d6c5e4f3b?w=400&q=80' }
];

// ===== VINCULAÇÃO DE EVENTOS DE BOTÃO DE ADICIONAR =====
function bindAddCartEvents(container) {
  if (!container) return;
  container.querySelectorAll('.btn-add-cart').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      const product = {
        id: parseInt(this.getAttribute('data-id')),
        name: this.getAttribute('data-name'),
        desc: this.getAttribute('data-desc'),
        price: this.getAttribute('data-price')
      };
      addToCart(product);
    });
  });
}

// ===== RENDERIZAR DESTAQUES =====
function renderDestaques() {
  const grid = document.getElementById('destaquesGrid');
  if (!grid) return;

  grid.innerHTML = destaquesItems.map(item => `
      <div class="destaque-card">
          <div class="destaque-img">
              <img src="${item.img}" alt="${item.name}" loading="lazy" />
          </div>
          <h3>${item.name}</h3>
          <p>${item.desc} • ${item.lactose}</p>
          <button class="btn btn-primary btn-sm btn-add-cart" 
                  data-id="${item.id}"
                  data-name="${item.name}"
                  data-desc="${item.desc}"
                  data-price="${item.price}">
              Adicionar ao Carrinho
          </button>
      </div>
  `).join('');

  bindAddCartEvents(grid);
}

// ===== RENDERIZAR COMBOS =====
function renderCombos() {
  const grid = document.getElementById('combosGrid');
  if (!grid) return;

  grid.innerHTML = combosItems.map(item => `
      <div class="combo-card">
          <div class="combo-img">
              <img src="${item.img}" alt="${item.name}" loading="lazy" />
          </div>
          <h3>${item.name}</h3>
          <p>${item.desc}</p>
          <button class="btn btn-primary btn-sm btn-add-cart" 
                  data-id="${item.id}"
                  data-name="${item.name}"
                  data-desc="${item.desc}"
                  data-price="${item.price}">
              Adicionar ao Carrinho
          </button>
      </div>
  `).join('');

  bindAddCartEvents(grid);
}

// ===== RENDERIZAR CARDÁPIO =====
function renderMenuItems(filter = 'todos') {
  const grid = document.getElementById('cardapioGrid');
  if (!grid) return;

  const filtered = filter === 'todos' 
      ? menuItems 
      : menuItems.filter(item => item.category === filter);

  if (filtered.length === 0) {
    grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--muted);">
        <p>Nenhum produto encontrado nesta categoria.</p>
    </div>`;
    return;
  }

  grid.innerHTML = filtered.map(item => `
      <div class="menu-card" data-category="${item.category}">
          <div class="menu-card-img-wrap">
              <img src="${item.img}" alt="${item.name}" class="menu-card-img" loading="lazy" />
              <span class="menu-card-category">${item.category.charAt(0).toUpperCase() + item.category.slice(1)}</span>
          </div>
          <div class="menu-card-body">
              <h3 class="menu-card-name">${item.name}</h3>
              <p class="menu-card-desc">${item.desc}</p>
              ${item.lactose ? `<p class="menu-card-lactose">${item.lactose}</p>` : ''}
              <div class="menu-card-footer">
                  <span class="menu-card-price">R$ ${item.price}</span>
                  <button class="menu-card-btn btn-add-cart" 
                          data-id="${item.id}"
                          data-name="${item.name}"
                          data-desc="${item.desc}"
                          data-price="${item.price}">
                      Adicionar
                  </button>
              </div>
          </div>
      </div>
  `).join('');

  bindAddCartEvents(grid);
}

// ===== FILTROS =====
function initFilters() {
  const filters = document.querySelectorAll('.filter-btn');
  filters.forEach(btn => {
    btn.addEventListener('click', function() {
      filters.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      renderMenuItems(this.getAttribute('data-filter'));
    });
  });
}

// ===== NAVBAR MOBILE =====
function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      menu.classList.toggle('open');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.remove('open');
      });
    });
  }
}

// ===== ENCOMENDAS =====
function initEncomendas() {
  document.querySelectorAll('#encomendaBtn, #encomendaBtn2, #encomendaBtn3').forEach(btn => {
    if (btn) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const message = 'Olá! Vim pelo site da Le\' Gust Salgaderia e gostaria de fazer uma encomenda.';
        window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
      });
    }
  });
}

// ===== CARRINHO - EVENTOS =====
function initCartEvents() {
  const cartFloat = document.getElementById('cartFloat');
  const cartClose = document.getElementById('cartClose');
  const cartCheckout = document.getElementById('cartCheckout');

  if (cartFloat) {
    cartFloat.addEventListener('click', function(e) {
      e.stopPropagation();
      const sidebar = document.getElementById('cartSidebar');
      if (sidebar) sidebar.classList.toggle('open');
    });
  }
  
  if (cartClose) cartClose.addEventListener('click', closeCart);
  if (cartCheckout) cartCheckout.addEventListener('click', checkout);

  // Fechar carrinho ao clicar fora
  document.addEventListener('click', function(e) {
    const sidebar = document.getElementById('cartSidebar');
    if (!sidebar) return;
    
    if (sidebar.classList.contains('open') && 
        !sidebar.contains(e.target) && 
        (!cartFloat || !cartFloat.contains(e.target))) {
      closeCart();
    }
  });

  // Fechar carrinho com tecla ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCart();
  });
}

// ===== SCROLL SUAVE =====
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

// ===== HEADER SHADOW =====
function initHeaderShadow() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.06)';
    } else {
      navbar.style.boxShadow = 'none';
    }
  });
}

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', function() {
  renderDestaques();
  renderCombos();
  renderMenuItems('todos');
  initFilters();
  initMobileNav();
  initEncomendas();
  initCartEvents();
  initSmoothScroll();
  initHeaderShadow();
  updateCartUI();
});
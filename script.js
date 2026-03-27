const data = [
  { id: 1, type: 'logo', title: 'Logo Design Pack', price: 299, desc: 'Modern logo design with creative concepts and vector files.', image: 'images/logo.jpg' },
  { id: 2, type: 'poster', title: 'Poster Template Kit', price: 399, desc: 'Eye-catching poster templates for marketing campaigns.', image: 'images/poster.jpg' },
  { id: 3, type: 'social', title: 'Social Media Bundle', price: 199, desc: 'Instagram & Facebook creatives with editable formats.', image: 'images/social.jpg' },
  { id: 4, type: 'branding', title: 'Brand Identity Set', price: 599, desc: 'Complete brand identity package including logo and assets.', image: 'images/branding.jpg' },
  { id: 5, type: 'logo', title: 'Neon Logo Collection', price: 349, desc: 'High-impact neon logo concepts with visual variations.', image: 'images/logo2.jpg' },
  { id: 6, type: 'poster', title: 'Event Promo Posters', price: 249, desc: 'Promotional poster designs for events and launches.', image: 'images/poster2.jpg' },
  { id: 7, type: 'social', title: 'Story Ad Set', price: 449, desc: 'Stylish stories and reels creatives for social campaigns.', image: 'images/social2.jpg' },
  { id: 8, type: 'branding', title: 'Corporate Brand Kit', price: 899, desc: 'Premium corporate brand kit with guidelines and mockups.', image: 'images/branding2.jpg' }
];

const portfolioGrid = document.getElementById('portfolio-grid');
const filters = document.querySelectorAll('.filter');
const loader = document.getElementById('loader');
const loaderCount = document.getElementById('loader-count');
const previewOverlay = document.getElementById('preview-overlay');
const previewImage = document.getElementById('preview-image');
const previewCaption = document.getElementById('preview-caption');
const closePreview = document.getElementById('close-preview');
const navLinks = document.querySelectorAll('.nav-items a');
const cursor = document.getElementById('custom-cursor');
const progressBar = document.getElementById('scroll-progress');

function appendPortfolio(items) {
  portfolioGrid.innerHTML = '';
  items.forEach(item => {
    const card = document.createElement('article');
    card.className = 'portfolio-item';
    card.setAttribute('data-category', item.type);
    card.innerHTML = `
      <div class="portfolio-content">
        <h3>${item.title}</h3>
        <small>${item.type.toUpperCase()}</small>
      </div>
    `;
    card.style.backgroundImage = `url('${item.image}')`;
    card.style.backgroundSize = 'cover';
    card.style.backgroundPosition = 'center';

    card.addEventListener('click', () => {
      previewImage.src = item.image;
      previewCaption.textContent = `${item.title} · ${item.type}`;
      previewOverlay.classList.add('active');
      previewOverlay.setAttribute('aria-hidden', 'false');
    });

    portfolioGrid.appendChild(card);
  });
}

function filterPortfolio(filter) {
  const active = document.querySelector('.filter.active');
  if (active) active.classList.remove('active');
  filter.classList.add('active');

  const category = filter.getAttribute('data-filter');
  const items = category === 'all' ? data : data.filter(i => i.type === category);

  portfolioGrid.classList.add('in-transition');
  setTimeout(() => {
    appendPortfolio(items);
    portfolioGrid.classList.remove('in-transition');
  }, 200);
}

filters.forEach(button => {
  button.addEventListener('click', () => filterPortfolio(button));
});

function runLoader() {
  let progress = 0;
  const t = setInterval(() => {
    progress += Math.ceil(Math.random() * 6);
    if (progress >= 100) {
      progress = 100;
      loaderCount.textContent = progress;
      clearInterval(t);
      setTimeout(() => {
        loader.classList.add('loaded');
        loader.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        loader.style.opacity = 0;
        loader.style.transform = 'scale(1.02)';
        document.body.style.overflow = 'auto';
        setTimeout(() => loader.style.display = 'none', 850);
      }, 300);
      return;
    }
    loaderCount.textContent = progress;
  }, 40);
}

function closePreviewOverlay() {
  previewOverlay.classList.remove('active');
  previewOverlay.setAttribute('aria-hidden', 'true');
  previewImage.src = '';
}

if (closePreview) {
  closePreview.addEventListener('click', closePreviewOverlay);
}
if (previewOverlay) {
  previewOverlay.addEventListener('click', (ev) => {
    if (ev.target === previewOverlay) closePreviewOverlay();
  });
}

document.addEventListener('keyup', ev => {
  if (ev.key === 'Escape' && previewOverlay && previewOverlay.classList.contains('active')) closePreviewOverlay();
});

// progressBar already declared above — reuse it
window.addEventListener('scroll', () => {
  if (progressBar) {
    const scroll = window.pageYOffset;
    const height = document.documentElement.scrollHeight - window.innerHeight;
    const width = height > 0 ? (scroll / height) * 100 : 0;
    progressBar.style.width = `${width}%`;
  }

  document.querySelectorAll('section').forEach(section => {
    const top = section.offsetTop - 90;
    const bottom = top + section.offsetHeight;
    if (window.pageYOffset >= top && window.pageYOffset < bottom) {
      const id = section.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
});

window.addEventListener('mousemove', (event) => {
  cursor.style.left = `${event.clientX}px`;
  cursor.style.top = `${event.clientY}px`;
});

document.querySelectorAll('a, .filter, .btn-primary, .portfolio-item, .contact-btn, .close-preview').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width = '44px';
    cursor.style.height = '44px';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width = '24px';
    cursor.style.height = '24px';
  });
});

function animateBars() {
  document.querySelectorAll('.progress-line span').forEach((bar, idx) => {
    setTimeout(() => {
      bar.style.width = `${bar.dataset.progress}%`;
    }, 200 + idx * 120);
  });
}

function createParticles() {
  const container = document.getElementById('particle-bg');
  const count = 50;
  for (let i = 0; i < count; i++) {
    const dot = document.createElement('div');
    dot.className = 'particle';
    dot.style.left = `${Math.random() * 100}%`;
    dot.style.top = `${Math.random() * 100}%`;
    dot.style.width = `${2 + Math.random() * 3}px`;
    dot.style.height = dot.style.width;
    dot.style.opacity = 0.35 + Math.random() * 0.65;
    dot.style.animationDuration = `${10 + Math.random() * 16}s`;
    dot.style.animationDelay = `${-Math.random() * 20}s`;
    container.appendChild(dot);
  }
}

function getCart(){
  try {
    const saved = localStorage.getItem('designCart');
    return saved ? JSON.parse(saved) : [];
  } catch (err) {
    localStorage.removeItem('designCart');
    return [];
  }
}

function setCart(cart){
  localStorage.setItem('designCart', JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge(){
  const cart = getCart();
  const count = cart.reduce((total,item)=>total + item.quantity, 0);
  document.querySelectorAll('#cartCount, .cart-count, #floatingCartBadge').forEach(el=>{ if(el) el.textContent=count; });
}

function showToast(msg){
  const n=document.createElement('div');
  n.className='cart-notification';
  n.textContent=msg;
  document.body.appendChild(n);
  setTimeout(()=>n.remove(),2200);
}

function addToCart(id){
  const prod = data.find(p=>p.id===id) || {id,name:'Product',price:0};
  let cart=getCart();
  const item=cart.find(i=>i.id===id);
  if(item){item.quantity += 1;} else {cart.push({...prod,quantity:1});}
  setCart(cart);
  renderCartItems();
  showToast(`${prod.title || prod.name} added to cart`);
}

function orderNow(id){
  const prod = data.find(p=>p.id===id);
  if(!prod) return;
  const message = `Hi! I want to order *${prod.title || prod.name}* (₹${prod.price || 'N/A'}).\n${prod.desc || ''}`;
  window.open('https://wa.me/918235822760?text='+encodeURIComponent(message),'_blank');
}

function orderOnWhatsApp(){
  const cart=getCart();
  if(cart.length===0){showToast('Your cart is empty!'); return;}
  const total=cart.reduce((sum,i)=>sum+i.price*i.quantity,0);
  let msg='*Design Order from Creativault Production*\n\n';
  cart.forEach(i=>{msg += `📦 ${i.title||i.name} - ${i.desc||''}\n   Qty: ${i.quantity} × ₹${i.price}\n   Total: ₹${i.quantity * i.price}\n\n`;});
  msg += `*Grand Total: ₹${total}*\n\nPlease confirm availability and send invoice.`;
  window.open('https://wa.me/918235822760?text='+encodeURIComponent(msg),'_blank');
}

function renderProducts(filter='all'){
  const grid=document.getElementById('productGrid');
  if(!grid) return;
  const items = filter==='all' ? data : data.filter(p=>p.type===filter);
  grid.innerHTML='';
  items.forEach(prod=>{
    const card=document.createElement('article');
    card.className='product-card';
    card.innerHTML=`
      <div class="product-image-wrap">
        <img src="${prod.image}" alt="${prod.title||prod.name}" onerror="this.onerror=null;this.src='https://via.placeholder.com/400x320?text=No+Image';" />
      </div>
      <div class="product-body">
        <h3>${prod.title||prod.name}</h3>
        <p>${prod.desc||'Premium design package with included resources.'}</p>
        <div class="product-meta">
          <span class="product-price">₹${prod.price||199}</span>
          <div class="product-buttons">
            <button class="btn-primary" onclick="addToCart(${prod.id})">Add to Cart</button>
            <button class="btn-secondary" onclick="orderNow(${prod.id})">Order Now</button>
          </div>
        </div>
      </div>`;
    grid.appendChild(card);
  });
}

function renderCartItems(){
  const list=document.getElementById('cartItemsList');
  const empty=document.getElementById('emptyCart');
  if(!list) return;
  const cart=getCart();
  if(cart.length===0){
    list.innerHTML='';
    if(empty) empty.style.display='flex';
    renderSummary();
    return;
  }
  if(empty) empty.style.display='none';
  list.innerHTML='';
  cart.forEach(item=>{
    const row=document.createElement('div');
    row.className='cart-item';
    row.innerHTML=`
      <div class="cart-item-image-wrap"><img src="${item.image||''}" alt="${item.title||item.name}" onerror="this.onerror=null;this.src='https://via.placeholder.com/80x80?text=No+Image';"></div>
      <div class="cart-item-info"><div class="cart-item-name">${item.title||item.name}</div><div class="cart-item-price">₹${item.price} each</div></div>
      <div class="cart-item-controls"><button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button><span class="qty-display">${item.quantity}</span><button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button></div>
      <div class="item-total">₹${item.price*item.quantity}</div>
      <button class="remove-btn" onclick="removeFromCart(${item.id})">✕</button>`;
    list.appendChild(row);
  });
  renderSummary();
}

function changeQty(id,delta){
  const cart=getCart();
  const item=cart.find(i=>i.id===id);
  if(!item) return;
  item.quantity+=delta;
  if(item.quantity<=0) return removeFromCart(id);
  setCart(cart);
  renderCartItems();
}

function removeFromCart(id){
  const cart=getCart().filter(i=>i.id!==id);
  setCart(cart);
  renderCartItems();
  showToast('Item removed from cart');
}

function renderSummary(){
  const cart=getCart();
  const subtotal=cart.reduce((sum,i)=>sum+i.price*i.quantity,0);
  const count=cart.reduce((sum,i)=>sum+i.quantity,0);
  if(document.getElementById('subtotal')) document.getElementById('subtotal').textContent='₹'+subtotal;
  if(document.getElementById('itemCount')) document.getElementById('itemCount').textContent=count;
  if(document.getElementById('totalPrice')) document.getElementById('totalPrice').textContent='₹'+subtotal;
  updateCartBadge();
}

function initPage(){
  updateCartBadge();
  if(document.getElementById('productGrid')){
    renderProducts();
    document.querySelectorAll('.filter').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        document.querySelectorAll('.filter').forEach(el=>el.classList.remove('active'));
        btn.classList.add('active');
        renderProducts(btn.dataset.filter || 'all');
      });
    });
  }
  if(document.getElementById('cartItemsList')){
    renderCartItems();
  }
  const whBtn = document.getElementById('whatsappBtn'); if(whBtn) whBtn.addEventListener('click', orderOnWhatsApp);
  if(document.getElementById('loader')){
    document.body.style.overflow='hidden';
    appendPortfolio(data);
    runLoader();
    createParticles();
    animateBars();
    const mainFilter = document.querySelector('.filter[data-filter="all"]');
    if(mainFilter) filterPortfolio(mainFilter);
  }
}

window.addEventListener('DOMContentLoaded', initPage);
// Data Types
interface Product {
  id: string;
  name: string;
  brand: string;
  priceMAD: number;
  image: string;
  badge?: string;
}

interface RepairTicket {
  id: string;
  clientName: string;
  device: string;
  issue: string;
  status: 'Reçu' | 'En cours' | 'Prêt';
  estimatedCompletion: string;
}

// Sample Data
const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max',
    brand: 'Apple',
    priceMAD: 14990,
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=600&q=80',
    badge: 'Nouveau'
  },
  {
    id: '2',
    name: 'Samsung Galaxy S24 Ultra',
    brand: 'Samsung',
    priceMAD: 13800,
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=600&q=80',
    badge: 'En Stock'
  },
  {
    id: '3',
    name: 'Xiaomi 13T Pro',
    brand: 'Xiaomi',
    priceMAD: 6490,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=600&q=80'
  }
];

const REPAIR_DATABASE: Record<string, RepairTicket> = {
  'ND-101': {
    id: 'ND-101',
    clientName: 'Karim M.',
    device: 'iPhone 13',
    issue: 'Remplacement Écran',
    status: 'En cours',
    estimatedCompletion: 'Aujourd\'hui à 17:00'
  },
  'ND-102': {
    id: 'ND-102',
    clientName: 'Soraia A.',
    device: 'Samsung S22',
    issue: 'Changement Batterie',
    status: 'Prêt',
    estimatedCompletion: 'Prêt à être récupéré'
  }
};

// DOM Initialization
document.addEventListener('DOMContentLoaded', () => {
  // Render Lucide Icons
  // @ts-ignore
  if (window.lucide) { window.lucide.createIcons(); }

  initMobileMenu();
  renderProducts();
  initRepairTracker();
  initContactFormValidation();
});

// Mobile Navigation Toggle
function initMobileMenu(): void {
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');

  if (btn && menu) {
    btn.addEventListener('click', () => {
      menu.classList.toggle('hidden');
    });
  }
}

// Render Catalog Cards
function renderProducts(): void {
  const container = document.getElementById('product-grid');
  if (!container) return;

  container.innerHTML = PRODUCTS.map(product => `
    <div class="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col">
      <div class="relative aspect-square bg-slate-100">
        <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover">
        ${product.badge ? `<span class="absolute top-3 left-3 bg-blue-600 text-white text-xs px-2.5 py-1 rounded-full font-medium">${product.badge}</span>` : ''}
      </div>
      <div class="p-5 flex-1 flex flex-col justify-between">
        <div>
          <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider">${product.brand}</span>
          <h3 class="font-bold text-slate-900 text-lg mb-2">${product.name}</h3>
        </div>
        <div class="flex items-center justify-between mt-4">
          <span class="text-xl font-bold text-blue-600">${product.priceMAD.toLocaleString('fr-MA')} DH</span>
          <a href="#contact" class="text-sm font-medium text-slate-600 hover:text-blue-600">Commander →</a>
        </div>
      </div>
    </div>
  `).join('');
}

// Status Tracker Logic
function initRepairTracker(): void {
  const form = document.getElementById('tracker-form') as HTMLFormElement | null;
  const input = document.getElementById('ticket-id-input') as HTMLInputElement | null;
  const resultContainer = document.getElementById('tracker-result');

  if (!form || !input || !resultContainer) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = input.value.trim().toUpperCase();
    const ticket = REPAIR_DATABASE[query];

    resultContainer.classList.remove('hidden');

    if (ticket) {
      const statusBadgeColor = ticket.status === 'Prêt' 
        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
        : 'bg-amber-500/10 text-amber-400 border-amber-500/20';

      resultContainer.innerHTML = `
        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <span class="text-sm text-slate-400">Client: ${ticket.clientName}</span>
            <span class="text-xs px-3 py-1 rounded-full border ${statusBadgeColor} font-semibold">${ticket.status}</span>
          </div>
          <p class="font-bold text-lg">${ticket.device} - <span class="text-slate-300 font-normal">${ticket.issue}</span></p>
          <p class="text-sm text-slate-400">Estimation: <span class="text-white">${ticket.estimatedCompletion}</span></p>
        </div>
      `;
    } else {
      resultContainer.innerHTML = `
        <p class="text-red-400 text-sm">Numéro de ticket inconnu. Exemples valide: <strong>ND-101</strong>, <strong>ND-102</strong>.</p>
      `;
    }
  });
}

// Contact Form Real-time Validation
function initContactFormValidation(): void {
  const form = document.getElementById('contact-form') as HTMLFormElement | null;
  if (!form) return;

  const nameInput = document.getElementById('name') as HTMLInputElement;
  const phoneInput = document.getElementById('phone') as HTMLInputElement;
  const msgInput = document.getElementById('message') as HTMLInputElement;

  const errName = document.getElementById('err-name');
  const errPhone = document.getElementById('err-phone');
  const errMessage = document.getElementById('err-message');
  const successMsg = document.getElementById('form-success');

  const phoneRegex = /^(06|07)[0-9]{8}$/;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    // Name Validation
    if (!nameInput.value.trim()) {
      errName?.classList.remove('hidden');
      isValid = false;
    } else {
      errName?.classList.add('hidden');
    }

    // Moroccan Phone Validation
    if (!phoneRegex.test(phoneInput.value.trim())) {
      errPhone?.classList.remove('hidden');
      isValid = false;
    } else {
      errPhone?.classList.add('hidden');
    }

    // Message Validation
    if (!msgInput.value.trim()) {
      errMessage?.classList.remove('hidden');
      isValid = false;
    } else {
      errMessage?.classList.add('hidden');
    }

    if (isValid && successMsg) {
      successMsg.classList.remove('hidden');
      form.reset();
      setTimeout(() => successMsg.classList.add('hidden'), 5000);
    }
  });
}
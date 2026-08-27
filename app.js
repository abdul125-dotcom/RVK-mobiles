/**
 * RVK MOBILES - Core Application Controller
 * Single Page Application Logic for HOME, PRODUCTS, CONTACT, OPS CENTER, & ALERTS
 * Integrated Contact: KRISHNA (Call: 8610903892 | WhatsApp: 8608103543)
 */

const state = {
  activeTab: 'home',
  
  // Repair Service Form State
  service: {
    selectedBrandId: 'apple',
    selectedModelId: 'ip15pro',
    selectedGradeId: 'orig',
    address: 'Thillai Nagar, Trichy',
    distanceKm: 3.5,
    travelFee: 0,
    isOutOfRadius: false,
    appliedCoupon: null
  },

  // Admin filter
  adminFilter: 'ALL',

  // Bookings & Notifs
  bookings: [],
  notifications: []
};

// Lifecycle
document.addEventListener('DOMContentLoaded', () => {
  initApp();
  setupEvents();
  renderAll();
  startTimer();
});

function initApp() {
  const savedBookings = localStorage.getItem('rvk_bookings');
  state.bookings = savedBookings ? JSON.parse(savedBookings) : [...RVK_DATA.initialBookings];

  const savedNotifs = localStorage.getItem('rvk_notifs');
  state.notifications = savedNotifs ? JSON.parse(savedNotifs) : [...RVK_DATA.notifications];

  calculateTravel();
}

function saveData() {
  localStorage.setItem('rvk_bookings', JSON.stringify(state.bookings));
  localStorage.setItem('rvk_notifs', JSON.stringify(state.notifications));
}

// -------------------------------------------------------------------------
// 1. SPA TAB NAVIGATION (HOME, PRODUCTS, CONTACT, OPS CENTER, ALERTS)
// -------------------------------------------------------------------------
function switchTab(tabId) {
  state.activeTab = tabId;

  // View sections
  const tabs = ['home', 'products', 'contact', 'control', 'alerts'];
  tabs.forEach(t => {
    const el = document.getElementById(`view-${t}`);
    if (el) {
      if (t === tabId) {
        el.classList.remove('hidden');
      } else {
        el.classList.add('hidden');
      }
    }
  });

  // Desktop top nav
  document.querySelectorAll('.desktop-nav-link').forEach(btn => {
    const target = btn.getAttribute('data-tab');
    if (target === tabId) {
      btn.classList.add('nav-tab-active', 'text-primary-container');
      btn.classList.remove('text-on-surface-variant/60');
    } else {
      btn.classList.remove('nav-tab-active', 'text-primary-container');
      btn.classList.add('text-on-surface-variant/60');
    }
  });

  // Mobile bottom nav
  document.querySelectorAll('.mobile-nav-btn').forEach(btn => {
    const target = btn.getAttribute('data-tab');
    if (target === tabId) {
      btn.classList.add('mobile-tab-active', 'text-primary-container');
      btn.classList.remove('text-on-surface-variant/60');
    } else {
      btn.classList.remove('mobile-tab-active', 'text-primary-container');
      btn.classList.add('text-on-surface-variant/60');
    }
  });

  if (tabId === 'control') renderAdminDashboard();
  if (tabId === 'products') renderProducts();
  if (tabId === 'alerts') renderAlerts();
  if (tabId === 'home') renderServicingMatrix();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// -------------------------------------------------------------------------
// 2. DISPLAY REPAIR & 20 KM RADIUS CALCULATION
// -------------------------------------------------------------------------
function getSelectedBrand() {
  return RVK_DATA.displayBrands.find(b => b.id === state.service.selectedBrandId) || RVK_DATA.displayBrands[0];
}

function getSelectedModel() {
  const brand = getSelectedBrand();
  return brand.models.find(m => m.id === state.service.selectedModelId) || brand.models[0];
}

function getSelectedGrade() {
  const model = getSelectedModel();
  return model.grades.find(g => g.id === state.service.selectedGradeId) || model.grades[0];
}

function calculateTravel() {
  const km = parseFloat(state.service.distanceKm) || 0;
  if (km > RVK_DATA.hub.maxRadiusKm) {
    state.service.isOutOfRadius = true;
    state.service.travelFee = 0;
    return;
  }
  state.service.isOutOfRadius = false;
  if (km <= 5) state.service.travelFee = 0;
  else if (km <= 12) state.service.travelFee = 50;
  else state.service.travelFee = 120;
}

function renderServicingMatrix() {
  // Brands
  const brandsContainer = document.getElementById('repair-brands-container');
  if (brandsContainer) {
    brandsContainer.innerHTML = RVK_DATA.displayBrands.map(b => `
      <button onclick="selectBrand('${b.id}')" class="p-3.5 rounded-lg border text-left flex flex-col items-center gap-1.5 transition-all ${
        state.service.selectedBrandId === b.id
          ? 'border-primary-container bg-primary-container/10 text-primary-container shadow-[0_0_12px_rgba(0,255,65,0.3)]'
          : 'border-outline-variant/30 bg-surface-container/60 text-on-surface-variant hover:border-primary-container/40'
      }">
        <span class="material-symbols-outlined text-2xl">${b.icon}</span>
        <span class="font-label-tech text-xs text-center font-bold">${b.name}</span>
      </button>
    `).join('');
  }

  // Models
  const brand = getSelectedBrand();
  const modelsContainer = document.getElementById('repair-models-container');
  if (modelsContainer) {
    modelsContainer.innerHTML = brand.models.map(m => `
      <button onclick="selectModel('${m.id}')" class="p-3 rounded border text-left flex justify-between items-center transition-all ${
        state.service.selectedModelId === m.id
          ? 'border-primary-container bg-primary-container/10 text-primary-container'
          : 'border-outline-variant/30 bg-surface-container/60 text-on-surface hover:border-primary-container/40'
      }">
        <span class="font-label-tech text-xs md:text-sm font-bold">${m.name}</span>
        <span class="material-symbols-outlined text-sm">${state.service.selectedModelId === m.id ? 'check_circle' : 'chevron_right'}</span>
      </button>
    `).join('');
  }

  // Grades
  const model = getSelectedModel();
  const gradesContainer = document.getElementById('repair-grades-container');
  if (gradesContainer) {
    gradesContainer.innerHTML = model.grades.map(g => `
      <div onclick="selectGrade('${g.id}')" class="p-4 rounded-lg border cursor-pointer relative transition-all ${
        state.service.selectedGradeId === g.id
          ? 'border-primary-container bg-primary-container/10 shadow-[0_0_12px_rgba(0,255,65,0.25)]'
          : 'border-outline-variant/30 bg-surface-container/60 hover:border-primary-container/40'
      }">
        <div class="flex justify-between items-start">
          <div>
            <div class="font-bold text-on-surface text-sm md:text-base">${g.name}</div>
            <div class="flex gap-4 text-xs text-on-surface-variant mt-1">
              <span class="flex items-center gap-1 text-primary-container"><span class="material-symbols-outlined text-xs">verified</span> Warranty: ${g.warranty}</span>
              <span class="flex items-center gap-1"><span class="material-symbols-outlined text-xs">timer</span> ${g.time}</span>
            </div>
          </div>
          <div class="text-right">
            <div class="text-xl font-bold text-primary-container font-label-tech">₹${g.price.toLocaleString()}</div>
            <div class="text-[9px] text-outline">PARTS + LABOR INCL.</div>
          </div>
        </div>
      </div>
    `).join('');
  }

  // Locations presets
  const locContainer = document.getElementById('popular-locations-container');
  if (locContainer) {
    locContainer.innerHTML = RVK_DATA.hub.popularLocations.map(l => `
      <button onclick="selectLocation('${l.name}', ${l.distanceKm})" class="px-2.5 py-1 text-xs rounded border border-outline-variant/30 hover:border-primary-container text-on-surface-variant hover:text-primary-container transition-colors">
        ${l.name} (${l.distanceKm} KM)
      </button>
    `).join('');
  }

  updateQuote();
}

function selectBrand(brandId) {
  state.service.selectedBrandId = brandId;
  const brand = getSelectedBrand();
  state.service.selectedModelId = brand.models[0].id;
  state.service.selectedGradeId = brand.models[0].grades[0].id;
  renderServicingMatrix();
}

function selectModel(modelId) {
  state.service.selectedModelId = modelId;
  const model = getSelectedModel();
  state.service.selectedGradeId = model.grades[0].id;
  renderServicingMatrix();
}

function selectGrade(gradeId) {
  state.service.selectedGradeId = gradeId;
  renderServicingMatrix();
}

function selectLocation(name, distanceKm) {
  state.service.address = name;
  state.service.distanceKm = distanceKm;
  const addrInput = document.getElementById('service-address-input');
  const distInput = document.getElementById('service-distance-input');
  if (addrInput) addrInput.value = name;
  if (distInput) distInput.value = distanceKm;
  calculateTravel();
  renderServicingMatrix();
}

function onDistanceInput(val) {
  state.service.distanceKm = parseFloat(val) || 0;
  calculateTravel();
  updateQuote();
}

function updateQuote() {
  const grade = getSelectedGrade();
  let discount = 0;
  if (state.service.appliedCoupon === 'RVK20OLED') {
    discount = Math.round(grade.price * 0.20);
  }
  const total = grade.price - discount + state.service.travelFee;

  const deviceEl = document.getElementById('quote-device-name');
  const gradeEl = document.getElementById('quote-grade-name');
  const priceEl = document.getElementById('quote-parts-price');
  const feeEl = document.getElementById('quote-travel-fee');
  const discountRow = document.getElementById('quote-discount-row');
  const discountAmtEl = document.getElementById('quote-discount-amount');
  const totalEl = document.getElementById('quote-final-total');
  const warningEl = document.getElementById('radius-warning-msg');
  const submitBtn = document.getElementById('btn-doorstep-book');

  if (deviceEl) deviceEl.textContent = getSelectedModel().name;
  if (gradeEl) gradeEl.textContent = grade.name;
  if (priceEl) priceEl.textContent = `₹${grade.price.toLocaleString()}`;

  if (feeEl) {
    if (state.service.isOutOfRadius) feeEl.textContent = 'EXCEEDS 20 KM';
    else if (state.service.travelFee === 0) feeEl.textContent = 'FREE (Within 5 KM)';
    else feeEl.textContent = `₹${state.service.travelFee}`;
  }

  if (discountRow && discountAmtEl) {
    if (discount > 0) {
      discountRow.classList.remove('hidden');
      discountAmtEl.textContent = `-₹${discount.toLocaleString()}`;
    } else {
      discountRow.classList.add('hidden');
    }
  }

  if (totalEl) totalEl.textContent = `₹${total.toLocaleString()}`;

  if (warningEl && submitBtn) {
    if (state.service.isOutOfRadius) {
      warningEl.classList.remove('hidden');
      submitBtn.disabled = true;
      submitBtn.classList.add('opacity-50', 'cursor-not-allowed');
    } else {
      warningEl.classList.add('hidden');
      submitBtn.disabled = false;
      submitBtn.classList.remove('opacity-50', 'cursor-not-allowed');
    }
  }
}

function handleDoorstepBooking(e) {
  if (e) e.preventDefault();
  if (state.service.isOutOfRadius) {
    alert('Doorstep service is limited to a 20 KM radius in Trichy. Please contact Krishna at 8610903892.');
    return;
  }

  const name = document.getElementById('cust-name')?.value || 'Walk-in Client';
  const phone = document.getElementById('cust-phone')?.value || '+91 98421 00000';
  const addr = document.getElementById('service-address-input')?.value || state.service.address;
  const grade = getSelectedGrade();
  const model = getSelectedModel();

  let discount = 0;
  if (state.service.appliedCoupon === 'RVK20OLED') discount = Math.round(grade.price * 0.20);
  const total = grade.price - discount + state.service.travelFee;

  const ticketId = `RX-${Math.floor(1000 + Math.random() * 9000)}`;

  const booking = {
    id: ticketId,
    client: name,
    phone: phone,
    deviceType: model.name,
    icon: 'smartphone',
    service: grade.name,
    assignedTech: 'KRISHNA (Lead)',
    status: 'IN-PROGRESS',
    amount: total,
    location: `${addr} (${state.service.distanceKm} KM)`,
    createdAt: 'JUST NOW'
  };

  state.bookings.unshift(booking);
  state.notifications.unshift({
    id: `notif-${Date.now()}`,
    type: 'dispatch',
    title: `New Doorstep Ticket #${ticketId} Dispatched`,
    time: 'JUST NOW',
    unread: true,
    color: 'primary-container',
    icon: 'local_shipping',
    details: `Krishna deployed for ${name} at ${addr}. Amount: ₹${total.toLocaleString()}`
  });

  saveData();
  showBookingModal(booking);
  updateBadges();
}

function showBookingModal(booking) {
  const modal = document.getElementById('booking-modal');
  if (!modal) return;
  document.getElementById('modal-id').textContent = `#${booking.id}`;
  document.getElementById('modal-client').textContent = booking.client;
  document.getElementById('modal-device').textContent = booking.deviceType;
  document.getElementById('modal-service').textContent = booking.service;
  document.getElementById('modal-location').textContent = booking.location;
  document.getElementById('modal-amount').textContent = `₹${booking.amount.toLocaleString()}`;
  modal.classList.remove('hidden');
}

function closeBookingModal() {
  const modal = document.getElementById('booking-modal');
  if (modal) modal.classList.add('hidden');
  switchTab('control');
}

// -------------------------------------------------------------------------
// 3. PRODUCTS & ACCESSORIES (BUY NOW -> DIRECT WHATSAPP TO 8608103543)
// -------------------------------------------------------------------------
function renderProducts() {
  const container = document.getElementById('products-grid-container');
  if (!container) return;

  container.innerHTML = RVK_DATA.products.map(p => `
    <div class="hud-card p-5 rounded-xl flex flex-col justify-between group">
      <div>
        <!-- Top Badge & SKU -->
        <div class="flex justify-between items-center mb-3">
          <span class="font-label-status text-[10px] px-2 py-0.5 rounded bg-primary-container/10 border border-primary-container/30 text-primary-container font-bold">
            ${p.badge}
          </span>
          <span class="text-[10px] text-outline font-label-tech">${p.sku}</span>
        </div>

        <!-- Product Image Showcase -->
        <div class="w-full h-44 rounded-lg bg-surface-container overflow-hidden mb-4 relative flex items-center justify-center">
          <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100" onerror="this.style.display='none'"/>
          <div class="absolute top-2 left-2 p-1.5 rounded bg-black/60 border border-outline-variant/30 text-primary-container">
            <span class="material-symbols-outlined text-sm">${p.icon}</span>
          </div>
        </div>

        <!-- Details -->
        <h4 class="font-bold text-on-surface text-base mb-1">${p.name}</h4>
        <p class="text-xs text-on-surface-variant mb-4 leading-relaxed">${p.specs}</p>
      </div>

      <!-- Pricing & Actions -->
      <div class="pt-3 border-t border-outline-variant/20">
        <div class="flex justify-between items-baseline mb-3">
          <div class="text-2xl font-bold text-primary-container font-label-tech">₹${p.price.toLocaleString()}</div>
          <div class="text-xs text-outline line-through">₹${p.origPrice.toLocaleString()}</div>
        </div>

        <button onclick="buyProductViaWhatsApp('${p.id}')" class="w-full py-3 bg-primary-container text-on-primary-container font-label-tech text-xs font-bold uppercase rounded hover:shadow-[0_0_18px_rgba(0,255,65,0.6)] transition-all flex items-center justify-center gap-2">
          <span class="material-symbols-outlined text-base">chat</span> BUY NOW VIA WHATSAPP
        </button>
      </div>
    </div>
  `).join('');
}

function buyProductViaWhatsApp(productId) {
  const prod = RVK_DATA.products.find(p => p.id === productId);
  if (!prod) return;

  const msg = encodeURIComponent(
    `Hello Krishna! I want to order from RVK MOBILES:\n\n*Product:* ${prod.name}\n*SKU:* ${prod.sku}\n*Price:* ₹${prod.price}\n*Doorstep Location:* Trichy\n\nPlease confirm delivery time!`
  );

  const url = `https://wa.me/${RVK_DATA.contact.whatsappNumber}?text=${msg}`;
  window.open(url, '_blank');
}

// -------------------------------------------------------------------------
// 4. CONTACT & DOORSTEP SERVICE FORM SUBMISSION
// -------------------------------------------------------------------------
function handleQuickContactBooking(e) {
  if (e) e.preventDefault();

  const name = document.getElementById('contact-name')?.value || 'Customer';
  const phone = document.getElementById('contact-phone')?.value || '+91 98421 00000';
  const device = document.getElementById('contact-device')?.value || 'Smartphone';
  const fault = document.getElementById('contact-fault')?.value || 'Display Replacement';
  const loc = document.getElementById('contact-loc')?.value || 'Trichy Hub';

  const ticketId = `RX-${Math.floor(1000 + Math.random() * 9000)}`;

  const booking = {
    id: ticketId,
    client: name,
    phone: phone,
    deviceType: device,
    icon: 'build',
    service: `${fault} (Doorstep Trichy)`,
    assignedTech: 'KRISHNA (Lead)',
    status: 'IN-PROGRESS',
    amount: 1999,
    location: loc,
    createdAt: 'JUST NOW'
  };

  state.bookings.unshift(booking);
  state.notifications.unshift({
    id: `notif-${Date.now()}`,
    type: 'dispatch',
    title: `Contact Booking #${ticketId} Dispatched`,
    time: 'JUST NOW',
    unread: true,
    color: 'primary-container',
    icon: 'call',
    details: `Krishna assigned for ${name} (${phone}) - Issue: ${fault} at ${loc}.`
  });

  saveData();
  updateBadges();

  alert(`THANK YOU ${name.toUpperCase()}!\n\nDoorstep Service Request #${ticketId} has been sent to KRISHNA.\nOur mobile van will reach ${loc} shortly.\n\nFor immediate dispatch, you can call Krishna directly at 8610903892.`);

  switchTab('control');
}

// -------------------------------------------------------------------------
// 5. OPS CONTROL CENTER (ADMIN DASHBOARD)
// -------------------------------------------------------------------------
function renderAdminDashboard() {
  const totalBookings = state.bookings.length + 1487;
  const totalRevenue = state.bookings.reduce((s, b) => s + (b.amount || 0), 42800);

  const statBookings = document.getElementById('stat-bookings-count');
  const statRevenue = document.getElementById('stat-revenue-sum');
  const statTechs = document.getElementById('stat-techs-active');

  if (statBookings) statBookings.textContent = totalBookings.toLocaleString();
  if (statRevenue) statRevenue.textContent = `₹${totalRevenue.toLocaleString()}`;
  if (statTechs) statTechs.textContent = `4/5 Units`;

  const tableBody = document.getElementById('admin-table-body');
  if (!tableBody) return;

  const filtered = state.adminFilter === 'ALL'
    ? state.bookings
    : state.bookings.filter(b => b.status === state.adminFilter);

  tableBody.innerHTML = filtered.map(b => `
    <tr class="border-b border-outline-variant/10 hover:bg-surface-variant/30 transition-colors">
      <td class="p-3 pl-6 font-bold text-primary-container font-label-tech">#${b.id}</td>
      <td class="p-3 text-on-surface">
        <div>${b.client}</div>
        <div class="text-[10px] text-outline">${b.phone || '+91 98421 XXXXX'}</div>
      </td>
      <td class="p-3">
        <div class="flex items-center gap-1 text-xs text-on-surface">
          <span class="material-symbols-outlined text-[15px] text-outline">${b.icon || 'smartphone'}</span>
          <span>${b.deviceType}</span>
        </div>
        <div class="text-[10px] text-outline truncate max-w-[170px]">${b.service}</div>
      </td>
      <td class="p-3">
        <select onchange="updateTech('${b.id}', this.value)" class="bg-surface-container text-xs border border-outline-variant/30 rounded px-2 py-1 text-on-surface">
          <option value="KRISHNA (Lead)" ${b.assignedTech === 'KRISHNA (Lead)' ? 'selected' : ''}>KRISHNA (Lead)</option>
          ${RVK_DATA.technicians.map(t => `<option value="${t}" ${b.assignedTech === t ? 'selected' : ''}>${t}</option>`).join('')}
        </select>
      </td>
      <td class="p-3">
        <select onchange="updateStatus('${b.id}', this.value)" class="bg-surface-container text-[11px] font-bold border rounded px-2 py-1 ${getStatusBadgeClass(b.status)}">
          <option value="PENDING" ${b.status === 'PENDING' ? 'selected' : ''}>PENDING</option>
          <option value="IN-PROGRESS" ${b.status === 'IN-PROGRESS' ? 'selected' : ''}>IN-PROGRESS</option>
          <option value="COMPLETED" ${b.status === 'COMPLETED' ? 'selected' : ''}>COMPLETED</option>
          <option value="CRITICAL" ${b.status === 'CRITICAL' ? 'selected' : ''}>CRITICAL</option>
        </select>
      </td>
      <td class="p-3 pr-6 text-right">
        <div class="font-bold text-primary-container text-sm font-label-tech">₹${b.amount.toLocaleString()}</div>
        <div class="text-[9px] text-outline">${b.location || 'Trichy'}</div>
      </td>
    </tr>
  `).join('');
}

function getStatusBadgeClass(status) {
  switch (status) {
    case 'COMPLETED': return 'border-primary-container text-primary-container bg-primary-container/10';
    case 'IN-PROGRESS': return 'border-secondary-container text-secondary-fixed bg-secondary-container/20';
    case 'CRITICAL': return 'border-alert-crimson text-alert-crimson bg-alert-crimson/20';
    default: return 'border-tertiary-container text-tertiary-fixed bg-tertiary-container/20';
  }
}

function updateStatus(id, newStatus) {
  const b = state.bookings.find(x => x.id === id);
  if (b) {
    b.status = newStatus;
    saveData();
    renderAdminDashboard();
    showToast(`Ticket #${id} marked as ${newStatus}`);
  }
}

function updateTech(id, tech) {
  const b = state.bookings.find(x => x.id === id);
  if (b) {
    b.assignedTech = tech;
    saveData();
    showToast(`Tech assigned for #${id}: ${tech}`);
  }
}

function filterAdmin(status) {
  state.adminFilter = status;
  renderAdminDashboard();
}

// -------------------------------------------------------------------------
// 6. ALERTS & OFFERS
// -------------------------------------------------------------------------
function renderAlerts() {
  const container = document.getElementById('notifs-container');
  const countEl = document.getElementById('unread-notifs-count');

  const unread = state.notifications.filter(n => n.unread).length;
  if (countEl) countEl.textContent = `UNREAD: ${unread}`;

  if (!container) return;

  container.innerHTML = state.notifications.map(n => `
    <div onclick="toggleNotif('${n.id}')" class="hud-card ${n.type === 'critical' ? 'hud-card-crimson' : ''} p-4 rounded-lg flex gap-4 items-center cursor-pointer ${n.unread ? '' : 'opacity-70'}">
      <div class="w-10 h-10 rounded bg-${n.color}/10 border border-${n.color}/30 flex items-center justify-center flex-shrink-0">
        <span class="material-symbols-outlined text-${n.color}">${n.icon}</span>
      </div>
      <div class="flex-grow min-w-0">
        <div class="flex justify-between items-baseline mb-1">
          <h4 class="font-label-tech text-xs md:text-sm font-bold text-${n.color} truncate">&gt; ${n.title}</h4>
          <span class="font-label-status text-[9px] text-on-surface-variant/70">${n.time}</span>
        </div>
        <p class="text-xs text-on-surface-variant">&gt; ${n.details}</p>
      </div>
    </div>
  `).join('');
}

function toggleNotif(id) {
  const n = state.notifications.find(x => x.id === id);
  if (n) {
    n.unread = false;
    saveData();
    renderAlerts();
    updateBadges();
  }
}

function claim20PercentOledOffer() {
  state.service.appliedCoupon = 'RVK20OLED';
  showToast('CODE "RVK20OLED" APPLIED: 20% OFF OLED REPAIRS!');
  switchTab('home');
}

function updateBadges() {
  const unread = state.notifications.filter(n => n.unread).length;
  document.querySelectorAll('.alert-dot').forEach(d => {
    if (unread > 0) d.classList.remove('hidden');
    else d.classList.add('hidden');
  });
}

function startTimer() {
  let sec = 4 * 3600 + 22 * 60 + 19;
  const timer = document.getElementById('critical-offer-timer');
  setInterval(() => {
    if (sec <= 0) sec = 24 * 3600;
    sec--;
    const h = Math.floor(sec / 3600).toString().padStart(2, '0');
    const m = Math.floor((sec % 3600) / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    if (timer) timer.textContent = `TIME_REMAINING: ${h}:${m}:${s}`;
  }, 1000);
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  const txt = document.getElementById('toast-msg');
  if (!toast || !txt) return;
  txt.textContent = msg;
  toast.classList.remove('translate-y-24', 'opacity-0');
  toast.classList.add('translate-y-0', 'opacity-100');
  setTimeout(() => {
    toast.classList.add('translate-y-24', 'opacity-0');
    toast.classList.remove('translate-y-0', 'opacity-100');
  }, 3500);
}

function renderAll() {
  updateBadges();
  renderServicingMatrix();
  renderProducts();
  renderAlerts();
  renderAdminDashboard();
}

function setupEvents() {
  document.querySelectorAll('.desktop-nav-link, .mobile-nav-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const tab = btn.getAttribute('data-tab');
      if (tab) switchTab(tab);
    });
  });
}

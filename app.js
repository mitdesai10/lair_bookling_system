/* ═══════════════════════════════════════════════════════════════
   FRESHEN — App Logic
   ═══════════════════════════════════════════════════════════════ */

// ── Venue data ──────────────────────────────────────────────────────────────
const VENUES = [
  {
    id: 1, name: "Glow Studio", address: "14 Regent Street, London",
    rating: 4.9, reviews: 312, price: "From £25",
    tags: ["Hair", "Nails", "Blowout"],
    category: ["hair", "nails"],
    emoji: "💇‍♀️", color: "#191919",
    services: {
      "Hair": [
        { name: "Women's Haircut", duration: "45 min", price: "£45" },
        { name: "Blowout & Style", duration: "30 min", price: "£30" },
        { name: "Colour & Highlights", duration: "2 hr", price: "£95" },
        { name: "Brazilian Blowout", duration: "1.5 hr", price: "£120" },
      ],
      "Nails": [
        { name: "Gel Manicure", duration: "50 min", price: "£35" },
        { name: "Classic Pedicure", duration: "45 min", price: "£28" },
        { name: "Nail Art (per nail)", duration: "15 min", price: "£8" },
      ],
    }
  },
  {
    id: 2, name: "Zen Wellness Spa", address: "88 Carnaby Street, London",
    rating: 4.8, reviews: 194, price: "From £50",
    tags: ["Massage", "Facial", "Relaxation"],
    category: ["massage", "spa", "facial"],
    emoji: "🧖‍♀️", color: "#8b5cf6",
    services: {
      "Massage": [
        { name: "Swedish Full Body", duration: "60 min", price: "£70" },
        { name: "Deep Tissue", duration: "60 min", price: "£80" },
        { name: "Hot Stone Massage", duration: "75 min", price: "£90" },
      ],
      "Facials": [
        { name: "Hydrating Facial", duration: "50 min", price: "£65" },
        { name: "Anti-Ageing Facial", duration: "60 min", price: "£85" },
        { name: "Express Glow Facial", duration: "30 min", price: "£50" },
      ],
    }
  },
  {
    id: 3, name: "The Brow Bar", address: "23 Oxford Street, London",
    rating: 4.7, reviews: 521, price: "From £12",
    tags: ["Brows", "Lashes", "Waxing"],
    category: ["facial"],
    emoji: "💆‍♀️", color: "#f59e0b",
    services: {
      "Brows & Lashes": [
        { name: "Brow Shaping (Wax)", duration: "20 min", price: "£18" },
        { name: "Brow Tint", duration: "15 min", price: "£12" },
        { name: "Lash Lift & Tint", duration: "45 min", price: "£55" },
        { name: "Classic Lash Extensions", duration: "90 min", price: "£75" },
      ],
      "Waxing": [
        { name: "Half Leg Wax", duration: "25 min", price: "£22" },
        { name: "Full Leg Wax", duration: "40 min", price: "£38" },
        { name: "Underarm Wax", duration: "15 min", price: "£15" },
      ],
    }
  },
  {
    id: 4, name: "Sharp & Clean Barbershop", address: "7 Brick Lane, London",
    rating: 4.9, reviews: 408, price: "From £18",
    tags: ["Barber", "Haircut", "Beard"],
    category: ["hair"],
    emoji: "💈", color: "#ef4444",
    services: {
      "Barbering": [
        { name: "Classic Haircut", duration: "30 min", price: "£22" },
        { name: "Haircut + Beard Trim", duration: "45 min", price: "£32" },
        { name: "Hot Towel Shave", duration: "30 min", price: "£28" },
        { name: "Kids Haircut (under 12)", duration: "20 min", price: "£18" },
      ],
    }
  },
  {
    id: 5, name: "Petal Nail Studio", address: "55 Kings Road, London",
    rating: 4.6, reviews: 289, price: "From £20",
    tags: ["Nails", "Gel", "Nail Art"],
    category: ["nails"],
    emoji: "💅", color: "#ec4899",
    services: {
      "Nails": [
        { name: "Classic Manicure", duration: "30 min", price: "£22" },
        { name: "Gel Polish Manicure", duration: "45 min", price: "£35" },
        { name: "BIAB Overlay", duration: "60 min", price: "£45" },
        { name: "Luxury Spa Pedicure", duration: "60 min", price: "£50" },
        { name: "Nail Art Design", duration: "30 min", price: "£20" },
      ],
    }
  },
  {
    id: 6, name: "Serenity Day Spa", address: "12 Chelsea Harbour, London",
    rating: 4.8, reviews: 156, price: "From £60",
    tags: ["Spa", "Massage", "Facial", "Body"],
    category: ["spa", "massage", "facial"],
    emoji: "🛁", color: "#06b6d4",
    services: {
      "Spa Packages": [
        { name: "Half Day Retreat (3 hr)", duration: "3 hr", price: "£150" },
        { name: "Couples Spa Package", duration: "2 hr", price: "£220" },
      ],
      "Body Treatments": [
        { name: "Body Scrub", duration: "45 min", price: "£65" },
        { name: "Detox Body Wrap", duration: "60 min", price: "£80" },
        { name: "Aromatherapy Massage", duration: "60 min", price: "£75" },
      ],
    }
  },
  {
    id: 7, name: "Glam Lashes & Beauty", address: "33 Notting Hill Gate, London",
    rating: 4.7, reviews: 374, price: "From £30",
    tags: ["Lashes", "Brows", "Makeup"],
    category: ["facial"],
    emoji: "✨", color: "#a855f7",
    services: {
      "Lashes": [
        { name: "Classic Set", duration: "90 min", price: "£55" },
        { name: "Hybrid Set", duration: "2 hr", price: "£70" },
        { name: "Volume Set", duration: "2.5 hr", price: "£85" },
        { name: "Lash Removal", duration: "20 min", price: "£15" },
      ],
      "Makeup": [
        { name: "Bridal Makeup", duration: "2 hr", price: "£120" },
        { name: "Party Makeup", duration: "60 min", price: "£65" },
      ],
    }
  },
  {
    id: 8, name: "Ink & Needle Studio", address: "65 Shoreditch High St, London",
    rating: 4.8, reviews: 241, price: "From £50",
    tags: ["Tattoo", "Piercing", "Art"],
    category: ["all"],
    emoji: "🎨", color: "#1a1a2e",
    services: {
      "Tattoo": [
        { name: "Small Tattoo (up to 5cm)", duration: "1 hr", price: "£80" },
        { name: "Medium Tattoo", duration: "2 hr", price: "£150" },
        { name: "Consultation", duration: "30 min", price: "Free" },
      ],
      "Piercing": [
        { name: "Ear Piercing", duration: "15 min", price: "£30" },
        { name: "Nose Piercing", duration: "15 min", price: "£35" },
        { name: "Helix / Cartilage", duration: "15 min", price: "£40" },
      ],
    }
  },
];

// ── State ───────────────────────────────────────────────────────────────────
let currentVenue = null;
let selectedService = null;
let selectedDate = null;
let selectedTime = null;
let favorites = new Set();

// ── Render venues ────────────────────────────────────────────────────────────
function renderVenues(filtered = VENUES) {
  const grid = document.getElementById('venues-grid');
  if (!filtered.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:48px;color:var(--text-muted)">
      No venues found. Try a different filter.
    </div>`;
    return;
  }
  grid.innerHTML = filtered.map(v => `
    <div class="venue-card" onclick="openBooking(${v.id})">
      <div class="venue-img" style="background:linear-gradient(135deg,${v.color}22,${v.color}44)">
        <span style="font-size:3.5rem">${v.emoji}</span>
      </div>
      <div class="venue-body">
        <div class="venue-header">
          <span class="venue-name">${v.name}</span>
          <button class="fav-btn ${favorites.has(v.id)?'active':''}"
            onclick="toggleFav(event,${v.id})" title="Save">
            ${favorites.has(v.id)?'❤️':'🤍'}
          </button>
        </div>
        <div class="venue-loc">📍 ${v.address}</div>
        <div class="venue-meta">
          <span class="venue-rating">⭐ ${v.rating} <span>(${v.reviews} reviews)</span></span>
          <span class="venue-price">${v.price}</span>
        </div>
        <div class="venue-tags">
          ${v.tags.map(t => `<span class="venue-tag">${t}</span>`).join('')}
        </div>
        <button class="venue-btn" onclick="openBooking(${v.id});event.stopPropagation()">Book now</button>
      </div>
    </div>
  `).join('');
}

// ── Filter venues ────────────────────────────────────────────────────────────
function filterVenues(cat, btn) {
  document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  const filtered = cat === 'all' ? VENUES : VENUES.filter(v => v.category.includes(cat) || v.category.includes('all'));
  renderVenues(filtered);
}

function filterByCategory(cat) {
  document.getElementById('venues-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
  setTimeout(() => {
    document.getElementById('venues-title').textContent = `${cat} services near you`;
    const catLower = cat.toLowerCase();
    const filtered = VENUES.filter(v =>
      v.category.some(c => c.includes(catLower)) ||
      v.tags.some(t => t.toLowerCase().includes(catLower))
    );
    renderVenues(filtered.length ? filtered : VENUES);
  }, 400);
}

// ── Favourites ───────────────────────────────────────────────────────────────
function toggleFav(e, id) {
  e.stopPropagation();
  if (favorites.has(id)) favorites.delete(id);
  else favorites.add(id);
  renderVenues(getCurrentFiltered());
  showToast(favorites.has(id) ? '❤️ Saved to favourites' : '🤍 Removed from favourites');
}

function getCurrentFiltered() {
  const active = document.querySelector('.pill.active');
  const cat = active ? active.textContent.trim().toLowerCase() : 'all';
  return cat === 'all' ? VENUES : VENUES.filter(v => v.category.includes(cat));
}

// ── Search ───────────────────────────────────────────────────────────────────
function doSearch() {
  const service = document.getElementById('search-service').value.trim().toLowerCase();
  const location = document.getElementById('search-location').value.trim();
  if (!service) { showToast('Please enter a service to search'); return; }

  document.getElementById('venues-title').textContent =
    `Results for "${service}"${location ? ' in ' + location : ''}`;

  const filtered = VENUES.filter(v =>
    v.tags.some(t => t.toLowerCase().includes(service)) ||
    v.name.toLowerCase().includes(service) ||
    Object.keys(v.services).some(k =>
      k.toLowerCase().includes(service) ||
      v.services[k].some(s => s.name.toLowerCase().includes(service))
    )
  );
  renderVenues(filtered.length ? filtered : VENUES);
  document.getElementById('venues-section').scrollIntoView({ behavior: 'smooth' });
}

function quickSearch(term) {
  document.getElementById('search-service').value = term;
  doSearch();
}

// ── Booking flow ─────────────────────────────────────────────────────────────
function openBooking(id) {
  currentVenue = VENUES.find(v => v.id === id);
  selectedService = null; selectedDate = null; selectedTime = null;

  // Populate sidebar
  document.getElementById('bf-name').textContent = currentVenue.name;
  document.getElementById('bf-address').textContent = '📍 ' + currentVenue.address;
  document.getElementById('bf-rating').textContent = `⭐ ${currentVenue.rating} · ${currentVenue.reviews} reviews`;
  document.getElementById('bf-service-name').textContent = '—';
  document.getElementById('bf-service-dur').textContent = '';
  document.getElementById('bf-selected-time').style.display = 'none';
  document.getElementById('bf-total').style.display = 'none';

  // Populate services
  const cats = document.getElementById('service-cats');
  cats.innerHTML = Object.entries(currentVenue.services).map(([cat, items]) => `
    <div>
      <div class="service-cat-name">${cat}</div>
      <div class="service-list">
        ${items.map((s,i) => `
          <div class="service-item" onclick="selectService('${escHtml(s.name)}','${s.duration}','${s.price}',this)">
            <div class="si-info">
              <strong>${s.name}</strong>
              <small>⏱ ${s.duration}</small>
            </div>
            <span class="si-price">${s.price}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  // Reset steps
  goToStep('step-services');
  openModal('booking-modal');
}

function escHtml(s) { return s.replace(/'/g, "\\'"); }

function selectService(name, duration, price, el) {
  document.querySelectorAll('.service-item').forEach(e => e.classList.remove('selected'));
  el.classList.add('selected');
  selectedService = { name, duration, price };

  document.getElementById('bf-service-name').textContent = name;
  document.getElementById('bf-service-dur').textContent = `⏱ ${duration}`;
  document.getElementById('bf-total').style.display = 'flex';
  document.getElementById('bf-price').textContent = price;

  setTimeout(() => goToStep('step-datetime'), 300);
  buildCalendar();
  buildTimeSlots();
}

function buildCalendar() {
  const strip = document.getElementById('calendar-strip');
  const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const today = new Date();
  let html = '';
  for (let i = 0; i < 14; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const label = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : days[d.getDay()];
    html += `<div class="cal-day ${i===0?'active':''}" onclick="selectDate(this,'${d.toDateString()}')">
      <div class="cd-day">${label}</div>
      <div class="cd-num">${d.getDate()}</div>
      <div class="cd-mon">${months[d.getMonth()]}</div>
    </div>`;
  }
  strip.innerHTML = html;
  selectedDate = today.toDateString();
}

function selectDate(el, date) {
  document.querySelectorAll('.cal-day').forEach(e => e.classList.remove('active'));
  el.classList.add('active');
  selectedDate = date;
  selectedTime = null;
  document.getElementById('btn-continue-dt').disabled = true;
  buildTimeSlots();
}

function buildTimeSlots() {
  const slots = document.getElementById('time-slots');
  const times = ['09:00','09:30','10:00','10:30','11:00','11:30','12:00','12:30',
                  '13:00','13:30','14:00','14:30','15:00','15:30','16:00','16:30',
                  '17:00','17:30','18:00','18:30'];
  const unavailable = new Set([2,5,8,11,14]); // random unavailable
  slots.innerHTML = times.map((t,i) => `
    <div class="time-slot ${unavailable.has(i)?'unavailable':''}"
      ${unavailable.has(i) ? '' : `onclick="selectTime(this,'${t}')"`}>${t}</div>
  `).join('');
}

function selectTime(el, time) {
  document.querySelectorAll('.time-slot').forEach(e => e.classList.remove('active'));
  el.classList.add('active');
  selectedTime = time;
  document.getElementById('btn-continue-dt').disabled = false;

  const d = new Date(selectedDate);
  const fmt = d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});
  document.getElementById('bf-datetime').textContent = `${fmt} at ${time}`;
  document.getElementById('bf-selected-time').style.display = 'block';
}

function goToStep(stepId) {
  document.querySelectorAll('.bf-step').forEach(s => s.classList.remove('active'));
  document.getElementById(stepId).classList.add('active');

  if (stepId === 'step-confirm') buildConfirmSummary();
}

function buildConfirmSummary() {
  const s = selectedService;
  const d = new Date(selectedDate).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});
  document.getElementById('confirm-summary').innerHTML = `
    <div><strong>Venue:</strong> ${currentVenue.name}</div>
    <div><strong>Service:</strong> ${s.name}</div>
    <div><strong>Duration:</strong> ${s.duration}</div>
    <div><strong>Date:</strong> ${d}</div>
    <div><strong>Time:</strong> ${selectedTime}</div>
    <div><strong>Price:</strong> ${s.price}</div>
  `;
}

function confirmBooking() {
  const name = document.getElementById('cf-name').value.trim();
  const email = document.getElementById('cf-email').value.trim();
  if (!name || !email) { showToast('Please fill in your name and email'); return; }

  goToStep('step-success');
  const d = new Date(selectedDate).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});
  document.getElementById('success-msg').textContent =
    `${selectedService.name} at ${currentVenue.name} on ${d} at ${selectedTime}.`;
}

// ── Modal helpers ─────────────────────────────────────────────────────────────
function openModal(id) {
  document.getElementById(id).classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
  document.body.style.overflow = '';
}
function switchModal(from, to) {
  closeModal(from);
  setTimeout(() => openModal(to), 200);
}
function stopProp(e) { e.stopPropagation(); }

// ── Toast ─────────────────────────────────────────────────────────────────────
let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
}

// ── Navbar scroll ─────────────────────────────────────────────────────────────
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
});

// ── Mobile menu ───────────────────────────────────────────────────────────────
function toggleMobileMenu() {
  document.getElementById('mobile-menu').classList.toggle('open');
}

// ── Keyboard close ────────────────────────────────────────────────────────────
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    ['booking-modal','login-modal','signup-modal','business-modal'].forEach(closeModal);
  }
});

// ── Search on enter ───────────────────────────────────────────────────────────
['search-service','search-location'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(); });
});

// ── Init ──────────────────────────────────────────────────────────────────────
renderVenues();

/* ═══════════════════════════════════════════════════════════════
   LAIR — App Logic
   ═══════════════════════════════════════════════════════════════ */

// ── Venue data (services from thelairman.com) ────────────────────────────────
const VENUES = [
  {
    id: 1,
    name: "Hair",
    address: "Unit 318, Ground Floor, Satyam, Linking Road, Khar (W), Mumbai, 400052",
    rating: 4.9, reviews: 847,
    price: "From ₹550",
    tags: ["Haircut 007", "Timeless Haircut", "Head Shave", "Grey Blending"],
    category: ["hair"],
    img: "https://thelairman.com/wp-content/uploads/2025/04/Haircut-007-min.webp",
    services: {
      "Hair": [
        { name: "Haircut 007",          duration: "45 min", price: "₹1,350", desc: "Deep conditioning + relaxing barber head massage." },
        { name: "The Timeless Haircut", duration: "30 min", price: "₹950",   desc: "Personality-focused classic styling." },
        { name: "Head Shave",           duration: "30 min", price: "₹950",   desc: "Clean pate styling." },
        { name: "Good Hair Day",        duration: "30 min", price: "₹550",   desc: "Wash and style." },
        { name: "Grey Blending",        duration: "60 min", price: "₹1,400", desc: "Seamless grey treatment." },
      ],
    }
  },
  {
    id: 2,
    name: "Beard",
    address: "Unit 318, Ground Floor, Satyam, Linking Road, Khar (W), Mumbai, 400052",
    rating: 4.9, reviews: 621,
    price: "From ₹550",
    tags: ["Beard Styling", "Beard Trim", "Clean Shave", "Grey Blending"],
    category: ["beard"],
    img: "https://thelairman.com/wp-content/uploads/2025/04/Beard-Styling-min.webp",
    services: {
      "Beard": [
        { name: "Beard Styling",       duration: "30 min", price: "₹1,050", desc: "Full beard and skin nourishment." },
        { name: "Beard Trim",          duration: "20 min", price: "₹550",   desc: "Basic maintenance." },
        { name: "All Out Clean Shave", duration: "40 min", price: "₹950",   desc: "Hot towels, straight razor and premium products." },
        { name: "Beard Grey Blending", duration: "30 min", price: "₹900",   desc: "Natural grey coverage treatment." },
        { name: "T-20 Clean Shave",    duration: "20 min", price: "₹800",   desc: "Quick luxury shave." },
      ],
    }
  },
  {
    id: 3,
    name: "Skin",
    address: "Unit 318, Ground Floor, Satyam, Linking Road, Khar (W), Mumbai, 400052",
    rating: 4.8, reviews: 412,
    price: "From ₹1,800",
    tags: ["Balancing Facial", "Hydrating Facial", "Deep Pore", "Clean Up"],
    category: ["skin"],
    img: "https://thelairman.com/wp-content/uploads/2025/04/Hydrating-Facial-min.webp",
    services: {
      "Skin": [
        { name: "Balancing Facial",  duration: "60 min", price: "₹4,000", desc: "Tea tree oil treatment to restore oil balance." },
        { name: "Hydrating Facial",  duration: "60 min", price: "₹2,800", desc: "Vitamin C moisturizing therapy." },
        { name: "Deep Pore Facial",  duration: "60 min", price: "₹2,300", desc: "Purifying and clarifying treatment." },
        { name: "Clean Up",          duration: "30 min", price: "₹1,800", desc: "Deep cleansing service." },
      ],
    }
  },
  {
    id: 4,
    name: "Nails",
    address: "Unit 318, Ground Floor, Satyam, Linking Road, Khar (W), Mumbai, 400052",
    rating: 4.8, reviews: 389,
    price: "From ₹500",
    tags: ["Nail Nirvana", "Toe Detailing", "Nail Detailing", "Nailed It"],
    category: ["nails"],
    img: "https://thelairman.com/wp-content/uploads/2025/04/Toe-Detailing-min.webp",
    services: {
      "Nails": [
        { name: "Nail Nirvana",     duration: "75 min", price: "₹2,250", desc: "Hands and feet with ancillary massage." },
        { name: "Toe Detailing",    duration: "45 min", price: "₹1,350", desc: "Complete foot care treatment." },
        { name: "Nail Detailing",   duration: "45 min", price: "₹1,150", desc: "Comprehensive hand treatment." },
        { name: "Nailed It",        duration: "30 min", price: "₹850",   desc: "Basic nail maintenance." },
        { name: "Nailed It (Half)", duration: "20 min", price: "₹500",   desc: "Single hands or feet." },
      ],
    }
  },
  {
    id: 5,
    name: "Massage",
    address: "Unit 318, Ground Floor, Satyam, Linking Road, Khar (W), Mumbai, 400052",
    rating: 4.9, reviews: 534,
    price: "From ₹850",
    tags: ["Neck-Deep-In-Trouble", "Head Massage", "Leg-end", "We Got Your Back"],
    category: ["massage"],
    img: "https://thelairman.com/wp-content/uploads/2025/04/Neck-Deep-in-Trouble-min.webp",
    services: {
      "Everyday Massages": [
        { name: "Neck-Deep-In-Trouble",         duration: "75 min", price: "₹1,650", desc: "Back, neck and shoulder tension relief." },
        { name: "We Got Your Back",             duration: "45 min", price: "₹1,250", desc: "Dry mid-day massage for neck, shoulder and skull." },
        { name: "You're a Leg-end",             duration: "30 min", price: "₹1,250", desc: "Feet and calves treatment." },
        { name: "Start Off On The Right Foot",  duration: "30 min", price: "₹1,050", desc: "Foot reflexology combined with massage." },
        { name: "Barber Head Massage",          duration: "30 min", price: "₹850",   desc: "Tension and muscle relaxation." },
      ],
    }
  },
  {
    id: 6,
    name: "Deep Treatments",
    address: "Unit 318, Ground Floor, Satyam, Linking Road, Khar (W), Mumbai, 400052",
    rating: 4.8, reviews: 276,
    price: "From ₹1,000",
    tags: ["Cysteine", "Keratin", "Hair Spa", "Blackhead Massacre"],
    category: ["deep"],
    img: "https://thelairman.com/wp-content/uploads/2025/04/All-Out-Clean-Shave-min.webp",
    services: {
      "Deep Treatments": [
        { name: "Hair and Skin Spa",         duration: "60 min",  price: "₹3,450", desc: "Exclusive hydration and renewal service." },
        { name: "Cysteine",                  duration: "120 min", price: "₹5,900", desc: "Frizz reduction lasting weeks to months." },
        { name: "Keratin",                   duration: "60 min",  price: "₹3,500", desc: "Hair strengthening and fortification." },
        { name: "Dry Scalp Treatment",       duration: "35 min",  price: "₹1,750", desc: "Dandruff solution lasting 2–3 months." },
        { name: "Hair Spa",                  duration: "30 min",  price: "₹1,000", desc: "Protein treatment for shine and reduced frizz." },
        { name: "Blackhead (Soft-)Massacre", duration: "30 min",  price: "₹1,650", desc: "T-zone blackhead and whitehead removal." },
      ],
    }
  },
  {
    id: 7,
    name: "Quick Fixes",
    address: "Unit 318, Ground Floor, Satyam, Linking Road, Khar (W), Mumbai, 400052",
    rating: 4.7, reviews: 198,
    price: "From ₹350",
    tags: ["Nose Wax", "Eyebrow Threading"],
    category: ["quick"],
    img: "https://thelairman.com/wp-content/uploads/2025/04/Haircut-007-min.webp",
    services: {
      "Quick Fixes": [
        { name: "Nose Wax",          duration: "20 min", price: "₹600", desc: "Minimal discomfort nose hair removal." },
        { name: "Eyebrow Threading", duration: "15 min", price: "₹350", desc: "Stray hair cleanup for cleaner brows." },
      ],
    }
  },
  {
    id: 8,
    name: "All Services",
    address: "Unit 318, Ground Floor, Satyam, Linking Road, Khar (W), Mumbai, 400052",
    rating: 4.9, reviews: 847,
    price: "From ₹350",
    tags: ["Hair", "Beard", "Skin", "Nails", "Massage"],
    category: ["hair", "beard", "skin", "nails", "massage", "deep", "quick"],
    img: "https://thelairman.com/wp-content/uploads/2025/04/Haircut-007-min.webp",
    services: {
      "Customer Favorites": [
        {
          name: "Haircut 007",
          duration: "45 min", price: "₹1,350",
          desc: "The only plan Mr. Bond would settle for. Deep conditioning + relaxing barber head massage."
        },
        {
          name: "Beard Styling",
          duration: "30 min", price: "₹1,050",
          desc: "For the most well-nourished skin and the most well-groomed beard."
        },
        {
          name: "All Out Clean Shave",
          duration: "40 min", price: "₹950",
          desc: "Hot towels, straight edge razor and the best shaving products."
        },
        {
          name: "Hydrating Facial",
          duration: "60 min", price: "₹2,800",
          desc: "Vitamin C to boost natural glow with moisturizers for revitalized, radiant skin."
        },
        {
          name: "Nail Detailing",
          duration: "45 min", price: "₹1,150",
          desc: "Adios to dead skin, howdy to soft hands!"
        },
        {
          name: "Neck-Deep-In-Trouble",
          duration: "75 min", price: "₹1,650",
          desc: "Relieve back, neck, and shoulder tension — oil in, stress out."
        },
      ],
      "Hair": [
        {
          name: "Haircut 007",
          duration: "45 min", price: "₹1,350",
          desc: "Full grooming with deep conditioning and barber head massage."
        },
        {
          name: "The Timeless Haircut",
          duration: "30 min", price: "₹950",
          desc: "Personality-focused styling service for a classic look."
        },
        {
          name: "Head Shave",
          duration: "30 min", price: "₹950",
          desc: "Clean pate styling for a sharp, polished finish."
        },
        {
          name: "Good Hair Day",
          duration: "30 min", price: "₹550",
          desc: "Wash and style service for an effortlessly great hair day."
        },
        {
          name: "Grey Blending",
          duration: "60 min", price: "₹1,400",
          desc: "Seamless grey hair treatment for a natural, refreshed look."
        },
      ],
      "Beard": [
        {
          name: "Beard Styling",
          duration: "30 min", price: "₹1,050",
          desc: "Complete grooming emphasising skin and beard nourishment."
        },
        {
          name: "Beard Trim",
          duration: "20 min", price: "₹550",
          desc: "Basic maintenance for shorter beard styles."
        },
        {
          name: "All Out Clean Shave",
          duration: "40 min", price: "₹950",
          desc: "Premium hot towel shaving experience with straight razor."
        },
        {
          name: "Beard Grey Blending",
          duration: "30 min", price: "₹900",
          desc: "Natural grey coverage treatment for a distinguished look."
        },
        {
          name: "T-20 Clean Shave",
          duration: "20 min", price: "₹800",
          desc: "Quick luxury shave — clean and precise."
        },
      ],
      "Skin": [
        {
          name: "Balancing Facial",
          duration: "60 min", price: "₹4,000",
          desc: "Tea tree oil treatment to restore oil balance for clearer skin."
        },
        {
          name: "Hydrating Facial",
          duration: "60 min", price: "₹2,800",
          desc: "Vitamin C moisturizing therapy for dry, dull skin rejuvenation."
        },
        {
          name: "Deep Pore Facial",
          duration: "60 min", price: "₹2,300",
          desc: "Purifying and clarifying treatment for deeply congested skin."
        },
        {
          name: "Clean Up",
          duration: "30 min", price: "₹1,800",
          desc: "Deep cleansing service to refresh and brighten your complexion."
        },
      ],
      "Nails": [
        {
          name: "Nail Nirvana",
          duration: "75 min", price: "₹2,250",
          desc: "Hands and feet treatment with ancillary massage — pure bliss."
        },
        {
          name: "Toe Detailing",
          duration: "45 min", price: "₹1,350",
          desc: "Complete foot care treatment for smooth, healthy feet."
        },
        {
          name: "Nail Detailing",
          duration: "45 min", price: "₹1,150",
          desc: "Comprehensive hand treatment removing dead skin."
        },
        {
          name: "Nailed It",
          duration: "30 min", price: "₹850",
          desc: "Basic nail maintenance service for a clean, neat finish."
        },
        {
          name: "Nailed It (Half)",
          duration: "20 min", price: "₹500",
          desc: "Single hands or feet option — quick and affordable."
        },
      ],
      "Everyday Massages": [
        {
          name: "Neck-Deep-In-Trouble",
          duration: "75 min", price: "₹1,650",
          desc: "Back, neck and shoulder tension relief — oil in, stress out."
        },
        {
          name: "We Got Your Back",
          duration: "45 min", price: "₹1,250",
          desc: "Dry mid-day massage targeting neck, shoulder and skull tension."
        },
        {
          name: "You're a Leg-end",
          duration: "30 min", price: "₹1,250",
          desc: "Feet and calves treatment for tired, aching legs."
        },
        {
          name: "Start Off On The Right Foot",
          duration: "30 min", price: "₹1,050",
          desc: "Foot reflexology combined with a soothing massage."
        },
        {
          name: "Barber Head Massage",
          duration: "30 min", price: "₹850",
          desc: "Tension and muscle relaxation for the ultimate de-stress."
        },
      ],
      "Deep Treatments": [
        {
          name: "Hair and Skin Spa",
          duration: "60 min", price: "₹3,450",
          desc: "Exclusive hydration and renewal service for hair and skin."
        },
        {
          name: "Cysteine",
          duration: "120 min", price: "₹5,900",
          desc: "Frizz reduction treatment lasting weeks to months."
        },
        {
          name: "Keratin",
          duration: "60 min", price: "₹3,500",
          desc: "Hair strengthening and fortification for smooth, shiny locks."
        },
        {
          name: "Dry Scalp Treatment",
          duration: "35 min", price: "₹1,750",
          desc: "Dandruff solution with results lasting 2–3 months."
        },
        {
          name: "Hair Spa",
          duration: "30 min", price: "₹1,000",
          desc: "Protein treatment for enhanced shine and reduced frizz."
        },
        {
          name: "Blackhead (Soft-)Massacre",
          duration: "30 min", price: "₹1,650",
          desc: "T-zone blackhead and whitehead removal for clearer skin."
        },
      ],
      "Quick Fixes": [
        {
          name: "Nose Wax",
          duration: "20 min", price: "₹600",
          desc: "Minimal discomfort nose hair removal for a cleaner look."
        },
        {
          name: "Eyebrow Threading",
          duration: "15 min", price: "₹350",
          desc: "Stray hair cleanup for sharper, cleaner brows."
        },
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
      <div class="venue-img">
        <img src="${v.img}" alt="${v.name}" style="width:100%;height:100%;object-fit:cover;display:block;" loading="lazy" />
      </div>
      <div class="venue-body">
        <div class="venue-header">
          <span class="venue-name">${v.name}</span>
          <button class="fav-btn ${favorites.has(v.id)?'active':''}"
            onclick="toggleFav(event,${v.id})" title="Save">
            ${favorites.has(v.id)?'❤️':'🤍'}
          </button>
        </div>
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
  const filtered = cat === 'all' ? VENUES : VENUES.filter(v => v.category.includes(cat));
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

  document.getElementById('bf-name').textContent = currentVenue.name;
  document.getElementById('bf-address').textContent = '📍 ' + currentVenue.address;
  document.getElementById('bf-rating').textContent = `⭐ ${currentVenue.rating} · ${currentVenue.reviews} reviews`;
  document.getElementById('bf-service-name').textContent = '—';
  document.getElementById('bf-service-dur').textContent = '';
  document.getElementById('bf-selected-time').style.display = 'none';
  document.getElementById('bf-total').style.display = 'none';

  const cats = document.getElementById('service-cats');
  cats.innerHTML = Object.entries(currentVenue.services).map(([cat, items]) => `
    <div>
      <div class="service-cat-name">${cat}</div>
      <div class="service-list">
        ${items.map(s => `
          <div class="service-item" onclick="selectService('${escHtml(s.name)}','${s.duration}','${s.price}',this)">
            <div class="si-info">
              <strong>${s.name}</strong>
              <small>⏱ ${s.duration}${s.desc ? ' · ' + s.desc : ''}</small>
            </div>
            <span class="si-price">${s.price}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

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
  const unavailable = new Set([2,5,8,11,14]);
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

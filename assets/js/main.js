
// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const id=a.getAttribute('href');
    if(id.length>1){
      e.preventDefault();
      document.querySelector(id)?.scrollIntoView({behavior:'smooth',block:'start'});
    }
  });
});

// Modals (pricing & booking)
const openModal = (id)=> document.getElementById(id)?.classList.add('open');
const closeModal = (id)=> document.getElementById(id)?.classList.remove('open');
document.querySelectorAll('[data-modal]').forEach(btn=>{
  btn.addEventListener('click',()=> openModal(btn.dataset.modal));
});
document.querySelectorAll('.modal').forEach(m=>{
  m.addEventListener('click',e=>{ if(e.target.classList.contains('modal')) closeModal(m.id); });
  m.querySelectorAll('[data-close]').forEach(x=> x.addEventListener('click',()=> closeModal(m.id)));
});

// Course pricing data
const PRICING = {
  "fashion": {name:"Fashion & Design", onsite:{basic:150000, pro:500000}, online:{basic:100000, pro:350000}, duration:{basic:"1–6 months", pro:"1–3 years"}},
  "footwear": {name:"Footwear Production", onsite:{basic:120000, pro:400000}, online:{basic:80000, pro:280000}, duration:{basic:"1–6 months", pro:"1–2 years"}},
  "branding": {name:"Garment Branding", onsite:{basic:80000, pro:200000}, online:{basic:60000, pro:150000}, duration:{basic:"1–3 months", pro:"6–12 months"}},
  "consult": {name:"Consultancy Services", onsite:{basic:50000, pro:150000}, online:{basic:35000, pro:100000}, duration:{basic:"2–4 weeks", pro:"3–6 months"}}
};

// Format ₦
const N = new Intl.NumberFormat('en-NG', {style:'currency', currency:'NGN', maximumFractionDigits:0});
const formatN = v => N.format(v).replace('NGN', '₦').replace(/\s/g,'');

// Populate pricing cards (if placeholders exist)
document.querySelectorAll('[data-course-key]').forEach(card=>{
  const key = card.dataset.courseKey;
  const c = PRICING[key];
  if(!c) return;
  card.querySelector('.p-onsite-basic').textContent = formatN(c.onsite.basic);
  card.querySelector('.p-onsite-pro').textContent = formatN(c.onsite.pro);
  card.querySelector('.p-online-basic').textContent = formatN(c.online.basic);
  card.querySelector('.p-online-pro').textContent = formatN(c.online.pro);
  card.querySelector('.d-basic').textContent = c.duration.basic;
  card.querySelector('.d-pro').textContent = c.duration.pro;
  // Details button → open modal with dynamic content
  card.querySelector('.details')?.addEventListener('click',()=>{
    const modal = document.getElementById('pricingModal');
    modal.querySelector('.title').textContent = c.name + " – Pricing & Curriculum";
    modal.querySelector('.pbasic-onsite').textContent = formatN(c.onsite.basic);
    modal.querySelector('.ppro-onsite').textContent = formatN(c.onsite.pro);
    modal.querySelector('.pbasic-online').textContent = formatN(c.online.basic);
    modal.querySelector('.ppro-online').textContent = formatN(c.online.pro);
    modal.querySelector('.dbasic').textContent = c.duration.basic;
    modal.querySelector('.dpro').textContent = c.duration.pro;
    modal.querySelector('.goto-curriculum').setAttribute('href', 'curriculum.html#'+key);
    openModal('pricingModal');
  });
});

// Registration form validation
const regForm = document.getElementById('registrationForm');
const regMsg = document.getElementById('registrationMsg');
if(regForm){
  regForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    const data = Object.fromEntries(new FormData(regForm).entries());
    const required = ['name','phone','email','course','level','mode'];
    const missing = required.filter(k => !data[k] || !String(data[k]).trim());
    if(missing.length){
      regMsg.textContent = "Please fill all required fields.";
      regMsg.className = "error";
      return;
    }
    // Naive email and phone check
    if(!/.+@.+\..+/.test(data.email)){
      regMsg.textContent = "Enter a valid email address.";
      regMsg.className = "error"; return;
    }
    if(!/^[0-9+()\-\s]{8,}$/.test(data.phone)){
      regMsg.textContent = "Enter a valid phone number.";
      regMsg.className = "error"; return;
    }
    // Simulate processing + save to localStorage
    const submissions = JSON.parse(localStorage.getItem('registrations')||'[]');
    submissions.push({...data, ts: new Date().toISOString()});
    localStorage.setItem('registrations', JSON.stringify(submissions));
    regMsg.textContent = "Registration received! We'll contact you shortly.";
    regMsg.className = "success";
    regForm.reset();
  });
}

// Booking modal validation
const bookForm = document.getElementById('bookingForm');
const bookMsg = document.getElementById('bookingMsg');
if(bookForm){
  bookForm.addEventListener('submit',(e)=>{
    e.preventDefault();
    const data = Object.fromEntries(new FormData(bookForm).entries());
    const required = ['bname','bphone','bemail','btype','bdate','btime'];
    const missing = required.filter(k => !data[k] || !String(data[k]).trim());
    if(missing.length){
      bookMsg.textContent = "Please fill all required fields.";
      bookMsg.className = "error"; return;
    }
    // Save
    const bookings = JSON.parse(localStorage.getItem('bookings')||'[]');
    bookings.push({...data, ts:new Date().toISOString()});
    localStorage.setItem('bookings', JSON.stringify(bookings));
    bookMsg.textContent = "Consultation booked! Check your email for details.";
    bookMsg.className = "success";
    bookForm.reset();
  });
}

// Simple testimonials rotate (auto-advance)
const tslides = document.querySelectorAll('.tcard');
let tIndex = 0;
if(tslides.length){
  setInterval(()=>{
    tslides.forEach((t,i)=> t.style.opacity = (i===tIndex?1:.45));
    tIndex = (tIndex + 1) % tslides.length;
  }, 3000);
}

// Fake payment handlers (placeholders)
window.payWithPaystack = function(amountNGN, email){
  alert("Paystack payment placeholder: " + formatN(amountNGN) + " for " + email);
}
window.payWithFlutterwave = function(amountNGN, email){
  alert("Flutterwave payment placeholder: " + formatN(amountNGN) + " for " + email);
}

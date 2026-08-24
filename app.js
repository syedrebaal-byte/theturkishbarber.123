/* -------------------------------------------------------------
   P58 × THE TURKISH BARBER - SPATIAL CONTROLLER
   Newcastle upon Tyne (8 Ridley Pl, NE1 8JW)
-------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // 2. Parallax mouse effect
  initSceneParallax();

  // 3. Set default date
  const dateInput = document.getElementById('custDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
  }
});

// Products dataset matching reference UI and Barber shop
const products = [
  {
    title: "Backpack",
    brand: "Jack Wolfskin",
    tag: "NEW IN",
    type: "backpack"
  },
  {
    title: "Tactical Pack",
    brand: "Nike ACG System",
    tag: "LIMITED",
    type: "tactical"
  },
  {
    title: "The Turkish Shave",
    brand: "8 Ridley Pl Heritage",
    tag: "SIGNATURE",
    type: "barber"
  }
];

let currentProductIndex = 0;

function switchProduct(index) {
  currentProductIndex = index;
  const product = products[index];

  const titleEl = document.getElementById('productTitle');
  const brandEl = document.getElementById('productBrand');
  const bpObj = document.getElementById('backpackObject');
  const capsules = document.querySelectorAll('.thumb-capsule');

  if (titleEl && brandEl) {
    titleEl.textContent = product.title;
    brandEl.textContent = product.brand;
  }

  capsules.forEach((c, idx) => {
    if (idx === index) {
      c.classList.add('active');
    } else {
      c.classList.remove('active');
    }
  });

  if (bpObj) {
    if (index === 0) {
      bpObj.style.filter = "none";
      bpObj.style.transform = "scale(1)";
    } else if (index === 1) {
      bpObj.style.filter = "brightness(0.6) contrast(1.2)";
      bpObj.style.transform = "scale(1.05)";
    } else {
      bpObj.style.filter = "sepia(0.5) hue-rotate(-20deg)";
      bpObj.style.transform = "scale(1.1)";
    }
  }
}

function nextProduct() {
  currentProductIndex = (currentProductIndex + 1) % products.length;
  switchProduct(currentProductIndex);
}

function prevProduct() {
  currentProductIndex = (currentProductIndex - 1 + products.length) % products.length;
  switchProduct(currentProductIndex);
}

function selectSize(element, size) {
  document.querySelectorAll('.size-circle').forEach(s => s.classList.remove('active'));
  element.classList.add('active');
}

// Parallax Scene Tilt Effect
function initSceneParallax() {
  const panel = document.getElementById('spatialPanel');
  const container = document.getElementById('sceneContainer');

  if (container && panel) {
    container.addEventListener('mousemove', (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      const tiltX = (y / (rect.height / 2)) * -4;
      const tiltY = (x / (rect.width / 2)) * 4;

      panel.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-2px)`;
    });

    container.addEventListener('mouseleave', () => {
      panel.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)`;
    });
  }
}

// Modal System
function openPriceListModal() {
  openModal('priceModal');
}

function openShopInfoModal() {
  openModal('shopModal');
}

function openBookingModal() {
  openModal('bookingModal');
}

function openInfoModal(type) {
  if (type === 'about') {
    openShopInfoModal();
  } else {
    openPriceListModal();
  }
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
  }
}

function closeModalOnBackdrop(event, modalId) {
  if (event.target.id === modalId) {
    closeModal(modalId);
  }
}

// WhatsApp Booking Submit
function submitInstantBooking(event) {
  event.preventDefault();

  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const date = document.getElementById('custDate').value;
  const time = document.getElementById('custTime').value;
  const service = document.getElementById('custService').value;

  const msg = `*NEW BOOKING / ORDER - THE TURKISH BARBER*%0A%0A` +
              `👤 *Name:* ${encodeURIComponent(name)}%0A` +
              `📞 *Phone:* ${encodeURIComponent(phone)}%0A` +
              `📅 *Date:* ${encodeURIComponent(date)}%0A` +
              `⏰ *Time:* ${encodeURIComponent(time)}%0A` +
              `✂️ *Selected:* ${encodeURIComponent(service)}%0A%0A` +
              `📍 *Shop:* 8 Ridley Pl, Newcastle upon Tyne NE1 8JW`;

  const url = `https://wa.me/447367016742?text=${msg}`;
  window.open(url, '_blank');
  closeModal('bookingModal');
}

function triggerSearch() {
  openPriceListModal();
}

function toggleThemeExperience() {
  const logo = document.getElementById('brandLogoText');
  if (logo) {
    if (logo.textContent === 'P58') {
      logo.textContent = 'TB';
    } else {
      logo.textContent = 'P58';
    }
  }
}

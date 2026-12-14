import { Navbar, initNavbar } from './components/Navbar.js';
import { Hero } from './components/Hero.js';
import { UnitShowcase, initUnitShowcase } from './components/UnitShowcase.js';
import { AmenitiesSection } from './components/AmenitiesSection.js';
import { KprCalculator, initKprCalculator } from './components/KprCalculator.js';
import { VisitBooking, initVisitBooking } from './components/VisitBooking.js';
import { Footer } from './components/Footer.js';
import { initTheme } from './utils/theme.js';

const app = document.getElementById('app');

async function initApp() {
  try {
    const response = await fetch('./js/data/propertyData.json');
    if (!response.ok) {
      throw new Error(`Gagal memuat propertyData.json (HTTP ${response.status})`);
    }
    const data = await response.json();

    app.innerHTML = `
      ${Navbar(data.brand)}
      <main>
        ${Hero(data.brand)}
        ${UnitShowcase(data.units)}
        ${AmenitiesSection(data.amenities)}
        ${KprCalculator(data.units, data.brand.whatsapp)}
        ${VisitBooking(data.brand, data.units)}
      </main>
      ${Footer(data.brand)}
    `;

    if (window.lucide) {
      lucide.createIcons();
    }

    initTheme();
    initNavbar();
    const setCalculatorPrice = initKprCalculator(data.brand.whatsapp);
    initUnitShowcase(data.units, (selectedUnit) => {
      setCalculatorPrice(selectedUnit.price);
    });
    initVisitBooking(data.brand.whatsapp);

    const revealElements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, idx) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('active'), idx * 60);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    revealElements.forEach(el => observer.observe(el));
  } catch (error) {
    console.error(error);
    app.innerHTML = `
      <div class="min-h-screen flex items-center justify-center p-6">
        <div class="max-w-md w-full bg-white dark:bg-obsidianCard border border-red-300 dark:border-red-800 rounded-2xl p-6 text-sm text-stone-700 dark:text-stone-300 shadow-lg">
          <p class="font-bold text-red-600 dark:text-red-400 mb-2">Gagal Memuat Halaman Properti</p>
          <p class="text-xs text-stone-500 dark:text-stone-400 mb-3">${error.message}</p>
          <p class="text-xs">Pastikan halaman dijalankan melalui <strong>Live Server</strong> dan seluruh file di folder <code>js/</code> sudah tersimpan.</p>
        </div>
      </div>
    `;
  }
}

initApp();
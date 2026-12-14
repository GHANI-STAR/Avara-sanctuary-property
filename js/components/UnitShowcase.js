import { getFloorplanSvg } from '../utils/floorplanSvg.js';

export function UnitShowcase(units) {
  const tabButtons = units.map((unit, idx) => `
    <button
      type="button"
      data-unit-id="${unit.id}"
      class="unit-tab-btn px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition ${
        idx === 0
          ? 'bg-timber dark:bg-bronze-500 text-white shadow-xs'
          : 'text-stone-600 dark:text-stone-400 hover:text-timber dark:hover:text-white'
      }">
      ${unit.tabLabel}
    </button>
  `).join('');

  return `
    <section id="tipe-unit" class="py-20 sm:py-28">
      <div class="max-w-7xl mx-auto px-5 sm:px-8">
        <!-- Header & Unit Tabs -->
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 reveal">
          <div>
            <span class="text-xs font-semibold uppercase tracking-[0.22em] text-bronze-600 dark:text-bronze-400">Pilihan Tipe Hunian</span>
            <h2 class="font-serif text-3xl sm:text-5xl font-bold text-timber dark:text-stone-100 mt-2">
              Koleksi Vila &amp; Denah Lantai
            </h2>
          </div>

          <div class="inline-flex flex-wrap p-1.5 rounded-full bg-limestone dark:bg-obsidianCard border border-stone-200 dark:border-stone-800 self-start lg:self-auto">
            ${tabButtons}
          </div>
        </div>

        <!-- Active Unit Content Container -->
        <div id="unit-panel-container" class="reveal"></div>
      </div>
    </section>
  `;
}

export function initUnitShowcase(units, onSelectForKpr) {
  const container = document.getElementById('unit-panel-container');
  const tabBtns = document.querySelectorAll('.unit-tab-btn');

  let activeUnitId = units[0].id;
  let activeViewMode = 'exterior'; // 'exterior' | 'interior' | 'floorplan'

  function renderActiveUnit() {
    const unit = units.find(u => u.id === activeUnitId) || units[0];

    let visualContent = '';
    if (activeViewMode === 'floorplan') {
      visualContent = `
        <div class="w-full h-full min-h-[340px] sm:min-h-[420px] bg-alabaster dark:bg-obsidian p-6 sm:p-8 flex flex-col justify-between text-timber dark:text-stone-200">
          <div class="flex items-center justify-between border-b border-stone-200 dark:border-stone-800 pb-3">
            <span class="text-xs font-mono uppercase tracking-widest text-bronze-600 dark:text-bronze-400">Architectural Layout Blueprint</span>
            <span class="text-xs font-semibold">LT ${unit.landArea} / LB ${unit.buildingArea}</span>
          </div>
          <div class="my-auto py-4">
            ${getFloorplanSvg(unit.id)}
          </div>
          <p class="text-[11px] text-stone-400 text-center">Skala ilustratif arsitektural — ukuran presisi tercantum pada brosur teknis.</p>
        </div>
      `;
    } else {
      const imgUrl = activeViewMode === 'interior' ? unit.interiorImage : unit.exteriorImage;
      visualContent = `
        <img
          src="${imgUrl}"
          alt="${unit.name} (${activeViewMode})"
          class="w-full h-full min-h-[340px] sm:min-h-[420px] object-cover"
        />
      `;
    }

    const featuresHtml = unit.features.map(f => `
      <li class="flex items-start gap-2.5 text-sm text-stone-600 dark:text-stone-300">
        <i data-lucide="check-circle-2" class="w-4 h-4 text-olive-600 dark:text-bronze-400 shrink-0 mt-1"></i>
        <span>${f}</span>
      </li>
    `).join('');

    container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white dark:bg-obsidianCard rounded-3xl border border-stone-200/90 dark:border-stone-800 p-5 sm:p-8 shadow-sm animate-panel">
        <!-- Left: Visual Switcher (Exterior / Interior / Floorplan) -->
        <div class="lg:col-span-7 flex flex-col justify-between">
          <div class="relative rounded-2xl overflow-hidden border border-stone-200 dark:border-stone-800 bg-limestone dark:bg-obsidian">
            ${visualContent}
          </div>

          <!-- View Switcher Pills -->
          <div class="flex flex-wrap items-center justify-between gap-3 mt-4">
            <div class="inline-flex p-1 rounded-xl bg-limestone dark:bg-obsidian border border-stone-200 dark:border-stone-800 text-xs font-semibold">
              <button type="button" data-view="exterior"
                      class="view-mode-btn px-3.5 py-2 rounded-lg transition ${activeViewMode === 'exterior' ? 'bg-white dark:bg-obsidianCard text-timber dark:text-white shadow-xs' : 'text-stone-500 hover:text-timber dark:hover:text-stone-200'}">
                Fasad Eksterior
              </button>
              <button type="button" data-view="interior"
                      class="view-mode-btn px-3.5 py-2 rounded-lg transition ${activeViewMode === 'interior' ? 'bg-white dark:bg-obsidianCard text-timber dark:text-white shadow-xs' : 'text-stone-500 hover:text-timber dark:hover:text-stone-200'}">
                Ruang Interior
              </button>
              <button type="button" data-view="floorplan"
                      class="view-mode-btn px-3.5 py-2 rounded-lg transition flex items-center gap-1.5 ${activeViewMode === 'floorplan' ? 'bg-bronze-600 text-white shadow-xs' : 'text-stone-500 hover:text-timber dark:hover:text-stone-200'}">
                <i data-lucide="layout-template" class="w-3.5 h-3.5"></i>
                Denah Lantai
              </button>
            </div>

            <span class="text-xs font-mono text-stone-400">Unit ID: ${unit.id.toUpperCase()}</span>
          </div>
        </div>

        <!-- Right: Unit Details & Specs -->
        <div class="lg:col-span-5 flex flex-col justify-between">
          <div>
            <span class="inline-block px-3 py-1 rounded-full bg-bronze-50 dark:bg-bronze-700/25 text-bronze-700 dark:text-bronze-400 text-xs font-semibold">
              ${unit.category}
            </span>

            <h3 class="font-serif text-3xl sm:text-4xl font-bold text-timber dark:text-stone-100 mt-3">
              ${unit.name}
            </h3>
            <p class="font-serif text-2xl font-bold text-bronze-600 dark:text-bronze-400 mt-1">
              ${unit.priceFormatted}
            </p>

            <p class="text-sm text-stone-600 dark:text-stone-300 leading-relaxed mt-4">
              ${unit.description}
            </p>

            <!-- Specs Grid -->
            <div class="grid grid-cols-2 gap-3 my-6 p-4 rounded-2xl bg-alabaster dark:bg-obsidian border border-stone-200/80 dark:border-stone-800 text-xs">
              <div>
                <span class="text-stone-400 block">Luas Tanah / Bangunan</span>
                <span class="font-bold text-timber dark:text-stone-100 mt-0.5 block">${unit.landArea} / ${unit.buildingArea}</span>
              </div>
              <div>
                <span class="text-stone-400 block">Kamar Tidur</span>
                <span class="font-bold text-timber dark:text-stone-100 mt-0.5 block">${unit.bedrooms}</span>
              </div>
              <div>
                <span class="text-stone-400 block">Kamar Mandi</span>
                <span class="font-bold text-timber dark:text-stone-100 mt-0.5 block">${unit.bathrooms}</span>
              </div>
              <div>
                <span class="text-stone-400 block">Kapasitas Parkir</span>
                <span class="font-bold text-timber dark:text-stone-100 mt-0.5 block">${unit.carport}</span>
              </div>
            </div>

            <ul class="space-y-2 mb-6">
              ${featuresHtml}
            </ul>
          </div>

          <div class="flex flex-col sm:flex-row gap-3 pt-4 border-t border-stone-200 dark:border-stone-800">
            <button
              type="button"
              id="btn-simulate-unit-kpr"
              class="flex-1 py-3 px-4 rounded-xl bg-timber dark:bg-bronze-500 hover:bg-bronze-600 dark:hover:bg-bronze-400 text-white text-xs font-semibold uppercase tracking-wider transition flex items-center justify-center gap-2">
              <i data-lucide="calculator" class="w-4 h-4"></i>
              Simulasikan KPR
            </button>
            <a href="#survei"
               class="py-3 px-4 rounded-xl bg-limestone dark:bg-obsidian hover:bg-stone-200 dark:hover:bg-stone-800 text-timber dark:text-stone-100 text-xs font-semibold uppercase tracking-wider transition text-center">
              Survei Unit
            </a>
          </div>
        </div>
      </div>
    `;

    if (window.lucide) lucide.createIcons();

    document.querySelectorAll('.view-mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeViewMode = btn.getAttribute('data-view');
        renderActiveUnit();
      });
    });

    const simBtn = document.getElementById('btn-simulate-unit-kpr');
    if (simBtn) {
      simBtn.addEventListener('click', () => {
        onSelectForKpr(unit);
      });
    }
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => {
        b.classList.remove('bg-timber', 'dark:bg-bronze-500', 'text-white', 'shadow-xs');
        b.classList.add('text-stone-600', 'dark:text-stone-400');
      });
      btn.classList.add('bg-timber', 'dark:bg-bronze-500', 'text-white', 'shadow-xs');
      btn.classList.remove('text-stone-600', 'dark:text-stone-400');

      activeUnitId = btn.getAttribute('data-unit-id');
      activeViewMode = 'exterior';
      renderActiveUnit();
    });
  });

  renderActiveUnit();
}
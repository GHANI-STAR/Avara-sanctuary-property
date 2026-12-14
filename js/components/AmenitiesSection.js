export function AmenitiesSection(amenities) {
  const cards = amenities.map(item => `
    <div class="bg-white dark:bg-obsidianCard rounded-3xl border border-stone-200/90 dark:border-stone-800 p-6 sm:p-7 hover:border-bronze-500/50 transition reveal">
      <div class="w-11 h-11 rounded-2xl bg-bronze-50 dark:bg-bronze-700/25 text-bronze-600 dark:text-bronze-400 flex items-center justify-center mb-5">
        <i data-lucide="${item.icon}" class="w-5 h-5"></i>
      </div>
      <h3 class="font-serif text-xl font-bold text-timber dark:text-stone-100">${item.title}</h3>
      <p class="text-sm text-stone-600 dark:text-stone-400 leading-relaxed mt-2">${item.desc}</p>
    </div>
  `).join('');

  return `
    <section id="fasilitas" class="py-20 sm:py-28 bg-limestone/60 dark:bg-obsidianCard/40 border-y border-stone-200/80 dark:border-stone-800/80">
      <div class="max-w-7xl mx-auto px-5 sm:px-8">
        <div class="max-w-2xl mb-12 reveal">
          <span class="text-xs font-semibold uppercase tracking-[0.22em] text-bronze-600 dark:text-bronze-400">Ekosistem Kawasan</span>
          <h2 class="font-serif text-3xl sm:text-5xl font-bold text-timber dark:text-stone-100 mt-2">
            Fasilitas Privat &amp; Infrastruktur
          </h2>
          <p class="text-sm sm:text-base text-stone-600 dark:text-stone-400 mt-3">
            Setiap detail lingkungan dirancang untuk menjaga privasi penghuni, estetika visual tanpa kabel melintang, serta nilai apresiasi properti.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          ${cards}
        </div>
      </div>
    </section>
  `;
}
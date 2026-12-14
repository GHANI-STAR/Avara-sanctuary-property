export function Hero(brand) {
  const highlightCards = brand.highlights.map(item => `
    <div class="px-5 py-4">
      <span class="text-[10px] font-mono uppercase tracking-[0.2em] text-stone-400 block">${item.label}</span>
      <span class="font-serif text-lg sm:text-xl font-bold text-timber dark:text-stone-100 mt-0.5 block">${item.value}</span>
    </div>
  `).join('');

  return `
    <section id="beranda" class="pt-28 pb-16 sm:pt-32 sm:pb-24 border-b border-stone-200/80 dark:border-stone-800/80">
      <div class="max-w-7xl mx-auto px-5 sm:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <!-- Left Editorial Copy -->
          <div class="lg:col-span-6 reveal">
            <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-limestone dark:bg-obsidianCard border border-stone-200 dark:border-stone-800 text-[11px] font-semibold uppercase tracking-[0.18em] text-bronze-700 dark:text-bronze-400 mb-5">
              <i data-lucide="map-pin" class="w-3.5 h-3.5"></i>
              ${brand.location}
            </div>

            <h1 class="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-timber dark:text-stone-100 tracking-tight leading-[1.1] mb-5">
              Ketenangan Arsitektur <span class="italic font-normal text-bronze-600 dark:text-bronze-400">Tropis Modern</span> di Kaki Merapi
            </h1>

            <p class="text-sm sm:text-base text-stone-600 dark:text-stone-300 leading-relaxed max-w-xl mb-8">
              Koleksi terbatas 24 unit vila dan hunian privat yang memadukan material batu alam, kayu solid, dan tata ruang lapang untuk kenyamanan tinggal maupun investasi jangka panjang.
            </p>

            <div class="flex flex-wrap items-center gap-3.5 mb-10">
              <a href="#tipe-unit"
                 class="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-timber dark:bg-bronze-500 hover:bg-bronze-600 dark:hover:bg-bronze-400 text-white text-xs font-semibold uppercase tracking-wider transition shadow-md">
                <span>Lihat Tipe &amp; Denah</span>
                <i data-lucide="arrow-down-right" class="w-4 h-4"></i>
              </a>
              <a href="#simulasi-kpr"
                 class="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white dark:bg-obsidianCard hover:bg-limestone dark:hover:bg-stone-800 text-timber dark:text-stone-100 border border-stone-300 dark:border-stone-700 text-xs font-semibold uppercase tracking-wider transition">
                <i data-lucide="calculator" class="w-4 h-4 text-bronze-600 dark:text-bronze-400"></i>
                <span>Hitung Simulasi KPR</span>
              </a>
            </div>

            <!-- Key Metrics Strip -->
            <div class="grid grid-cols-3 divide-x divide-stone-200 dark:divide-stone-800 bg-white dark:bg-obsidianCard rounded-2xl border border-stone-200/90 dark:border-stone-800 shadow-xs">
              ${highlightCards}
            </div>
          </div>

          <!-- Right Architectural Showcase Photo -->
          <div class="lg:col-span-6 reveal">
            <div class="relative rounded-3xl overflow-hidden bg-limestone dark:bg-obsidianCard border border-stone-200 dark:border-stone-800 shadow-2xl aspect-[4/3]">
              <img
                src="${brand.heroImage}"
                onerror="this.src='https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'"
                alt="${brand.name} Architecture"
                class="w-full h-full object-cover hover:scale-105 transition duration-1000"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>

              <div class="absolute bottom-5 inset-x-5 flex items-center justify-between gap-4 bg-white/90 dark:bg-obsidian/90 backdrop-blur-md p-4 rounded-2xl border border-white/40 dark:border-stone-700">
                <div>
                  <span class="text-[10px] font-mono uppercase tracking-widest text-bronze-600 dark:text-bronze-400">Cluster Terbatas • Tahap 02</span>
                  <p class="font-serif text-base sm:text-lg font-bold text-timber dark:text-stone-100">Serah Terima Unit Siap Huni Q3 2027</p>
                </div>
                <a href="#survei" class="w-10 h-10 rounded-full bg-timber dark:bg-bronze-500 text-white flex items-center justify-center shrink-0 hover:scale-105 transition" aria-label="Jadwalkan Survei">
                  <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
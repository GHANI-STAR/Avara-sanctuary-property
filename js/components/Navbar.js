export function Navbar(brand) {
  return `
    <header id="navbar" class="fixed top-0 inset-x-0 z-40 transition-all duration-300 py-5">
      <div class="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        <a href="#beranda" class="flex items-center gap-3 group">
          <div class="w-9 h-9 rounded-xl bg-timber dark:bg-bronze-500 text-alabaster dark:text-white flex items-center justify-center font-serif text-xl font-bold group-hover:bg-bronze-600 transition">
            A
          </div>
          <div>
            <span class="font-serif text-xl font-bold tracking-tight text-timber dark:text-stone-100 block leading-none">
              ${brand.name}
            </span>
            <span class="text-[10px] uppercase tracking-[0.22em] text-stone-500 dark:text-stone-400 font-medium">
              Private Villas &amp; Residence
            </span>
          </div>
        </a>

        <nav class="hidden lg:flex items-center gap-7 text-xs font-semibold uppercase tracking-[0.15em] text-stone-600 dark:text-stone-300">
          <a href="#beranda" class="hover:text-bronze-600 dark:hover:text-bronze-400 transition">Beranda</a>
          <a href="#tipe-unit" class="hover:text-bronze-600 dark:hover:text-bronze-400 transition">Tipe Unit &amp; Denah</a>
          <a href="#fasilitas" class="hover:text-bronze-600 dark:hover:text-bronze-400 transition">Fasilitas</a>
          <a href="#simulasi-kpr" class="hover:text-bronze-600 dark:hover:text-bronze-400 transition">Simulasi KPR</a>
        </nav>

        <!-- Desktop Actions -->
        <div class="hidden md:flex items-center gap-3">
          <button
            type="button"
            aria-label="Ubah Tema Terang atau Gelap"
            class="theme-toggle-btn p-2.5 rounded-full bg-white dark:bg-obsidianCard border border-stone-200 dark:border-stone-700 text-timber dark:text-amber-300 hover:border-bronze-500 transition shadow-xs">
            <i data-lucide="moon" class="w-4 h-4 block dark:hidden"></i>
            <i data-lucide="sun" class="w-4 h-4 hidden dark:block"></i>
          </button>

          <a href="#survei"
             class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-timber dark:bg-bronze-500 hover:bg-bronze-600 dark:hover:bg-bronze-400 text-white text-xs font-semibold tracking-wider uppercase transition shadow-sm">
            <i data-lucide="calendar-check" class="w-4 h-4"></i>
            Jadwal Survei
          </a>
        </div>

        <!-- Mobile Actions -->
        <div class="flex md:hidden items-center gap-2">
          <button
            type="button"
            aria-label="Ubah Tema"
            class="theme-toggle-btn p-2 rounded-xl bg-white dark:bg-obsidianCard border border-stone-300 dark:border-stone-700 text-timber dark:text-amber-300 transition">
            <i data-lucide="moon" class="w-5 h-5 block dark:hidden"></i>
            <i data-lucide="sun" class="w-5 h-5 hidden dark:block"></i>
          </button>

          <button id="mobile-menu-btn" aria-label="Menu" class="p-2 rounded-xl border border-stone-300 dark:border-stone-700 text-timber dark:text-stone-100 hover:bg-limestone dark:hover:bg-obsidianCard transition">
            <i data-lucide="menu" class="w-5 h-5"></i>
          </button>
        </div>
      </div>

      <!-- Mobile Drawer -->
      <div id="mobile-menu" class="hidden md:hidden bg-alabaster/95 dark:bg-obsidian/95 backdrop-blur-xl border-b border-stone-200 dark:border-stone-800 px-6 py-5 mt-3">
        <nav class="flex flex-col space-y-3 text-xs font-semibold uppercase tracking-widest text-stone-700 dark:text-stone-300">
          <a href="#beranda" class="mobile-nav-link py-1.5 hover:text-bronze-600">Beranda</a>
          <a href="#tipe-unit" class="mobile-nav-link py-1.5 hover:text-bronze-600">Tipe Unit &amp; Denah</a>
          <a href="#fasilitas" class="mobile-nav-link py-1.5 hover:text-bronze-600">Fasilitas Kawasan</a>
          <a href="#simulasi-kpr" class="mobile-nav-link py-1.5 hover:text-bronze-600">Simulasi KPR</a>
          <a href="#survei" class="mobile-nav-link py-1.5 text-bronze-600 dark:text-bronze-400">Jadwal Survei Lokasi</a>
        </nav>
      </div>
    </header>
  `;
}

export function initNavbar() {
  const navbar = document.getElementById('navbar');
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');

  const scrolledClasses = [
    'bg-alabaster/90',
    'dark:bg-obsidian/90',
    'backdrop-blur-md',
    'border-b',
    'border-stone-200/80',
    'dark:border-stone-800',
    'py-3.5',
    'shadow-sm'
  ];

  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar.classList.add(...scrolledClasses);
      navbar.classList.remove('py-5');
    } else {
      navbar.classList.remove(...scrolledClasses);
      navbar.classList.add('py-5');
    }
  });

  btn.addEventListener('click', () => menu.classList.toggle('hidden'));
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => menu.classList.add('hidden'));
  });
}
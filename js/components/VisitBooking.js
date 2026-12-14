export function VisitBooking(brand, units) {
  const unitOptions = units
    .map(u => `<option value="${u.tabLabel} — ${u.name}">${u.tabLabel} — ${u.name}</option>`)
    .join('');

  return `
    <section id="survei" class="py-20 sm:py-28 bg-limestone/60 dark:bg-obsidianCard/40 border-t border-stone-200/80 dark:border-stone-800/80">
      <div class="max-w-7xl mx-auto px-5 sm:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center reveal">
          <!-- Left Info -->
          <div class="lg:col-span-5">
            <span class="text-xs font-semibold uppercase tracking-[0.22em] text-bronze-600 dark:text-bronze-400">Private Site Visit</span>
            <h2 class="font-serif text-3xl sm:text-5xl font-bold text-timber dark:text-stone-100 mt-2">
              Jadwalkan Kunjungan Show Unit
            </h2>
            <p class="text-sm sm:text-base text-stone-600 dark:text-stone-300 leading-relaxed mt-4">
              Rasakan langsung kualitas pencahayaan alami, material bangunan, dan suasana lingkungan Avara Sanctuary didampingi konsultan properti kami.
            </p>

            <div class="mt-8 space-y-4 text-xs">
              <div class="flex items-start gap-3.5">
                <div class="w-9 h-9 rounded-xl bg-white dark:bg-obsidianCard border border-stone-200 dark:border-stone-800 flex items-center justify-center shrink-0 text-bronze-600 dark:text-bronze-400">
                  <i data-lucide="map-pin" class="w-4 h-4"></i>
                </div>
                <div>
                  <span class="font-bold text-timber dark:text-stone-100 block text-sm">Marketing Gallery</span>
                  <span class="text-stone-500 dark:text-stone-400">${brand.location}</span>
                </div>
              </div>

              <div class="flex items-start gap-3.5">
                <div class="w-9 h-9 rounded-xl bg-white dark:bg-obsidianCard border border-stone-200 dark:border-stone-800 flex items-center justify-center shrink-0 text-bronze-600 dark:text-bronze-400">
                  <i data-lucide="clock" class="w-4 h-4"></i>
                </div>
                <div>
                  <span class="font-bold text-timber dark:text-stone-100 block text-sm">Jam Operasional Show Unit</span>
                  <span class="text-stone-500 dark:text-stone-400">Setiap Hari • Pukul 09.00 – 17.00 WIB</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Booking Form -->
          <div class="lg:col-span-7 bg-white dark:bg-obsidianCard rounded-3xl border border-stone-200/90 dark:border-stone-800 p-6 sm:p-9 shadow-sm">
            <form id="visit-booking-form" class="space-y-4">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1.5">Nama Lengkap</label>
                  <input type="text" id="visit-name" required placeholder="Contoh: Hendra Wijaya"
                         class="w-full px-4 py-3 rounded-xl bg-alabaster dark:bg-obsidian border border-stone-300 dark:border-stone-700 text-sm text-timber dark:text-stone-100 focus:outline-none focus:border-bronze-500" />
                </div>
                <div>
                  <label class="block text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1.5">Nomor WhatsApp</label>
                  <input type="tel" id="visit-phone" required placeholder="0812xxxxxxxx"
                         class="w-full px-4 py-3 rounded-xl bg-alabaster dark:bg-obsidian border border-stone-300 dark:border-stone-700 text-sm text-timber dark:text-stone-100 focus:outline-none focus:border-bronze-500" />
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1.5">Tipe Unit Diminati</label>
                  <select id="visit-unit"
                          class="w-full px-4 py-3 rounded-xl bg-alabaster dark:bg-obsidian border border-stone-300 dark:border-stone-700 text-sm text-timber dark:text-stone-100 focus:outline-none focus:border-bronze-500">
                    ${unitOptions}
                  </select>
                </div>
                <div>
                  <label class="block text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1.5">Tanggal Rencana Survei</label>
                  <input type="date" id="visit-date" required
                         class="w-full px-4 py-3 rounded-xl bg-alabaster dark:bg-obsidian border border-stone-300 dark:border-stone-700 text-sm text-timber dark:text-stone-100 focus:outline-none focus:border-bronze-500" />
                </div>
              </div>

              <button type="submit"
                      class="w-full py-3.5 px-6 rounded-xl bg-timber dark:bg-bronze-500 hover:bg-bronze-600 dark:hover:bg-bronze-400 text-white text-xs font-semibold uppercase tracking-wider transition flex items-center justify-center gap-2 shadow-sm">
                <i data-lucide="calendar-check" class="w-4 h-4"></i>
                Konfirmasi Jadwal Survei via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initVisitBooking(whatsappNumber) {
  const form = document.getElementById('visit-booking-form');
  const dateInput = document.getElementById('visit-date');

  // Set default tanggal besok
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  dateInput.value = tomorrow.toISOString().split('T')[0];

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('visit-name').value.trim();
    const phone = document.getElementById('visit-phone').value.trim();
    const unit = document.getElementById('visit-unit').value;
    const date = dateInput.value;

    const text = encodeURIComponent(
      `Halo Marketing Avara Sanctuary, saya ingin menjadwalkan Private Site Visit:\n- Nama: ${name}\n- No. WA: ${phone}\n- Minat Unit: ${unit}\n- Tanggal Kunjungan: ${date}`
    );
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank', 'noopener');
  });
}
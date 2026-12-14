export function KprCalculator(units, whatsappNumber) {
  const unitOptions = units
    .map(u => `<option value="${u.price}">${u.tabLabel} — ${u.name} (${u.priceFormatted})</option>`)
    .join('');

  return `
    <section id="simulasi-kpr" class="py-20 sm:py-28">
      <div class="max-w-7xl mx-auto px-5 sm:px-8">
        <div class="max-w-2xl mb-12 reveal">
          <span class="text-xs font-semibold uppercase tracking-[0.22em] text-bronze-600 dark:text-bronze-400">Perencanaan Pembiayaan</span>
          <h2 class="font-serif text-3xl sm:text-5xl font-bold text-timber dark:text-stone-100 mt-2">
            Simulasi Cicilan KPR
          </h2>
          <p class="text-sm sm:text-base text-stone-600 dark:text-stone-400 mt-3">
            Sesuaikan persentase uang muka (DP), jangka waktu kredit, dan estimasi suku bunga tahunan untuk menghitung angsuran bulanan Anda.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch reveal">
          <!-- Left: Controls -->
          <div class="lg:col-span-7 bg-white dark:bg-obsidianCard rounded-3xl border border-stone-200/90 dark:border-stone-800 p-6 sm:p-8 space-y-6">
            <!-- Preset Tipe Unit -->
            <div>
              <label for="kpr-unit-preset" class="block text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-2">
                Pilih Tipe Properti
              </label>
              <select id="kpr-unit-preset"
                      class="w-full px-4 py-3 rounded-xl bg-alabaster dark:bg-obsidian border border-stone-300 dark:border-stone-700 text-sm font-semibold text-timber dark:text-stone-100 focus:outline-none focus:border-bronze-500">
                ${unitOptions}
              </select>
            </div>

            <!-- Slider Harga Properti -->
            <div>
              <div class="flex items-center justify-between text-xs mb-2">
                <span class="font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">Harga Properti</span>
                <span id="kpr-price-label" class="font-bold text-sm text-timber dark:text-stone-100">Rp 1.450.000.000</span>
              </div>
              <input type="range" id="kpr-price-slider" min="1000000000" max="4000000000" step="50000000" value="1450000000" class="kpr-slider" />
            </div>

            <!-- Slider Uang Muka (DP) -->
            <div>
              <div class="flex items-center justify-between text-xs mb-2">
                <span class="font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">Uang Muka / DP (<span id="kpr-dp-percent-label">20%</span>)</span>
                <span id="kpr-dp-amount-label" class="font-bold text-sm text-bronze-600 dark:text-bronze-400">Rp 290.000.000</span>
              </div>
              <input type="range" id="kpr-dp-slider" min="10" max="50" step="5" value="20" class="kpr-slider" />
            </div>

            <!-- Tenor Buttons -->
            <div>
              <span class="block text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-2.5">
                Jangka Waktu Kredit (Tenor)
              </span>
              <div class="grid grid-cols-5 gap-2" id="kpr-tenor-group">
                <button type="button" data-tenor="5" class="tenor-btn py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 text-xs font-semibold text-stone-600 dark:text-stone-300 hover:border-bronze-500 transition">5 Thn</button>
                <button type="button" data-tenor="10" class="tenor-btn py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 text-xs font-semibold text-stone-600 dark:text-stone-300 hover:border-bronze-500 transition">10 Thn</button>
                <button type="button" data-tenor="15" class="tenor-btn py-2.5 rounded-xl bg-timber dark:bg-bronze-500 text-white border border-timber dark:border-bronze-500 text-xs font-semibold transition">15 Thn</button>
                <button type="button" data-tenor="20" class="tenor-btn py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 text-xs font-semibold text-stone-600 dark:text-stone-300 hover:border-bronze-500 transition">20 Thn</button>
                <button type="button" data-tenor="25" class="tenor-btn py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 text-xs font-semibold text-stone-600 dark:text-stone-300 hover:border-bronze-500 transition">25 Thn</button>
              </div>
            </div>

            <!-- Slider Suku Bunga -->
            <div>
              <div class="flex items-center justify-between text-xs mb-2">
                <span class="font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">Estimasi Suku Bunga / Tahun</span>
                <span id="kpr-rate-label" class="font-bold text-sm text-timber dark:text-stone-100">6.5% p.a.</span>
              </div>
              <input type="range" id="kpr-rate-slider" min="4.5" max="11" step="0.25" value="6.5" class="kpr-slider" />
            </div>
          </div>

          <!-- Right: Result Summary Card -->
          <div class="lg:col-span-5 bg-timber dark:bg-obsidianCard text-alabaster rounded-3xl border border-stone-800 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span class="text-[11px] font-mono uppercase tracking-[0.2em] text-bronze-400">Estimasi Angsuran Bulanan</span>
              <p id="kpr-monthly-result" class="font-serif text-3xl sm:text-4xl font-bold text-white mt-2">
                Rp 10.104.844 <span class="text-sm font-sans font-normal text-stone-400">/ bulan</span>
              </p>

              <!-- Proportion Bar -->
              <div class="mt-6">
                <div class="w-full h-2.5 rounded-full bg-stone-800 overflow-hidden flex">
                  <div id="kpr-principal-bar" class="bg-bronze-500 h-full transition-all duration-300" style="width: 63%"></div>
                  <div id="kpr-interest-bar" class="bg-olive-600 h-full transition-all duration-300" style="width: 37%"></div>
                </div>
                <div class="flex items-center justify-between text-[11px] text-stone-400 mt-2">
                  <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-bronze-500"></span>Pokok Pinjaman</span>
                  <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-olive-600"></span>Estimasi Total Bunga</span>
                </div>
              </div>

              <!-- Breakdown Table -->
              <div class="mt-6 pt-5 border-t border-stone-800 space-y-3 text-xs">
                <div class="flex items-center justify-between">
                  <span class="text-stone-400">Plafon Pinjaman KPR</span>
                  <span id="kpr-loan-amount" class="font-semibold text-white">Rp 1.160.000.000</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-stone-400">Uang Muka (DP)</span>
                  <span id="kpr-dp-summary" class="font-semibold text-white">Rp 290.000.000</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-stone-400">Total Estimasi Bunga</span>
                  <span id="kpr-total-interest" class="font-semibold text-bronze-400">Rp 658.871.920</span>
                </div>
              </div>
            </div>

            <div class="mt-8 pt-5 border-t border-stone-800">
              <a id="kpr-wa-link"
                 href="https://wa.me/${whatsappNumber}"
                 target="_blank"
                 rel="noopener"
                 class="w-full py-3.5 px-5 rounded-xl bg-bronze-500 hover:bg-bronze-400 text-white text-xs font-semibold uppercase tracking-wider transition flex items-center justify-center gap-2">
                <i data-lucide="send" class="w-4 h-4"></i>
                Konsultasi Skema KPR via WhatsApp
              </a>
              <p class="text-[11px] text-stone-400 mt-2.5 text-center">
                *Perhitungan bersifat simulasi anuitas standar bank rekanan.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initKprCalculator(whatsappNumber) {
  const presetSelect = document.getElementById('kpr-unit-preset');
  const priceSlider = document.getElementById('kpr-price-slider');
  const dpSlider = document.getElementById('kpr-dp-slider');
  const rateSlider = document.getElementById('kpr-rate-slider');
  const tenorBtns = document.querySelectorAll('.tenor-btn');

  let state = {
    price: 1450000000,
    dpPercent: 20,
    tenorYears: 15,
    annualRate: 6.5
  };

  const formatRupiah = (num) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(Math.round(num));

  function calculate() {
    const dpAmount = (state.price * state.dpPercent) / 100;
    const principal = state.price - dpAmount;
    const monthlyRate = state.annualRate / 100 / 12;
    const totalMonths = state.tenorYears * 12;

    let monthlyPayment = 0;
    if (monthlyRate === 0) {
      monthlyPayment = principal / totalMonths;
    } else {
      const factor = Math.pow(1 + monthlyRate, totalMonths);
      monthlyPayment = (principal * (monthlyRate * factor)) / (factor - 1);
    }

    const totalPayment = monthlyPayment * totalMonths;
    const totalInterest = Math.max(0, totalPayment - principal);
    const principalRatio = totalPayment > 0 ? Math.round((principal / totalPayment) * 100) : 100;
    const interestRatio = 100 - principalRatio;

    document.getElementById('kpr-price-label').textContent = formatRupiah(state.price);
    document.getElementById('kpr-dp-percent-label').textContent = `${state.dpPercent}%`;
    document.getElementById('kpr-dp-amount-label').textContent = formatRupiah(dpAmount);
    document.getElementById('kpr-rate-label').textContent = `${state.annualRate}% p.a.`;

    document.getElementById('kpr-monthly-result').innerHTML =
      `${formatRupiah(monthlyPayment)} <span class="text-sm font-sans font-normal text-stone-400">/ bulan</span>`;
    document.getElementById('kpr-loan-amount').textContent = formatRupiah(principal);
    document.getElementById('kpr-dp-summary').textContent = formatRupiah(dpAmount);
    document.getElementById('kpr-total-interest').textContent = formatRupiah(totalInterest);

    document.getElementById('kpr-principal-bar').style.width = `${principalRatio}%`;
    document.getElementById('kpr-interest-bar').style.width = `${interestRatio}%`;

    const msg = encodeURIComponent(
      `Halo Marketing Avara Sanctuary, saya tertarik konsultasi KPR dengan simulasi:\n- Harga Unit: ${formatRupiah(state.price)}\n- DP (${state.dpPercent}%): ${formatRupiah(dpAmount)}\n- Tenor: ${state.tenorYears} Tahun\n- Estimasi Angsuran: ${formatRupiah(monthlyPayment)}/bulan`
    );
    document.getElementById('kpr-wa-link').href = `https://wa.me/${whatsappNumber}?text=${msg}`;
  }

  presetSelect.addEventListener('change', e => {
    state.price = Number(e.target.value);
    priceSlider.value = state.price;
    calculate();
  });

  priceSlider.addEventListener('input', e => {
    state.price = Number(e.target.value);
    calculate();
  });

  dpSlider.addEventListener('input', e => {
    state.dpPercent = Number(e.target.value);
    calculate();
  });

  rateSlider.addEventListener('input', e => {
    state.annualRate = Number(e.target.value);
    calculate();
  });

  tenorBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tenorBtns.forEach(b => {
        b.classList.remove('bg-timber', 'dark:bg-bronze-500', 'text-white', 'border-timber', 'dark:border-bronze-500');
        b.classList.add('text-stone-600', 'dark:text-stone-300', 'border-stone-200', 'dark:border-stone-700');
      });
      btn.classList.add('bg-timber', 'dark:bg-bronze-500', 'text-white', 'border-timber', 'dark:border-bronze-500');
      btn.classList.remove('text-stone-600', 'dark:text-stone-300', 'border-stone-200', 'dark:border-stone-700');

      state.tenorYears = Number(btn.getAttribute('data-tenor'));
      calculate();
    });
  });

  calculate();

  return function setCalculatorPrice(newPrice) {
    state.price = newPrice;
    priceSlider.value = newPrice;
    presetSelect.value = String(newPrice);
    calculate();
    document.getElementById('simulasi-kpr').scrollIntoView({ behavior: 'smooth' });
  };
}
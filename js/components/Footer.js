export function Footer(brand) {
  return `
    <footer class="bg-timber text-stone-300 py-14 border-t border-stone-800">
      <div class="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <span class="font-serif text-2xl font-bold text-white">${brand.name}</span>
          <p class="text-xs text-stone-400 mt-1">
            Dikembangkan oleh ${brand.developer} • ${brand.location}
          </p>
        </div>

        <div class="text-xs text-stone-400 text-center sm:text-right">
          <p>&copy; 2026 ${brand.name}. All rights reserved.</p>
          <p class="text-bronze-400 mt-1">Modern Tropical Villas &amp; Private Residence</p>
        </div>
      </div>
    </footer>
  `;
}
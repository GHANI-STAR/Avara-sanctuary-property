export function getFloorplanSvg(unitId) {
  const plans = {
    avana: `
      <svg viewBox="0 0 520 340" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="20" width="480" height="300" rx="8" fill="none" stroke="currentColor" stroke-width="2.5"/>
        <!-- Carport -->
        <rect x="20" y="20" width="145" height="125" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
        <text x="92" y="80" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">CARPORT</text>
        <text x="92" y="96" text-anchor="middle" fill="currentColor" fill-opacity="0.6" font-size="9">5.0 × 3.2 m</text>
        <!-- Plunge Pool -->
        <rect x="20" y="145" width="145" height="175" fill="#4A5D4E" fill-opacity="0.16" stroke="#4A5D4E" stroke-width="1.5"/>
        <text x="92" y="230" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">PLUNGE POOL</text>
        <text x="92" y="246" text-anchor="middle" fill="currentColor" fill-opacity="0.65" font-size="9">&amp; Taman Dalam</text>
        <!-- Living & Dining -->
        <rect x="165" y="20" width="185" height="175" fill="none" stroke="currentColor" stroke-width="1.5"/>
        <text x="257" y="102" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">OPEN LIVING &amp; DINING</text>
        <text x="257" y="118" text-anchor="middle" fill="currentColor" fill-opacity="0.6" font-size="9">Ceiling 4.2 m</text>
        <!-- Kitchen -->
        <rect x="165" y="195" width="185" height="125" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.5"/>
        <text x="257" y="258" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">KITCHEN &amp; ISLAND</text>
        <!-- Master Bedroom -->
        <rect x="350" y="20" width="150" height="155" fill="none" stroke="currentColor" stroke-width="1.5"/>
        <text x="425" y="95" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">MASTER SUITE</text>
        <text x="425" y="111" text-anchor="middle" fill="currentColor" fill-opacity="0.6" font-size="9">+ Ensuite Bath</text>
        <!-- Guest Bedroom -->
        <rect x="350" y="175" width="150" height="145" fill="none" stroke="currentColor" stroke-width="1.5"/>
        <text x="425" y="245" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">BEDROOM 02</text>
        <text x="425" y="261" text-anchor="middle" fill="currentColor" fill-opacity="0.6" font-size="9">3.5 × 3.5 m</text>
      </svg>
    `,
    bhumi: `
      <svg viewBox="0 0 520 340" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
        <!-- Lantai 1 -->
        <text x="135" y="18" text-anchor="middle" fill="currentColor" font-size="10" font-weight="700" letter-spacing="1.5">LANTAI 01 (GROUND)</text>
        <rect x="20" y="28" width="230" height="292" rx="6" fill="none" stroke="currentColor" stroke-width="2"/>
        <rect x="20" y="28" width="230" height="82" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4 4"/>
        <text x="135" y="72" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600">CARPORT 2 MOBIL (6.0 × 5.0 m)</text>
        <rect x="20" y="110" width="145" height="135" fill="none" stroke="currentColor" stroke-width="1.3"/>
        <text x="92" y="175" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600">LIVING &amp; DINING</text>
        <rect x="165" y="110" width="85" height="135" fill="none" stroke="currentColor" stroke-width="1.3"/>
        <text x="207" y="175" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600">KT. TAMU</text>
        <rect x="20" y="245" width="230" height="75" fill="#4A5D4E" fill-opacity="0.14" stroke="#4A5D4E" stroke-width="1.3"/>
        <text x="135" y="286" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600">BACKYARD GARDEN &amp; TERRACE</text>

        <!-- Lantai 2 -->
        <text x="385" y="18" text-anchor="middle" fill="currentColor" font-size="10" font-weight="700" letter-spacing="1.5">LANTAI 02 (UPPER)</text>
        <rect x="270" y="28" width="230" height="292" rx="6" fill="none" stroke="currentColor" stroke-width="2"/>
        <rect x="270" y="28" width="230" height="120" fill="none" stroke="currentColor" stroke-width="1.3"/>
        <text x="385" y="85" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600">MASTER SUITE + WALK-IN CLOSET</text>
        <text x="385" y="101" text-anchor="middle" fill="currentColor" fill-opacity="0.6" font-size="9">&amp; Private Balcony</text>
        <rect x="270" y="148" width="115" height="92" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.3"/>
        <text x="327" y="197" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600">MEZZANINE STUDY</text>
        <rect x="385" y="148" width="115" height="172" fill="none" stroke="currentColor" stroke-width="1.3"/>
        <text x="442" y="236" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600">BEDROOM 02</text>
        <rect x="270" y="240" width="115" height="80" fill="none" stroke="currentColor" stroke-width="1.3"/>
        <text x="327" y="283" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600">SHARED BATH</text>
      </svg>
    `,
    meru: `
      <svg viewBox="0 0 520 340" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="20" width="480" height="300" rx="8" fill="none" stroke="currentColor" stroke-width="2.5"/>
        <!-- Infinity Pool -->
        <rect x="20" y="20" width="135" height="300" fill="#4A5D4E" fill-opacity="0.18" stroke="#4A5D4E" stroke-width="1.5"/>
        <text x="87" y="165" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">INFINITY POOL</text>
        <text x="87" y="182" text-anchor="middle" fill="currentColor" fill-opacity="0.65" font-size="9">3.0 × 7.0 m + Sun Deck</text>
        <!-- Grand Living -->
        <rect x="155" y="20" width="195" height="175" fill="none" stroke="currentColor" stroke-width="1.5"/>
        <text x="252" y="102" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">DOUBLE-HEIGHT LIVING</text>
        <text x="252" y="119" text-anchor="middle" fill="currentColor" fill-opacity="0.6" font-size="9">Akses Tangga ke Rooftop Deck</text>
        <!-- Gourmet Kitchen & Carport -->
        <rect x="155" y="195" width="195" height="125" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.5"/>
        <text x="252" y="254" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">DRY &amp; WET KITCHEN</text>
        <text x="252" y="270" text-anchor="middle" fill="currentColor" fill-opacity="0.6" font-size="9">+ Area Servis Terpisah</text>
        <!-- Suites Wing -->
        <rect x="350" y="20" width="150" height="150" fill="none" stroke="currentColor" stroke-width="1.5"/>
        <text x="425" y="92" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">MASTER PAVILION</text>
        <text x="425" y="108" text-anchor="middle" fill="currentColor" fill-opacity="0.6" font-size="9">Lt. 1 &amp; Lt. 2 (4+1 KT)</text>
        <rect x="350" y="170" width="150" height="150" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
        <text x="425" y="242" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">2-CAR GARAGE</text>
        <text x="425" y="258" text-anchor="middle" fill="currentColor" fill-opacity="0.6" font-size="9">+ EV Wallbox Ready</text>
      </svg>
    `
  };

  return plans[unitId] || plans.avana;
}
// Bespoke editorial vector illustrations for the 13 lead and featured stories of Wednesday 25 November 2026
// Every panel combines a bold 300px-readable topic ribbon with distinct geometric storytelling artwork.

function topBar(label, bg = "#9E1F24", w = 132, h = 15, fs = 8.0, x = 22, y = 4) {
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${bg}"/>
    <text x="${x + w / 2}" y="${y + h - 4.2}" text-anchor="middle" fill="#FFFFFF" font-family="Helvetica Neue, Arial, sans-serif" font-size="${fs}" font-weight="900" letter-spacing="0.28">${label}</text>
  </g>`;
}

function pill(label, x, y, w, h = 15, bg = "#132238", fg = "#FFFFFF", fs = 8.0) {
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${bg}" stroke="#FAF7F0" stroke-width="0.9"/>
    <text x="${x + w / 2}" y="${y + h - 4.2}" text-anchor="middle" fill="${fg}" font-family="Helvetica Neue, Arial, sans-serif" font-size="${fs}" font-weight="900" letter-spacing="0.22">${label}</text>
  </g>`;
}

export function renderIllustration(key, isHero = false) {
  const W = isHero ? 266 : 196;
  const H = isHero ? 96 : 62;

  switch (key) {
    case "tariffs":
      // Cargo container vessel carrying stacked tariff containers (Vietnam 35%, India 25%, China 20%, EU 15%)
      return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="tarSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#DCE7F0"/><stop offset="100%" stop-color="#F2ECE0"/>
          </linearGradient>
        </defs>
        <rect width="${W}" height="${H}" fill="url(#tarSky)"/>
        <!-- Ocean waves -->
        <rect x="0" y="72" width="${W}" height="24" fill="#2A587A"/>
        <path d="M0 78 Q18 75 36 78 T72 78 T108 78 T144 78 T180 78 T216 78 T266 78" fill="none" stroke="#5E8EB0" stroke-width="1.2"/>
        <!-- Ship bridge right -->
        <rect x="196" y="34" width="24" height="30" fill="#F8FAFC" stroke="#1E293B" stroke-width="1.1"/>
        <rect x="200" y="38" width="16" height="6" fill="#1E293B"/>
        <rect x="210" y="24" width="6" height="10" fill="#B8292F"/>
        <!-- Stacked tariff containers -->
        <g font-family="Helvetica Neue, Arial, sans-serif" font-weight="900" font-size="8.2" text-anchor="middle">
          <rect x="22" y="28" width="84" height="17" rx="1.5" fill="#B8292F" stroke="#FFFFFF" stroke-width="0.9"/>
          <text x="64" y="39.5" fill="#FFFFFF">VIETNAM · 35%</text>
          <rect x="108" y="28" width="82" height="17" rx="1.5" fill="#C46316" stroke="#FFFFFF" stroke-width="0.9"/>
          <text x="149" y="39.5" fill="#FFFFFF">INDIA · 25%</text>
          <rect x="22" y="47" width="84" height="17" rx="1.5" fill="#1E3A5F" stroke="#FFFFFF" stroke-width="0.9"/>
          <text x="64" y="58.5" fill="#FDE68A">CHINA · 20%</text>
          <rect x="108" y="47" width="82" height="17" rx="1.5" fill="#237345" stroke="#FFFFFF" stroke-width="0.9"/>
          <text x="149" y="58.5" fill="#FFFFFF">EU · JP · KR 15%</text>
        </g>
        <!-- Container ship hull -->
        <polygon points="10,64 238,64 226,80 22,80" fill="#132238"/>
        <rect x="18" y="64" width="212" height="4" fill="#B8292F"/>
        ${topBar("USTR SECTION 301 · 14 ECONOMIES", "#132238", 184, 16, 8.0, 6, 5)}
        ${pill("JAN 2027 HEARINGS", 156, 75, 102, 16, "#8B1E24", "#FFFFFF", 7.6)}
      </svg>`;

    case "kospi":
      // Dark trading board with steep crimson AI chip sell-off curve, microchip icon & Asian index quotes
      return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
        <rect width="${W}" height="${H}" fill="#0F1B2C"/>
        <!-- Subtle chart grid -->
        <path d="M10 34 H136 M10 52 H136 M10 70 H136 M10 86 H136" stroke="#22354F" stroke-width="0.7"/>
        <path d="M40 26 V88 M72 26 V88 M104 26 V88" stroke="#22354F" stroke-width="0.7"/>
        <!-- Steep drop area & line -->
        <polygon points="12,32 36,36 58,48 80,44 102,68 130,83 130,88 12,88" fill="#DC2626" opacity="0.22"/>
        <polyline points="12,32 36,36 58,48 80,44 102,68 130,83" fill="none" stroke="#EF4444" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="130" cy="83" r="3.5" fill="#FCA5A5" stroke="#EF4444" stroke-width="1.5"/>
        <!-- Stylized AI chip die lower left -->
        <g transform="translate(26,64)">
          <rect x="-12" y="-12" width="24" height="24" rx="2.5" fill="#1E293B" stroke="#94A3B8" stroke-width="1.2"/>
          <rect x="-7" y="-7" width="14" height="14" fill="#9E1F24"/>
          <text x="0" y="3" text-anchor="middle" fill="#FFFFFF" font-family="Helvetica Neue, Arial, sans-serif" font-size="8.5" font-weight="900">AI</text>
          <path d="M-16 -6 H-12 M-16 0 H-12 M-16 6 H-12 M12 -6 H16 M12 0 H16 M12 6 H16 M-6 -16 V-12 M0 -16 V-12 M6 -16 V-12 M-6 12 V16 M0 12 V16 M6 12 V16" stroke="#94A3B8" stroke-width="1.2"/>
        </g>
        <!-- Quote board right -->
        <g transform="translate(142,24)">
          <rect width="116" height="66" rx="2.5" fill="#17283F" stroke="#334E6E" stroke-width="1"/>
          <g font-family="Helvetica Neue, Arial, sans-serif" font-weight="800" font-size="8.4">
            <text x="7" y="14" fill="#CBD5E1">KOSPI</text><text x="109" y="14" text-anchor="end" fill="#F87171">–6.2%</text>
            <line x1="6" y1="19" x2="110" y2="19" stroke="#28405E" stroke-width="0.7"/>
            <text x="7" y="30" fill="#CBD5E1">SK HYNIX</text><text x="109" y="30" text-anchor="end" fill="#FCA5A5">–11.1%</text>
            <line x1="6" y1="35" x2="110" y2="35" stroke="#28405E" stroke-width="0.7"/>
            <text x="7" y="46" fill="#CBD5E1">SAMSUNG</text><text x="109" y="46" text-anchor="end" fill="#FCA5A5">–9.9%</text>
            <line x1="6" y1="51" x2="110" y2="51" stroke="#28405E" stroke-width="0.7"/>
            <text x="7" y="61" fill="#CBD5E1">TAIEX</text><text x="109" y="61" text-anchor="end" fill="#FBBF24">–4.8%</text>
          </g>
        </g>
        ${topBar("ASIAN CHIP ROUT · CLOSE 4,698", "#B8292F", 168, 16, 8.0, 6, 5)}
      </svg>`;

    case "tiangong":
      // Deep space over curved blue Earth limb: Tiangong space station + docked Shenzhou-24 + Pakistan & China flags
      return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="spcBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#091324"/><stop offset="100%" stop-color="#152B49"/>
          </linearGradient>
        </defs>
        <rect width="${W}" height="${H}" fill="url(#spcBg)"/>
        <!-- Stars -->
        <circle cx="22" cy="34" r="1" fill="#E2E8F0"/><circle cx="76" cy="24" r="1.2" fill="#FDE68A"/>
        <circle cx="192" cy="22" r="1" fill="#E2E8F0"/><circle cx="242" cy="32" r="1.2" fill="#FFFFFF"/>
        <circle cx="215" cy="48" r="0.9" fill="#CBD5E1"/>
        <!-- Earth horizon curve -->
        <path d="M0 84 Q133 64 266 84 L266 96 L0 96 Z" fill="#1D6FA5"/>
        <path d="M0 84 Q133 64 266 84" fill="none" stroke="#7DD3FC" stroke-width="2"/>
        <!-- Tiangong space station center -->
        <g transform="translate(136,48)">
          <!-- Left & right solar arrays -->
          <rect x="-78" y="-12" width="46" height="9" fill="#2563EB" stroke="#93C5FD" stroke-width="0.8"/>
          <rect x="-78" y="3" width="46" height="9" fill="#2563EB" stroke="#93C5FD" stroke-width="0.8"/>
          <rect x="32" y="-12" width="46" height="9" fill="#2563EB" stroke="#93C5FD" stroke-width="0.8"/>
          <rect x="32" y="3" width="46" height="9" fill="#2563EB" stroke="#93C5FD" stroke-width="0.8"/>
          <!-- Core module & docked Shenzhou-24 -->
          <rect x="-32" y="-6" width="64" height="12" rx="3" fill="#E2E8F0" stroke="#475569" stroke-width="1"/>
          <rect x="-8" y="-14" width="16" height="28" rx="2.5" fill="#F8FAFC" stroke="#475569" stroke-width="1"/>
          <!-- Docked Shenzhou capsule top -->
          <polygon points="-5,-14 5,-14 3,-23 -3,-23" fill="#F59E0B" stroke="#FEF08A" stroke-width="0.8"/>
          <circle cx="0" cy="0" r="3" fill="#0F172A"/>
        </g>
        <!-- Pakistan & China mini-flags bottom left -->
        <g transform="translate(10,56)">
          <!-- Pakistan flag -->
          <rect x="0" y="0" width="28" height="18" fill="#01411C" stroke="#FFFFFF" stroke-width="0.7"/>
          <rect x="0" y="0" width="7" height="18" fill="#FFFFFF"/>
          <circle cx="18" cy="9" r="4.5" fill="#FFFFFF"/>
          <circle cx="19.5" cy="8.2" r="3.8" fill="#01411C"/>
          <!-- China flag -->
          <rect x="32" y="0" width="28" height="18" fill="#DE2910" stroke="#FFFFFF" stroke-width="0.7"/>
          <polygon points="38,5 39,8 42,8 39.5,9.8 40.5,12.5 38,10.8 35.5,12.5 36.5,9.8 34,8 37,8" fill="#FFDE00"/>
        </g>
        ${topBar("SHENZHOU-24 · TIANGONG DOCK", "#157580", 168, 16, 8.0, 6, 5)}
        ${pill("FIRST FOREIGN CREW", 142, 75, 116, 16, "#0F1B2C", "#FDE68A", 7.8)}
      </svg>`;

    case "cairo":
      // Overturned fuel tanker burning on Cairo Ring Road highway overpass at dusk
      return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="caiSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#273142"/><stop offset="100%" stop-color="#C2784B"/>
          </linearGradient>
        </defs>
        <rect width="${W}" height="${H}" fill="url(#caiSky)"/>
        <!-- Highway overpass & pillars -->
        <rect x="0" y="45" width="${W}" height="8" fill="#475569"/>
        <rect x="26" y="53" width="12" height="9" fill="#334155"/>
        <rect x="148" y="53" width="12" height="9" fill="#334155"/>
        <!-- Smoke billows -->
        <ellipse cx="98" cy="18" rx="22" ry="7" fill="#3F3F46" opacity="0.82"/>
        <ellipse cx="122" cy="12" rx="26" ry="7" fill="#52525B" opacity="0.64"/>
        <!-- Flames & overturned tanker -->
        <path d="M58 45 L68 24 L78 38 L90 20 L102 36 L114 25 L124 45 Z" fill="#F97316"/>
        <path d="M68 45 L78 30 L88 41 L98 28 L108 45 Z" fill="#FDE047"/>
        <rect x="64" y="38" width="52" height="9" rx="4" fill="#1E293B" stroke="#94A3B8" stroke-width="0.9"/>
        <!-- Nearby cars & siren -->
        <rect x="24" y="40" width="22" height="6" rx="1.5" fill="#CBD5E1"/>
        <rect x="140" y="40" width="24" height="6" rx="1.5" fill="#E2E8F0"/>
        <circle cx="152" cy="38" r="2.2" fill="#EF4444"/>
        ${topBar("CAIRO TANKER · 30+ DEAD", "#A12628", 132, 14, 7.5, 22, 4)}
      </svg>`;

    case "ofgem":
      // UK energy bill card showing £1,723 crossed out -> £2,166 + gas flame icon
      return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
        <rect width="${W}" height="${H}" fill="#EAF0F6"/>
        <!-- Blue gas flame left -->
        <g transform="translate(46,42)">
          <path d="M0 -18 C11 -6 14 4 10 12 C6 17 -6 17 -10 12 C-14 4 -11 -6 0 -18 Z" fill="#2563EB"/>
          <path d="M0 -7 C5 0 6 6 4 11 C2 14 -2 14 -4 11 C-6 6 -5 0 0 -7 Z" fill="#93C5FD"/>
        </g>
        <!-- Energy bill slip right -->
        <g transform="translate(82,21)">
          <rect width="102" height="36" rx="2.5" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.1"/>
          <text x="10" y="13" fill="#64748B" font-family="Helvetica Neue, Arial, sans-serif" font-size="8" font-weight="700" text-decoration="line-through">£1,723</text>
          <text x="50" y="13" fill="#B8292F" font-family="Helvetica Neue, Arial, sans-serif" font-size="8" font-weight="900">→ +£443/YR</text>
          <text x="51" y="31" text-anchor="middle" fill="#B8292F" font-family="Georgia, serif" font-size="16" font-weight="900">£2,166</text>
        </g>
        ${topBar("UK ENERGY CAP +26%", "#205288", 116, 14, 7.5, 22, 4)}
      </svg>`;

    case "solomon":
      // Australia & Solomon Islands flags with signed Pacific security pact parchment
      return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
        <rect width="${W}" height="${H}" fill="#DDF0F3"/>
        <rect x="0" y="48" width="${W}" height="14" fill="#157580"/>
        <!-- Australia mini-flag left -->
        <g transform="translate(16,24)">
          <rect width="38" height="22" fill="#00247D" stroke="#FFFFFF" stroke-width="0.8"/>
          <path d="M0 0 L16 10 M16 0 L0 10" stroke="#FFFFFF" stroke-width="2"/>
          <path d="M8 0 V10 M0 5 H16" stroke="#CF142B" stroke-width="2"/>
          <circle cx="28" cy="7" r="1.6" fill="#FFFFFF"/><circle cx="31" cy="14" r="1.6" fill="#FFFFFF"/>
          <circle cx="24" cy="15" r="1.4" fill="#FFFFFF"/><circle cx="9" cy="16" r="2.2" fill="#FFFFFF"/>
        </g>
        <!-- Solomon Islands mini-flag right -->
        <g transform="translate(142,24)">
          <polygon points="0,0 38,0 0,22" fill="#0051BA"/>
          <polygon points="38,0 38,22 0,22" fill="#215B33"/>
          <line x1="0" y1="22" x2="38" y2="0" stroke="#FCD116" stroke-width="3.2"/>
          <circle cx="7" cy="5" r="1.4" fill="#FFFFFF"/><circle cx="12" cy="5" r="1.4" fill="#FFFFFF"/>
          <circle cx="9.5" cy="9" r="1.4" fill="#FFFFFF"/>
          <rect width="38" height="22" fill="none" stroke="#FFFFFF" stroke-width="0.8"/>
        </g>
        <!-- Signed treaty card center -->
        <g transform="translate(64,22)">
          <rect width="68" height="32" rx="2" fill="#FAF7F0" stroke="#132238" stroke-width="1.1"/>
          <text x="34" y="13" text-anchor="middle" fill="#132238" font-family="Helvetica Neue, Arial, sans-serif" font-size="7.5" font-weight="900">SECURITY PACT</text>
          <text x="34" y="23" text-anchor="middle" fill="#157580" font-family="Helvetica Neue, Arial, sans-serif" font-size="6.8" font-weight="800">NO FOREIGN BASES</text>
          <circle cx="58" cy="27" r="4" fill="#B8292F"/>
        </g>
        ${topBar("CANBERRA · HONIARA PACT", "#157580", 136, 14, 7.5, 22, 4)}
      </svg>`;

    case "ukraine":
      // Split scene: dark power grid pylon + ZNPP diesel warning left, burning Samara refinery tanks right
      return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
        <rect width="${W}" height="${H}" fill="#172030"/>
        <!-- Power pylon silhouette left -->
        <g stroke="#94A3B8" stroke-width="1.4" fill="none">
          <path d="M36 58 L46 22 L56 58"/>
          <path d="M30 30 H62 M34 40 H58 M38 50 H54"/>
        </g>
        <!-- Lightning bolt cut -->
        <polygon points="62,24 55,34 61,34 56,45 69,32 62,32" fill="#F59E0B"/>
        <text x="46" y="60" text-anchor="middle" fill="#CBD5E1" font-family="Helvetica Neue, Arial, sans-serif" font-size="6.5" font-weight="800">5 REGIONS</text>
        <!-- Divider -->
        <line x1="94" y1="20" x2="94" y2="62" stroke="#334155" stroke-width="1" stroke-dasharray="2,2"/>
        <!-- Twin Samara refinery tanks ablaze right -->
        <rect x="108" y="38" width="28" height="20" rx="2" fill="#64748B" stroke="#CBD5E1" stroke-width="0.9"/>
        <rect x="144" y="38" width="28" height="20" rx="2" fill="#64748B" stroke="#CBD5E1" stroke-width="0.9"/>
        <path d="M114 38 L120 24 L126 34 L132 27 L134 38 Z" fill="#F97316"/>
        <path d="M150 38 L156 22 L162 33 L168 26 L170 38 Z" fill="#EF4444"/>
        <ellipse cx="144" cy="18" rx="24" ry="5" fill="#64748B" opacity="0.65"/>
        ${topBar("ZNPP DIESEL · 2 REFINERIES", "#205288", 138, 14, 7.5, 22, 4)}
      </svg>`;

    case "ramaphosa":
      // Western Cape High Court columns + ruling document stamped SET ASIDE
      return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
        <rect width="${W}" height="${H}" fill="#EFEAE0"/>
        <!-- Courthouse facade left -->
        <polygon points="14,32 48,20 82,32" fill="#237345"/>
        <rect x="20" y="32" width="8" height="24" fill="#FFFFFF" stroke="#94A3B8" stroke-width="0.7"/>
        <rect x="36" y="32" width="8" height="24" fill="#FFFFFF" stroke="#94A3B8" stroke-width="0.7"/>
        <rect x="52" y="32" width="8" height="24" fill="#FFFFFF" stroke="#94A3B8" stroke-width="0.7"/>
        <rect x="68" y="32" width="8" height="24" fill="#FFFFFF" stroke="#94A3B8" stroke-width="0.7"/>
        <rect x="14" y="56" width="68" height="5" fill="#1E293B"/>
        <!-- Ruling card right -->
        <g transform="translate(94,21)">
          <rect width="90" height="36" rx="2.5" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.1"/>
          <text x="45" y="12" text-anchor="middle" fill="#475569" font-family="Helvetica Neue, Arial, sans-serif" font-size="6.8" font-weight="800">2022 PANEL REPORT</text>
          <rect x="9" y="16" width="72" height="15" rx="2" fill="#ECFDF5" stroke="#166534" stroke-width="1.2"/>
          <text x="45" y="26.5" text-anchor="middle" fill="#166534" font-family="Helvetica Neue, Arial, sans-serif" font-size="8.8" font-weight="900">SET ASIDE</text>
        </g>
        ${topBar("PHALA PHALA RULING", "#237345", 114, 14, 7.5, 22, 4)}
      </svg>`;

    case "netanyahu":
      // Jerusalem limestone courthouse + 3 case files (1000, 2000, 4000) + wooden gavel
      return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
        <rect width="${W}" height="${H}" fill="#F3ECE0"/>
        <!-- Case folders -->
        <g font-family="Helvetica Neue, Arial, sans-serif" font-weight="900" font-size="7.5" text-anchor="middle">
          <rect x="16" y="26" width="44" height="28" rx="2" fill="#E2D6C1" stroke="#786A54" stroke-width="1"/>
          <text x="38" y="39" fill="#475569">CASE</text><text x="38" y="49" fill="#1E293B">1000</text>
          <rect x="66" y="26" width="44" height="28" rx="2" fill="#E2D6C1" stroke="#786A54" stroke-width="1"/>
          <text x="88" y="39" fill="#475569">CASE</text><text x="88" y="49" fill="#1E293B">2000</text>
          <rect x="116" y="23" width="66" height="33" rx="2" fill="#FEF2F2" stroke="#A12628" stroke-width="1.3"/>
          <text x="149" y="35" fill="#A12628">CASE 4000</text>
          <text x="149" y="46" fill="#7F1D1D" font-size="6.8">DROP BRIBERY</text>
          <line x1="124" y1="50" x2="174" y2="50" stroke="#A12628" stroke-width="1.2"/>
        </g>
        ${topBar("JERUSALEM COURT PANEL", "#A12628", 128, 14, 7.5, 22, 4)}
      </svg>`;

    case "bogor":
      // Geological cross-section of flooded 100m Pongkor gold mine shaft in West Java
      return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
        <rect width="${W}" height="${H}" fill="#D6E4EC"/>
        <!-- Rain clouds & slope -->
        <path d="M0 24 L196 24 L196 62 L0 62 Z" fill="#7C5E42"/>
        <path d="M0 22 Q50 18 110 24 L196 24 L196 29 L0 29 Z" fill="#3F6E42"/>
        <!-- Deep vertical 100m shaft flooded with blue river water -->
        <rect x="74" y="22" width="26" height="40" fill="#291F18"/>
        <rect x="74" y="34" width="26" height="28" fill="#2563EB" opacity="0.88"/>
        <rect x="100" y="48" width="54" height="10" fill="#2563EB" opacity="0.88"/>
        <path d="M74 34 Q82 32 88 34 T100 34" fill="none" stroke="#BAE6FD" stroke-width="1.4"/>
        <!-- Depth callout -->
        <line x1="164" y1="26" x2="164" y2="58" stroke="#FDE68A" stroke-width="1" stroke-dasharray="2,2"/>
        <text x="178" y="45" text-anchor="middle" fill="#FDE68A" font-family="Helvetica Neue, Arial, sans-serif" font-size="8" font-weight="900">100m</text>
        <!-- Rescue pump rig lower left -->
        <rect x="18" y="21" width="26" height="8" rx="1.5" fill="#DC2626"/>
        <path d="M44 25 H80 V44" fill="none" stroke="#FDE68A" stroke-width="1.6"/>
        ${topBar("9 DEAD · 17 TRAPPED", "#C46316", 116, 14, 7.5, 22, 4)}
      </svg>`;

    case "hormuz":
      // Strait of Hormuz sea with 2 tankers trailing fire/smoke + naval mine silhouette (CLAIM)
      return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
        <rect width="${W}" height="${H}" fill="#DCE8F2"/>
        <rect x="0" y="42" width="${W}" height="20" fill="#255A82"/>
        <!-- Tanker 1 left -->
        <polygon points="18,43 76,43 70,51 24,51" fill="#1E293B"/>
        <rect x="24" y="36" width="12" height="7" fill="#CBD5E1"/>
        <path d="M44 43 L50 28 L56 38 L62 30 L66 43 Z" fill="#F97316"/>
        <ellipse cx="56" cy="24" rx="14" ry="4" fill="#52525B" opacity="0.7"/>
        <!-- Tanker 2 right -->
        <polygon points="104,43 166,43 160,51 110,51" fill="#1E293B"/>
        <rect x="110" y="36" width="12" height="7" fill="#CBD5E1"/>
        <path d="M132 43 L138 27 L144 37 L150 29 L154 43 Z" fill="#EF4444"/>
        <ellipse cx="146" cy="23" rx="16" ry="4.2" fill="#52525B" opacity="0.7"/>
        <!-- Naval mine icon center -->
        <g transform="translate(88,52)">
          <circle cx="0" cy="0" r="4.5" fill="#0F172A" stroke="#FDE68A" stroke-width="0.9"/>
          <path d="M-7 0 H7 M0 -7 V7 M-5 -5 L5 5 M-5 5 L5 -5" stroke="#0F172A" stroke-width="1.2"/>
        </g>
        ${topBar("HORMUZ MINES · IRGC CLAIM", "#B25E12", 142, 14, 7.4, 22, 4)}
      </svg>`;

    case "dhaka":
      // Textile factory silhouette + green wage step bar (12.5k -> 17k taka)
      return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
        <rect width="${W}" height="${H}" fill="#EDF4EE"/>
        <!-- Factory sawtooth roof left -->
        <polygon points="14,58 14,34 32,26 32,34 50,26 50,34 68,26 68,58" fill="#334155"/>
        <rect x="22" y="42" width="10" height="8" fill="#FDE68A"/>
        <rect x="40" y="42" width="10" height="8" fill="#FDE68A"/>
        <!-- Wage comparison bars right -->
        <rect x="86" y="42" width="32" height="16" rx="1.5" fill="#94A3B8"/>
        <text x="102" y="53" text-anchor="middle" fill="#FFFFFF" font-family="Helvetica Neue, Arial, sans-serif" font-size="7.2" font-weight="800">12.5k</text>
        <rect x="128" y="24" width="46" height="34" rx="1.5" fill="#1F6E47"/>
        <text x="151" y="39" text-anchor="middle" fill="#FFFFFF" font-family="Helvetica Neue, Arial, sans-serif" font-size="9" font-weight="900">17,000</text>
        <text x="151" y="50" text-anchor="middle" fill="#BBF7D0" font-family="Helvetica Neue, Arial, sans-serif" font-size="7" font-weight="800">TAKA (+36%)</text>
        ${topBar("GARMENT PAY +36%", "#1F6E47", 110, 14, 7.5, 22, 4)}
      </svg>`;

    case "cartagena":
      // Éxito supermarket storefront after dawn rescue + 70+ FREED badge
      return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
        <rect width="${W}" height="${H}" fill="#EDE8DF"/>
        <!-- Storefront facade -->
        <rect x="22" y="22" width="152" height="36" fill="#FFFFFF" stroke="#475569" stroke-width="1.1"/>
        <rect x="22" y="22" width="152" height="12" fill="#FACC15"/>
        <text x="98" y="31" text-anchor="middle" fill="#1E293B" font-family="Helvetica Neue, Arial, sans-serif" font-size="8.5" font-weight="900">ÉXITO · CARTAGENA</text>
        <!-- Open glass doors center -->
        <rect x="74" y="36" width="48" height="22" fill="#DBEAFE" stroke="#1E293B" stroke-width="1"/>
        <line x1="98" y1="36" x2="98" y2="58" stroke="#1E293B" stroke-width="1"/>
        <!-- Freed badge right & police lights left -->
        <circle cx="38" cy="48" r="4" fill="#2563EB"/><circle cx="48" cy="48" r="4" fill="#EF4444"/>
        <rect x="128" y="40" width="42" height="14" rx="2" fill="#166534"/>
        <text x="149" y="50" text-anchor="middle" fill="#FFFFFF" font-family="Helvetica Neue, Arial, sans-serif" font-size="7.5" font-weight="900">70+ FREED</text>
        ${topBar("SIEGE ENDED · DAWN RAID", "#6A3A8A", 132, 14, 7.5, 22, 4)}
      </svg>`;

    default:
      return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg"><rect width="${W}" height="${H}" fill="#E2E8F0"/></svg>`;
  }
}

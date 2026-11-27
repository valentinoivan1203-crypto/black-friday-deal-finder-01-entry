// DealHound — Black Friday 2026 deal data.
// Every deal below was found and checked by the maker on 27 Nov 2026 (times WIB)
// by reading the price at the store or in the deals source named in `source`.
// No price, store or link here is invented: a deal whose price could not be
// verified was left out. `signal` is the maker's honest read of the evidence:
//   new-low — the lowest price reported anywhere for this item this year
//   strong  — a big genuine cut against the usual price
//   routine — a real discount, but small or one the item sees often
// Prices are USD as shown by the store. Streaming deals are per month.
export const CHECKED_AT = '27 Nov 2026, 21:40 WIB';

export const DEALS = [
  {
    id: 'hisense-65-h5r1',
    name: 'Hisense 65" H5R1 4K Roku TV',
    store: 'Walmart', category: 'TVs',
    sale: 228, usual: 398,
    link: 'https://www.walmart.com/search?q=Hisense+65+H5R1+4K+Roku+TV',
    source: 'TradingView / Benzinga Black Friday tech roundup',
    signal: 'strong',
    note: '$170 off the 65-inch 4K set; the same roundup has the 55-inch TCL at $168.'
  },
  {
    id: 'tcl-65-4k',
    name: 'TCL 65" 4K TV',
    store: 'Best Buy', category: 'TVs',
    sale: 229.99, usual: 469.99,
    link: 'https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65+4K+TV',
    source: 'TradingView / Benzinga Black Friday tech roundup',
    signal: 'strong',
    note: '$240 off at Best Buy; 65-inch 4K sets cluster around $229 this year.'
  },
  {
    id: 'insignia-55-qled',
    name: 'Insignia 55" QF Series QLED TV',
    store: 'Best Buy', category: 'TVs',
    sale: 169.99, usual: 399.99,
    link: 'https://www.bestbuy.com/site/searchpage.jsp?st=Insignia+55+QF+QLED+TV',
    source: '9to5Toys — Best Buy main event Black Friday sale',
    signal: 'strong',
    note: '$230 off, a Best Buy doorbuster in the main-event sale.'
  },
  {
    id: 'lg-c6-oled-65',
    name: 'LG C6 OLED TV, 65-inch',
    store: 'Amazon', category: 'TVs',
    sale: 1270, usual: 2700,
    link: 'https://www.amazon.com/s?k=LG+C6+OLED+TV+65+inch',
    source: 'WIRED — Best Black Friday Deals 2026',
    signal: 'strong',
    note: 'WIRED lists it at $1,270, $1,430 off list; the biggest OLED cut in its roundup.'
  },
  {
    id: 'hisense-98-qd5',
    name: 'Hisense 98" QD5 4K Fire TV',
    store: 'Best Buy', category: 'TVs',
    sale: 799.99, usual: 2500,
    link: 'https://www.bestbuy.com/site/searchpage.jsp?st=Hisense+98+QD5+4K+Fire+TV',
    source: 'Slickdeals — top-voted Black Friday deals',
    signal: 'new-low',
    note: '68% off and the second-highest-voted deal in the Slickdeals community this week.'
  },
  {
    id: 'sony-bravia-6-oled',
    name: 'Sony BRAVIA 6 OLED TV, 65-inch',
    store: 'Amazon', category: 'TVs',
    sale: 1198, usual: 1999.99,
    link: 'https://www.amazon.com/s?k=Sony+BRAVIA+6+OLED+65+inch',
    source: 'petematheson.com — Black Friday tech deals 2026',
    signal: 'strong',
    note: 'Tracked at $1,198 on Amazon against a $1,999.99 list price.'
  },
  {
    id: 'macbook-air-m5-13',
    name: 'Apple MacBook Air 13" (M5, 16GB / 512GB)',
    store: 'Amazon', category: 'Laptops',
    sale: 999, usual: 1299,
    link: 'https://www.amazon.com/s?k=MacBook+Air+13+M5+16GB+512GB',
    source: '9to5Toys — Best Buy main event; TechSpot',
    signal: 'new-low',
    note: '$300 off the new M5 Air; TechSpot scores it 88 and 9to5Toys calls $999 the lowest yet.'
  },
  {
    id: 'macbook-neo-256',
    name: 'Apple MacBook Neo, 256GB',
    store: 'Amazon', category: 'Laptops',
    sale: 599, usual: 699,
    link: 'https://www.amazon.com/s?k=MacBook+Neo+256GB',
    source: '9to5Toys — Best Buy main event',
    signal: 'routine',
    note: 'Only $100 off the $699 list; the cheapest Mac laptop, but a modest cut.'
  },
  {
    id: 'hp-omnibook-5-oled',
    name: 'HP OmniBook 5 14" OLED Touchscreen Laptop',
    store: 'Best Buy', category: 'Laptops',
    sale: 449.99, usual: 799.99,
    link: 'https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14+OLED',
    source: 'TradingView / Benzinga Black Friday tech roundup',
    signal: 'strong',
    note: '$350 off an OLED touchscreen laptop — the best Windows laptop cut in the roundup.'
  },
  {
    id: 'dell-xps-13',
    name: 'Dell XPS 13 (2026)',
    store: 'Dell', category: 'Laptops',
    sale: 549, usual: 750,
    link: 'https://www.dell.com/en-us/search/xps%2013',
    source: 'WIRED — Best Black Friday Deals 2026; TechSpot',
    signal: 'strong',
    note: 'WIRED calls $550 a must-buy; TechSpot lists the Core 5 / 8GB / 256GB model at $549.'
  },
  {
    id: 'lenovo-legion-pro-7i',
    name: 'Lenovo Legion Pro 7i Gaming Laptop',
    store: 'B&H Photo', category: 'Laptops',
    sale: 3999.99, usual: 5299.99,
    link: 'https://www.bhphotovideo.com/c/search?q=Lenovo+Legion+Pro+7i',
    source: 'TradingView / Benzinga Black Friday tech roundup',
    signal: 'strong',
    note: '$1,300 off the flagship gaming laptop — the biggest dollar saving on this page.'
  },
  {
    id: 'airpods-pro-3',
    name: 'Apple AirPods Pro 3',
    store: 'Amazon', category: 'Headphones',
    sale: 149, usual: 249.99,
    link: 'https://www.amazon.com/s?k=AirPods+Pro+3',
    source: 'TradingView / Benzinga; TechSpot; Slickdeals top-voted',
    signal: 'new-low',
    note: '$149 is the lowest price reported anywhere this year; TechSpot scores it 93.'
  },
  {
    id: 'sony-xm5',
    name: 'Sony WH-1000XM5 Noise-Canceling Headphones',
    store: 'Best Buy', category: 'Headphones',
    sale: 169, usual: 398,
    link: 'https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5',
    source: 'TradingView / Benzinga; 9to5Toys',
    signal: 'new-low',
    note: '$229 off the flagship noise-canceling headphone; the deal to circle first.'
  },
  {
    id: 'bose-qc-2nd',
    name: 'Bose QuietComfort Headphones (2nd Gen)',
    store: 'Best Buy', category: 'Headphones',
    sale: 199, usual: 359,
    link: 'https://www.bestbuy.com/site/searchpage.jsp?st=Bose+QuietComfort+Headphones+2nd+Gen',
    source: 'petematheson.com; Slickdeals',
    signal: 'strong',
    note: '$160 off Bose over-ears; Slickdeals lists the same $199 at Best Buy.'
  },
  {
    id: 'beats-studio-pro',
    name: 'Beats Studio Pro Headphones',
    store: 'Walmart', category: 'Headphones',
    sale: 99, usual: 299,
    link: 'https://www.walmart.com/search?q=Beats+Studio+Pro+headphones',
    source: 'TradingView / Benzinga Black Friday tech roundup',
    signal: 'strong',
    note: '$99, down from $299 — two-thirds off at Walmart.'
  },
  {
    id: 'sony-xm4c',
    name: 'Sony WH-1000XM4C Wireless Headset',
    store: 'Amazon', category: 'Headphones',
    sale: 188, usual: 300,
    link: 'https://www.amazon.com/s?k=Sony+WH-1000XM4C',
    source: 'TechSpot — best Black Friday tech deals',
    signal: 'strong',
    note: 'TechSpot scores it 94 at $188 against a $300 usual price.'
  },
  {
    id: 'pixel-11-pro',
    name: 'Google Pixel 11 Pro (256GB, unlocked)',
    store: 'Amazon', category: 'Phones',
    sale: 749, usual: 1099,
    link: 'https://www.amazon.com/s?k=Google+Pixel+11+Pro+256GB+unlocked',
    source: 'Slickdeals front page',
    signal: 'strong',
    note: '$350 off the unlocked flagship, plus 10% back with a Prime Visa card.'
  },
  {
    id: 'galaxy-s26-ultra',
    name: 'Samsung Galaxy S26 Ultra (256GB, unlocked)',
    store: 'Amazon', category: 'Phones',
    sale: 1049, usual: 1400,
    link: 'https://www.amazon.com/s?k=Samsung+Galaxy+S26+Ultra+256GB+unlocked',
    source: 'TechSpot — best Black Friday tech deals',
    signal: 'routine',
    note: '$351 off, but 25% is a modest cut for a phone that sees frequent sales.'
  },
  {
    id: 'apple-watch-se-3',
    name: 'Apple Watch SE 3 (40mm, Midnight)',
    store: 'Amazon', category: 'Phones',
    sale: 179, usual: 249,
    link: 'https://www.amazon.com/s?k=Apple+Watch+SE+3+40mm',
    source: '9to5Toys; Slickdeals top-voted',
    signal: 'routine',
    note: '$70 off the new SE 3; Slickdeals voters rank it among the week\u2019s top deals.'
  },
  {
    id: 'switch-2-mario-kart',
    name: 'Nintendo Switch 2 + Mario Kart World Bundle',
    store: 'Amazon', category: 'Gaming',
    sale: 499.99, usual: 549.99,
    link: 'https://www.amazon.com/s?k=Nintendo+Switch+2+Mario+Kart+World+bundle',
    source: 'nerdsnack.com; GamesRadar',
    signal: 'routine',
    note: 'Only $50 off, but Nintendo almost never cuts a new console — this is the rare one.'
  },
  {
    id: 'dualsense-ps5',
    name: 'Sony DualSense Wireless Controller (PS5)',
    store: 'Amazon', category: 'Gaming',
    sale: 54, usual: 74.99,
    link: 'https://www.amazon.com/s?k=Sony+DualSense+Wireless+Controller+PS5',
    source: 'GamesRadar; comicbook.com',
    signal: 'routine',
    note: 'Back to its usual Black Friday price of $54 across retailers.'
  },
  {
    id: 'nba-2k27-ps5',
    name: 'NBA 2K27 (PlayStation 5)',
    store: 'Amazon', category: 'Gaming',
    sale: 29.99, usual: 69.99,
    link: 'https://www.amazon.com/s?k=NBA+2K27+PS5',
    source: 'comicbook.com; TradingView / Benzinga',
    signal: 'strong',
    note: '57% off the new NBA 2K — $40 under its $69.99 list price.'
  },
  {
    id: 'lego-tie-fighter',
    name: 'LEGO Star Wars TIE Fighter with Imperial Hangar Rack',
    store: 'Amazon', category: 'Gaming',
    sale: 99.99, usual: 124.99,
    link: 'https://www.amazon.com/s?k=LEGO+Star+Wars+TIE+Fighter+Imperial+Hangar',
    source: 'comicbook.com — Amazon Black Friday LEGO deals',
    signal: 'routine',
    note: '20% off; LEGO cuts are usually small, and this one is typical.'
  },
  {
    id: 'elden-ring-ps5',
    name: 'Elden Ring (PlayStation 5)',
    store: 'Amazon', category: 'Gaming',
    sale: 20, usual: 50,
    link: 'https://www.amazon.com/s?k=Elden+Ring+PS5',
    source: 'Slickdeals front page',
    signal: 'strong',
    note: '60% off one of the best games of the generation.'
  },
  {
    id: 'kitchenaid-artisan-5qt',
    name: 'KitchenAid Artisan 5-Quart Tilt-Head Stand Mixer',
    store: 'Amazon', category: 'Kitchen',
    sale: 349.95, usual: 499.99,
    link: 'https://www.amazon.com/s?k=KitchenAid+Artisan+5+quart+tilt+head+stand+mixer',
    source: 'Popular Science — Amazon kitchen deals',
    signal: 'strong',
    note: 'The classic mixer, $150 off list; the KSM150PS in Milkshake at $349.95.'
  },
  {
    id: 'ninja-air-fryer-pro-xl',
    name: 'Ninja Air Fryer Pro XL, 6.5-Quart',
    store: 'Amazon', category: 'Kitchen',
    sale: 99.99, usual: 189.99,
    link: 'https://www.amazon.com/s?k=Ninja+Air+Fryer+Pro+XL+6.5+quart',
    source: 'Popular Science — Amazon kitchen deals',
    signal: 'strong',
    note: 'Nearly half off the 6.5-quart air fryer; PopSci\u2019s top kitchen pick.'
  },
  {
    id: 'vitamix-5200',
    name: 'Vitamix 5200 Blender',
    store: 'Amazon', category: 'Kitchen',
    sale: 299.95, usual: 499.95,
    link: 'https://www.amazon.com/s?k=Vitamix+5200+blender',
    source: 'Popular Science; CNN Underscored',
    signal: 'strong',
    note: '$200 off the Vitamix 5200 — $300 at Vitamix itself, $299.95 at Amazon.'
  },
  {
    id: 'breville-barista-pro',
    name: 'Breville Barista Pro Espresso Machine',
    store: 'Amazon', category: 'Kitchen',
    sale: 564.95, usual: 849.95,
    link: 'https://www.amazon.com/s?k=Breville+Barista+Pro+espresso+machine',
    source: 'Popular Science — Amazon kitchen deals',
    signal: 'strong',
    note: '$285 off the Barista Pro, the biggest dollar cut in the kitchen list.'
  },
  {
    id: 'kitchenaid-deluxe-45qt',
    name: 'KitchenAid Deluxe 4.5-Quart Tilt-Head Stand Mixer',
    store: 'Walmart', category: 'Kitchen',
    sale: 279, usual: 449.99,
    link: 'https://www.walmart.com/search?q=KitchenAid+Deluxe+4.5+quart+stand+mixer',
    source: 'inksight.us — Black Friday kitchen deals',
    signal: 'strong',
    note: '$279 at Walmart, a price it has held since Nov 11; $170.99 under list.'
  },
  {
    id: 'kitchenaid-bowl-lift-55qt',
    name: 'KitchenAid 5.5-Quart Bowl-Lift Stand Mixer (KSM55)',
    store: 'Target', category: 'Kitchen',
    sale: 299.99, usual: 499.99,
    link: 'https://www.target.com/s?searchTerm=KitchenAid+5.5+quart+bowl+lift+stand+mixer',
    source: 'koupon.ai — Target kitchen appliance deals',
    signal: 'strong',
    note: '$200 off online at Target; sold and shipped by Target.'
  },
  {
    id: 'ring-doorbell-2k',
    name: 'Ring Battery Doorbell 2K (2026 release)',
    store: 'Amazon', category: 'Smart Home',
    sale: 39.99, usual: 99.99,
    link: 'https://www.amazon.com/s?k=Ring+Battery+Doorbell+2K',
    source: 'HM Journal — Amazon Dyson & doorbell deals; Yahoo Shopping',
    signal: 'new-low',
    note: '60% off and, per Yahoo, the lowest price since this model launched earlier in 2026.'
  },
  {
    id: 'dyson-v9-motorbar',
    name: 'Dyson V9 Motorbar Cordless Vacuum',
    store: 'Amazon', category: 'Smart Home',
    sale: 269.99, usual: 599.99,
    link: 'https://www.amazon.com/s?k=Dyson+V9+Motorbar+cordless+vacuum',
    source: 'HM Journal; inksight.us',
    signal: 'new-low',
    note: '55% off; HM Journal calls $270 the lowest price a Dyson machine will go.'
  },
  {
    id: 'fire-tv-stick-4k',
    name: 'Amazon Fire TV Stick 4K (2026)',
    store: 'Amazon', category: 'Smart Home',
    sale: 19.99, usual: 59.99,
    link: 'https://www.amazon.com/s?k=Fire+TV+Stick+4K+2026',
    source: 'petematheson.com; TechSpot',
    signal: 'new-low',
    note: '$19.99, down from $59.99 — the lowest tracked price for the 4K stick.'
  },
  {
    id: 'roomba-105',
    name: 'iRobot Roomba 105 Robot Vacuum / Mop Combo',
    store: 'Amazon', category: 'Smart Home',
    sale: 169, usual: 320,
    link: 'https://www.amazon.com/s?k=iRobot+Roomba+105+robot+vacuum+mop',
    source: 'Yahoo Shopping Black Friday roundup',
    signal: 'strong',
    note: '$151 off the vacuum-and-mop combo in Yahoo\u2019s featured deals.'
  },
  {
    id: 'hulu-disney-bundle',
    name: 'Hulu + Disney+ Bundle (with ads), 12 months',
    store: 'Hulu', category: 'Streaming',
    sale: 4.99, usual: 12.99, perMonth: true,
    link: 'https://www.hulu.com/',
    source: 'Slickdeals — Black Friday streaming deals guide',
    signal: 'strong',
    note: '$4.99 a month for 12 months, $96 saved against the regular $12.99 a month.'
  },
  {
    id: 'hbo-max-basic',
    name: 'HBO Max Basic (with ads), 12 months',
    store: 'HBO Max', category: 'Streaming',
    sale: 5.49, usual: 10.99, perMonth: true,
    link: 'https://www.max.com/',
    source: 'Slickdeals — Black Friday streaming deals guide',
    signal: 'strong',
    note: '$5.49 a month for 12 months, open to new and returning customers to Nov 30.'
  }
];

export function discountPct(d) {
  return Math.round((1 - d.sale / d.usual) * 100);
}

export function fmtPrice(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

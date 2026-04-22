export type Subcategory = {
  name: string;
  desc?: string;
  brands?: string[];
  items?: string[];
};

export type Category = {
  id: string;
  name: string;
  subcategories: Subcategory[];
};

const CONTACT_NOTE = 'Pro více informací nás kontaktujte na prodejna@degas-km.cz nebo volejte +420 777 797 303.';

export const sortimentData: Category[] = [
  {
    id: 'brusivo',
    name: 'Brusivo',
    subcategories: [
      {
        name: 'Flexo kotouče',
        desc: 'Řezací a brusné kotouče dodáváme pro nejrůznější technologické operace jako řezání a broušení oceli, nerezových materiálů, litiny, barevných kovů, kamene, betonu…\n\nKotouče dodáváme v celé škále rozměrů a v různých kvalitách dle požadavků našich zákazníků. Pro speciální technologické potřeby jsme připraveni navrhnout a odzkoušet různé typy kotoučů s cílem nalezení optimálního ekonomického řešení pro danou operaci.',
        brands: ['Flexovit', 'Norton', '3M', 'Tyrolit'],
      },
      {
        name: 'Diamantové kotouče a korunky',
        desc: 'V naší nabídce naleznete vysoce kvalitní řezné, brusné kotouče a korunky určené pro řezání, vrtání a broušení betonu, železobetonu, asfaltu, cihel, keramických dlaždic, porobetonu, kamenů, přírodních kamenů…\n\nDiamantové kotouče a korunky se speciální povrchovou úpravou pro vyšší odolnost dodáváme v různých průměrech dle potřeb našich zákazníků s použitím pro ruční nářadí, řezače spár, stolové a stěnové pily atd.',
      },
      {
        name: 'Keramické nástroje',
        desc: 'V naší nabídce naleznete široký sortiment keramických nástrojů s uplatněním ve všech oborech průmyslu, od světových výrobců jako jsou Tyrolit nebo Saint Gobain Abrasives.',
        brands: ['Tyrolit', 'Saint Gobain Abrasives'],
        items: [
          'Korundové a silicium karbidové kotouče (keramická, bakelitová a elastická vazba)',
          'Diamantové a CBN kotouče (bakelitová, kovová, keramická a galvanická vazba)',
          'Brusná tělíska – keramická, diamantová a elastická',
          'Brusné segmenty (keramická a bakelitová vazba)',
          'Honovací a lapovací kameny',
          'Brusné, řezné a lamelové kotouče do úhlových a přímých brusek',
          'Diamantové řezné a brusné kotouče do úhlových brusek',
          'Řezné kotouče velkých průměrů',
          'Dělící kotouče bez výztuže',
          'Řezné a brusné kotouče pro stavebnictví',
        ],
      },
      {
        name: 'Lamelové kotouče',
        desc: 'V naší nabídce se zaměřujeme na prodej lamelových kotoučů s dlouhou trvanlivostí a dobrými brusnými vlastnostmi v té nejvyšší kvalitě. Zákazník si může vybrat dle průměru, hrubosti nebo dle použití: dřevo, plasty, nerezová ocel, uhlíková ocel, hliník, litina…',
        brands: ['Flexovit', 'Klingspor', 'Lukas', 'Hermes'],
        items: [
          'Talířové',
          'Stopkové z plátna',
          'Stopkové z netkané textilie',
          'Válcové',
          'S otvorem',
          'Kombinované',
        ],
      },
      {
        name: 'Výseky a fíbrové kotouče',
        desc: 'Výseky a fíbrové kotouče dodáváme od různých kvalitních výrobců. Vybrat si můžete dle tvaru, kvality, zrnitosti, rozměru, druhu zrn nebo dle podložkových materiálů.',
        brands: ['Hermes', 'Saint-Gobain', 'Norton', '3M', 'Klingspor'],
      },
      { name: 'Leštící kotouče a leštící pasty', desc: CONTACT_NOTE },
      { name: 'Drátěné kartáče', desc: CONTACT_NOTE },
      { name: 'Brusná plátna', desc: CONTACT_NOTE },
      { name: 'Brusná rouna a Scotch-Brite', desc: CONTACT_NOTE },
      { name: 'Brusné houby a kostky', desc: CONTACT_NOTE },
      { name: 'Ocelová vlna', desc: CONTACT_NOTE },
      { name: 'Příslušenství', desc: CONTACT_NOTE },
    ],
  },
  {
    id: 'elektricke-naradi',
    name: 'Elektrické nářadí',
    subcategories: [
      {
        name: 'Akumulátorové nářadí',
        desc: 'V naší nabídce naleznete široký sortiment aku nářadí v té nejvyšší kvalitě, které je velmi oblíbené profesionálními řemeslníky i domácími kutily díky své praktické a univerzální stránce.',
        brands: ['Makita', 'Milwaukee', 'Metabo', 'Narex', 'Bosch', 'Dewalt', 'Extol', 'Black and Decker'],
        items: [
          'Aku vrtačky a šroubováky',
          'Aku příklepové vrtačky',
          'Aku brusky',
          'Aku rázové utahováky',
          'Aku kladiva',
          'Aku pily',
          'Aku mazací lisy',
          'Aku lampy',
        ],
      },
      {
        name: 'Brusky',
        desc: 'Námi prodávané brusky překvapí kdejakého kutila výhodnou cenou i praktickou stránkou. Naše brusky si hravě poradí s broušením a dělením dřeva, kovů i stavebních materiálů.',
        brands: ['Makita', 'Milwaukee', 'Metabo', 'Narex', 'Bosch', 'Extol', 'Black and Decker'],
        items: [
          'Úhlové brusky',
          'Přímé brusky',
          'Excentrické brusky',
          'Satinační brusky',
          'Pásové brusky',
          'Vibrační brusky',
          'Sanační brusky',
          'Dělící brusky',
          'Leštičky a delta brusky',
        ],
      },
      {
        name: 'Frézky',
        desc: 'Pro určitý tvar a požadované drážky ve dřevě vám poslouží horní frézka, pro efektivní vytvoření drážek ve zdivu drážkovací frézka nebo lamelovací frézka. Dále nabízíme víceúčelové a ohraňovací frézky.',
        brands: ['Metabo', 'Bosch', 'Dewalt', 'Milwaukee', 'Makita', 'Black and Decker', 'Extol', 'Narex'],
      },
      {
        name: 'Elektrické páječky a trafopájky',
        desc: 'Nabízíme kvalitní a levné ruční elektrické páječky a trafopájky různých značek, které skvěle poslouží k letování elektrických i integrovaných obvodů. Vybrat si můžete z levných trafopájek pro domácí použití až po výkonné páječky určené pro pájení plechů i silnějších kabelů.',
        brands: ['Konrád', 'Lidokov', 'Extol'],
      },
      {
        name: 'Hoblíky',
        desc: 'Námi nabízené ruční elektrické hoblíky vykonávají neocenitelnou službu při vytváření hladkých ploch a zkosených hran na dřevěných materiálech. Disponují elektronikou pro regulaci otáček a jemné nastavení hloubky hoblování.',
        brands: ['Narex', 'Metabo', 'Makita', 'Bosch', 'Extol', 'Black and Decker'],
      },
      {
        name: 'Kladiva',
        desc: 'V naší nabídce naleznete ideální elektrická kladiva pro profesionální řemeslníky i hobby kutily. Skladem máme demoliční kladiva, kombinovaná kladiva, sekací kladiva a vrtací kladiva s upínáním SDS+, SDS MAX a HEX.',
        brands: ['Milwaukee', 'Makita', 'Metabo', 'Bosch', 'Narex', 'Dewalt', 'Extol', 'Black and Decker', 'Scheppach'],
      },
      {
        name: 'Nabíječky',
        desc: 'Nabízíme nabíječky italské společnosti DECA ze San Marina – spolehlivého dodavatele nabíječek a svářecí techniky.',
        items: [
          'Manuální transformátorové nabíječky (typ MACH)',
          'Automatické transformátorové nabíječky (typ MATIC)',
          'Invertorové pulzní nabíječky (typ SM)',
          'Řízené mikroskopem',
          'Profesionální manuální nabíječky se startovacím zdrojem',
          'Startovací vozíky',
        ],
      },
      {
        name: 'Pily',
        desc: 'V naší nabídce naleznete široký výběr okružních pil, řetězových pil, kmitacích pil, lupínkových pil, kotoučových pil na kov, stolních okružních pil a tandemových pil (porobeton).',
        brands: ['Metabo', 'Makita', 'Milwaukee', 'Narex', 'Black and Decker', 'Extol', 'Scheppach'],
      },
      {
        name: 'Vrtačky',
        desc: 'V naší široké nabídce vrtaček se neztratí profesionální řemeslník ani příležitostní kutil.',
        brands: ['Metabo', 'Milwaukee', 'Makita', 'Narex', 'Dewalt', 'Bosch', 'Extol', 'Black and Decker'],
        items: [
          'Vrtačky bez příklepu – pro vrtání do dřeva, kovu a plastu',
          'Příklepové vrtačky – vhodné i na menší otvory do zdiva a betonu',
          'Speciální úhlové vrtačky – vhodné do omezených prostorů',
        ],
      },
      { name: 'Horkovzdušné nářadí', desc: CONTACT_NOTE },
      { name: 'Míchadla', desc: CONTACT_NOTE },
      { name: 'Mikronářadí', desc: CONTACT_NOTE },
      { name: 'Multifunkční nářadí', desc: CONTACT_NOTE },
      { name: 'Nůžky a prostřihovače', desc: CONTACT_NOTE },
      { name: 'Rázové utahováky', desc: CONTACT_NOTE },
      { name: 'Řezačky na dlažbu', desc: CONTACT_NOTE },
      { name: 'Stříkací pistole', desc: CONTACT_NOTE },
      { name: 'Sponkovací a hřebíkovací pistole', desc: CONTACT_NOTE },
      { name: 'Šroubováky', desc: CONTACT_NOTE },
      { name: 'Stavební rádia', desc: CONTACT_NOTE },
    ],
  },
  {
    id: 'kovoobrabeci-nastroje',
    name: 'Kovoobráběcí nástroje',
    subcategories: [
      { name: 'Frézy na kov', desc: CONTACT_NOTE },
      { name: 'Sady na opravu závitu', desc: CONTACT_NOTE },
      { name: 'Vrtací korunky', desc: CONTACT_NOTE },
      { name: 'Vrtáky do kovu', desc: CONTACT_NOTE },
      { name: 'Závitořezné nástroje', desc: CONTACT_NOTE },
      { name: 'Výstružníky a výhrubníky do kovu', desc: CONTACT_NOTE },
      { name: 'Záhlubníky do kovu', desc: CONTACT_NOTE },
      { name: 'Soustružnické nože a plotovary', desc: CONTACT_NOTE },
      { name: 'Závitořezné hlavy', desc: CONTACT_NOTE },
      { name: 'Pilové kotouče a pásy na kov', desc: CONTACT_NOTE },
      { name: 'Břitové destičky a držáky', desc: CONTACT_NOTE },
      { name: 'Vroubkovací kolečka a držáky', desc: CONTACT_NOTE },
      { name: 'Otočné hroty', desc: CONTACT_NOTE },
      { name: 'Tváření otvorů – Thermidrill', desc: CONTACT_NOTE },
      { name: 'Vrtačková sklíčidla', desc: CONTACT_NOTE },
      { name: 'Trny k vrtačkovým sklíčidlům', desc: CONTACT_NOTE },
      { name: 'Redukční pouzdra s MK', desc: CONTACT_NOTE },
      { name: 'Soustružnická univerzální sklíčidla', desc: CONTACT_NOTE },
      { name: 'Vytahovače zalomených šroubů', desc: CONTACT_NOTE },
    ],
  },
  {
    id: 'manipulacni-technika',
    name: 'Manipulační technika',
    subcategories: [
      { name: 'Hydraulické vozíky a zdvihací technika', desc: CONTACT_NOTE },
      { name: 'Řetězy a lana', desc: CONTACT_NOTE },
      { name: 'Vázací prostředky', desc: CONTACT_NOTE },
      { name: 'Kladkostroje a zvedáky', desc: CONTACT_NOTE },
    ],
  },
  {
    id: 'merici-nastroje',
    name: 'Měřící nástroje',
    subcategories: [
      { name: 'Posuvná měřítka', desc: CONTACT_NOTE },
      { name: 'Mikrometry', desc: CONTACT_NOTE },
      { name: 'Úhloměry', desc: CONTACT_NOTE },
      { name: 'Vodováhy', desc: CONTACT_NOTE },
      { name: 'Laserové dálkoměry', desc: CONTACT_NOTE },
      { name: 'Teploměry a termokamery', desc: CONTACT_NOTE },
      { name: 'Tachometry', desc: CONTACT_NOTE },
      { name: 'Kleštové měřáky a multimetry', desc: CONTACT_NOTE },
    ],
  },
  {
    id: 'kovoobrabeci-stroje',
    name: 'Kovoobráběcí stroje',
    subcategories: [
      { name: 'Soustruhy', desc: CONTACT_NOTE },
      { name: 'Frézky', desc: CONTACT_NOTE },
      { name: 'Vrtací stroje', desc: CONTACT_NOTE },
      { name: 'Pásové a kotoučové pily na kov', desc: CONTACT_NOTE },
      { name: 'Ohraňovací stroje', desc: CONTACT_NOTE },
    ],
  },
  {
    id: 'drevoobrabeci-stroje',
    name: 'Dřevoobráběcí stroje',
    subcategories: [
      { name: 'Stolní okružní pily', desc: CONTACT_NOTE },
      { name: 'Spodní frézky', desc: CONTACT_NOTE },
      { name: 'Tloušťkovací hoblíky', desc: CONTACT_NOTE },
      { name: 'Orovnávací hoblíky', desc: CONTACT_NOTE },
      { name: 'Pásové pily na dřevo', desc: CONTACT_NOTE },
    ],
  },
  {
    id: 'ochranne-pomucky',
    name: 'Ochranné pomůcky',
    subcategories: [
      {
        name: 'Ochrana dýchacích cest',
        desc: 'Bez ochrany dýchacích cest vystavujete organismus škodlivinám. Ve spolupráci se světovými výrobci připravili jsme pro vás širokou škálu produktů.',
        brands: ['3M', 'ESAB', 'Červa'],
        items: [
          'Respirátory',
          'Masky a polomasky',
          'Jednorázové roušky',
          'Jednorázové polomasky',
          'Filtry pro masky a polomasky',
          'Příslušenství',
        ],
      },
      { name: 'Ochrana očí a obličeje', desc: CONTACT_NOTE },
      { name: 'Ochranné obleky', desc: CONTACT_NOTE },
      { name: 'Ochrana sluchu', desc: CONTACT_NOTE },
      { name: 'Rukavice', desc: CONTACT_NOTE },
    ],
  },
  {
    id: 'plyn-a-plynove-horaky',
    name: 'Plyn a plynové hořáky',
    subcategories: [
      { name: 'Plynové hořáky', desc: CONTACT_NOTE },
      { name: 'Regulátory tlaku', desc: CONTACT_NOTE },
      { name: 'Hadice a příslušenství', desc: CONTACT_NOTE },
      { name: 'Tlakové láhve', desc: CONTACT_NOTE },
    ],
  },
  {
    id: 'rucni-naradi',
    name: 'Ruční nářadí',
    subcategories: [
      {
        name: 'Gola nářadí',
        desc: 'V naší nabídce naleznete široký sortiment sad a jednotlivých kusů gola nářadí pro každého kutila i profesionála.',
        brands: ['Tona Expert', 'Proxxon', 'Facom', 'Stanley', 'Stahlwille', 'Extol', 'Narex', 'BGS', '4CZech', 'Kennedy'],
        items: [
          'Sady',
          'Ráčny, vratidla, ovladače',
          'Hlavice 6hranné',
          'Hlavice 12hranné',
          'Hlavice Imbus a Torx',
          'Redukce, prodloužení, adaptéry',
          'Průmyslové (kované) hlavice',
        ],
      },
      { name: 'Dláta', desc: CONTACT_NOTE },
      { name: 'Hasáky', desc: CONTACT_NOTE },
      { name: 'Kladiva, palice a paličky', desc: CONTACT_NOTE },
      { name: 'Kleště', desc: CONTACT_NOTE },
      { name: 'Klíče', desc: CONTACT_NOTE },
      { name: 'Kufry a pořadače na nářadí', desc: CONTACT_NOTE },
      { name: 'Nůžky na plech', desc: CONTACT_NOTE },
      { name: 'Pilníky', desc: CONTACT_NOTE },
      { name: 'Průbojníky a důlkovače', desc: CONTACT_NOTE },
      { name: 'Sady bitů', desc: CONTACT_NOTE },
      { name: 'Sekáče', desc: CONTACT_NOTE },
      { name: 'Svěrky a svorky', desc: CONTACT_NOTE },
      { name: 'Svěráky', desc: CONTACT_NOTE },
      { name: 'Šroubováky', desc: CONTACT_NOTE },
      { name: 'Nože', desc: CONTACT_NOTE },
      { name: 'Mazací lisy', desc: CONTACT_NOTE },
      { name: 'Ruční pily', desc: CONTACT_NOTE },
      { name: 'Sponkovací pistole a kladiva', desc: CONTACT_NOTE },
    ],
  },
  {
    id: 'pridavne-svarovaci-materialy',
    name: 'Přídavné svařovací materiály',
    subcategories: [
      { name: 'Svařovací elektrody', desc: CONTACT_NOTE },
      { name: 'Svařovací dráty MIG/MAG', desc: CONTACT_NOTE },
      { name: 'Svařovací dráty TIG', desc: CONTACT_NOTE },
      { name: 'Tavidla a prášky', desc: CONTACT_NOTE },
      { name: 'Svařovací pásky', desc: CONTACT_NOTE },
    ],
  },
  {
    id: 'svarovaci-technika',
    name: 'Svařovací technika',
    subcategories: [
      {
        name: 'Svařovací metoda MMA',
        desc: 'Nabízíme svařovací stroje pro metodu MMA (obalenou elektrodou). Vhodné pro svařování konstrukčních ocelí, nerezových ocelí a litiny. Kontaktujte nás pro aktuální nabídku a technické parametry.',
      },
      {
        name: 'Svařovací metoda MIG/MAG',
        desc: 'Svářečky MIG/MAG pro profesionální i hobby použití. Vhodné pro svařování ocelí, nerezových ocelí a hliníku. Kontaktujte nás pro aktuální nabídku.',
      },
      {
        name: 'Svařovací metoda TIG',
        desc: 'Svářečky TIG/WIG pro přesné svařování nerezových ocelí, hliníku a speciálních slitin. Kontaktujte nás pro aktuální nabídku.',
      },
      { name: 'Plazmové řezací stroje', desc: CONTACT_NOTE },
      { name: 'Svařovací kukly', desc: CONTACT_NOTE },
      { name: 'Svařovací hořáky', desc: CONTACT_NOTE },
      { name: 'Příslušenství pro hořáky', desc: CONTACT_NOTE },
      { name: 'Tlakové láhve', desc: CONTACT_NOTE },
      { name: 'Chemie', desc: CONTACT_NOTE },
      { name: 'Svářečky plastů', desc: CONTACT_NOTE },
    ],
  },
  {
    id: 'vzduchotechnika',
    name: 'Vzduchotechnika',
    subcategories: [
      { name: 'Kompresory', desc: CONTACT_NOTE },
      { name: 'Vzduchové nástroje', desc: CONTACT_NOTE },
      { name: 'Hadice a spojky', desc: CONTACT_NOTE },
      { name: 'Pneumatické utahováky', desc: CONTACT_NOTE },
      { name: 'Příslušenství', desc: CONTACT_NOTE },
    ],
  },
  {
    id: 'stavebni-technika',
    name: 'Stavební technika',
    subcategories: [
      { name: 'Míchačky', desc: CONTACT_NOTE },
      { name: 'Lešení a kozlíky', desc: CONTACT_NOTE },
      { name: 'Bourací kladiva', desc: CONTACT_NOTE },
      { name: 'Elektrocentrály', desc: CONTACT_NOTE },
      { name: 'Vibrační desky', desc: CONTACT_NOTE },
    ],
  },
  {
    id: 'zahrada',
    name: 'Zahrada',
    subcategories: [
      { name: 'Zahradní nářadí', desc: CONTACT_NOTE },
      { name: 'Závlahy', desc: CONTACT_NOTE },
      { name: 'Nůžky a zahradní kleště', desc: CONTACT_NOTE },
    ],
  },
  {
    id: 'znackovace-a-popisovace',
    name: 'Značkovače a popisovače',
    subcategories: [
      { name: 'Průmyslové značkovače', desc: CONTACT_NOTE },
      { name: 'Štítkovače', desc: CONTACT_NOTE },
      { name: 'Popisovací přístroje', desc: CONTACT_NOTE },
    ],
  },
  {
    id: 'cistici-technika',
    name: 'Čistící technika',
    subcategories: [
      { name: 'Vysokotlaké čističe', desc: CONTACT_NOTE },
      { name: 'Průmyslové vysavače', desc: CONTACT_NOTE },
      { name: 'Podlahové mycí stroje', desc: CONTACT_NOTE },
      { name: 'Čistící chemie', desc: CONTACT_NOTE },
    ],
  },
  {
    id: 'repas-akumulatoru',
    name: 'Repas akumulátorů',
    subcategories: [
      {
        name: 'Repas akumulátorů',
        desc: 'Provádíme opravy a repasování akumulátorů pro veškeré elektrické nářadí. Prodloužíte tak životnost svého nářadí za zlomek ceny nového akumulátoru. Kontaktujte nás pro více informací.',
      },
    ],
  },
  {
    id: 'pujcovna-naradi',
    name: 'Půjčovna nářadí',
    subcategories: [
      {
        name: 'Půjčovna nářadí',
        desc: 'Nabízíme krátkodobý i dlouhodobý pronájem nářadí a strojů. Kompletní ceník a podmínky pronájmu naleznete na naší stránce Půjčovna nářadí.',
      },
    ],
  },
  {
    id: 'zahradni-technika',
    name: 'Zahradní technika',
    subcategories: [
      { name: 'Sekačky na trávu', desc: CONTACT_NOTE },
      { name: 'Křovinořezy', desc: CONTACT_NOTE },
      { name: 'Motorové pily', desc: CONTACT_NOTE },
      { name: 'Fukary', desc: CONTACT_NOTE },
      { name: 'Zahradní traktory', desc: CONTACT_NOTE },
    ],
  },
];

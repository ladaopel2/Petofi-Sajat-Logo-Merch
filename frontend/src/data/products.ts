// Bemutató adatok a wireframe alapján, nem valódi készlet.
import type { categories } from './navigation';
export type Category = typeof categories[number][0];
export type ProductKind = 'clothing' | 'simple' | 'color' | 'image' | 'text' | 'voucher';
export type Product = { kind?: ProductKind; sizes?: readonly string[]; colors?: readonly string[]; id: string; name: string; description: string; price: number; category: Category };
export const latestProducts: readonly Product[] = [
  { id: 'mintas-polo', name: 'Mintás póló', description: 'Pamut, egyedi nyomat.', price: 4990, category: 'polok' },
  { id: 'premium-pulover', name: 'Prémium pulóver', description: 'Puha, kényelmes viselet.', price: 9990, category: 'puloverek' },
  { id: 'egyedi-bogre', name: 'Egyedi bögre', description: 'Saját mintával kérhető.', price: 3490, category: 'bogrek', kind: 'image' },
  { id: 'vaszontaska', name: 'Vászontáska', description: 'Praktikus mindennapokra.', price: 2990, category: 'vaszontaskak' },
  { id: 'telefontok', name: 'Telefontok', description: 'Személyre szabható tok.', price: 4990, category: 'telefontokok', kind: 'image', colors: ['Fekete', 'Fehér'] },
  { id: 'kulcstarto', name: 'Kulcstartó', description: 'Apró, egyedi kiegészítő.', price: 1490, category: 'kiegeszitok' },
] as const;
export const products: readonly Product[] = [
  ...latestProducts,
  { id: 'klasszikus-polo', name: 'Klasszikus póló', description: 'Egyszínű pamut póló.', price: 3990, category: 'polok' },
  { id: 'kapucnis-pulover', name: 'Kapucnis pulóver', description: 'Kényelmes kapucnis modell.', price: 11990, category: 'puloverek' },
  { id: 'keramia-bogre', name: 'Kerámia bögre', description: 'Mindennapi használatra.', price: 2490, category: 'bogrek' },
  { id: 'karkoto', name: 'Karkötő', description: 'Egyedi kiegészítő.', price: 1990, category: 'kiegeszitok' },
  { id: 'kituzo', name: 'Kitűző', description: 'Dekoratív kitűző.', price: 990, category: 'kiegeszitok' },
  { id: 'penztarca', name: 'Pénztárca', description: 'Praktikus kiegészítő.', price: 3990, category: 'kiegeszitok' },
  { id: 'mintas-taska', name: 'Mintás vászontáska', description: 'Nyomtatott vászontáska.', price: 3990, category: 'vaszontaskak' },
  { id: 'atlatszo-tok', name: 'Átlátszó telefontok', description: 'Egyszerű védőtok.', price: 2990, category: 'telefontokok' },
  { id: 'toll', name: 'Toll', description: 'Mindennapi íráshoz.', price: 790, category: 'iroeszkozok' },
  { id: 'ceruza', name: 'Ceruza', description: 'Grafitceruza.', price: 490, category: 'iroeszkozok' },
  { id: 'sajat-mintas-polo', name: 'Saját mintás póló', description: 'Feltölthető mintával tervezhető.', price: 5990, category: 'egyedi', kind: 'image', sizes: ['S','M','L','XL','XXL'], colors: ['Fekete','Fehér','Piros'] },
  { id: 'sajat-mintas-bogre', name: 'Saját mintás bögre', description: 'Egyedi képpel tervezhető.', price: 4490, category: 'egyedi', kind: 'image' },
  { id: 'egyedi-karkoto', name: 'Feliratos karkötő', description: 'Saját felirattal.', price: 2490, category: 'egyedi', kind: 'text', colors: ['Fekete', 'Fehér', 'Piros'] },
  { id: 'egyedi-toll', name: 'Feliratos toll', description: 'Saját felirattal.', price: 1490, category: 'egyedi', kind: 'text', colors: ['Fekete', 'Fehér', 'Piros'] },
  { id: 'utalvany-5000', name: '5 000 Ft-os ajándékutalvány', description: 'Demó ajándékutalvány.', price: 5000, category: 'ajandekutalvany' },
  { id: 'utalvany-10000', name: '10 000 Ft-os ajándékutalvány', description: 'Demó ajándékutalvány.', price: 10000, category: 'ajandekutalvany' },
];
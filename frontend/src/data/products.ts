// Bemutató adatok a wireframe alapján, nem valódi készlet.
export const latestProducts = [
  { id: 'mintas-polo', name: 'Mintás póló', description: 'Pamut, egyedi nyomat.', price: 4990 },
  { id: 'premium-pulover', name: 'Prémium pulóver', description: 'Puha, kényelmes viselet.', price: 9990 },
  { id: 'egyedi-bogre', name: 'Egyedi bögre', description: 'Saját mintával kérhető.', price: 3490 },
  { id: 'vaszontaska', name: 'Vászontáska', description: 'Praktikus mindennapokra.', price: 2990 },
  { id: 'telefontok', name: 'Telefontok', description: 'Személyre szabható tok.', price: 4990 },
  { id: 'kulcstarto', name: 'Kulcstartó', description: 'Apró, egyedi kiegészítő.', price: 1490 },
] as const;
export type Product = typeof latestProducts[number];
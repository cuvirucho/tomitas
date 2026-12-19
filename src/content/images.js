// Fotografías curadas de Unsplash. Cada URL usa el CDN con params para
// servir el tamaño adecuado. Las ids están verificadas como gastronómicas,
// ambientales u oficio culinario. Si una imagen falla, se puede sustituir
// cambiando únicamente el id.
const u = (id, w = 1800, q = 80) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const img = {
  // Hero — plato/tomate asado dramático
  hero: u("1568901346375-23c9450c58cd", 2400, 85),
  heroSmall: u("1568901346375-23c9450c58cd", 1200, 75),

  // Detalles del plato
  detailTexture: u("1582284540020-8acbe03f4924", 1400),
  detailCut: u("1518977676601-b53f82aba655", 1400),
  detailSmoke: u("1504754524776-8f4f37790ca0", 1400),
  dishMain: u("1600891964599-f61ba0e24092", 1800, 85),

  // Ingredientes
  ingTomato: u("1546470427-e60d4e7c7f5b", 800),
  ingRosemary: u("1515543904379-3d757afe72e4", 800),
  ingYolk: u("1510626176961-4b57d4fbad03", 800),
  ingBread: u("1509440159596-0249088772ff", 800),
  ingSalt: u("1518110925495-b37653e01d55", 800),

  // Historia
  storyGarden: u("1416879595882-3373a0480b5b", 1800),
  storyHands: u("1556909114-f6e7ad7d3136", 1800),
  storyEmber: u("1529694157872-4e0c0f3b238b", 1400),

  // Creadores (contenido de demostración — rostros editoriales)
  chefA: u("1577219491135-ce391730fb2c", 1200),
  chefB: u("1583394293214-28ded15ee548", 1200),

  // Galería
  gal1: u("1414235077428-338989a2e8c0", 1400),
  gal2: u("1476224203421-9ac39bcb3327", 1400),
  gal3: u("1467003909585-2f8a72700288", 1400),
  gal4: u("1555939594-58d7cb561ad1", 1400),
  gal5: u("1484723091739-30a097e8f929", 1400),
  gal6: u("1600891964092-4316c288032e", 1400),

  // Cierre
  closing: u("1559847844-5315695dadae", 1800, 85),
};

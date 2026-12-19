import { img } from "./images.js";

export const dish = {
  name: "Corazón de Huerta",
  vowel: "Un plato. Una memoria.",
  tagline: "Lo que la tierra guarda, el fuego lo devuelve.",
  intro:
    "Un tomate rustido lentamente sobre brasa de sarmiento, relleno de su propia pulpa confitada con aceite de romero y coronado por una emulsión ahumada de yema curada. Humildad convertida en liturgia.",
  heroImage: img.hero,
};

export const artSection = {
  dropcap: "C",
  lead:
    "ada Corazón de Huerta exige tres días: uno para secar el fruto al sol de poniente, otro para confitarlo a baja temperatura en su propio jugo con romero fresco, y un último para dormir bajo sal gris antes de encontrarse con la brasa.",
  paragraph:
    "El resultado no es una receta: es un gesto. Un tomate que ha aprendido a comportarse como una vieira, como un corazón de alcachofa, como la memoria de una tarde de agosto. En el centro, la emulsión ahumada envuelve la yema curada, y el polvo de pan negro cierra la composición con una textura casi de ceniza.",
  details: [
    {
      img: img.detailTexture,
      label: "La piel",
      note: "Pelada en frío. Vidriada por la brasa.",
    },
    {
      img: img.detailCut,
      label: "El corte",
      note: "Cuatro gajos iguales. Una herida honesta.",
    },
    {
      img: img.detailSmoke,
      label: "El humo",
      note: "Sarmiento del valle. Siete minutos exactos.",
    },
  ],
  techniques: [
    "Deshidratado lento al sol (72 horas).",
    "Confitado en aceite de romero a 62 °C.",
    "Curado en sal gris de Guérande.",
    "Rustido final en brasa de sarmiento.",
    "Emulsión ahumada de yema curada y manteca tostada.",
  ],
};

export const ingredients = [
  {
    roman: "I",
    name: "Tomate de huerta",
    img: img.ingTomato,
    note:
      "Variedad rosa de temporada corta. Lo elegimos cuando pesa como un pensamiento. Es el único protagonista: todo lo demás le sirve.",
  },
  {
    roman: "II",
    name: "Romero fresco",
    img: img.ingRosemary,
    note:
      "Cortado al amanecer. Lo usamos para aromatizar el aceite del confitado. Su amargor equilibra la dulzura del fruto rustido.",
  },
  {
    roman: "III",
    name: "Yema curada",
    img: img.ingYolk,
    note:
      "Doce días en sal, azúcar y ceniza de haya. Su textura de cera rubia aporta el peso que un plato vegetal necesita.",
  },
  {
    roman: "IV",
    name: "Pan negro",
    img: img.ingBread,
    note:
      "Horneado con malta tostada, secado y pulverizado. Devuelve al plato el sabor del campo trillado, del grano, de la tierra.",
  },
  {
    roman: "V",
    name: "Sal gris marina",
    img: img.ingSalt,
    note:
      "Cristales irregulares cosechados a mano en Guérande. Puntúa el final del bocado como un silencio.",
  },
];

export const story = {
  eyebrow: "La historia",
  title: "El huerto que nunca cerraba",
  pullquote:
    "Mi abuela decía que un tomate maduro se oía. Que si acercabas la oreja, escuchabas la tarde que lo había criado.",
  paragraphs: [
    "El Corazón de Huerta nace en un verano de infancia. En un pueblo pequeño donde el huerto era la prolongación de la cocina, y la cocina la prolongación de la mesa. No había recetas escritas: había memoria, manos y temporada.",
    "Años después, el chef recuerda un gesto concreto: su abuela cortando un tomate rosa con un cuchillo sin filo, dejando que el fruto se abriera solo bajo el peso. Nada de vinagre, nada de hierbas. Un hilo de aceite y una pizca de sal. Esa escena es todo el plato.",
    "Toda la técnica, los tres días, la emulsión ahumada, el pan negro, el romero cortado al amanecer, no son adornos. Son herramientas para devolverle al comensal esa tarde de agosto. Para que, al partir el gajo, el huerto vuelva a abrirse.",
    "Cada Corazón de Huerta se sirve en silencio. Sin explicación previa. El plato llega, se parte, y entonces, solo entonces, aparece la historia.",
  ],
  aside: {
    img: img.storyEmber,
    caption: "Sarmiento del valle, quemado en seco.",
  },
};

export const creators = [
  {
    nameFirst: "Chef",
    nameLast: "Tomitas",
    role: "Cocinero · Director creativo",
    img: img.chefA,
    philosophy:
      "No cocino productos, cocino lugares. Un plato es un atlas pequeño que se come en diez minutos.",
    about:
      "Formado entre el campo y las cocinas de autor del sur de Europa, firma una cocina de aparente simplicidad obsesionada con la temporada y la memoria del paisaje.",
    quote:
      "«El fuego no transforma el tomate. Lo revela».",
  },
  {
    nameFirst: "Alba",
    nameLast: "Vidal",
    role: "Jefa de sala · Dirección de experiencia",
    img: img.chefB,
    philosophy:
      "Un plato empieza antes de llegar a la mesa. La luz, el silencio y la cerámica son los tres primeros bocados.",
    about:
      "Diseña el recorrido sensorial del comedor: la cerámica artesana, la temperatura del comedor, el ritmo entre pases, la manera de servir.",
    quote:
      "«Servimos despacio porque el silencio también es ingrediente».",
  },
];

export const closing = {
  phrase:
    "No es solamente un plato. Es una historia que merece ser probada.",
  ctaPrimary: "Reservar una mesa",
  ctaSecondary: "Volver al inicio",
};

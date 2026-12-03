import { getService, tx, type L10n } from "@/lib/content";

export const brands = ["Botox", "Letybo", "Xeomin", "Juvéderm", "Radiesse", "Revanesse", "SKINVIVE", "VAMP"];

export const signatures: {
  slug: string;
  image: string;
  from: string;
  name: L10n;
  summary: L10n;
}[] = [
  {
    slug: "neurotoxins",
    image: "/photos/svc-neurotoxins.webp",
    from: "$100",
    name: tx("Botox & neurotoxin injections", "Ботокс и нейротоксин", "Bótox y neurotoxina"),
    summary: tx(
      "Softening expression lines while keeping your face expressive.",
      "Смягчаем мимические линии, сохраняя живое выражение лица.",
      "Suavizamos las líneas de expresión y conservamos el movimiento del rostro.",
    ),
  },
  {
    slug: "dermal-fillers",
    image: "/photos/svc-dermal-fillers.webp",
    from: "$550",
    name: tx("Dermal fillers", "Филлеры", "Rellenos dérmicos"),
    summary: tx(
      "Balanced volume and contour, planned for your features.",
      "Объём и контур, подобранные под ваши черты.",
      "Volumen y contorno equilibrados, pensados para tus rasgos.",
    ),
  },
  {
    slug: "lip-filler",
    image: "/photos/svc-lip-filler.webp",
    from: "$100",
    name: tx("Lip filler", "Филлер губ", "Relleno de labios"),
    summary: tx(
      "Defined, hydrated lips that suit your face.",
      "Чёткий контур и увлажнение, которые подходят именно вашему лицу.",
      "Labios definidos e hidratados, acordes con tu rostro.",
    ),
  },
  {
    slug: "skin-boosters",
    image: "/photos/svc-skin-boosters.webp",
    from: "$200",
    name: tx("Skin boosters, PRP & mesotherapy", "Скинбустеры, PRP и мезотерапия", "Skin boosters, PRP y mesoterapia"),
    summary: tx(
      "Hydration, glow and texture from within.",
      "Увлажнение, сияние и более ровная текстура изнутри.",
      "Hidratación, luminosidad y mejor textura desde dentro.",
    ),
  },
  {
    slug: "aerolase",
    image: "/photos/svc-aerolase-laser.webp",
    from: "$350",
    name: tx("Aerolase laser", "Лазер Aerolase", "Láser Aerolase"),
    summary: tx(
      "One laser platform for redness, pigment and breakouts.",
      "Одна лазерная платформа для покраснения, пигмента и высыпаний.",
      "Una plataforma láser para rojez, pigmento y brotes.",
    ),
  },
  {
    slug: "services",
    image: "/photos/svc-facials-peels.webp",
    from: "$250",
    name: tx("Medical facials & chemical peels", "Медицинские уходы и пилинги", "Faciales médicos y peelings"),
    summary: tx(
      "Clinical skin care for clarity, texture and tone.",
      "Клинический уход для более чистой кожи, ровной текстуры и тона.",
      "Cuidado clínico para mayor claridad, mejor textura y tono más parejo.",
    ),
  },
];

// `lead` is read before the price ("from $100"), `unit` under it ("per visit").
export type PriceTile = { slug: string; label: L10n; price: string; lead?: L10n; unit?: L10n };

// The home price panel never types a price twice: it reads the service list and the signature
// cards, and a missing slug throws here so the build fails instead of showing a stale number.
function servicePrice(slug: string) {
  const service = getService(slug);
  if (!service) throw new Error(`priceTiles: no service "${slug}"`);
  return { price: service.price, unit: service.unit };
}

function signaturePrice(slug: string) {
  const signature = signatures.find((item) => item.slug === slug);
  if (!signature) throw new Error(`priceTiles: no signature "${slug}"`);
  return { price: signature.from };
}

const from = tx("from", "от", "desde");

export const priceTiles: PriceTile[] = [
  { slug: "consultation", label: tx("Consultation", "Консультация", "Consulta"), ...servicePrice("consultation") },
  { slug: "neurotoxins", label: tx("Botox", "Ботокс", "Bótox"), lead: from, ...signaturePrice("neurotoxins") },
  { slug: "dermal-fillers", label: tx("Fillers", "Филлеры", "Rellenos"), lead: from, ...signaturePrice("dermal-fillers") },
  // The service unit reads "from, per area": its "from" moves before the price, the rest stays under it.
  {
    slug: "aerolase",
    label: tx("Laser", "Лазер", "Láser"),
    lead: from,
    ...servicePrice("aerolase"),
    unit: tx("per area", "за зону", "por zona"),
  },
];

export const reviews: { quote: L10n; tag: L10n }[] = [
  {
    tag: tx("Botox", "Ботокс", "Bótox"),
    quote: tx(
      "They didn't jump straight into treatment. The consultation was thorough, and they asked about my health history and medications first.",
      "К процедуре сразу не перешли. Консультация была подробной: сначала спросили про здоровье и лекарства.",
      "No pasaron directo al tratamiento. La consulta fue completa y primero preguntaron por mi historial y los medicamentos.",
    ),
  },
  {
    tag: tx("Lip filler", "Филлер губ", "Relleno de labios"),
    quote: tx(
      "I was ready to be talked into more. Instead they suggested we start conservatively. The full price was on the table before I decided.",
      "Я уже ждала, что меня будут уговаривать на большее. Вместо этого предложили начать с малого. Полную цену назвали до того, как я приняла решение.",
      "Estaba lista para que me convencieran de hacer más. En cambio, sugirieron empezar con poco. El precio completo quedó claro antes de decidir.",
    ),
  },
  {
    tag: tx("Skin boosters", "Скинбустеры", "Skin boosters"),
    quote: tx(
      "I saw one provider for the consult and another for follow-up, and they had clearly spoken. It felt coordinated.",
      "На консультации был один врач, на контроле другой, и было видно, что они сверились. Ощущение слаженной команды.",
      "Vi a una persona en la consulta y a otra en el control, y claramente se habían coordinado. Se sintió como un equipo.",
    ),
  },
  {
    tag: tx("Laser", "Лазер", "Láser"),
    quote: tx(
      "They spent real time assessing my skin before recommending anything, and explained timing and aftercare. No surprise costs.",
      "Сначала долго смотрели кожу и только потом что-то советовали. Сроки и уход объяснили. Скрытых сумм не было.",
      "Se tomaron el tiempo de evaluar mi piel antes de recomendar nada, y explicaron tiempos y cuidados. Sin costos sorpresa.",
    ),
  },
  {
    tag: tx("Consultation", "Консультация", "Consulta"),
    quote: tx(
      "I asked for a treatment and they said “not now” might be the better answer. That honesty is why I trusted them.",
      "Я просила процедуру, а мне сказали, что лучше пока не делать. Именно из-за этой честности я им доверилась.",
      "Pedí un tratamiento y me dijeron que «ahora no» podía ser la mejor respuesta. Por esa honestidad confié.",
    ),
  },
  {
    tag: tx("Facial balancing", "Баланс лица", "Equilibrio facial"),
    quote: tx(
      "They told me a different treatment would suit my goals better, and didn't just do what I asked for.",
      "Сказали, что моей задаче лучше подойдёт другая процедура, и не сделали просто то, о чём я просила.",
      "Me dijeron que otro tratamiento encajaba mejor con mi objetivo, y no se limitaron a hacer lo que yo pedía.",
    ),
  },
];

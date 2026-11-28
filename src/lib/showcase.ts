import { tx, type L10n } from "@/lib/content";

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
      "Смягчает мимические линии и оставляет лицо живым.",
      "Suaviza las líneas de expresión y deja el rostro vivo.",
    ),
  },
  {
    slug: "dermal-fillers",
    image: "/photos/svc-dermal-fillers.webp",
    from: "$550",
    name: tx("Dermal fillers", "Филлеры", "Rellenos dérmicos"),
    summary: tx(
      "Balanced volume and contour, planned for your features.",
      "Объём и контур, собранные под ваши черты.",
      "Volumen y contorno equilibrados, según tus rasgos.",
    ),
  },
  {
    slug: "lip-filler",
    image: "/photos/svc-lip-filler.webp",
    from: "$100",
    name: tx("Lip filler", "Филлер губ", "Relleno de labios"),
    summary: tx(
      "Defined, hydrated lips that suit your face.",
      "Чёткий контур и увлажнение, которые подходят лицу.",
      "Labios definidos e hidratados, a la medida del rostro.",
    ),
  },
  {
    slug: "skin-boosters",
    image: "/photos/svc-skin-boosters.webp",
    from: "$200",
    name: tx("Skin boosters, PRP & mesotherapy", "Скинбустеры, PRP и мезотерапия", "Skin boosters, PRP y mesoterapia"),
    summary: tx(
      "Hydration, glow and texture from within.",
      "Увлажнение, сияние и текстура изнутри.",
      "Hidratación, brillo y textura desde dentro.",
    ),
  },
  {
    slug: "aerolase",
    image: "/photos/svc-aerolase-laser.webp",
    from: "$350",
    name: tx("Aerolase laser", "Лазер Aerolase", "Láser Aerolase"),
    summary: tx(
      "One laser platform for redness, pigment and breakouts.",
      "Одна лазерная платформа для красноты, пигмента и высыпаний.",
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
      "Клинический уход за чистотой, текстурой и тоном.",
      "Cuidado clínico para claridad, textura y tono.",
    ),
  },
];

export const reviews: { quote: L10n; tag: L10n }[] = [
  {
    tag: tx("Botox", "Ботокс", "Bótox"),
    quote: tx(
      "They didn't jump straight into treatment. The consultation was thorough, and they asked about my health history and medications first.",
      "Не бросились сразу к процедуре. Консультация была подробной, сначала спросили историю здоровья и препараты.",
      "No fueron directo al tratamiento. La consulta fue completa y primero preguntaron por el historial y los medicamentos.",
    ),
  },
  {
    tag: tx("Lip filler", "Филлер губ", "Relleno de labios"),
    quote: tx(
      "I was ready to be talked into more. Instead they suggested we start conservatively. The full price was on the table before I decided.",
      "Я ждала, что меня уговорят на большее. Предложили начать с малого. Полную цену назвали до решения.",
      "Esperaba que me convencieran de más. Sugirieron empezar con poco. El precio completo estuvo claro antes de decidir.",
    ),
  },
  {
    tag: tx("Skin boosters", "Скинбустеры", "Skin boosters"),
    quote: tx(
      "I saw one provider for the consult and another for follow-up, and they had clearly spoken. It felt coordinated.",
      "На консультации был один врач, на контроле другой, и они явно сверились. Ощущение слаженной команды.",
      "Una persona en la consulta y otra en el control, y claramente se habían hablado. Se sintió coordinado.",
    ),
  },
  {
    tag: tx("Laser", "Лазер", "Láser"),
    quote: tx(
      "They spent real time assessing my skin before recommending anything, and explained timing and aftercare. No surprise costs.",
      "Сначала долго смотрели кожу и только потом что-то советовали. Сроки и уход объяснили. Без скрытых сумм.",
      "Evaluaron la piel con calma antes de recomendar algo, y explicaron tiempos y cuidados. Sin costos sorpresa.",
    ),
  },
  {
    tag: tx("Consultation", "Консультация", "Consulta"),
    quote: tx(
      "I asked for a treatment and they said “not now” might be the better answer. That honesty is why I trusted them.",
      "Я просила процедуру, а мне сказали, что лучше «не сейчас». Из-за этой честности я и осталась.",
      "Pedí un tratamiento y me dijeron que «ahora no» podía ser mejor. Por esa honestidad confié.",
    ),
  },
  {
    tag: tx("Facial balancing", "Баланс лица", "Equilibrio facial"),
    quote: tx(
      "They told me a different treatment would suit my goals better, and didn't just do what I asked for.",
      "Сказали, что моей задаче лучше подойдёт другая процедура, и не сделали просто то, что я просила.",
      "Me dijeron que otro tratamiento encajaba mejor con mi objetivo, y no hicieron solo lo que pedí.",
    ),
  },
];

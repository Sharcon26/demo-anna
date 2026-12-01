import type { Locale } from "./locale";

export type L10n = Record<Locale, string>;

export const tx = (en: string, ru: string, es: string): L10n => ({ en, ru, es });

export const clinic = {
  name: "MED YOU SPA",
  legal: "MEDYOUSPA LLC",
  line: "Aesthetic & Wellness Clinic",
  address: "12550 Biscayne Blvd, North Miami, FL 33181",
  phone: "(754) 707-4337",
  phoneHref: "tel:+17547074337",
  email: "medyouspa@gmail.com",
  instagram: "https://www.instagram.com/medyouspa/",
  maps: "https://www.google.com/maps/search/?api=1&query=12550+Biscayne+Blvd%2C+North+Miami%2C+FL+33181",
  hours: tx(
    "Mon, Tue, Thu, Sat · from 10 AM, by appointment",
    "Пн, вт, чт, сб · с 10:00, по записи",
    "Lun, mar, jue, sáb · desde las 10 AM, con cita",
  ),
  timezone: tx("All times are Miami time (ET).", "Время Майами (ET).", "Horario de Miami (ET)."),
};

export const concerns = [
  {
    id: "lines",
    label: tx("Lines & wrinkles", "Морщины", "Líneas y arrugas"),
    note: tx("Forehead, frown lines, crow's feet", "Лоб, межбровье, «гусиные лапки»", "Frente, entrecejo, patas de gallo"),
  },
  {
    id: "volume",
    label: tx("Volume & contour", "Объём и контур", "Volumen y contorno"),
    note: tx("Cheeks, chin, jawline, temples", "Скулы, подбородок, линия челюсти, виски", "Mejillas, mentón, mandíbula, sienes"),
  },
  {
    id: "lips",
    label: tx("Lips", "Губы", "Labios"),
    note: tx("Definition, hydration, balance", "Контур, увлажнение, баланс", "Definición, hidratación, equilibrio"),
  },
  {
    id: "skin",
    label: tx("Skin quality", "Качество кожи", "Calidad de la piel"),
    note: tx("Hydration, glow, fine texture", "Увлажнение, сияние, текстура", "Hidratación, brillo, textura"),
  },
  {
    id: "pigment",
    label: tx("Pigment & redness", "Пигмент и покраснение", "Pigmento y rojez"),
    note: tx("Uneven tone, rosacea, vessels", "Неровный тон, розацеа, сосуды", "Tono irregular, rosácea, vasos"),
  },
  {
    id: "acne",
    label: tx("Acne & scars", "Акне и следы", "Acné y marcas"),
    note: tx("Breakouts and post-acne marks", "Высыпания и следы", "Brotes y marcas"),
  },
  {
    id: "body",
    label: tx("Body", "Тело", "Cuerpo"),
    note: tx("Localized areas, neck, hands", "Локальные зоны, шея, руки", "Zonas localizadas, cuello, manos"),
  },
  {
    id: "wellness",
    label: tx("Wellness & recovery", "Восстановление", "Bienestar"),
    note: tx("IV therapy, drainage, post-op care", "IV, дренаж, уход после операции", "IV, drenaje, cuidado postoperatorio"),
  },
] as const;

export type ConcernId = (typeof concerns)[number]["id"];

export type Service = {
  slug: string;
  concerns: ConcernId[];
  price: string;
  unit: L10n;
  name: L10n;
  summary: L10n;
  body: L10n;
  chosen: Record<Locale, string[]>;
  faqs: Record<Locale, { q: string; a: string }[]>;
};

const faq = (
  en: [string, string][],
  ru: [string, string][],
  es: [string, string][],
) => ({
  en: en.map(([q, a]) => ({ q, a })),
  ru: ru.map(([q, a]) => ({ q, a })),
  es: es.map(([q, a]) => ({ q, a })),
});

export const services: Service[] = [
  {
    slug: "consultation",
    concerns: [],
    price: "$250",
    unit: tx("per visit", "за визит", "por visita"),
    name: tx("Aesthetic consultation", "Эстетическая консультация", "Consulta estética"),
    summary: tx(
      "Every plan starts with a medical assessment.",
      "Любой план начинается с медицинской оценки.",
      "Todo plan empieza con una evaluación médica.",
    ),
    body: tx(
      "An aesthetic consultation is a one-on-one appointment where a medical provider assesses your skin, facial anatomy and health history, listens to your goals and recommends a treatment plan with the full cost. At MED YOU SPA in Miami every treatment starts here, and sometimes the honest answer is a different treatment, or no treatment yet.",
      "Консультация — личный приём: врач смотрит кожу, анатомию лица и историю здоровья, слышит задачу и предлагает план с полной стоимостью. В MED YOU SPA в Майами любое лечение начинается здесь. Иногда честный ответ — другая процедура или «пока не сейчас».",
      "La consulta es una cita individual: el proveedor evalúa la piel, la anatomía facial y el historial de salud, escucha el objetivo y propone un plan con el costo completo. En MED YOU SPA en Miami todo tratamiento empieza aquí. A veces la respuesta honesta es otro procedimiento, o todavía no.",
    ),
    chosen: {
      en: [
        "First visit, when you are not sure where to start",
        "Planning Botox, fillers, laser or a combined program",
        "A second opinion on previous injectables",
        "Timing treatment around an event, travel or surgery",
      ],
      ru: [
        "Первый визит, если неясно, с чего начать",
        "План ботокса, филлеров, лазера или комбинированной программы",
        "Второе мнение после предыдущих инъекций",
        "Подготовка к событию, поездке или операции",
      ],
      es: [
        "Primera visita, si no sabes por dónde empezar",
        "Un plan de bótox, rellenos, láser o un programa combinado",
        "Una segunda opinión sobre inyectables previos",
        "Coordinar un tratamiento con un evento, viaje o cirugía",
      ],
    },
    faqs: faq(
      [
        ["What happens at the consultation?", "Your provider asks about goals, health history, medications and previous treatments, examines your skin and facial structure, then explains options, timing, downtime and cost. You can decide later."],
        ["Is the fee credited toward treatment?", "We explain the consultation price, and whether it is credited toward treatment, when you book."],
        ["Do I have to treat the same day?", "No. The consultation is a medical assessment, not a sales appointment. You leave with a plan and a cost."],
      ],
      [
        ["Что происходит на консультации?", "Врач уточняет задачу, историю здоровья, препараты и прошлые процедуры, смотрит кожу и структуру лица и объясняет варианты, сроки, восстановление и стоимость. Решение можно принять позже."],
        ["Засчитывается ли стоимость консультации?", "Цену консультации и правило зачёта мы объясняем в момент записи."],
        ["Нужно ли делать процедуру в тот же день?", "Нет. Это медицинская оценка, а не продажа. Вы уходите с планом и стоимостью."],
      ],
      [
        ["¿Qué pasa en la consulta?", "El proveedor revisa objetivos, historial, medicamentos y tratamientos previos, examina la piel y la estructura facial y explica opciones, tiempos, recuperación y costo. Puedes decidir después."],
        ["¿El costo se acredita al tratamiento?", "Explicamos el precio de la consulta y si se acredita al tratamiento cuando reservas."],
        ["¿Tengo que tratarme el mismo día?", "No. Es una evaluación médica, no una cita de ventas. Te vas con un plan y un costo."],
      ],
    ),
  },
  {
    slug: "neurotoxins",
    concerns: ["lines"],
    price: "$10",
    unit: tx("per unit", "за единицу", "por unidad"),
    name: tx("Botox & neurotoxin", "Ботокс и нейротоксин", "Bótox y neurotoxina"),
    summary: tx(
      "Soften expression lines and keep the face expressive.",
      "Смягчить мимические линии и сохранить живое лицо.",
      "Suavizar líneas de expresión sin congelar el rostro.",
    ),
    body: tx(
      "Neurotoxin injections (botulinum toxin type A) relax selected muscles to soften dynamic wrinkles such as forehead lines, frown lines and crow’s feet. The dose is planned area by area after a medical assessment, aiming for a rested look rather than a frozen one. Botox, Letybo, Xeomin and other brands are not interchangeable unit for unit.",
      "Инъекции нейротоксина (ботулотоксин типа A) расслабляют выбранные мышцы и смягчают динамические морщины: лоб, межбровье, «гусиные лапки». Доза считается по зонам после осмотра. Цель — отдохнувшее лицо, а не маска. Botox, Letybo, Xeomin и другие бренды не переводятся один к одному по единицам.",
      "Las inyecciones de neurotoxina (toxina botulínica tipo A) relajan músculos seleccionados para suavizar arrugas dinámicas: frente, entrecejo y patas de gallo. La dosis se planifica por zona después de la evaluación. Buscamos un rostro descansado, no congelado. Botox, Letybo, Xeomin y otras marcas no se convierten unidad por unidad.",
    ),
    chosen: {
      en: ["Forehead, frown lines and crow’s feet", "Lip flip", "Jaw tension and masseter slimming", "Neck bands and excessive underarm sweating, if appropriate"],
      ru: ["Лоб, межбровье и «гусиные лапки»", "Lip flip", "Напряжение жевательной мышцы", "Шея и повышенная потливость, если это вам подходит"],
      es: ["Frente, entrecejo y patas de gallo", "Lip flip", "Tensión del masetero", "Cuello e hiperhidrosis, si es adecuado para ti"],
    },
    faqs: faq(
      [
        ["How long does it last?", "For most people, about three to four months. It varies with the product, dose, area and metabolism."],
        ["How is the price calculated?", "Usually per unit. The number of units depends on the areas and your anatomy. With a regular injector the listed rate is $10 per unit; with a VIP master injector, $16 per unit. Final cost is confirmed before treatment."],
        ["Is there downtime?", "Usually none. You may be asked to avoid lying down, intense exercise and rubbing the area for several hours."],
      ],
      [
        ["Как долго держится?", "У большинства около трёх–четырёх месяцев. Срок зависит от препарата, дозы, зоны и обмена веществ."],
        ["Как считается цена?", "Обычно за единицу. Число единиц зависит от зон и анатомии. У обычного инжектора — $10 за единицу, у VIP master injector — $16. Итог подтверждают до процедуры."],
        ["Есть ли восстановление?", "Обычно нет. Несколько часов могут попросить не ложиться, не тренироваться интенсивно и не тереть зону."],
      ],
      [
        ["¿Cuánto dura?", "Para la mayoría, unos tres a cuatro meses. Varía según el producto, la dosis, la zona y el metabolismo."],
        ["¿Cómo se calcula el precio?", "Por unidad. El número depende de las zonas y tu anatomía. Con un inyector regular, $10 por unidad; con un VIP master injector, $16. El total se confirma antes del tratamiento."],
        ["¿Hay reposo?", "Normalmente no. Pueden pedirte evitar acostarte, el ejercicio intenso y frotar la zona durante unas horas."],
      ],
    ),
  },
  {
    slug: "dermal-fillers",
    concerns: ["volume"],
    price: "$750",
    unit: tx("per syringe", "за шприц", "por jeringa"),
    name: tx("Dermal fillers", "Филлеры", "Rellenos dérmicos"),
    summary: tx(
      "Volume and contour, planned around your features.",
      "Объём и контур под ваши пропорции.",
      "Volumen y contorno, pensados para tus rasgos.",
    ),
    body: tx(
      "Hyaluronic acid gels restore lost volume and define contours. The usual areas are cheeks, chin, jawline, temples and under-eye hollows, when you are a candidate. Amount and placement follow your proportions. Lips have their own plan.",
      "Гели гиалуроновой кислоты возвращают объём и собирают контур. Чаще всего это скулы, подбородок, линия челюсти, виски и носослёзная борозда — если вы кандидат. Объём и точки зависят от пропорций. Для губ есть отдельный план.",
      "Los geles de ácido hialurónico devuelven volumen y definen el contorno. Las zonas habituales son mejillas, mentón, mandíbula, sienes y ojeras, si eres candidata. La cantidad sigue tus proporciones. Los labios tienen su propio plan.",
    ),
    chosen: {
      en: ["Cheek lift and mid-face volume", "Chin and jawline", "Temples and tear troughs, if suitable", "Non-surgical nose shaping for the right candidate"],
      ru: ["Скулы и средняя треть", "Подбородок и линия челюсти", "Виски и носослёзная борозда, если подходите", "Безоперационная коррекция носа для подходящего кандидата"],
      es: ["Mejillas y tercio medio", "Mentón y línea mandibular", "Sienes y ojeras, si eres candidata", "Rinomodelación para la candidata adecuada"],
    },
    faqs: faq(
      [
        ["How long do fillers last?", "Often six months to more than a year, depending on the product, the area and how you metabolize it."],
        ["Can hyaluronic acid be dissolved?", "Yes, with hyaluronidase if needed. That is one reason it is the usual choice for the face."],
        ["How many syringes?", "It depends on the area and the goal. Many plans are staged. The amount and cost are explained before treatment."],
      ],
      [
        ["Как долго держатся филлеры?", "Часто от шести месяцев до года и дольше. Зависит от препарата, зоны и того, как организм его расходует."],
        ["Можно ли растворить гиалуроновую кислоту?", "Да, гиалуронидазой, если нужно. Поэтому для лица чаще выбирают именно её."],
        ["Сколько шприцев нужно?", "Зависит от зоны и задачи. Многие планы делают этапами. Объём и стоимость называют до процедуры."],
      ],
      [
        ["¿Cuánto duran los rellenos?", "A menudo de seis meses a más de un año, según el producto, la zona y tu metabolismo."],
        ["¿Se puede disolver el ácido hialurónico?", "Sí, con hialuronidasa si hace falta. Por eso suele ser la elección para el rostro."],
        ["¿Cuántas jeringas?", "Depende de la zona y del objetivo. Muchos planes se hacen por etapas. La cantidad y el costo se explican antes."],
      ],
    ),
  },
  {
    slug: "lip-filler",
    concerns: ["lips"],
    price: "$550",
    unit: tx("from", "от", "desde"),
    name: tx("Lip filler", "Филлер губ", "Relleno de labios"),
    summary: tx(
      "Definition, hydration and a shape that belongs to your face.",
      "Контур, увлажнение и форма, которая принадлежит вашему лицу.",
      "Definición, hidratación y una forma que pertenece a tu rostro.",
    ),
    body: tx(
      "Lip filler uses hyaluronic acid for definition, hydration, volume or symmetry. Plans range from a quiet natural look to techniques such as Russian lips, and we will say when less is more. A lip flip is different: a small dose of neurotoxin, no added volume.",
      "Филлер губ — гиалуроновая кислота для контура, увлажнения, объёма или симметрии. Есть тихий natural look и техники вроде Russian lips. Если лучше меньше — так и скажем. Lip flip — это другое: небольшая доза нейротоксина, без объёма.",
      "El relleno de labios usa ácido hialurónico para definición, hidratación, volumen o simetría. Hay un natural look discreto y técnicas como Russian lips. Si menos es más, lo diremos. El lip flip es otra cosa: una dosis pequeña de neurotoxina, sin volumen.",
    ),
    chosen: {
      en: ["First-time lip filler", "Hydration and a smoother lip line", "Border, symmetry and a lifted shape", "Refreshing lips that have lost volume"],
      ru: ["Первый филлер губ", "Увлажнение и более ровный контур", "Кайма, симметрия и приподнятая форма", "Губы, которые потеряли объём"],
      es: ["Primer relleno de labios", "Hidratación y un contorno más liso", "Borde, simetría y una forma elevada", "Labios que han perdido volumen"],
    },
    faqs: faq(
      [
        ["How long does lip filler last?", "Usually around six to twelve months. Lips move constantly, so filler breaks down faster here than in quieter areas."],
        ["What are the listed looks?", "Natural Look is $550. Lips to Kiss is $750. Russian Lips is $1,200. A lip flip with neurotoxin is $100. The right one is chosen at consultation."],
        ["How long does swelling last?", "Most visible for two or three days, settling over one to two weeks. The result is judged after swelling has gone."],
      ],
      [
        ["Как долго держится филлер губ?", "Обычно около шести–двенадцати месяцев. Губы постоянно двигаются, поэтому здесь препарат уходит быстрее."],
        ["Какие форматы в прайсе?", "Natural Look — $550. Lips to Kiss — $750. Russian Lips — $1 200. Lip flip нейротоксином — $100. Подходящий выбирают на консультации."],
        ["Сколько держится отёк?", "Сильнее всего два–три дня, уходит примерно за одну–две недели. Результат смотрят после отёка."],
      ],
      [
        ["¿Cuánto dura el relleno de labios?", "Unos seis a doce meses. Los labios se mueven todo el tiempo, así que el producto se va antes que en otras zonas."],
        ["¿Qué looks están en la lista?", "Natural Look, $550. Lips to Kiss, $750. Russian Lips, $1,200. Un lip flip con neurotoxina, $100. El adecuado se elige en la consulta."],
        ["¿Cuánto dura la hinchazón?", "Más visible dos o tres días, y baja en una o dos semanas. El resultado se valora cuando baja la hinchazón."],
      ],
    ),
  },
  {
    slug: "facial-balancing",
    concerns: ["volume", "lines"],
    price: "$3,000",
    unit: tx("protocol, from", "протокол, от", "protocolo, desde"),
    name: tx("Facial balancing", "Баланс лица", "Equilibrio facial"),
    summary: tx(
      "One plan for the whole face, not one area at a time.",
      "Один план на всё лицо, а не зона за зоной.",
      "Un plan para todo el rostro, no zona por zona.",
    ),
    body: tx(
      "Facial balancing uses fillers, neurotoxin and skin treatments to bring features into proportion. It is planned after a full assessment and is often done in stages so the change stays gradual. A full-face protocol can range widely; the number is set before anything is done.",
      "Баланс лица собирает филлеры, нейротоксин и уход за кожей так, чтобы черты были в пропорции. План рождается после полного осмотра и часто идёт этапами, чтобы изменение оставалось постепенным. Стоимость полного протокола сильно различается и фиксируется до начала.",
      "La armonía facial combina rellenos, neurotoxina y tratamientos de piel para poner los rasgos en proporción. Se planifica tras una evaluación completa y a menudo se hace por etapas. El costo de un protocolo de rostro completo varía mucho y se fija antes de empezar.",
    ),
    chosen: {
      en: ["Chin, jaw, cheeks and lips considered together", "Age-related volume loss", "Profile balance without surgery", "A staged, long-term plan"],
      ru: ["Подбородок, челюсть, скулы и губы вместе", "Возрастная потеря объёма", "Профиль без операции", "Поэтапный долгий план"],
      es: ["Mentón, mandíbula, mejillas y labios juntos", "Pérdida de volumen con la edad", "Equilibrio del perfil sin cirugía", "Un plan por etapas"],
    },
    faqs: faq(
      [
        ["Is this a liquid facelift?", "That is an informal name for a non-surgical full-face plan. It can refresh the face. It is not a substitute for surgery."],
        ["Is it one visit?", "Not always. Many plans are spread over two or more visits so the face can settle."],
        ["What does it cost?", "Facial balancing protocols are listed from $3,000. Full-face work can go higher. The figure is confirmed in writing at consultation."],
      ],
      [
        ["Это жидкий лифтинг?", "Так иногда называют безоперационный план на всё лицо. Он может освежить. Это не замена хирургии."],
        ["Это один визит?", "Не всегда. Многие планы растягивают на два визита и больше, чтобы лицо «село»."],
        ["Сколько это стоит?", "Протоколы баланса лица — от $3 000. Полная работа может стоить больше. Цифру подтверждают письменно на консультации."],
      ],
      [
        ["¿Es un lifting líquido?", "Es un nombre informal para un plan de rostro completo sin cirugía. Puede refrescar. No sustituye una operación."],
        ["¿Es una sola visita?", "No siempre. Muchos planes se reparten en dos o más visitas para que el rostro se asiente."],
        ["¿Cuánto cuesta?", "Los protocolos de equilibrio facial empiezan en $3,000. Un rostro completo puede subir. La cifra se confirma por escrito en la consulta."],
      ],
    ),
  },
  {
    slug: "collagen",
    concerns: ["skin", "volume"],
    price: "$750",
    unit: tx("per vial or syringe", "за флакон или шприц", "por vial o jeringa"),
    name: tx("Sculptra & Radiesse", "Sculptra и Radiesse", "Sculptra y Radiesse"),
    summary: tx(
      "Gradual firmness from your own collagen.",
      "Постепенная плотность за счёт собственного коллагена.",
      "Firmeza gradual a partir de tu propio colágeno.",
    ),
    body: tx(
      "Sculptra (poly-L-lactic acid) and Radiesse (calcium hydroxylapatite) support your skin’s own collagen. They are planned as a course when you want firmer skin and subtle volume rather than an instant change. They do a different job from hyaluronic acid filler.",
      "Sculptra (поли-L-молочная кислота) и Radiesse (гидроксиапатит кальция) поддерживают собственный коллаген кожи. Их планируют курсом, если нужна плотность и тихий объём, а не мгновенное изменение. Это другая задача, не гиалуроновый филлер.",
      "Sculptra (ácido poli-L-láctico) y Radiesse (hidroxiapatita de calcio) apoyan el colágeno de tu piel. Se planifican como un curso cuando buscas firmeza y un volumen sutil, no un cambio inmediato. Hacen un trabajo distinto al del relleno de ácido hialurónico.",
    ),
    chosen: {
      en: ["Early laxity and loss of firmness", "Subtle volume in cheeks and temples", "Neck and décolleté", "A course, not a single syringe"],
      ru: ["Ранняя потеря плотности", "Тихий объём скул и висков", "Шея и декольте", "Курс, а не один шприц"],
      es: ["Flacidez temprana y pérdida de firmeza", "Volumen sutil en mejillas y sienes", "Cuello y escote", "Un curso, no una sola jeringa"],
    },
    faqs: faq(
      [
        ["When do results show?", "Over weeks to months, as collagen forms. Duration varies and is not guaranteed."],
        ["How is it priced?", "Sculptra is $750 per vial. Radiesse is $750 per syringe. A course may need several."],
      ],
      [
        ["Когда виден результат?", "Недели и месяцы, пока образуется коллаген. Срок индивидуален и не гарантирован."],
        ["Как считается цена?", "Sculptra — $750 за флакон. Radiesse — $750 за шприц. На курс может понадобиться несколько."],
      ],
      [
        ["¿Cuándo se ve el resultado?", "En semanas o meses, mientras se forma colágeno. La duración varía y no está garantizada."],
        ["¿Cómo se cobra?", "Sculptra, $750 por vial. Radiesse, $750 por jeringa. Un curso puede necesitar varios."],
      ],
    ),
  },
  {
    slug: "aerolase",
    concerns: ["pigment", "acne", "skin"],
    price: "$350",
    unit: tx("from, per area", "от, за зону", "desde, por zona"),
    name: tx("Aerolase laser", "Лазер Aerolase", "Láser Aerolase"),
    summary: tx(
      "Tone, redness, acne and texture, assessed first.",
      "Тон, покраснение, акне и текстура — после оценки.",
      "Tono, rojez, acné y textura, después de evaluar.",
    ),
    body: tx(
      "Aerolase is used for concerns such as uneven tone, redness, acne and texture. Whether it is the right tool depends on your skin, history and the season of treatment. Pigment and vessels are never promised away from a consultation.",
      "Aerolase применяют при неровном тоне, покраснении, акне и текстуре. Подходит ли он, зависит от кожи, истории и того, когда делают курс. Пигмент и сосуды не обещают убрать без консультации.",
      "Aerolase se usa para tono irregular, rojez, acné y textura. Si es la herramienta correcta depende de tu piel, tu historial y el momento del tratamiento. El pigmento y los vasos no se prometen sin consulta.",
    ),
    chosen: {
      en: ["Uneven tone and dark spots", "Redness and visible vessels", "Breakouts and post-acne marks", "Texture that makeup does not hide"],
      ru: ["Неровный тон и пятна", "Покраснение и видимые сосуды", "Высыпания и постакне", "Текстура, которую не закрывает тон"],
      es: ["Tono irregular y manchas", "Rojez y vasos visibles", "Brotes y marcas de acné", "Textura que el maquillaje no tapa"],
    },
    faqs: faq(
      [
        ["Will one session be enough?", "Often it is a course. The number of visits is set after the skin is assessed."],
        ["What is the starting price?", "Vascular and pigment concerns are listed from $350. The area and the plan change the total."],
      ],
      [
        ["Хватит одного сеанса?", "Часто это курс. Число визитов назначают после осмотра кожи."],
        ["С какой цены начинается?", "Сосуды и пигмент — от $350. Зона и план меняют итог."],
      ],
      [
        ["¿Basta una sesión?", "A menudo es un curso. El número de visitas se define después de evaluar la piel."],
        ["¿Desde qué precio?", "Vasos y pigmento, desde $350. La zona y el plan cambian el total."],
      ],
    ),
  },
  {
    slug: "skin-boosters",
    concerns: ["skin"],
    price: "$400",
    unit: tx("from", "от", "desde"),
    name: tx("Skin boosters & PRP", "Скинбустеры и PRP", "Skin boosters y PRP"),
    summary: tx(
      "Hydration, glow and quality, not a new face shape.",
      "Увлажнение, свет и качество кожи, не новая форма лица.",
      "Hidratación, luz y calidad, no una nueva forma del rostro.",
    ),
    body: tx(
      "Skin boosters, mesotherapy and PRP are for quality: hydration, fine texture, glow. They do not replace filler when the issue is volume. Brands such as SKINVIVE are chosen at consultation, not from a menu alone.",
      "Скинбустеры, мезотерапия и PRP — про качество: увлажнение, мелкую текстуру, свет. Они не заменяют филлер, если задача — объём. Такие продукты, как SKINVIVE, выбирают на консультации, а не только по меню.",
      "Los skin boosters, la mesoterapia y el PRP son para la calidad: hidratación, textura fina, luz. No sustituyen un relleno cuando el tema es el volumen. Marcas como SKINVIVE se eligen en la consulta, no solo en el menú.",
    ),
    chosen: {
      en: ["Dull or dehydrated skin", "Fine texture", "Under-eye quality, if you are a candidate", "A plan that should not change your features"],
      ru: ["Тусклая или обезвоженная кожа", "Мелкая текстура", "Качество зоны под глазами, если вы кандидат", "План, который не должен менять черты"],
      es: ["Piel apagada o deshidratada", "Textura fina", "Calidad de la ojera, si eres candidata", "Un plan que no debe cambiar tus rasgos"],
    },
    faqs: faq(
      [
        ["Is this filler?", "No. Boosters improve quality and hydration. Filler changes volume and contour."],
        ["What does a session cost?", "Skin boosters are listed from about $400 depending on the area. PRP and vitamin combinations are listed from $400."],
      ],
      [
        ["Это филлер?", "Нет. Бустеры улучшают качество и увлажнение. Филлер меняет объём и контур."],
        ["Сколько стоит сеанс?", "Скинбустеры — примерно от $400 в зависимости от зоны. PRP с витаминами — от $400."],
      ],
      [
        ["¿Es un relleno?", "No. Los boosters mejoran calidad e hidratación. El relleno cambia volumen y contorno."],
        ["¿Cuánto cuesta una sesión?", "Los skin boosters parten de unos $400 según la zona. PRP con vitaminas, desde $400."],
      ],
    ),
  },
  {
    slug: "body",
    concerns: ["body"],
    price: "$250",
    unit: tx("from", "от", "desde"),
    name: tx("Body, neck & hands", "Тело, шея и кисти", "Cuerpo, cuello y manos"),
    summary: tx(
      "Small areas, skin quality and contour. Not a weight-loss program.",
      "Небольшие зоны, качество кожи и контур. Это не программа похудения.",
      "Zonas pequeñas, calidad de piel y contorno. No es un programa para bajar de peso.",
    ),
    body: tx(
      "Body work here means fat-dissolving injections for small pockets, skin quality for the neck, décolleté, hands, knees and elbows, and selected contour plans. Candidacy is decided in person. A non-surgical BBL, for example, is priced by volume, from $2,800 for 200 ml.",
      "Работа по телу здесь — инъекции для небольших локальных зон, качество кожи шеи, декольте, кистей, коленей и локтей и отдельные планы контура. Подходите ли вы, решают на приёме. Безоперационный BBL, например, считается по объёму: от $2 800 за 200 мл.",
      "El trabajo corporal aquí son inyecciones para zonas pequeñas, calidad de piel en cuello, escote, manos, rodillas y codos, y algunos planes de contorno. La candidatura se decide en persona. Un BBL no quirúrgico, por ejemplo, se cobra por volumen: desde $2,800 por 200 ml.",
    ),
    chosen: {
      en: ["A small, localized pocket such as under the chin", "Neck, décolleté and hands", "Knees and elbows", "Contour plans that need a consultation first"],
      ru: ["Небольшая локальная зона, например под подбородком", "Шея, декольте и кисти", "Колени и локти", "Контур, который сначала требует консультации"],
      es: ["Una zona pequeña, como bajo el mentón", "Cuello, escote y manos", "Rodillas y codos", "Contorno que primero requiere consulta"],
    },
    faqs: faq(
      [
        ["Is this weight loss?", "No. These treatments target small areas or skin quality. They are not a weight-loss program."],
        ["What is listed for the neck?", "Neck and décolleté plans are listed from $350 to $800, and from $750 with Radiesse or Sculptra."],
      ],
      [
        ["Это похудение?", "Нет. Речь о небольших зонах или качестве кожи, не о программе снижения веса."],
        ["Что в прайсе для шеи?", "Шея и декольте — от $350 до $800, с Radiesse или Sculptra — от $750."],
      ],
      [
        ["¿Es para bajar de peso?", "No. Son zonas pequeñas o calidad de piel, no un programa para perder peso."],
        ["¿Qué hay para el cuello?", "Cuello y escote, desde $350 hasta $800, y desde $750 con Radiesse o Sculptra."],
      ],
    ),
  },
  {
    slug: "iv-therapy",
    concerns: ["wellness"],
    price: "$195",
    unit: tx("hydration, from", "гидратация, от", "hidratación, desde"),
    name: tx("IV therapy & recovery", "IV и восстановление", "IV y recuperación"),
    summary: tx(
      "Hydration and nutrient support. Benefits depend on the formula.",
      "Гидратация и поддержка. Эффект зависит от состава.",
      "Hidratación y apoyo. El efecto depende de la fórmula.",
    ),
    body: tx(
      "IV formulas range from essential hydration at $195 to vitamin, antioxidant and longevity blends. NAD+ is available as an add-on; its clinical benefits remain under investigation. An IV is not a treatment for a medical emergency and it is not prescribed from the website.",
      "Составы IV — от базовой гидратации за $195 до витаминных, антиоксидантных и longevity-смесей. NAD+ есть как добавка; клиническая польза ещё изучается. Капельница — не помощь при неотложном состоянии и не назначается с сайта.",
      "Las fórmulas IV van de una hidratación esencial a $195 hasta mezclas de vitaminas, antioxidantes y longevidad. NAD+ está como complemento; sus beneficios clínicos siguen en estudio. Una IV no es una urgencia médica y no se prescribe desde la web.",
    ),
    chosen: {
      en: ["Hydration after travel", "A vitamin or antioxidant formula", "Recovery support around training", "NAD+ only after it is discussed in person"],
      ru: ["Гидратация после дороги", "Витаминный или антиоксидантный состав", "Поддержка рядом с тренировками", "NAD+ только после разговора на приёме"],
      es: ["Hidratación después de un viaje", "Una fórmula de vitaminas o antioxidantes", "Apoyo cerca del entrenamiento", "NAD+ solo después de hablarlo en persona"],
    },
    faqs: faq(
      [
        ["What does hydration cost?", "Essential Hydration IV is $195. Vitamin Vitality is $250. Myers’ Cocktail is $395. Signature Longevity is $495."],
        ["What about NAD+?", "NAD+ 100 mg is a $225 add-on. Clinical benefits remain under investigation and are not promised here."],
      ],
      [
        ["Сколько стоит гидратация?", "Essential Hydration IV — $195. Vitamin Vitality — $250. Myers’ Cocktail — $395. Signature Longevity — $495."],
        ["А NAD+?", "NAD+ 100 мг — добавка за $225. Клиническая польза изучается и здесь не обещается."],
      ],
      [
        ["¿Cuánto cuesta la hidratación?", "Essential Hydration IV, $195. Vitamin Vitality, $250. Myers’ Cocktail, $395. Signature Longevity, $495."],
        ["¿Y el NAD+?", "NAD+ 100 mg es un complemento de $225. Los beneficios clínicos siguen en estudio y aquí no se prometen."],
      ],
    ),
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export type TreatmentGroup = {
  id: "injectables" | "skin" | "laser" | "wellness";
  title: L10n;
  text: L10n;
  image: string;
  focus: string;
  alt: L10n;
  slugs: string[];
};

export const treatmentGroups: TreatmentGroup[] = [
  {
    id: "injectables",
    title: tx("Injectables", "Инъекции", "Inyectables"),
    text: tx(
      "The densest chapter of the menu: dose, product and area are set only after assessment.",
      "Самый плотный раздел меню: дозу, препарат и зону назначают только после осмотра.",
      "El capítulo más denso del menú: dosis, producto y zona se definen solo después de la evaluación.",
    ),
    image: "/photos/svc-dermal-fillers.webp",
    focus: "object-[center_28%]",
    alt: tx("Profile portrait of a face.", "Портрет лица в профиль.", "Retrato de un rostro de perfil."),
    slugs: ["neurotoxins", "dermal-fillers", "lip-filler", "facial-balancing", "collagen"],
  },
  {
    id: "skin",
    title: tx("Skin", "Кожа", "Piel"),
    text: tx(
      "When the goal is quality and glow — not a new contour.",
      "Когда задача — качество и свет, а не новый контур.",
      "Cuando el objetivo es calidad y luz, no un contorno nuevo.",
    ),
    image: "/photos/svc-skin-boosters.webp",
    focus: "object-[32%_38%]",
    alt: tx("A drop of serum on skin.", "Капля сыворотки на коже.", "Una gota de sérum sobre la piel."),
    slugs: ["skin-boosters"],
  },
  {
    id: "laser",
    title: tx("Laser & skin technology", "Лазер и технологии кожи", "Láser y tecnología de la piel"),
    text: tx(
      "One platform, used only when the skin assessment says it fits.",
      "Одна платформа — только если осмотр кожи подтверждает, что она подходит.",
      "Una plataforma, solo cuando la evaluación de la piel confirma que encaja.",
    ),
    image: "/photos/svc-aerolase-laser.webp",
    focus: "object-center",
    alt: tx(
      "A laser handpiece held near a cheek.",
      "Лазерная насадка у щеки.",
      "Una pieza de láser junto a una mejilla.",
    ),
    slugs: ["aerolase"],
  },
  {
    id: "wellness",
    title: tx("Wellness & body", "Восстановление и тело", "Bienestar y cuerpo"),
    text: tx(
      "Localized contour work and recovery support — never sold as weight loss.",
      "Локальный контур и поддержка восстановления — не как программа похудения.",
      "Contorno localizado y apoyo a la recuperación — nunca como pérdida de peso.",
    ),
    image: "/photos/lounge.webp",
    focus: "object-[center_60%]",
    alt: tx("The clinic lounge.", "Лаунж клиники.", "El salón de la clínica."),
    slugs: ["body", "iv-therapy"],
  },
];

export function groupServices(id: string) {
  const group = treatmentGroups.find((item) => item.id === id);
  if (!group) return [];
  return group.slugs.map((slug) => getService(slug)).filter((item) => item !== undefined);
}

/** Nested catalog options. Sourced from former priceGroups + matching treatment FAQs. */
export type ServicePriceOption = {
  id: string;
  name: L10n;
  detail: L10n;
  price: string;
};

export const servicePriceOptions: Record<string, ServicePriceOption[]> = {
  neurotoxins: [
    {
      id: "tox-vip",
      name: tx("VIP master injector", "VIP master injector", "VIP master injector"),
      detail: tx("Per unit, when booked with a VIP master injector.", "За единицу, если запись к VIP master injector.", "Por unidad, con un VIP master injector."),
      price: "$16",
    },
    {
      id: "tox-frown-forehead",
      name: tx("Frown lines and forehead", "Межбровье и лоб", "Entrecejo y frente"),
      detail: tx("A defined area package.", "Пакет на конкретную зону.", "Paquete de una zona definida."),
      price: "$600",
    },
    {
      id: "tox-crows",
      name: tx("Crow’s feet", "«Гусиные лапки»", "Patas de gallo"),
      detail: tx("Eye area.", "Зона глаз.", "Zona de los ojos."),
      price: "$300",
    },
    {
      id: "tox-lip-flip",
      name: tx("Lip flip", "Lip flip", "Lip flip"),
      detail: tx("Neurotoxin only. No added volume.", "Только нейротоксин. Без объёма.", "Solo neurotoxina. Sin volumen."),
      price: "$100",
    },
    {
      id: "tox-full-face",
      name: tx("Full face tox", "Full face tox", "Full face tox"),
      detail: tx("Face, platysma and trapezius.", "Лицо, платизма и трапеция.", "Rostro, platisma y trapecio."),
      price: "$2,000",
    },
  ],
  "dermal-fillers": [
    {
      id: "filler-area",
      name: tx("Jawline, cheeks or chin", "Челюсть, скулы или подбородок", "Mandíbula, mejillas o mentón"),
      detail: tx("Augmentation of one area.", "Коррекция одной зоны.", "Aumento de una zona."),
      price: "$1,500",
    },
  ],
  "lip-filler": [
    {
      id: "lips-natural",
      name: tx("Natural Look", "Natural Look", "Natural Look"),
      detail: tx("Definition and hydration.", "Контур и увлажнение.", "Definición e hidratación."),
      price: "$550",
    },
    {
      id: "lips-kiss",
      name: tx("Lips to Kiss", "Lips to Kiss", "Lips to Kiss"),
      detail: tx("A fuller planned shape.", "Более полный запланированный объём.", "Una forma más llena, planificada."),
      price: "$750",
    },
    {
      id: "lips-russian",
      name: tx("Russian Lips", "Russian Lips", "Russian Lips"),
      detail: tx("Only if the lip shape is a candidate.", "Только если форма губ подходит.", "Solo si la forma del labio es candidata."),
      price: "$1,200",
    },
  ],
  "skin-boosters": [
    {
      id: "boosters",
      name: tx("Skin boosters", "Скинбустеры", "Skin boosters"),
      detail: tx("Listed from, depending on the area.", "В прайсе от, в зависимости от зоны.", "En lista desde, según la zona."),
      price: "$400",
    },
    {
      id: "prp",
      name: tx("PRP & vitamin combinations", "PRP и витаминные сочетания", "PRP y combinaciones de vitaminas"),
      detail: tx("Listed from.", "В прайсе от.", "En lista desde."),
      price: "$400",
    },
  ],
  "iv-therapy": [
    {
      id: "iv-hydration",
      name: tx("Essential hydration", "Базовая гидратация", "Hidratación esencial"),
      detail: tx("Fluid and electrolytes.", "Раствор и электролиты.", "Líquido y electrolitos."),
      price: "$195",
    },
    {
      id: "iv-vitamin",
      name: tx("Vitamin vitality", "Vitamin vitality", "Vitamin vitality"),
      detail: tx("B-complex, vitamin C and zinc.", "Группа B, витамин C и цинк.", "Complejo B, vitamina C y zinc."),
      price: "$250",
    },
    {
      id: "iv-myers",
      name: tx("Myers’ cocktail", "Myers’ cocktail", "Myers’ cocktail"),
      detail: tx("Magnesium, calcium, B vitamins and vitamin C.", "Магний, кальций, витамины группы B и витамин C.", "Magnesio, calcio, vitaminas B y vitamina C."),
      price: "$395",
    },
    {
      id: "iv-longevity",
      name: tx("Signature longevity", "Signature longevity", "Signature longevity"),
      detail: tx("A premium multinutrient blend.", "Расширенный состав.", "Una mezcla premium."),
      price: "$495",
    },
    {
      id: "iv-nad",
      name: tx("NAD+ 100 mg", "NAD+ 100 мг", "NAD+ 100 mg"),
      detail: tx("Add-on. Benefits remain under investigation.", "Добавка. Польза ещё изучается.", "Complemento. Los beneficios siguen en estudio."),
      price: "$225",
    },
  ],
  body: [
    {
      id: "body-fat",
      name: tx("Fat-dissolving, small area", "Липолитик, небольшая зона", "Lipolítico, zona pequeña"),
      detail: tx("Chin, abdomen or a similar pocket. Not weight loss.", "Подбородок, живот или похожая зона. Не похудение.", "Mentón, abdomen o una zona similar. No es pérdida de peso."),
      price: "$250–$1,000",
    },
    {
      id: "body-neck",
      name: tx("Neck and décolleté", "Шея и декольте", "Cuello y escote"),
      detail: tx("Skin quality, lines and tone.", "Качество кожи, линии и тонус.", "Calidad, líneas y tono."),
      price: "$350–$800",
    },
  ],
};

export function getServiceOptions(slug: string) {
  return servicePriceOptions[slug] ?? [];
}

export type PriceGroup = {
  id: string;
  title: L10n;
  items: { name: L10n; detail: L10n; price: string }[];
};

/** Legacy board shape. Catalog and detail pages read `servicePriceOptions` + `services[]`. */
export const priceGroups: PriceGroup[] = [
  {
    id: "consult",
    title: tx("Consultation", "Консультация", "Consulta"),
    items: [
      {
        name: tx("Aesthetic consultation", "Эстетическая консультация", "Consulta estética"),
        detail: tx("Assessment, plan and full cost before any treatment.", "Осмотр, план и полная стоимость до любой процедуры.", "Evaluación, plan y costo completo antes de cualquier tratamiento."),
        price: "$250",
      },
    ],
  },
  {
    id: "tox",
    title: tx("Neurotoxin", "Нейротоксин", "Neurotoxina"),
    items: [
      {
        name: tx("Per unit", "За единицу", "Por unidad"),
        detail: tx("Regular injector. VIP master injector is listed separately.", "Обычный инжектор. VIP master injector указан отдельно.", "Inyector regular. El VIP master injector aparece aparte."),
        price: "$10",
      },
      ...servicePriceOptions.neurotoxins,
    ],
  },
  {
    id: "filler",
    title: tx("Filler & lips", "Филлеры и губы", "Rellenos y labios"),
    items: [
      {
        name: tx("Hyaluronic acid", "Гиалуроновая кислота", "Ácido hialurónico"),
        detail: tx("Cheeks, chin, temples and other areas. Per syringe.", "Скулы, подбородок, виски и другие зоны. За шприц.", "Mejillas, mentón, sienes y otras zonas. Por jeringa."),
        price: "$750",
      },
      ...servicePriceOptions["lip-filler"].map((item) => ({
        ...item,
        name: tx(`Lips · ${item.name.en}`, `Губы · ${item.name.ru}`, `Labios · ${item.name.es}`),
      })),
      ...servicePriceOptions["dermal-fillers"],
    ],
  },
  {
    id: "protocols",
    title: tx("Face protocols", "Протоколы лица", "Protocolos de rostro"),
    items: [
      {
        name: tx("Skin quality upgrade", "Качество кожи", "Mejora de calidad"),
        detail: tx("Range confirmed for your skin.", "Диапазон подтверждают под вашу кожу.", "El rango se confirma para tu piel."),
        price: "$500–$1,800",
      },
      {
        name: tx("Full face refresh", "Full face refresh", "Full face refresh"),
        detail: tx("Skin restoration therapy.", "Восстановление качества кожи.", "Terapia de restauración de la piel."),
        price: "$1,000–$5,000",
      },
      {
        name: tx("Facial balancing", "Баланс лица", "Equilibrio facial"),
        detail: tx("Neurotoxin, fillers and lips.", "Нейротоксин, филлеры и губы.", "Neurotoxina, rellenos y labios."),
        price: "$3,000–$10,000",
      },
    ],
  },
  {
    id: "iv",
    title: tx("IV", "IV", "IV"),
    items: [...servicePriceOptions["iv-therapy"]],
  },
  {
    id: "body",
    title: tx("Body", "Тело", "Cuerpo"),
    items: [
      ...servicePriceOptions.body,
      {
        name: tx("Non-surgical BBL · 200 ml", "Безоперационный BBL · 200 мл", "BBL no quirúrgico · 200 ml"),
        detail: tx("Volume is confirmed in person. 300 ml is $3,600.", "Объём подтверждают на приёме. 300 мл — $3 600.", "El volumen se confirma en persona. 300 ml, $3,600."),
        price: "$2,800",
      },
    ],
  },
];

export const team = [
  {
    id: "lead",
    initials: "MD",
    role: tx("Lead provider", "Ведущий врач", "Proveedor principal"),
    name: tx("Medical assessment", "Медицинская оценка", "Evaluación médica"),
    text: tx(
      "Every plan is signed off after a consultation. The provider reviews anatomy, history and whether the honest answer is to wait.",
      "Любой план утверждают после консультации. Врач смотрит анатомию, историю и то, не честнее ли подождать.",
      "Todo plan se confirma después de la consulta. El proveedor revisa anatomía, historial y si la respuesta honesta es esperar.",
    ),
    languages: "EN · RU · ES",
  },
  {
    id: "injector",
    initials: "IN",
    role: tx("Injector", "Инжектор", "Inyector"),
    name: tx("Face and lips", "Лицо и губы", "Rostro y labios"),
    text: tx(
      "Neurotoxin and filler are dosed for a rested face. A VIP master injector is priced separately, and that rate is shown before you book.",
      "Нейротоксин и филлер дозируют под отдохнувшее лицо. VIP master injector считается отдельно, и ставка видна до записи.",
      "La neurotoxina y el relleno se dosifican para un rostro descansado. Un VIP master injector tiene otra tarifa, y se muestra antes de reservar.",
    ),
    languages: "EN · ES",
  },
  {
    id: "care",
    initials: "PC",
    role: tx("Patient care", "Забота о пациенте", "Atención al paciente"),
    name: tx("The visit, in your language", "Визит на вашем языке", "La visita, en tu idioma"),
    text: tx(
      "Booking, timing and follow-up. Tell us EN, RU or ES when you request a call, and we confirm who can see you.",
      "Запись, время и следующий визит. Напишите EN, RU или ES, когда просите перезвонить, и мы подтвердим, кто может вас принять.",
      "Reserva, horario y seguimiento. Indica EN, RU o ES cuando pidas que te llamemos, y confirmamos quién puede atenderte.",
    ),
    languages: "EN · RU · ES",
  },
];

export const homeFaq = [
  {
    q: tx("What treatments do you offer?", "Какие процедуры есть?", "¿Qué tratamientos ofrecen?"),
    a: tx(
      "Neurotoxin, lip and facial filler, collagen stimulators, skin boosters and PRP, laser, body treatments and IV therapy. The right one is chosen at a consultation.",
      "Нейротоксин, филлеры губ и лица, стимуляторы коллагена, скинбустеры и PRP, лазер, процедуры для тела и IV. Подходящее выбирают на консультации.",
      "Neurotoxina, relleno de labios y rostro, estimuladores de colágeno, skin boosters y PRP, láser, cuerpo e IV. Lo adecuado se elige en la consulta.",
    ),
  },
  {
    q: tx("Do I need a consultation?", "Нужна ли консультация?", "¿Necesito una consulta?"),
    a: tx(
      "Yes. A provider assesses your skin, anatomy and history. The recommendation may be a different treatment, or no treatment yet.",
      "Да. Врач оценивает кожу, анатомию и историю. Рекомендация может быть другой процедурой или паузой.",
      "Sí. Un proveedor evalúa piel, anatomía e historial. La recomendación puede ser otro tratamiento, o ninguno todavía.",
    ),
  },
  {
    q: tx("Will it look natural?", "Будет ли естественно?", "¿Se verá natural?"),
    a: tx(
      "Natural results are the point: a rested face that still looks like you. Results vary and are not guaranteed.",
      "Естественный результат — это и есть задача: отдохнувшее лицо, которое остаётся вашим. Результат индивидуален и не гарантирован.",
      "El resultado natural es el objetivo: un rostro descansado que sigue siendo el tuyo. Los resultados varían y no están garantizados.",
    ),
  },
  {
    q: tx("Where are you, and when?", "Где вы и когда?", "¿Dónde están y cuándo?"),
    a: tx(
      "12550 Biscayne Blvd, North Miami. Monday, Tuesday, Thursday and Saturday from 10 AM, by appointment. Miami time.",
      "12550 Biscayne Blvd, North Miami. Понедельник, вторник, четверг и суббота с 10:00, по записи. Время Майами.",
      "12550 Biscayne Blvd, North Miami. Lunes, martes, jueves y sábado desde las 10 AM, con cita. Hora de Miami.",
    ),
  },
];

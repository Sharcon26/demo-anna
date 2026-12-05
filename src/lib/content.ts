import type { Locale } from "./locale";

export type L10n = Record<Locale, string>;

export const tx = (en: string, ru: string, es: string): L10n => ({ en, ru, es });

const clinicMapsQuery = "12550+Biscayne+Blvd%2C+North+Miami%2C+FL+33181";

export const clinic = {
  name: "MED YOU SPA",
  legal: "MEDYOUSPA LLC",
  line: "Aesthetic & Wellness Clinic",
  address: "12550 Biscayne Blvd, North Miami, FL 33181",
  street: "12550 Biscayne Blvd",
  cityLine: "North Miami, FL 33181",
  phone: "(754) 707-4337",
  phoneHref: "tel:+17547074337",
  email: "medyouspa@gmail.com",
  instagram: "https://www.instagram.com/medyouspa/",
  maps: `https://www.google.com/maps/search/?api=1&query=${clinicMapsQuery}`,
  mapEmbed: `https://maps.google.com/maps?q=${clinicMapsQuery}&z=15&hl=en&output=embed`,
  opensOn: tx("December 6, 2026", "6 декабря 2026", "6 de diciembre de 2026"),
  hours: tx(
    "Mon, Tue, Thu, Sat · from 10 AM, by appointment",
    "Пн, вт, чт, сб · с 10:00, по записи",
    "Lun, mar, jue, sáb · desde las 10 AM, con cita",
  ),
  hoursSchedule: [
    {
      day: tx("Monday", "Понедельник", "Lunes"),
      time: tx("from 10 AM", "с 10:00", "desde las 10 AM"),
    },
    {
      day: tx("Tuesday", "Вторник", "Martes"),
      time: tx("from 10 AM", "с 10:00", "desde las 10 AM"),
    },
    {
      day: tx("Thursday", "Четверг", "Jueves"),
      time: tx("from 10 AM", "с 10:00", "desde las 10 AM"),
    },
    {
      day: tx("Saturday", "Суббота", "Sábado"),
      time: tx("from 10 AM", "с 10:00", "desde las 10 AM"),
    },
  ],
  timezone: tx("All times are Miami time (ET).", "Указано время Майами (ET).", "Todos los horarios son hora de Miami (ET)."),
};

export const concerns = [
  {
    id: "lines",
    label: tx("Lines & wrinkles", "Морщины и мимические линии", "Líneas y arrugas"),
    note: tx("Forehead, frown lines, crow's feet", "Лоб, межбровье, «гусиные лапки»", "Frente, entrecejo y patas de gallo"),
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
    note: tx("Hydration, fine texture, even tone", "Увлажнение, мелкая текстура, ровный тон", "Hidratación, textura fina, tono más parejo"),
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
    label: tx("Wellness & recovery", "Восстановление и поддержка", "Bienestar y recuperación"),
    note: tx("IV therapy, drainage, post-op care", "Капельницы, дренаж, уход после операции", "Terapia IV, drenaje y cuidado postoperatorio"),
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

export const consultationPrice = "$250";
export const consultationUnit = tx("per visit", "за визит", "por visita");

export const services: Service[] = [
  {
    slug: "consultation",
    concerns: [],
    price: consultationPrice,
    unit: consultationUnit,
    name: tx("Aesthetic consultation", "Эстетическая консультация", "Consulta estética"),
    summary: tx(
      "A medical assessment before any treatment plan.",
      "Очный медицинский осмотр до любого плана процедур.",
      "Una evaluación médica antes de definir cualquier plan.",
    ),
    body: tx(
      "An aesthetic consultation is a one-on-one visit. A medical provider reviews your skin, facial anatomy and health history, hears what you want to change and outlines a plan with the full cost. At MED YOU SPA in Miami, treatment starts here — and the recommendation may be a different option, or waiting.",
      "Эстетическая консультация — это личный приём. Врач осматривает кожу и анатомию лица, уточняет историю здоровья, выслушивает вашу задачу и собирает план с полной стоимостью. В MED YOU SPA в Майами любая процедура начинается отсюда: иногда рекомендуют другой вариант, иногда — просто подождать.",
      "La consulta estética es una cita individual. Un profesional revisa tu piel, la anatomía del rostro y tu historial de salud, escucha qué quieres cambiar y te presenta un plan con el costo completo. En MED YOU SPA en Miami todo tratamiento empieza aquí: a veces conviene otra opción, y a veces simplemente esperar.",
    ),
    chosen: {
      en: [
        "First visit, when you are not sure where to start",
        "Planning Botox, fillers, laser or a combined program",
        "A second opinion on previous injectables",
        "Timing treatment around an event, travel or surgery",
      ],
      ru: [
        "Первый визит, когда непонятно, с чего начать",
        "Планирование ботокса, филлеров, лазера или комбинированной программы",
        "Второе мнение после предыдущих инъекций",
        "Подготовка к событию, поездке или операции",
      ],
      es: [
        "Primera visita, cuando no sabes por dónde empezar",
        "Planear bótox, rellenos, láser o un programa combinado",
        "Una segunda opinión sobre inyectables previos",
        "Coordinar el tratamiento con un evento, viaje o cirugía",
      ],
    },
    faqs: faq(
      [
        ["What happens at the consultation?", "Your provider asks about goals, health history, medications and previous treatments, examines your skin and facial structure, then explains options, timing, downtime and cost. You can decide later."],
        ["Is the fee credited toward treatment?", "We explain the consultation price, and whether it is credited toward treatment, when you book."],
        ["Do I have to treat the same day?", "No. The consultation is a medical assessment. You leave with a plan and a cost — treatment the same day is optional."],
      ],
      [
        ["Как проходит консультация?", "Врач уточняет вашу задачу, историю здоровья, лекарства и прошлые процедуры, осматривает кожу и структуру лица, а затем объясняет варианты, сроки, восстановление и стоимость. Решение можно принять позже."],
        ["Засчитывается ли стоимость консультации?", "Цену консультации и правила зачёта объясняем в момент записи."],
        ["Обязательно ли делать процедуру в тот же день?", "Нет. Консультация — это медицинская оценка. Вы уходите с планом и стоимостью; процедуру в тот же день делают только если вы сами этого хотите."],
      ],
      [
        ["¿Qué sucede en la consulta?", "El profesional revisa tus objetivos, historial, medicamentos y tratamientos previos, examina la piel y la estructura del rostro y te explica opciones, tiempos, recuperación y costo. Puedes decidir después."],
        ["¿El costo de la consulta se aplica al tratamiento?", "Te explicamos el precio de la consulta y si se aplica al tratamiento cuando agendes."],
        ["¿Tengo que tratarme el mismo día?", "No. La consulta es una evaluación médica. Sales con un plan y un costo; el tratamiento el mismo día es opcional."],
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
      "Soften expression lines without freezing the face.",
      "Смягчаем мимические морщины, сохраняя живое лицо.",
      "Suavizamos las líneas de expresión sin dejar el rostro rígido.",
    ),
    body: tx(
      "Neurotoxin injections (botulinum toxin type A) relax selected muscles to soften dynamic wrinkles — forehead lines, frown lines and crow’s feet. After assessment, we plan the dose area by area for a rested look that still moves. Botox, Letybo, Xeomin and other brands aren’t interchangeable unit for unit.",
      "Инъекции нейротоксина (ботулотоксин типа A) расслабляют выбранные мышцы и смягчают динамические морщины на лбу, в межбровье и у «гусиных лапок». После осмотра дозу рассчитываем по зонам: лицо должно выглядеть отдохнувшим и сохранять мимику. Botox, Letybo, Xeomin и другие бренды нельзя пересчитывать единица в единицу.",
      "Las inyecciones de neurotoxina (toxina botulínica tipo A) relajan músculos seleccionados para suavizar arrugas dinámicas en la frente, el entrecejo y las patas de gallo. Después de evaluar, calculamos la dosis zona por zona para un aspecto descansado que conserve el movimiento. Botox, Letybo, Xeomin y otras marcas no se equivalen unidad por unidad.",
    ),
    chosen: {
      en: ["Forehead, frown lines and crow’s feet", "Lip flip", "Jaw tension and masseter slimming", "Neck bands and excessive underarm sweating, if appropriate"],
      ru: ["Лоб, межбровье и «гусиные лапки»", "Lip flip", "Напряжение жевательных мышц", "Шея и повышенная потливость — если это вам подходит"],
      es: ["Frente, entrecejo y patas de gallo", "Lip flip", "Tensión del masetero", "Cuello e hiperhidrosis, si es adecuado en tu caso"],
    },
    faqs: faq(
      [
        ["How long does it last?", "For most people, about three to four months. It varies with the product, dose, area and metabolism."],
        ["How is the price calculated?", "Usually per unit. The number of units depends on the areas and your anatomy. With a regular injector the listed rate is $10 per unit; with a VIP master injector, $16 per unit. Final cost is confirmed before treatment."],
        ["Is there downtime?", "Usually none. You may be asked to avoid lying down, intense exercise and rubbing the area for several hours."],
      ],
      [
        ["Как долго сохраняется эффект?", "У большинства около трёх–четырёх месяцев. Срок зависит от препарата, дозы, зоны и особенностей обмена веществ."],
        ["Как считается стоимость?", "Обычно по единицам. Их число зависит от зон и вашей анатомии. У обычного специалиста — $10 за единицу, у VIP master injector — $16. Итоговую сумму подтверждаем до процедуры."],
        ["Нужно ли восстановление?", "Как правило, нет. В первые часы могут попросить не ложиться, не заниматься интенсивным спортом и не тереть зону."],
      ],
      [
        ["¿Cuánto dura el efecto?", "Para la mayoría, entre tres y cuatro meses. Varía según el producto, la dosis, la zona y el metabolismo."],
        ["¿Cómo se calcula el precio?", "Por lo general, por unidad. La cantidad depende de las zonas y de tu anatomía. Con un inyector regular son $10 por unidad; con un VIP master injector, $16. El total se confirma antes del tratamiento."],
        ["¿Hay tiempo de recuperación?", "Por lo general, no. Durante unas horas pueden pedirte no acostarte, no hacer ejercicio intenso y no frotar la zona."],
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
      "Объём и контур, подобранные под ваши черты.",
      "Volumen y contorno pensados a partir de tus rasgos.",
    ),
    body: tx(
      "Hyaluronic acid gels restore lost volume and define contours. The usual areas are cheeks, chin, jawline, temples and under-eye hollows, when you are a candidate. Amount and placement follow your proportions. Lips have their own plan.",
      "Гели на основе гиалуроновой кислоты помогают вернуть объём и выстроить контур. Чаще всего работают со скулами, подбородком, линией челюсти, висками и зоной под глазами — если это вам подходит. Объём и точки введения подбираем под пропорции лица. Для губ составляем отдельный план.",
      "Los geles de ácido hialurónico ayudan a recuperar volumen y definir el contorno. Las zonas más habituales son mejillas, mentón, mandíbula, sienes y ojeras, cuando eres candidata. La cantidad y la colocación siguen tus proporciones. Para los labios hay un plan aparte.",
    ),
    chosen: {
      en: ["Cheek lift and mid-face volume", "Chin and jawline", "Temples and tear troughs, if suitable", "Non-surgical nose shaping for the right candidate"],
      ru: ["Скулы и средняя треть лица", "Подбородок и линия челюсти", "Виски и носослёзная борозда — если это вам подходит", "Безоперационная коррекция носа для подходящих кандидатов"],
      es: ["Mejillas y tercio medio", "Mentón y línea mandibular", "Sienes y ojeras, si eres candidata", "Rinomodelación cuando eres candidata adecuada"],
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
      "Definition, hydration or volume — matched to your face.",
      "Контур, увлажнение или объём — в гармонии с лицом.",
      "Definición, hidratación o volumen, según tu rostro.",
    ),
    body: tx(
      "Lip filler uses hyaluronic acid for definition, hydration, volume or symmetry. Plans range from a quiet Natural Look to techniques such as Russian Lips; if a smaller change is better, we’ll say so. A lip flip is different: a small dose of neurotoxin, with no added volume.",
      "Филлер губ на основе гиалуроновой кислоты используют для контура, увлажнения, объёма или симметрии. Можно начать с спокойного Natural Look или рассмотреть техники вроде Russian Lips; если лучше сделать меньше — мы так и скажем. Lip flip — это другое: небольшая доза нейротоксина без добавления объёма.",
      "El relleno de labios con ácido hialurónico sirve para definir, hidratar, dar volumen o mejorar la simetría. Hay opciones desde un Natural Look discreto hasta técnicas como Russian Lips; si conviene un cambio menor, te lo diremos. El lip flip es distinto: una dosis pequeña de neurotoxina, sin añadir volumen.",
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
      "Единый план для всего лица, а не работа по отдельным зонам.",
      "Un plan integral para el rostro, no zona por zona.",
    ),
    body: tx(
      "Facial balancing uses fillers, neurotoxin and skin treatments to bring features into proportion. It is planned after a full assessment and is often done in stages so the change stays gradual. A full-face protocol can range widely; the number is set before anything is done.",
      "Баланс лица объединяет филлеры, нейротоксин и уход за кожей, чтобы черты оставались в гармонии. План составляем после полного осмотра и часто разбиваем на этапы, чтобы изменения были постепенными. Стоимость полного протокола может сильно отличаться — цифру фиксируем до начала работы.",
      "El equilibrio facial combina rellenos, neurotoxina y tratamientos de piel para armonizar los rasgos. Se planifica después de una evaluación completa y, con frecuencia, se realiza por etapas para que el cambio sea gradual. El costo de un protocolo de rostro completo puede variar mucho; la cifra se confirma antes de empezar.",
    ),
    chosen: {
      en: ["Chin, jaw, cheeks and lips considered together", "Age-related volume loss", "Profile balance without surgery", "A staged, long-term plan"],
      ru: ["Подбородок, челюсть, скулы и губы в одном плане", "Возрастная потеря объёма", "Баланс профиля без операции", "Поэтапный долгосрочный план"],
      es: ["Mentón, mandíbula, mejillas y labios en un solo plan", "Pérdida de volumen con la edad", "Equilibrio del perfil sin cirugía", "Un plan a largo plazo por etapas"],
    },
    faqs: faq(
      [
        ["Is this a liquid facelift?", "That is an informal name for a non-surgical full-face plan. It can refresh the face. It is not a substitute for surgery."],
        ["Is it one visit?", "Not always. Many plans are spread over two or more visits so the face can settle."],
        ["What does it cost?", "Facial balancing protocols are listed from $3,000. Full-face work can go higher. The figure is confirmed in writing at consultation."],
      ],
      [
        ["Это то же самое, что «жидкий лифтинг»?", "Так иногда называют безоперационный план для всего лица. Он может освежить внешность, но не заменяет хирургическую операцию."],
        ["Всё делают за один визит?", "Не всегда. Многие планы распределяют на два визита и больше, чтобы лицо успело «сесть»."],
        ["Сколько это стоит?", "Протоколы баланса лица начинаются от $3 000. Полная работа может стоить больше. Сумму подтверждаем письменно на консультации."],
      ],
      [
        ["¿Es lo mismo que un lifting líquido?", "Así se llama a veces un plan de rostro completo sin cirugía. Puede refrescar el aspecto, pero no sustituye una operación."],
        ["¿Se hace en una sola visita?", "No siempre. Muchos planes se reparten en dos o más visitas para que el rostro se asiente."],
        ["¿Cuánto cuesta?", "Los protocolos de equilibrio facial empiezan en $3,000. Un trabajo de rostro completo puede costar más. La cifra se confirma por escrito en la consulta."],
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
      "Постепенное уплотнение кожи за счёт собственного коллагена.",
      "Firmeza gradual gracias a tu propio colágeno.",
    ),
    body: tx(
      "Sculptra (poly-L-lactic acid) and Radiesse (calcium hydroxylapatite) support your skin’s own collagen. They are planned as a course when you want firmer skin and subtle volume rather than an instant change. They do a different job from hyaluronic acid filler.",
      "Sculptra (поли-L-молочная кислота) и Radiesse (гидроксиапатит кальция) стимулируют выработку собственного коллагена. Их планируют курсом, когда нужна более плотная кожа и мягкий объём, а не мгновенный эффект. Это другая задача, не та же, что у гиалуронового филлера.",
      "Sculptra (ácido poli-L-láctico) y Radiesse (hidroxiapatita de calcio) estimulan el colágeno propio de la piel. Se planifican como un curso cuando buscas más firmeza y un volumen sutil, no un cambio inmediato. Cumplen una función distinta a la del relleno de ácido hialurónico.",
    ),
    chosen: {
      en: ["Early laxity and loss of firmness", "Subtle volume in cheeks and temples", "Neck and décolleté", "A course, not a single syringe"],
      ru: ["Ранняя потеря плотности кожи", "Мягкий объём скул и висков", "Шея и декольте", "Курс, а не один шприц"],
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
      "Тон, покраснение, акне и текстура — только после оценки кожи.",
      "Tono, rojez, acné y textura: primero evaluamos.",
    ),
    body: tx(
      "Aerolase is used for concerns such as uneven tone, redness, acne and texture. Whether it is the right tool depends on your skin, history and the season of treatment. Pigment and vessels are never promised away from a consultation.",
      "Лазер Aerolase используют при неровном тоне, покраснении, акне и неровной текстуре. Подходит ли он именно вам, зависит от кожи, истории и сезона курса. Убрать пигмент или сосуды «по обещанию» без консультации мы не берёмся.",
      "Aerolase se usa para el tono irregular, la rojez, el acné y la textura. Si es la herramienta adecuada depende de tu piel, tu historial y el momento del tratamiento. No prometemos eliminar pigmento ni vasos sin una consulta previa.",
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
      "Hydration and skin quality — not a new contour.",
      "Увлажнение и качество кожи, а не новый контур лица.",
      "Hidratación y calidad de la piel, no un contorno nuevo.",
    ),
    body: tx(
      "Skin boosters, mesotherapy and PRP focus on quality: hydration and fine texture. They don’t replace filler when the issue is volume. Products such as SKINVIVE are chosen at consultation, not from the menu alone.",
      "Скинбустеры, мезотерапия и PRP работают с качеством кожи: увлажнением и мелкой текстурой. Если нужна именно объёмная коррекция, они филлер не заменяют. Препараты вроде SKINVIVE подбираем на консультации, а не только по меню.",
      "Los skin boosters, la mesoterapia y el PRP se centran en la calidad de la piel: hidratación y textura fina. No sustituyen un relleno cuando lo que hace falta es volumen. Productos como SKINVIVE se eligen en la consulta, no solo mirando el menú.",
    ),
    chosen: {
      en: ["Dull or dehydrated skin", "Fine texture", "Under-eye quality, if you are a candidate", "A plan that should not change your features"],
      ru: ["Тусклая или обезвоженная кожа", "Мелкая неровность текстуры", "Качество кожи под глазами — если это вам подходит", "План, который не меняет черты лица"],
      es: ["Piel apagada o deshidratada", "Textura fina irregular", "Calidad de la ojera, si eres candidata", "Un plan que no busca cambiar tus rasgos"],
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
      "Локальные зоны, качество кожи и контур. Это не программа снижения веса.",
      "Zonas localizadas, calidad de la piel y contorno. No es un programa para bajar de peso.",
    ),
    body: tx(
      "Body work here means fat-dissolving injections for small pockets, skin quality for the neck, décolleté, hands, knees and elbows, and selected contour plans. Candidacy is decided in person. A non-surgical BBL, for example, is priced by volume, from $2,800 for 200 ml.",
      "Здесь работа с телом — это липолитики для небольших локальных зон, улучшение качества кожи шеи, декольте, кистей, коленей и локтей, а также отдельные контурные планы. Подходит ли вам процедура, решаем на очном приёме. Безоперационный BBL, например, считается по объёму: от $2 800 за 200 мл.",
      "El trabajo corporal aquí incluye inyecciones lipolíticas para zonas pequeñas, mejora de la calidad de la piel en cuello, escote, manos, rodillas y codos, y algunos planes de contorno. Si eres candidata se decide en persona. Un BBL no quirúrgico, por ejemplo, se cobra por volumen: desde $2,800 por 200 ml.",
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
      "Гидратация и поддержка организма. Эффект зависит от состава.",
      "Hidratación y apoyo nutricional. El efecto depende de la fórmula.",
    ),
    body: tx(
      "IV formulas range from essential hydration at $195 to vitamin, antioxidant and longevity blends. NAD+ is available as an add-on; its clinical benefits remain under investigation. An IV is not a treatment for a medical emergency and it is not prescribed from the website.",
      "Капельницы бывают разными: от базовой гидратации за $195 до витаминных, антиоксидантных и longevity-составов. NAD+ доступен как дополнение; его клиническая польза всё ещё изучается. Капельница не заменяет неотложную помощь и не назначается через сайт.",
      "Las fórmulas IV van desde una hidratación esencial a $195 hasta mezclas de vitaminas, antioxidantes y longevidad. NAD+ está disponible como complemento; sus beneficios clínicos siguen en estudio. Una IV no es atención de urgencia y no se prescribe desde el sitio web.",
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

export type ServiceDetail = {
  promise: L10n;
  visit: Record<Locale, string[]>;
  aftercare: L10n;
};

const defaultServiceDetail: ServiceDetail = {
  promise: tx(
    "The plan is built around your features and goals — not a fixed menu of looks.",
    "План собираем под ваши черты и задачи — не по готовому шаблону «как у всех».",
    "El plan se arma a partir de tus rasgos y objetivos, no de un menú fijo de looks.",
  ),
  visit: {
    en: [
      "Consultation first: history, goals and a look at the area.",
      "A clear plan and full cost before anything begins.",
      "Treatment only if you want it the same day.",
    ],
    ru: [
      "Сначала консультация: анамнез, задачи и осмотр зоны.",
      "Понятный план и полная стоимость — до любой манипуляции.",
      "Процедура в тот же день — только если вы этого хотите.",
    ],
    es: [
      "Primero la consulta: historial, objetivos y evaluación de la zona.",
      "Un plan claro y el costo completo antes de empezar.",
      "Tratamiento el mismo día solo si tú lo quieres.",
    ],
  },
  aftercare: tx(
    "You’ll leave with aftercare notes for the first hours and days. Follow-up stays with the clinic if something needs a check.",
    "После процедуры даём памятку на первые часы и дни. Если нужен контроль — остаётесь на связи с клиникой.",
    "Te vas con indicaciones para las primeras horas y días. El seguimiento queda con la clínica si hace falta una revisión.",
  ),
};

const serviceDetails: Record<string, ServiceDetail> = {
  neurotoxins: {
    promise: tx(
      "Neurotoxin here is about refinement, not reinvention — softening lines while keeping expression that still looks like you.",
      "Нейротоксин у нас — про уточнение, а не «другое лицо»: смягчаем морщины и сохраняем мимику, похожую на вас.",
      "La neurotoxina aquí es refinamiento, no reinventarte: suavizar líneas y conservar una expresión que siga pareciéndose a ti.",
    ),
    visit: {
      en: [
        "We map forehead, frown and crow’s feet — and any other areas you asked about.",
        "Dose is planned zone by zone. Brands such as Botox, Letybo or Xeomin are not unit-for-unit equivalents.",
        "Injections are brief. You’ll get simple rules for the first few hours: no lying flat, no rubbing, no hard workouts.",
      ],
      ru: [
        "Разбираем лоб, межбровье и «гусиные лапки» — и другие зоны, о которых вы спросили.",
        "Дозу планируем по зонам. Botox, Letybo или Xeomin нельзя пересчитывать единица в единицу.",
        "Сами инъекции занимают немного времени. Даём простые правила на первые часы: не ложиться, не тереть, без интенсивной нагрузки.",
      ],
      es: [
        "Revisamos frente, entrecejo y patas de gallo — y otras zonas que hayas pedido.",
        "La dosis se planifica zona por zona. Marcas como Botox, Letybo o Xeomin no equivalen unidad por unidad.",
        "Las inyecciones son breves. Te damos reglas simples para las primeras horas: no acostarte, no frotar, sin ejercicio intenso.",
      ],
    },
    aftercare: tx(
      "Most people return to the day with little downtime. Softening usually builds over several days; we judge the result after it settles, often around two weeks.",
      "У большинства почти нет «выпадения» из дня. Эффект нарастает несколько дней; итог смотрим после стабилизации, чаще около двух недель.",
      "La mayoría vuelve a su día con poca pausa. El suavizado suele verse en varios días; el resultado se valora cuando asienta, a menudo alrededor de dos semanas.",
    ),
  },
  "dermal-fillers": {
    promise: tx(
      "Fillers are used with restraint — volume and contour where it supports your face, not a one-size template.",
      "Филлеры ставим сдержанно: объём и контур там, где это поддерживает лицо, а не по одному шаблону.",
      "Los rellenos se usan con mesura: volumen y contorno donde apoyan tu rostro, no con una plantilla única.",
    ),
    visit: {
      en: [
        "Assessment of proportions, skin and the areas you want to change.",
        "Product, amount and placement are named before treatment starts.",
        "Plans are often staged so the change stays gradual.",
      ],
      ru: [
        "Осмотр пропорций, кожи и зон, которые хотите изменить.",
        "Препарат, объём и точки введения называем до начала.",
        "Часто работаем этапами, чтобы изменение оставалось постепенным.",
      ],
      es: [
        "Evaluación de proporciones, piel y las zonas que quieres cambiar.",
        "Producto, cantidad y colocación se nombran antes de empezar.",
        "A menudo el plan es por etapas para que el cambio sea gradual.",
      ],
    },
    aftercare: tx(
      "Expect some swelling or tenderness at first. We’ll tell you what is normal for the area and when to check back in.",
      "Вначале возможны отёк и чувствительность. Объясним, что нормально для зоны и когда имеет смысл контроль.",
      "Al inicio puede haber hinchazón o sensibilidad. Te diremos qué es normal en esa zona y cuándo conviene revisar.",
    ),
  },
  "lip-filler": {
    promise: tx(
      "Lips are planned for your face — definition, hydration or volume, without chasing a trend shape that doesn’t suit you.",
      "Губы планируем под ваше лицо: контур, увлажнение или объём — без формы «как в тренде», если она вам не идёт.",
      "Los labios se planifican para tu rostro: definición, hidratación o volumen, sin una forma de moda que no te sienta.",
    ),
    visit: {
      en: [
        "We look at lip border, volume and how the mouth moves when you speak and smile.",
        "You choose a look from the listed options — or we recommend a quieter start.",
        "A lip flip, if discussed, is neurotoxin only and adds no filler volume.",
      ],
      ru: [
        "Смотрим кайму, объём и то, как рот двигается в речи и улыбке.",
        "Выбираете формат из прайса — или начинаем с более спокойного варианта.",
        "Lip flip, если обсуждаем, — только нейротоксин, без объёма филлера.",
      ],
      es: [
        "Miramos el borde, el volumen y cómo se mueve la boca al hablar y sonreír.",
        "Eliges un look de la lista — o empezamos con un cambio más discreto.",
        "Un lip flip, si se habla, es solo neurotoxina y no añade volumen de relleno.",
      ],
    },
    aftercare: tx(
      "Swelling is common for a few days. The final shape is judged after it settles, usually within one to two weeks.",
      "Отёк в первые дни — обычное дело. Итоговую форму смотрим после, обычно в течение одной–двух недель.",
      "La hinchazón es habitual unos días. La forma final se valora cuando baja, normalmente en una o dos semanas.",
    ),
  },
};

export function getServiceDetail(slug: string): ServiceDetail {
  return serviceDetails[slug] ?? defaultServiceDetail;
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
      "Botox and fillers, planned around your features.",
      "Ботокс и филлеры — под ваши черты, не по шаблону.",
      "Bótox y rellenos, pensados para tus rasgos.",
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
      "Skin quality and hydration — not a new face shape.",
      "Качество и увлажнение кожи — без новой формы лица.",
      "Calidad e hidratación de la piel — sin cambiar el rostro.",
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
      "Tone, redness, acne and texture — when it fits.",
      "Тон, покраснение, акне и текстура — когда это уместно.",
      "Tono, rojez, acné y textura — cuando conviene.",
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
      "IV recovery and local contour — for the body, not a weight-loss plan.",
      "IV и локальный контур — для тела, не программа похудения.",
      "IV y contorno local — para el cuerpo, no un plan para bajar de peso.",
    ),
    image: "/photos/wellness-calm.webp",
    focus: "object-[center_35%]",
    alt: tx(
      "A face in the shade of large pale leaves.",
      "Лицо в тени больших светлых листьев.",
      "Un rostro a la sombra de grandes hojas claras.",
    ),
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
      detail: tx("Per unit, when booked with a VIP master injector.", "За единицу при записи к VIP master injector.", "Por unidad si agendas con un VIP master injector."),
      price: "$16",
    },
    {
      id: "tox-frown-forehead",
      name: tx("Frown lines and forehead", "Межбровье и лоб", "Entrecejo y frente"),
      detail: tx("A defined area package.", "Фиксированный пакет на выбранную зону.", "Paquete fijo para una zona concreta."),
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
      detail: tx("A fuller planned shape.", "Более выраженный, заранее спланированный объём.", "Una forma más voluminosa, planificada de antemano."),
      price: "$750",
    },
    {
      id: "lips-russian",
      name: tx("Russian Lips", "Russian Lips", "Russian Lips"),
      detail: tx("Only if the lip shape is a candidate.", "Только если форма губ для этой техники подходит.", "Solo si la forma de tus labios es adecuada para esta técnica."),
      price: "$1,200",
    },
  ],
  "skin-boosters": [
    {
      id: "boosters",
      name: tx("Skin boosters", "Скинбустеры", "Skin boosters"),
      detail: tx("Listed from, depending on the area.", "В прайсе от… — зависит от зоны.", "Desde el precio publicado, según la zona."),
      price: "$400",
    },
    {
      id: "prp",
      name: tx("PRP & vitamin combinations", "PRP и витаминные сочетания", "PRP y combinaciones de vitaminas"),
      detail: tx("Listed from.", "В прайсе — от указанной суммы.", "Desde el precio publicado."),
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
      detail: tx("Add-on. Benefits remain under investigation.", "Дополнение. Клиническая польза всё ещё изучается.", "Complemento. Los beneficios clínicos siguen en estudio."),
      price: "$225",
    },
  ],
  body: [
    {
      id: "body-fat",
      name: tx("Fat-dissolving, small area", "Липолитик, небольшая зона", "Lipolítico, zona pequeña"),
      detail: tx("Chin, abdomen or a similar pocket. Not weight loss.", "Подбородок, живот или похожая локальная зона. Это не снижение веса.", "Mentón, abdomen o una zona similar. No es para bajar de peso."),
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
        detail: tx("Assessment, plan and full cost before any treatment.", "Осмотр, план и полная стоимость — до любой процедуры.", "Evaluación, plan y costo completo antes de cualquier tratamiento."),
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
        detail: tx("Regular injector. VIP master injector is listed separately.", "Обычный специалист. VIP master injector указан отдельно.", "Inyector regular. El VIP master injector aparece por separado."),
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
        detail: tx("Range confirmed for your skin.", "Диапазон подтверждаем под вашу кожу.", "El rango se confirma según tu piel."),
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
        detail: tx("Volume is confirmed in person. 300 ml is $3,600.", "Объём подтверждаем на приёме. 300 мл — $3 600.", "El volumen se confirma en persona. 300 ml cuestan $3,600."),
        price: "$2,800",
      },
    ],
  },
];

export const team = [
  {
    id: "lead",
    initials: "MD",
    role: tx("Lead provider", "Ведущий врач", "Médico responsable"),
    name: tx("Medical assessment", "Медицинская оценка", "Evaluación médica"),
    text: tx(
      "Plans are confirmed after consultation. The provider reviews anatomy, history and whether waiting is the better option.",
      "План подтверждаем после консультации. Врач оценивает анатомию, историю здоровья и то, не лучше ли пока подождать.",
      "Los planes se confirman después de la consulta. El profesional revisa la anatomía, el historial y si conviene esperar.",
    ),
    languages: "EN · RU · ES",
  },
  {
    id: "injector",
    initials: "IN",
    role: tx("Injector", "Инжектор", "Inyector"),
    name: tx("Face and lips", "Лицо и губы", "Rostro y labios"),
    text: tx(
      "Neurotoxin and filler dosing for a rested look. VIP master injector rates are listed separately and shown before you book.",
      "Подбор дозы нейротоксина и филлера для естественного, отдохнувшего вида. Ставка VIP master injector указана отдельно и видна до записи.",
      "Dosificación de neurotoxina y relleno para un aspecto descansado y natural. La tarifa del VIP master injector aparece por separado y se muestra antes de agendar.",
    ),
    languages: "EN · ES",
  },
  {
    id: "care",
    initials: "PC",
    role: tx("Patient care", "Забота о пациенте", "Atención al paciente"),
    name: tx("The visit, in your language", "Визит на вашем языке", "La visita, en tu idioma"),
    text: tx(
      "Scheduling, timing and follow-up. Tell us EN, RU or ES when you request a call, and we'll confirm who can see you.",
      "Запись, согласование времени и последующее наблюдение. Укажите EN, RU или ES, когда оставляете заявку на звонок — мы подтвердим, кто сможет вас принять.",
      "Agenda, coordinación de horarios y seguimiento. Indica EN, RU o ES cuando pidas que te llamemos y te confirmaremos quién puede atenderte.",
    ),
    languages: "EN · RU · ES",
  },
];

export const firstVisitFaq = [
  {
    id: "booking",
    title: tx("Booking and preparation", "Запись и подготовка", "Reserva y preparación"),
    items: [
      {
        id: "choice",
        q: tx("Do I need to choose a treatment before booking?", "Нужно ли заранее выбирать процедуру?", "¿Tengo que elegir un tratamiento antes de reservar?"),
        a: tx(
          "No. Request a consultation and tell us what you’d like to address. Your provider can help you decide whether a treatment is right for you.",
          "Нет. Оставьте заявку на консультацию и расскажите, что вас беспокоит. Специалист поможет понять, нужна ли процедура и какая может подойти.",
          "No. Solicita una consulta y cuéntanos qué te gustaría mejorar. El especialista te ayudará a decidir si algún tratamiento es adecuado para ti.",
        ),
      },
      {
        id: "confirmation",
        q: tx("When is my visit confirmed?", "Когда подтвердят запись?", "¿Cuándo se confirma mi cita?"),
        a: tx(
          "Sending the form is a request, not a confirmed appointment. We’ll call you to agree on a date and time.",
          "Отправка формы — это заявка, а не подтверждённая запись. Мы перезвоним, чтобы согласовать дату и время.",
          "Enviar el formulario no confirma la cita. Te llamaremos para acordar una fecha y un horario.",
        ),
      },
      {
        id: "fee",
        q: tx("How much does the consultation cost?", "Сколько стоит консультация?", "¿Cuánto cuesta la consulta?"),
        a: tx(
          `The consultation costs ${consultationPrice} per visit. When you book, we’ll explain whether that fee can be applied toward treatment.`,
          `Консультация стоит ${consultationPrice} за визит. При записи объясним, засчитывается ли эта сумма в оплату процедуры.`,
          `La consulta cuesta ${consultationPrice} por visita. Al agendar, te explicaremos si ese importe se puede aplicar al tratamiento.`,
        ),
      },
      {
        id: "preparation",
        q: tx("What should I bring?", "Что взять с собой?", "¿Qué debo llevar?"),
        a: tx(
          "Bring a list of medications and supplements and, if you have them, the dates of past aesthetic treatments. Come with clean skin and no makeup if you can.",
          "Возьмите список лекарств и добавок, а также даты прошлых эстетических процедур, если помните. По возможности приходите с чистой кожей, без макияжа.",
          "Trae una lista de tus medicamentos y suplementos y, si las tienes, las fechas de tratamientos estéticos anteriores. Si puedes, ven con la piel limpia y sin maquillaje.",
        ),
      },
      {
        id: "reschedule",
        q: tx("How do I reschedule or cancel?", "Как перенести или отменить визит?", "¿Cómo cambio o cancelo mi cita?"),
        a: tx(
          "Call us to move or cancel your visit, or if you’re running late. We’ll explain the deposit, cancellation and late-arrival rules before you confirm your appointment.",
          "Позвоните нам, если нужно перенести или отменить визит либо если вы опаздываете. Условия депозита, отмены и опоздания объясним до подтверждения записи.",
          "Llámanos si necesitas cambiar o cancelar tu cita, o si vas a llegar tarde. Te explicaremos las condiciones de depósito, cancelación y retrasos antes de confirmar la cita.",
        ),
      },
    ],
  },
  {
    id: "visit",
    title: tx("Your visit", "Визит в клинику", "Tu visita"),
    items: [
      {
        id: "assessment",
        q: tx("What will we discuss at the consultation?", "Что обсудим на консультации?", "¿De qué hablaremos en la consulta?"),
        a: tx(
          "We’ll talk about your goals and health history. After assessing your skin, your provider will explain suitable options, cost and recovery time.",
          "Обсудим ваши цели и историю здоровья. После осмотра специалист расскажет о подходящих вариантах, стоимости и восстановлении.",
          "Hablaremos de tus objetivos y tu historial médico. Después de evaluar tu piel, el especialista te explicará las opciones adecuadas, su costo y el tiempo de recuperación.",
        ),
      },
      {
        id: "same-day",
        q: tx("Can I have treatment on the same day?", "Можно ли сделать процедуру в тот же день?", "¿Puedo hacerme el tratamiento el mismo día?"),
        a: tx(
          "Your provider will explain whether it’s appropriate to proceed that day. There’s no obligation to have treatment at your first visit.",
          "Специалист объяснит, можно ли сделать процедуру в тот же день. На первом визите делать её необязательно.",
          "El especialista te dirá si es adecuado hacer el tratamiento ese día. No tienes que hacerte ningún tratamiento en la primera visita.",
        ),
      },
      {
        id: "language",
        q: tx("Can I request a visit in my language?", "Можно ли выбрать язык консультации?", "¿Puedo pedir una consulta en mi idioma?"),
        a: tx(
          "Choose English, Russian or Spanish in the booking form. When we call back, we’ll confirm who can see you.",
          "Выберите английский, русский или испанский в форме записи. Когда перезвоним, уточним, кто сможет вас принять.",
          "Elige inglés, ruso o español en el formulario. Cuando te llamemos, te confirmaremos quién puede atenderte.",
        ),
      },
      {
        id: "location",
        q: tx("Where are you and when are you open?", "Где вы находитесь и когда принимаете?", "¿Dónde están y cuál es el horario?"),
        a: tx(
          "Monday, Tuesday, Thursday and Saturday from 10 AM, by appointment. Miami time.",
          "Понедельник, вторник, четверг и суббота — с 10:00, только по записи. Время Майами.",
          "Lunes, martes, jueves y sábado desde las 10 a. m., solo con cita. Hora de Miami.",
        ),
      },
      {
        id: "access",
        q: tx("Is there parking or step-free access?", "Есть ли парковка и вход без ступеней?", "¿Hay estacionamiento o acceso sin escalones?"),
        a: tx(
          "Let us know what you need when you book. We’ll confirm parking and step-free access before your visit.",
          "Сообщите при записи, что вам потребуется. Мы уточним детали парковки и входа без ступеней до визита.",
          "Cuéntanos qué necesitas al agendar. Te confirmaremos el estacionamiento y el acceso sin escalones antes de tu visita.",
        ),
      },
    ],
  },
];

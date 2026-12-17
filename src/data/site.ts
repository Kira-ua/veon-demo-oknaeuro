// Facts for the homepage. Source: veon/client.json (company.contacts, socials, products_services, C-001…C-014).
// Never add a number, price, review or year that is not in client.json.

export interface Phone { label: string; href: string; }

export const phones: Phone[] = [
  { label: "(063) 377-85-46", href: "tel:+380633778546" },
  { label: "(068) 352-49-09", href: "tel:+380683524909" },
];

export const telegram = "https://t.me/wenster_ua";
export const email = { label: "oknaeuro@ukr.net", href: "mailto:oknaeuro@ukr.net" };
export const schedule = "Пн–Пт 09:00–17:00";
export const scheduleOff = "Сб–Нд — вихідний";

const map = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const places = [
  { name: "Офіс", address: "вул. Миропільська, 39", note: "вхід з двору", map: map("Київ, вулиця Миропільська, 39") },
  { name: "Виробництво", address: "вул. Крайня, 17", note: "", map: map("Київ, вулиця Крайня, 17") },
];

export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/wenster_okna/" },
  { name: "Facebook", href: "https://www.facebook.com/wenster.okna/" },
  { name: "YouTube", href: "https://www.youtube.com/OknaeuroKievUaWenster" },
];

export const anchors = [
  { id: "directions", label: "Напрями" },
  { id: "protection", label: "Захист вікон" },
  { id: "process", label: "Як працюємо" },
  { id: "conditions", label: "Умови" },
  { id: "contacts", label: "Контакти" },
];

export const futureNote = "Розділ у розробці";

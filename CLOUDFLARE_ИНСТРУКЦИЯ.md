# Переезд сайта на Cloudflare Pages (актуальная версия)

## Важно: что уже сделано

- Домен `anastasieuniverse.online` **уже подключён** к Cloudflare (nameservers уже переключены, зона активна) — этот шаг повторять не нужно.
- Сайт сейчас реально работает через старую A-запись, указывающую на IP `52.52.192.191` — это старый хостинг, который заменяем.
- Есть старый проект `anastasie-universe` в Workers & Pages, созданный через встроенный онлайн-редактор кода — он не подходит для загрузки картинок/видео пачками, поэтому пересоздаём его через правильный способ (Pages → Upload assets).

---

## Шаг 1 — Удалить старый Worker-проект (если он мешает)

1. **dash.cloudflare.com** → **Workers & Pages** → открой `anastasie-universe`
2. **Settings** → прокрути вниз → **Delete** → подтверди удаление

(Это не влияет на текущий работающий сайт — тот работает через отдельную A-запись в DNS, а не через этот проект.)

---

## Шаг 2 — Загрузить сайт через Pages (Upload assets)

1. **Workers & Pages** → кнопка **Create**
2. Вкладка **Pages** → **Upload assets**
3. Название проекта: `anastasie-universe`
4. Перетащи в зону загрузки **содержимое папки сайта**:
   - `index.html`, `about.html`, `paintings.html`, `shop.html`, `contact.html`, `yantras.html`, `legal.html`
   - папку `js/`
   - папку `images/` (целиком: `sold/`, `yantra-videos/`, `paint-videos/`)
   - папку `fonts/`
   - `hero-video.mp4`, `about-video.mp4`

   ⚠️ НЕ загружай: `_originals_backup/` и файлы `.md` (инструкции) — они не часть сайта.

5. **Deploy site**

Cloudflare даст временный адрес `anastasie-universe.pages.dev` — сайт уже работает по нему. Проверь, что всё выглядит правильно, прежде чем переключать домен.

---

## Шаг 3 — Освободить домен от старой записи

1. **DNS** → **Records** (для зоны `anastasieuniverse.online`)
2. Найди запись **A: anastasieuniverse.online → 52.52.192.191**
3. **Delete**

⚠️ После этого шага домен временно перестанет открываться (это нормально) — до следующего шага.

---

## Шаг 4 — Привязать домен к новому Pages-проекту

1. **Workers & Pages** → `anastasie-universe` → вкладка **Custom domains**
2. **Set up a custom domain** → введи `anastasieuniverse.online` → **Continue** → **Activate domain**
3. Повтори для `www.anastasieuniverse.online`

Cloudflare сам создаст нужные DNS-записи и подключит HTTPS. Обычно занимает от пары минут до часа.

---

## Шаг 5 — Проверить

Открой в браузере:
- `https://anastasieuniverse.online`
- `https://www.anastasieuniverse.online`

Оба адреса должны показывать актуальный сайт.

---

## Как обновлять сайт в будущем

1. **Workers & Pages** → `anastasie-universe` → вкладка **Deployments**
2. **Create deployment**
3. Перетащи обновлённые файлы (весь набор, как в Шаге 2)
4. **Save and Deploy**

Сайт обновится за 1–2 минуты во всём мире. Домен трогать не нужно — он остаётся привязан к проекту навсегда.

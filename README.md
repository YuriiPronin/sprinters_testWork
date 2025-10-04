# Sprinters — Frontend Test

Простий React-проєкт без Vite/TS. Верстання з **styled-components**, акуратний адаптив під десктоп/планшет/мобайл.

---

## 🔗 Макет
Figma: https://www.figma.com/design/GUQ0uLMgM8i8MPYRS8PR65/Frontend-test?node-id=47-116

## 🛠️ Стек
- React (Create React App)
- styled-components
- Кастомні UI: `Text`, `Button`, `Avatar`, `TeamMemberCard`
- Зображення/SVG: `src/images/` + `public/icons/`

## 🚀 Запуск
```bash
npm install
npm start      # http://localhost:3000
npm run build  # продакшен збірка у /build
```
> Рекомендована версія Node: 18+

## 📁 Структура
```
src/
  components/
    Header/               # бургер-меню на мобілці
    CarrierHeaderSection.jsx
    CarrierAboutSection.jsx
    TestimonialsSection.jsx
    Footer.jsx
  shared/
    ui/
      Text.jsx
      Button.jsx
      Avatar.jsx
      TeamMemberCard.jsx
  images/                 # лого/прапори/іконки/патерни
public/
  icons/                  # соц. іконки для футера
  index.html              # підключення шрифтів
```

## ✨ Реалізовані блоки (скріншоти)
> Скріншоти лежать у папці `./screenshots/`. Вони ілюстративні (деякі з плейсхолдерами).
>
> **Carrier Header**
>
> ![Carrier header](screenshots/carrier-header.png)
>
> **Опис + Країни + Календар**
>
> ![About & calendar](screenshots/about-and-calendar.png)
>
> **Картка члена команди**
>
> ![Team card](screenshots/team-card.png)
>
> **Відгуки**
>
> ![Testimonials](screenshots/testimonials.png)
>
> **Футер**
>
> ![Footer](screenshots/footer.png)

## 🅰️ Шрифти
Підключені у `public/index.html` (Google Fonts):
```
Roboto, Rubik, Lato
```
Використання через компонент `Text` (пропси: `family`, `size`, `weight`, `color`, ...).

## 📱 Адаптив
Брейкпоінти:
- `lg: 992px` — перелаштування колонок у стеки
- `sm: 480px` — стислі паддінги/шрифти/іконки

Патерн: flex-лейаути з `flex-wrap`; grid застосовано лише там, де треба рівномірно розкладати елементи.

## 🧩 Зображення та іконки
- Патерни фону: `src/images/left_pattern.svg`, `right_pattern.svg`
- Соц. іконки футера — у `public/icons/` (замінити своїми файлами)
- Галерея/аватари — плейсхолдери; підставити реальні `src`

## 🧪 Дані
Без бекенду; статичні дані/плейсхолдери. За потреби можна додати `public/data.json` і фетчити (лоадер/ерор-стани легко додати).

## 🔒 A11y
- Семантичні теги (`header`, `nav`, `main`, `footer`)
- `aria-label/aria-expanded/aria-controls` в бургері
- Видимі focus-styles, клавіатурна навігація
- Контраст наближений до макету

## ⚠️ Спрощення
- Календар — верстка-заглушка без логіки
- Деякі ілюстрації — плейсхолдери

## 🌐 Деплой (опціонально)
Будь-який статичний хостинг (Netlify/Vercel/GH Pages). Для Netlify:
- Build command: `npm run build`
- Publish directory: `build`

—  
_Автоматично згенеровано: 2025-10-04 14:59 UTC_

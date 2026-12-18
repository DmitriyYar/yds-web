#### Порядок оформления CSS
```markdown
** Частый вариант: **
1. Позиционирование (position, top/right/bottom/left, float, clear, z-index).
2. Модель блока (display, width, height, margin, padding).
3. Границы и фон (border, border-radius, background).
4. Типографика (font-family, font-size, line-height, color).
5. Дополнительные эффекты (box-shadow, transition, opacity).
```

#### БЭМ
```css
1. Имена должны описывать сущность, а не тег.
    блок (имя)       — user-table
    элемент (__)     — user-table__row
    модификатор (--) — user-table__row--red

2. Порядок «сущность → тип компонента». В БЭМ-практике принято, что сначала идёт то, о чём блок, а потом — что это технически: user-card, user-form, user-profile, user-table
```

#### Селекторы
```css

```

#### INPUT 
```css
  ** сброс стилей: **
  border: none; // убираем стандартную рамку
  outline: none; // убираем контур при фокусе
  background: transparent; // сброс фонового цвета
  box-sizing: border-box; // Корректное поведение при добавлении padding
  width: 100%; // сброс размеров
  height: 34px;
  padding: 0; // Убрать внутренние отступы
  margin: 0; // Убрать внешние отступы
  appearance: none; // убрать предустановленные браузером стили для <input> (тени, рамки, скругления)
    -webkit-appearance: none; // Для Safari/Chrome
    -moz-appearance: none;    // Для Firefox
  font-family: inherit; //  Наследовать шрифт
  font-size: inherit;   //  Наследовать размер
  line-height: inherit; //  Наследовать высоту строки 

  ** Ключевые свойства для стилизации: **
  background-color — цвет фона;
  color — цвет текста;
  border — рамка (можно убрать через none);
  padding — внутренние отступы;
  border-radius — скругление углов;
  font-size, font-family — шрифт;
  cursor — вид курсора;
  transition — плавные переходы;
  &:hover, &:active — состояния при наведении и нажатии.
```

#### BUTTON
```css
border: none; - убрать границу кнопки
outline: none; - удалить эффект нажатия кнопки
box-shadow: none; - удалить тень кнопки
background-color: transparent; - 'то уберёт цвет с кнопки, оставив её прозрачной или показав фон под ней. 
```
```css
Размер	    Высота	   font-size	         padding (верт. гориз.)	  border-radius
  xs	     24–28 px	   12 px (0.75rem)	  2–4 px и 8 px	             4 px
  sm	     32–36 px	   14 px (0.875rem)	  4–6 px и 12 px             4–6 px  
  md	     40–44 px	   16 px (1rem)	      8-10 px и 16 px	           6–8 px
  lg	     48–52 px	   18 px (1.125rem)	  12 px и 24 px	             8–10 px
  xl	     56–64 px	   20 px (1.25rem)	  14 px и 32 px	             10–12 px

Для чего
  xs	       Плотные интерфейсы, таблицы, иконки в строке
  sm	       Второстепенные действия, тулбары, формы
  md(база)   Основные кнопки, формы, карточки
  lg	       Главные действия (CTA), лендинги
  xl	       Героические блоки, промо


  Расшифровка аббревиатур: 
  xs — extra small, sm — small, md — medium, lg — large, xl — extra large.
```
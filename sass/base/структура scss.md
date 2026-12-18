
```scss
sass/
  abstracts/
    _variables.scss
    _mixins.scss
    _functions.scss
    _placeholders.scss    
  base/
    _reset.scss, _normalize.scss  — сброс стилей браузера.
    _elements.scss                — body, a, ul, p, заголовки и т.п.
    _typography.scss              — шрифты, межстрочные интервалы, выравнивание.
    _глобальные утилиты по умолчанию — например, базовые стили для форм, кнопок (если не вынесены отдельно).
  layout/
    _grid.scss    - сетка, Flex/Grid-макеты, колонки, отступы между секциями
    _header.scss 
    _footer.scss
    _wrapper.scss
    _container.scss
                  - отступы секций — вертикальные разделители между крупными блоками.
  components/
    _button.scss  - кнопки
    _card.scss    - карточки
    _list.scss    - списки
    _             - модальные окна, табы, аккордеоны.
    _             - подменю и выпадашки
  pages/
    _home.scss    - уникальные блоки страниц
    _about.scss
                  - специфичная компоновка, которая нужна только на одной странице.
  main.scss
```
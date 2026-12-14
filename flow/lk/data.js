/* Карта экранов личного кабинета ACCENT. Данные правятся здесь, вёрстку трогать не нужно.
   zones — разделы на карте: подпись и прямоугольник (x, y, w, h — в пикселях карты при масштабе 100 %).
   screens — экраны: место на карте (x, y), название, метки над карточкой, вид схемы (wire),
   собранный — ready (путь к странице), states (параметр view страницы), parts (состав «блок → компонент»),
   spec и download — инструкция и архив для разработки.
   total — сколько экранов в плане по списку страниц (для счётчика «Собрано N из M»).
   Пока на карте один экран — тот, что прорабатываем (Стас, 14.12). */
window.LK_MAP = {
  total: 50,
  zones: [
    { id: 'claims', t: 'Заявки', x: 0, y: 0, w: 480, h: 320 }
  ],
  screens: [
    { id: 'claims', zone: 'claims', x: 120, y: 88, wave: 2, tags: ['Волна 2'], wire: 'list',
      t: 'Заявки — список', ready: 'screens/claims/index.html',
      /* для разработки: инструкция и архив (имя с датой версии, выложенный архив не меняется — tools/pack_screen.py) */
      spec: 'screens/claims/spec.html', download: { href: 'screens/claims/download/accent-lk-claims-2026-12-14.zip', date: '14.12.2026', size: '77 КБ' },
      d: 'Список заявок клиента: поиск и расширенный поиск, таблица со статусами, страницы. В пустом списке — приглашение подать первую заявку.',
      states: [
        { v: 'list', t: 'Список', s: 'Поиск, таблица заявок, страницы' },
        { v: 'empty', t: 'Пусто', s: 'Заявок ещё не было' },
        { v: 'nofound', t: 'Нет по фильтрам', s: 'Под фильтры не подошла ни одна' },
        { v: 'loading', t: 'Загрузка', s: 'Список запрашивается' },
        { v: 'error', t: 'Ошибка', s: 'Список не загрузился, можно повторить' }
      ],
      parts: [
        ['Боковое меню', 'Sidebar · Item · NavArrow', '.sidebar'],
        ['Шапка и действия', 'Header page · Breadcrumbs · Button · NotificationBadge · Avatar', '.header'],
        ['Поиск', 'Search compact', '.search'],
        ['Расширенный поиск', 'Select · TextField · Dropdown · Item', '.select'],
        ['Таблица заявок', 'Кандидат в компонент Table', '.lk-table'],
        ['Статус заявки', 'StatusBadge icon · soft', '.status-badge'],
        ['Страницы списка', 'Pagination', '.pagination'],
        ['Пустой список, нет по фильтрам', 'ContentView', '.content-view'],
        ['Загрузка', 'Preloader', '.preloader'],
        ['Ошибка загрузки', 'ErrorLoad big', '.error-load'],
        ['Подвал', 'Кандидат в компонент Footer', '.lk-footer'],
        ['Кнопка чата', 'Button primary, только иконка', '.btn']
      ] }
  ]
};

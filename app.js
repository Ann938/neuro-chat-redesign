(() => {
const I = {
  copy:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><rect x="7" y="7" width="10" height="10" rx="2.5"/><path d="M13 7V5.5A2.5 2.5 0 0 0 10.5 3h-5A2.5 2.5 0 0 0 3 5.5v5A2.5 2.5 0 0 0 5.5 13H7"/></svg>',
  check:'<svg class="ck" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10.5l4 4 8-9"/></svg>',
  share:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4l6 5.5-6 5.5v-3.2C6.5 11.8 4.5 13.5 3 16c.5-4.5 3-8 8-8.6z"/></svg>',
  download:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3v10m0 0l-4-4m4 4l4-4M4 16h12"/></svg>',
  full:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8V3h5M17 8V3h-5M3 12v5h5M17 12v5h-5"/></svg>',
  retry:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M16 10a6 6 0 1 1-1.8-4.3M16 4v3.5h-3.5"/></svg>',
  more:'<svg viewBox="0 0 20 20" fill="currentColor"><circle cx="4.5" cy="10" r="1.6"/><circle cx="10" cy="10" r="1.6"/><circle cx="15.5" cy="10" r="1.6"/></svg>',
  like:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M6.5 9l3-6a2 2 0 0 1 2 2v3h4.2a1.5 1.5 0 0 1 1.5 1.8l-1.1 5.5a1.5 1.5 0 0 1-1.5 1.2H6.5M6.5 9v7.5M6.5 9H4a1 1 0 0 0-1 1v5.5a1 1 0 0 0 1 1h2.5"/></svg>',
  pen:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M13.5 3.5l3 3L7 16H4v-3z"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  mic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>',
  send:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5m0 0l-6 6m6-6l6 6"/></svg>',
  stop:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="7" y="7" width="10" height="10" rx="2"/></svg>',
  filter:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 4v16M12 4v16M18 4v16"/><circle cx="6" cy="14" r="2" fill="var(--card)"/><circle cx="12" cy="8" r="2" fill="var(--card)"/><circle cx="18" cy="15" r="2" fill="var(--card)"/></svg>',
  down:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8l5 5 5-5"/></svg>',
  arrowDown:'<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 4v12m0 0l-5-5m5 5l5-5"/></svg>',
  close:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 5l10 10M15 5L5 15"/></svg>',
  menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  play:'<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>',
  doc:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M5 2.5h6.5L16 7v10.5H5z"/><path d="M11 2.5V7h5"/></svg>',
  link:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M8.5 11.5a3 3 0 0 0 4.2 0l2.6-2.6a3 3 0 0 0-4.2-4.2l-.8.8M11.5 8.5a3 3 0 0 0-4.2 0L4.7 11.1a3 3 0 0 0 4.2 4.2l.8-.8"/></svg>',
  md:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="15" height="10" rx="2"/><path d="M5.5 12.5v-5l2 2.5 2-2.5v5M13 7.5v5m0 0l-1.8-1.8M13 12.5l1.8-1.8"/></svg>',
  post:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><rect x="3" y="3" width="14" height="14" rx="3"/><path d="M6.5 7h7M6.5 10h7M6.5 13h4" stroke-linecap="round"/></svg>',
  star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c.8 6.4 5.6 11.2 12 12-6.4.8-11.2 5.6-12 12-.8-6.4-5.6-11.2-12-12C6.4 11.2 11.2 6.4 12 0z"/></svg>',
  chat:'<svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="14" height="10" rx="3"/><path d="M7 14l-2 3"/></svg>',
  img:'<svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="14" height="14" rx="3"/><circle cx="8" cy="8" r="1.5"/><path d="M3 14l4-4 6 6"/></svg>',
  vid:'<svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="14" height="12" rx="3"/><path d="M8.5 8v4l3.5-2z" fill="currentColor"/></svg>',
  mail:'<svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="14" height="10" rx="2"/><path d="M3.5 6l6.5 5 6.5-5"/></svg>',
  warn:'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.5v4.5M12 16v.01"/></svg>',
};
const HERO = `<svg class="hero-svg" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M29 11.8C29 6.9 25.07 3 20.22 3H12C7.03 3 3 7.03 3 12v8c0 4.97 4.03 9 9 9h8c4.97 0 9-4.03 9-9z" fill="url(#nh0)"/>
<g class="h-face">
<path d="M14.43 3.52s-.57-1.02.27-2.12C15.53.31 17.85-.4 20.76.43c2.9.83 4.11 2.03 4.65 3.3.53 1.28.34 2.44-1.8 3.06-2.18.63-7.32-.14-9.18-3.27z" fill="url(#nh1)"/>
<path d="M5.4 5.64c.83-2.64 7.31-4.94 14.43-3.27 7.12 1.67 11.93 6.53 11.34 9.31-.25 1.15-1.13 2.07-2.44 2.74l-1.12 1.81-.42.63c-.67.96-1.54 2.2-2.2 2.97-.55.67-1.43 1.42-2.48 2.02-.65.37-2.11.88-3 1.05-4.55.97-11.55-.11-11.55-.11-.48-.08-.84-.44-.55-.97l1.54-2.35c-.57-.77-.95-1.65-1.34-2.71-.7-1.91-.98-4.55-1.08-5.53l-.31-2.12c-.84-1.16-1.17-2.36-.82-3.47z" fill="url(#nh2)"/>
<path d="M17.5 5.51c-4.36-.77-9.86-.38-10.53 1.6-.28.84.18 1.51.73 1.97l.23 1.54c.08.74.36 2.85.74 4.32 1.03 5.12 10.17 7.62 14.51-.77.41-.83.78-1.55.78-1.55 1-.24 1.81-.76 2.01-1.62.4-1.77-2.83-4.22-8.47-5.49z" fill="url(#nh3)"/>
<g class="h-eyes"><path class="h-eye" d="M20.34 12.2c.32-1.35-.07-2.58-.88-2.75-.8-.18-1.71.77-2.03 2.12-.32 1.34.07 2.57.88 2.75.8.17 1.71-.77 2.03-2.12z" fill="url(#nh4)"/><path class="h-eye h-eye-l" d="M12.61 11.14c.32-1.34-.04-2.57-.81-2.74-.77-.16-1.66.79-1.98 2.14-.32 1.34.05 2.57.82 2.74.77.17 1.65-.79 1.97-2.14z" fill="url(#nh5)"/></g>
</g>
<defs>
<linearGradient id="nh0" x1="24" y1="-2.75" x2="19.3" y2="33.8" gradientUnits="userSpaceOnUse"><stop stop-color="#148FF0"/><stop offset=".52" stop-color="#3864F0"/><stop offset="1" stop-color="#6045DF"/></linearGradient>
<linearGradient id="nh1" x1="20.49" y1="0" x2="19.24" y2="8.15" gradientUnits="userSpaceOnUse"><stop stop-color="#148FF0"/><stop offset=".52" stop-color="#3864F0"/><stop offset="1" stop-color="#6045DF"/></linearGradient>
<linearGradient id="nh2" x1="21.23" y1="-1.49" x2="10.64" y2="33.8" gradientUnits="userSpaceOnUse"><stop stop-color="#ADF7FB"/><stop offset=".43" stop-color="#50DFF7"/><stop offset=".85" stop-color="#369BFD"/></linearGradient>
<linearGradient id="nh3" x1="17" y1="4.83" x2="14.6" y2="22.12" gradientUnits="userSpaceOnUse"><stop stop-color="#148FF0"/><stop offset=".52" stop-color="#3864F0"/><stop offset="1" stop-color="#6045DF"/></linearGradient>
<linearGradient id="nh4" x1="22.05" y1="7.4" x2="19.8" y2="16.94" gradientUnits="userSpaceOnUse"><stop stop-color="#ADF7FB"/><stop offset=".43" stop-color="#50DFF7"/><stop offset=".85" stop-color="#369BFD"/></linearGradient>
<linearGradient id="nh5" x1="14.46" y1="6.72" x2="12.46" y2="16.69" gradientUnits="userSpaceOnUse"><stop stop-color="#ADF7FB"/><stop offset=".43" stop-color="#50DFF7"/><stop offset=".85" stop-color="#369BFD"/></linearGradient>
</defs></svg>`;
const FILM = `<div class="film"><div class="film-track">${Array.from({length:12},(_,i)=>`<span class="fr" style="--i:${i}"></span>`).join('')}</div></div>`;
const NOTES = [
  ['Вложения внутри бабла; длинный текст свёрнут с затуханием и кнопкой «Развернуть», без счётчика символов','07 · 11'],
  ['Рассуждения свёрнуты в строку «Думала 14 с · 15 шагов», по клику — таймлайн','10'],
  ['Ответ без бабла, как статья. Текст 16/24 вместо 14/20','01 · 04'],
  ['Таблица — блок внутри ответа: своя поверхность, копировать / скачать / на весь экран','04'],
  ['Сноска на источник прямо у утверждения, превью по ховеру','06'],
  ['Источники свёрнуты в плашку со стопкой favicon, по клику — панель (ДВ) или шторка (МВ)','06'],
  ['Одна панель действий на весь ответ: 36 px ДВ / 44 px МВ, галочка при копировании, оценка ответа, «Ещё» = экспорт','02 · 03 · 08'],
  ['Голосовое: длительность и «Показать текст»','нашла сама'],
  ['Генерация: цветные пятна → размытое превью → проявление. Живой статус со временем','12'],
  ['«Новый ответ ↓» над композером, если ответ пришёл ниже экрана','нашла сама'],
  ['Композер — белая карточка с тенью; во время генерации по контуру бежит градиент, кнопка «Стоп»; микрофон ↔ отправить по наличию текста','05'],
  ['Дисклеймер 13 px, бейдж модели кликабельный','нашла сама'],
];
const LONG = 'Текст написан очень длинный, например всё длиннее и длиннее, о нет, он стал длиннее чем одна строка. А теперь добавили фото, видео и файл. А теперь погнали разная вёрстка: заголовок, жирный, зачёркнутый, подчёркнутый. В коде предлагаю сохранить только отступы и писать обычным шрифтом, а ссылки на макеты оставить внизу сообщения — так их проще найти и скопировать.';
const SRC = [['#2BB673','pikabu.ru','Почему рвутся блины: 5 ошибок, которые делают все','@baker_mom · рейтинг +1 240 · 86 комментариев'],['#FF6B00','eda.ru','Блины на молоке — классический рецепт','Мука, молоко, яйца, сахар — пошаговый рецепт с фото'],['#5060D9','povar.ru','Сколько должно стоять тесто для блинов','15–20 минут достаточно, чтобы клейковина набухла']];
const st = {view:'after', device:'dv', theme:'light', pins:false};
try { Object.assign(st, JSON.parse(localStorage.getItem('ncr')||'{}')); } catch(e){}
if (!['before','after','ideas'].includes(st.view)) st.view = 'after';
st.pins = false;
const save = () => { try{ localStorage.setItem('ncr', JSON.stringify(st)); }catch(e){} };
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const pin = n => `<span class="pin" data-pin="${n}">${n}<span class="pt">${NOTES[n-1][0]}<br><i style="opacity:.6">пункт ${NOTES[n-1][1]}</i></span></span>`;
const BEFORE = {10:'Кнопка «вниз» висит поверх контента и перекрывает таблицу',1:'Фото, файл и текст — три отдельных элемента; «Показать ещё · 2 340 символов» — отдельная кнопка',2:'15 действий раскрыты целиком, свернуть нельзя',3:'Ответ в плашке, текст 14/20',4:'Таблица — отдельная плашка того же цвета, ответ распадается на куски',5:'Непонятно, откуда взят факт',6:'Источники — список полных URL, занимают много места',7:'Кнопки 24×24 с иконкой 16; при копировании ответа ИИ — тост, у сообщения пользователя — ничего; экспорт иконкой «скачать»',8:'Голосовое без длительности и текста, блеклое в светлой теме',9:'Скучная заглушка; ошибка — маленький красный крестик',11:'Композер того же цвета, что ответ ИИ, границы не видно',12:'Дисклеймер 12 px, бледный'};
const pinB = n => `<span class="pin" data-pin="${n}">${n}<span class="pt"><b>Было:</b> ${BEFORE[n]}<br><i style="opacity:.6">как стало — на «После», тот же номер</i></span></span>`;
const ib = (k, attr='', tip='') => `<button class="ib" ${attr} aria-label="${tip}">${I[k]}${tip?`<span class="tip">${tip}</span>`:''}</button>`;

const side = () => `<aside class="side">
  <div class="logo"><span class="ava">${I.star}</span><span><small>пикабу</small>НЕЙРО</span></div>
  <a>${I.plus.replace('viewBox','width="20" height="20" viewBox')} Новый чат</a><a>${I.chat} Ассистенты</a><a>${I.img} Изображения</a><a>${I.vid} Видео</a><a>${I.mail} Поддержка</a>
  <div class="cap">Недавние</div>
  <div class="recent">И тд, я вот не понимаю что это значит</div><div class="recent">Расскажи про пост пикабу от 2021 года</div><div class="recent on">Как дела?</div>
  <div class="promo"><b>Генерируй больше</b><small style="font-size:12px;color:var(--muted)">Осталось 100 токенов</small><div class="line"></div><button>Подключить ПРО</button></div>
</aside>`;
const topbar = () => `<div class="topbar">${ib('menu','','Меню')}<div class="t"><span class="ava">${I.star}</span>Пикабу Нейро</div>${ib('plus','','Новый чат')}</div>`;

const actionsAI = () => `<div class="actions anchor">${ib('retry','data-retry','Повторить')}${ib('copy','data-copy','Копировать')}${ib('share','data-share','Поделиться')}${ib('like','data-like','Хороший ответ')}<span style="display:inline-flex;transform:rotate(180deg)">${ib('like','data-like','Плохой ответ')}</span>${ib('more','data-more','Ещё')}</div>`;

const after = () => `<div class="app after">${side()}<div class="main">${topbar()}
<div class="scroll"><div class="col-chat">
  <div class="me" data-msg>
    <div class="bubble anchor">${pin(1)}
      <div class="grid"><img src="img/sea.jpg" alt=""><img src="img/forest.jpg" alt=""></div>
      <div class="fchip"><span class="k">PDF</span><span><b>FileName.pdf</b><small>PDF · 2,4 МБ</small></span></div>
      <div class="tx clamp" data-text>${LONG}</div>
      <button class="pill-in" data-expand><span>Развернуть</span>${I.down}</button>
    </div>
    <div class="actions">${ib('copy','data-copy','Копировать')}${ib('pen','','Редактировать')}</div>
  </div>
  <div class="ai" data-msg>
    <span class="ava">${I.star}</span>
    <div class="body">
      <button class="think-t anchor" data-think>${pin(2)}<span>Думала 14 с · 15 шагов</span>${I.down}</button>
      <div class="timeline"><div><b>Поиск в интернете</b>Нашла 12 рецептов на pikabu.ru и eda.ru</div><div><b>Мышление</b>Сравниваю время готовки и сложность</div><div><b>Поиск по Пикабу</b>Смотрю посты с рейтингом выше 500</div><div><b>Мышление</b>Отбираю три самых быстрых</div><div><b>Составляю таблицу</b></div><div class="more">Показать ещё 10</div></div>
      <p class="anchor" data-text>${pin(3)}Вот три десерта на выходные — все готовятся меньше чем за полтора часа. Если нужно быстрее, берите блины: их можно сделать за 30 минут.</p>
      <h3>Что приготовить</h3>
      <div class="block anchor" data-table>${pin(4)}
        <div class="block-h"><span>Таблица</span>${ib('copy','data-copy-block','Копировать таблицу')}${ib('download','data-dl','Скачать .xlsx')}${ib('full','data-full','На весь экран')}</div>
        <div class="tscroll"><table><tr><th>Десерт</th><th>Время</th><th>Ингредиенты</th><th>Сложность</th></tr><tr><td>Классические блины</td><td>30 мин</td><td>Мука, яйца, молоко, сахар</td><td>легко</td></tr><tr><td>Шоколадный кекс</td><td>45 мин</td><td>Яблоки, корица, слоёное тесто</td><td>сложно</td></tr><tr><td>Яблочный пирог</td><td>1 ч 15 мин</td><td>Яблоки, корица, слоёное тесто</td><td>сложно</td></tr></table><div class="tshadow"></div></div>
      </div>
      <p data-text>Главное — дать тесту для блинов постоять 15–20 минут: клейковина набухнет, и блины не будут рваться. <span class="cite anchor" data-src="0">${pin(5)}<i style="background:#2BB673"></i>pikabu.ru<span class="pv"><small>pikabu.ru · @baker_mom · рейтинг +1 240</small><b>Почему рвутся блины: 5 ошибок, которые делают все</b>Главная причина — тесто не постояло. Клейковине нужно 15–20 минут…</span></span></p>
      <div class="block"><div class="block-h"><span>css</span>${ib('copy','data-copy-block','Копировать код')}</div><pre>display: flex;
padding: var(--table-vertical, 12px);
align-items: flex-start;
gap: var(--s-gap-elementsExtra, 12px);</pre></div>
      <div class="media"><img src="img/giraffe.jpg" alt="Жирафы в саванне"><span class="play">${I.play}</span></div>
      <button class="srcpill anchor" data-src="-1">${pin(6)}<span class="stk"><i style="background:#2BB673"></i><i style="background:#FF6B00"></i><i style="background:#5060D9"></i></span>3 источника</button>
      <div class="anchor">${pin(7)}${actionsAI()}</div>
    </div>
  </div>
  <div class="me" data-msg>
    <div class="bubble"><div class="fchip"><span class="k">PDF</span><span><b>Рецепты_бабушки.pdf</b><small>PDF · 2,4 МБ</small></span></div><div class="tx" data-text>Нарисуй постер в стиле fashion по мотивам этого файла</div></div>
    <div class="actions">${ib('copy','data-copy','Копировать')}${ib('pen','','Редактировать')}</div>
  </div>
  <div class="ai" data-msg><span class="ava">${I.star}</span><div class="body">
    <p data-text>Готово — постер в чёрно-белой графике, формат 3:4.</p>
    <div class="poster"><img src="img/fashion.jpg" alt="Постер Fashion Icon"></div>
    ${actionsAI()}
  </div></div>
  <div class="me" data-msg><div class="bubble anchor">${pin(8)}<div class="voice"><span class="pb">${I.play}</span><span class="wave">${[10,18,26,14,22,30,16,24,12,20,28,14,18,10,22,16].map(h=>`<i style="height:${h}px"></i>`).join('')}</span><small>0:12</small></div><button class="pill-in" data-voice><span>Показать текст</span></button></div></div>
  <div class="ai" data-msg data-gen><span class="ava think">${I.star}</span><div class="body">
    <span class="live anchor" data-status><span class="d"></span><span class="shimmer">Создаю видео · ≈ 20 с</span></span>
    <div class="anchor magic-wrap">${pin(9)}<div class="magic"><span class="blob b1"></span><span class="blob b2"></span><span class="blob b3"></span><span class="blob b4"></span>
      ${FILM}${[[12,22],[78,18],[88,72]].map(([x,y],i)=>`<span class="sp" style="left:${x}%;top:${y}%;animation-delay:${i*.7}s">${I.star}</span>`).join('')}
      <div class="hero"><div class="say">Мотор!</div>${HERO}</div>
      <img class="reveal" src="img/giraffe.jpg" alt=""><span class="play">${I.play}</span>
      <div class="cap">Жираф на закате, плавный пролёт камеры<small>≈ 20 с</small></div></div></div>
    <div class="gen-actions" hidden>${actionsAI()}</div>
  </div></div>
</div></div>
<div class="dock anchor">${pin(10).replace('class="pin"','class="pin" style="left:-36px;top:-34px"')}
  <div class="dock-in">
    <button class="newans" data-newans>${I.arrowDown}Новый ответ</button>
    <div class="composer anchor">${pin(11).replace('class="pin"','class="pin" style="left:-36px;top:12px"')}
      ${ib('plus','','Прикрепить')}<textarea rows="1" placeholder="${st.device==='mv'?'Спросить Нейро…':'Спросить Пикабу Нейро…'}"></textarea>${ib('filter','','Параметры')}<button class="ib go" data-go aria-label="Голосовой ввод">${I.mic}</button>
    </div>
    <div class="disc anchor">${pin(12).replace('class="pin"','class="pin" style="left:-34px;top:-4px"')}ИИ может ошибаться. Проверяйте важную информацию<span class="mb">Gemini 2.5</span></div>
  </div>
</div></div></div>`;

const bsmall = (copyAttr) => `<div class="small"><button data-noop>${I.pen}</button><button ${copyAttr}>${I.copy}</button><button data-noop>${I.share}</button></div>`;
const before = () => `<div class="app before">${side()}<div class="main">${topbar()}
<div class="scroll"><div class="col-chat">
  <div class="me"><div class="files"><img src="img/sea.jpg" alt=""><img src="img/forest.jpg" alt=""></div><span class="file">${I.doc.replace('viewBox','width="16" height="16" viewBox')} FileName.pdf</span>
    <div class="bub anchor">${pinB(1)}<div class="bclamp">${LONG}<h2>А теперь погнали разная вёрстка (Это заголовок):</h2><h4>А теперь погнали разная вёрстка</h4><p><b>Жирный</b>, <s>Зачёркнутый</s>, <u>Подчёркнутый</u></p></div></div>
    <button class="chipbtn" data-bexpand>Показать ещё · 2 340 символов</button>
    ${bsmall('data-bcopy-me')}
  </div>
  <div class="aiw">
    <div class="acts anchor">${pinB(2)}<b style="color:var(--accent)">15 действий ⌄</b><div><b>Мышление</b><small>Посмотрел на многих сайтах и использовал библиотеки для генерации фото</small></div><div><b>Поиск в интернете</b></div><div><b>Мышление</b><small>Посмотрел на многих сайтах и использовал библиотеки для генерации фото</small></div><div><b>Поиск по Пикабу</b><small>Смотрю посты с рейтингом выше 500</small></div><div><b>Мышление</b><small>Отбираю три самых быстрых</small></div></div>
    <div class="pl anchor">${pinB(3)}Вот три десерта на выходные — все готовятся меньше чем за полтора часа. Если нужно быстрее, берите блины: их можно сделать за 30 минут.</div>
    <div class="pl anchor">${pinB(4)}<span class="bdown anchor">${pinB(10)}${I.arrowDown}</span><div class="bh">${I.copy}${I.download}${I.full}</div><table style="font-size:13px"><tr><th>Десерт</th><th>Время</th><th>Ингредиенты</th><th>Сложность</th></tr><tr><td>Классические блины</td><td>30 мин</td><td>Мука, яйца, молоко, сахар</td><td>легко</td></tr><tr><td>Шоколадный кекс</td><td>45 мин</td><td>Яблоки, корица, слоёное тесто</td><td>сложно</td></tr><tr><td>Яблочный пирог</td><td>1 ч 15 мин</td><td>Яблоки, корица, слоёное тесто</td><td>сложно</td></tr></table></div>
    <div class="pl"><div class="bh">${I.copy}${I.download}${I.full}</div><pre style="background:none;padding:0;font-size:13px">display: flex;
padding: var(--table-vertical, 12px);
align-items: flex-start;</pre></div>
    <div class="pl anchor">${pinB(5)}Главное — дать тесту для блинов постоять 15–20 минут: клейковина набухнет, и блины не будут рваться.</div>
    <img src="img/giraffe.jpg" alt="" style="border-radius:12px;aspect-ratio:16/9;object-fit:cover">
    <div class="srcs anchor">${pinB(6)}<b style="color:var(--accent);font-size:13px;font-weight:500">Источники ⌃</b>${['https://www.figma.com/design/Aq09uUHNBS6spfgLkDvBPz/%F0%9F%A4%96--AI--Product-Map?node-id=732','https://www.figma.com/design/Aq09uUHNBS6spfgLkDvBPz/%F0%9F%A4%96--AI--Product-Map?node-id=733','https://www.figma.com/design/Aq09uUHNBS6spfgLkDvBPz/%F0%9F%A4%96--AI--Product-Map?node-id=734'].map(u=>`<div><i></i>${u}</div>`).join('')}</div>
    <div class="anchor" style="align-self:flex-start">${pinB(7)}${bsmall('data-bcopy-ai').replace(I.pen,I.download).replace('data-noop>','data-bdl>')}</div>
  </div>
  <div class="me"><span class="file">${I.doc.replace('viewBox','width="16" height="16" viewBox')} Рецепты_бабушки.pdf</span><div class="bub">Нарисуй постер в стиле fashion по мотивам этого файла</div></div>
  <div class="aiw"><img src="img/fashion.jpg" alt="" style="width:390px;max-width:100%;border-radius:12px"><div class="small"><button data-bdl>${I.download}</button></div></div>
  <div class="me"><div class="bub anchor" style="display:flex;gap:8px;align-items:center">${pinB(8)}<span style="width:32px;height:32px;border-radius:50%;background:#fff;color:#5060D9;display:grid;place-items:center">${I.play}</span><span class="wave">${[10,18,26,14,22,30,16,24,12,20].map(h=>`<i style="height:${h}px;opacity:.55"></i>`).join('')}</span></div></div>
  <div class="aiw" style="flex-direction:row;align-items:flex-end;gap:8px"><div class="ph anchor">${pinB(9)}</div><span style="width:16px;height:16px;border-radius:50%;background:#E5594C;color:#fff;font-size:11px;display:grid;place-items:center">✕</span></div>
</div></div>
<div class="bdock"><div class="bcomp anchor">${pinB(11)}${I.plus.replace('viewBox','width="24" height="24" style="color:var(--accent)" viewBox')}<input placeholder="Спросить Пикабу Нейро..." data-binput>${I.filter.replace('viewBox','width="24" height="24" style="color:var(--accent)" viewBox')}<span style="width:40px;height:40px;border-radius:50%;background:var(--primary);color:#fff;display:grid;place-items:center">${I.mic.replace('viewBox','width="22" height="22" viewBox')}</span></div><div class="bdisc anchor">${pinB(12)}ИИ может ошибаться. Проверяйте важную информацию</div></div>
</div></div>`;

/* ---------- render ---------- */
function render(){
  $$('.seg').forEach(s => $$('button', s).forEach(b => b.classList.toggle('on', st[s.dataset.key] === b.dataset.v)));
  const stage = $('#stage'); stage.innerHTML = '';
  st.device = window.innerWidth <= 760 ? 'mv' : 'dv';
  document.body.className = 'theme-' + st.theme;
  const v = st.view;
  const d = document.createElement('div');
  d.className = `device site ${st.device} theme-${st.theme}` + (v === 'ideas' ? ' ideas nopins' : '');
  d.innerHTML = v === 'before' ? before() : after();
  stage.appendChild(d);
  bind(d, v === 'ideas' ? 'after' : v);
  if (v === 'ideas') enhanceIdeas(d);
  if (v !== 'before') runGen(d);
  fit();
  save();
}
function fit(){
  document.documentElement.style.setProperty('--barh', $('.bar').offsetHeight + 'px');
  return;
  const cols = $$('#stage .col'); if(!cols.length) return;
  const avail = window.innerWidth - 32 - (cols.length-1)*32;
  cols.forEach(c => { const d = $('.device', c); const w = st.device==='dv' ? 1440 : 375; const z = Math.min(1, (avail/cols.length)/w); d.style.zoom = z; if (st.device==='dv') d.style.height = Math.max(700, (window.innerHeight - 150)/z) + 'px'; });
}
function renderNotes(){
  const n = $('#notes');
  if (st.view === 'before') { n.innerHTML = ''; return; }
  n.innerHTML = `<h2>Что изменилось</h2>` + NOTES.map((x,i)=>`<div class="note"><span class="pin">${i+1}</span><div>${x[0]}<small>${x[1]==='нашла сама'?'нашла сама':'пункт '+x[1]}</small></div></div>`).join('');
}

/* ---------- interactions ---------- */
function bind(d, v){
  const isMV = st.device === 'mv';
  const closeOv = () => $$('.menu,.scrim,.sheet,.panel,.full,.bmenu', d).forEach(e => e.remove());
  const scrim = () => { const s = document.createElement('div'); s.className='scrim'; s.onclick = closeOv; d.appendChild(s); };
  const sheet = (html) => { closeOv(); scrim(); const s = document.createElement('div'); s.className='sheet'; s.innerHTML = `<div class="hd"></div>${html}`; d.appendChild(s); s.onclick = e => { if (e.target.closest('button')) closeOv(); }; };
  const flashCopy = (btn) => {
    const orig = btn.innerHTML; btn.classList.add('done','pop');
    btn.innerHTML = I.check + (isMV ? '' : '<span class="tip">Скопировано</span>');
    if (isMV && navigator.vibrate) navigator.vibrate(10);
    clearTimeout(btn._t); btn._t = setTimeout(() => { btn.innerHTML = orig; btn.classList.remove('done','pop'); }, 2000);
  };
  const copyText = (t) => { try { navigator.clipboard && navigator.clipboard.writeText(t); } catch(e){} };
  const exportItems = (mv) => mv
    ? `<h4>Ответ Нейро</h4><button>${I.copy}Копировать текст</button><button>${I.md}Копировать Markdown</button><hr><button>${I.doc}Скачать PDF</button><button>${I.doc}Скачать Word</button><button>${I.post}Сделать пост на Пикабу</button><hr><button>${I.link}Поделиться ссылкой</button>`
    : `<div class="g">Копировать</div><button>${I.copy}Как текст</button><button>${I.md}Как Markdown</button><hr><div class="g">Скачать</div><button>${I.doc}PDF</button><button>${I.doc}Word (.docx)</button><button>${I.md}Markdown (.md)</button><hr><button>${I.post}Сделать пост на Пикабу</button><button>${I.link}Поделиться ссылкой</button>`;
  const srcHTML = (focus) => SRC.map((s,i)=>`<div class="src-i" style="${i===focus?'background:var(--hover)':''}"><span class="n">${i+1}</span><div><small><i style="width:14px;height:14px;border-radius:50%;background:${s[0]}"></i>${s[1]}</small><b>${s[2]}</b><p>${s[3]}</p></div></div>`).join('');

  d.addEventListener('click', e => {
    const t = e.target;
    const p = t.closest('.pin'); if (p) { p.classList.toggle('open'); e.stopPropagation(); return; }
    if (v === 'after') {
      let b;
      if ((b = t.closest('[data-copy]'))) { const m = b.closest('[data-msg]'); copyText($$('[data-text]', m).map(x=>x.textContent).join('\n\n')); flashCopy(b); return; }
      if ((b = t.closest('[data-copy-block]'))) { copyText(b.closest('.block').innerText); flashCopy(b); return; }
      if ((b = t.closest('[data-share]'))) { const o=b.innerHTML; b.innerHTML = I.check + (isMV?'':'<span class="tip">Ссылка скопирована</span>'); b.classList.add('done','pop'); setTimeout(()=>{b.innerHTML=o;b.classList.remove('done','pop')},2000); return; }
      if ((b = t.closest('[data-like]'))) { const bar = b.closest('.actions'); const was = b.classList.contains('on'); $$('[data-like]', bar).forEach(x=>x.classList.remove('on')); if(!was) b.classList.add('on','pop'); return; }
      if ((b = t.closest('[data-expand]'))) { const c = $('.clamp', b.parentElement); c.classList.toggle('open'); $('span', b).textContent = c.classList.contains('open') ? 'Свернуть' : 'Развернуть'; return; }
      if ((b = t.closest('[data-voice]'))) { if (!b.dataset.shown){ b.insertAdjacentHTML('beforebegin','<div class="tx" style="animation:fadein .3s">Нарисуй жирафа на закате, чтобы камера плавно пролетала мимо</div>'); b.dataset.shown=1; $('span',b).textContent='Скрыть текст'; } else { b.previousElementSibling.remove(); delete b.dataset.shown; $('span',b).textContent='Показать текст'; } return; }
      if ((b = t.closest('[data-think]'))) { b.classList.toggle('open'); b.nextElementSibling.classList.toggle('open'); return; }
      if (t.closest('.timeline .more')) { const tl = t.closest('.timeline'); t.closest('.more').remove(); tl.insertAdjacentHTML('beforeend', '<div><b>Проверяю факты</b>Сверяю время готовки по трём источникам</div><div><b>Форматирую ответ</b></div>'); return; }
      if ((b = t.closest('[data-more]'))) {
        if (isMV) { sheet(exportItems(true)); return; }
        closeOv(); const m = document.createElement('div'); m.className='menu'; m.innerHTML = exportItems(false);
        const r = b.getBoundingClientRect(), dr = d.getBoundingClientRect(), z = parseFloat(d.style.zoom)||1;
        d.appendChild(m); let top = (r.bottom - dr.top)/z + 6; const h = m.offsetHeight; if (top + h > d.clientHeight - 8) top = (r.top - dr.top)/z - h - 6;
        m.style.left = Math.min((r.left - dr.left)/z, d.clientWidth - 310) + 'px'; m.style.top = top + 'px';
        m.onclick = ev => { if (ev.target.closest('button')) closeOv(); };
        setTimeout(()=>document.addEventListener('click', function h(ev){ if(!m.contains(ev.target)){ m.remove(); document.removeEventListener('click',h);} }),0);
        return; }
      if ((b = t.closest('[data-src]'))) {
        const f = +b.dataset.src;
        if (isMV) { sheet(`<h4>Источники · 3</h4>${srcHTML(f)}`); return; }
        closeOv(); const pnl = document.createElement('div'); pnl.className='panel'; pnl.innerHTML = `<div style="display:flex;align-items:center"><b style="flex:1;font-size:17px">Источники · 3</b>${ib('close','data-closep','Закрыть')}</div>${srcHTML(f)}`; d.appendChild(pnl); return; }
      if (t.closest('[data-closep]')) { closeOv(); return; }
      if ((b = t.closest('[data-full]'))) {
        const open = () => { closeOv(); scrim(); const f = document.createElement('div'); f.className='full'; f.innerHTML = `<div class="block-h" style="padding:8px 8px 8px 20px;font-size:15px;color:var(--text)"><span>Что приготовить</span>${ib('copy','data-copy-block','Копировать')}${ib('download','','Скачать .xlsx')}${ib('close','data-closep','Закрыть')}</div><div style="overflow:auto">${$('table', b.closest('.block')).outerHTML}</div>`; f.classList.add('block'); d.appendChild(f); };
        document.startViewTransition ? document.startViewTransition(open) : open(); return; }
      if (t.closest('[data-dl]')) { return; }
      if (t.closest('[data-newans]')) { const sc = $('.scroll', d); sc.scrollTop = sc.scrollHeight; return; }
      if (t.closest('[data-retrygen]')) { runGen(d); return; }
      if ((b = t.closest('[data-go]'))) { if (d._streaming) { d._stop = true; return; } const ta = $('textarea', d); if (ta.value.trim()) { send(d, ta.value.trim()); ta.value=''; ta.style.height=''; updGo(d); } else { b.classList.toggle('on'); } return; }
    } else {
      let b;
      if ((b = t.closest('[data-bcopy-ai]'))) { const to = document.createElement('div'); to.className='toast'; to.style.background='#292A2E'; to.textContent='Текст скопирован'; d.appendChild(to); setTimeout(()=>to.remove(),1800); return; }
      if (t.closest('[data-bcopy-me]')) { return; /* сейчас — никакой реакции */ }
      if ((b = t.closest('[data-bexpand]'))) { const c = $('.bclamp', b.parentElement); c.classList.toggle('open'); b.textContent = c.classList.contains('open') ? 'Свернуть' : 'Показать ещё · 2 340 символов'; return; }
      if ((b = t.closest('[data-bdl]'))) { closeOv(); const m=document.createElement('div'); m.className='bmenu'; m.innerHTML='<button>Скачать PDF</button><button>Скачать DOCX</button><button>Скачать TXT</button>'; const r=b.getBoundingClientRect(), dr=d.getBoundingClientRect(), z=parseFloat(d.style.zoom)||1; m.style.left=(r.left-dr.left)/z+'px'; m.style.top=(r.bottom-dr.top)/z+4+'px'; d.appendChild(m); m.onclick=()=>m.remove(); return; }
    }
  });
  if (v === 'after') {
    const ta = $('textarea', d);
    ta.addEventListener('input', () => { ta.style.height=''; ta.style.height = Math.min(ta.scrollHeight,160)+'px'; updGo(d); });
    ta.addEventListener('keydown', e => { if (e.key==='Enter' && !e.shiftKey){ e.preventDefault(); $('[data-go]', d).click(); } });
    const sc = $('.scroll', d);
    sc.addEventListener('scroll', () => { if (sc.scrollHeight - sc.scrollTop - sc.clientHeight < 60) $('[data-newans]', d).classList.remove('show'); });
  } else {
    const inp = $('[data-binput]', d);
    inp.addEventListener('keydown', e => { if (e.key==='Enter' && inp.value.trim()){ const c=$('.col-chat', d); c.insertAdjacentHTML('beforeend', `<div class="me"><div class="bub">${esc(inp.value)}</div></div><div class="aiw"><div class="pl">Это пример ответа в текущем дизайне: отдельная плашка с мелким текстом 14 px.</div></div>`); inp.value=''; const sc=$('.scroll',d); sc.scrollTop=sc.scrollHeight; } });
  }
  document.addEventListener('keydown', e => { if (e.key==='Escape') closeOv(); });
}
const esc = s => s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function updGo(d){
  const ta = $('textarea', d), g = $('[data-go]', d);
  if (d._streaming) { g.innerHTML = I.stop; g.setAttribute('aria-label','Остановить'); return; }
  const has = ta.value.trim().length > 0;
  g.innerHTML = has ? I.send : I.mic; g.setAttribute('aria-label', has ? 'Отправить' : 'Голосовой ввод');
}

/* ---------- generation magic ---------- */
function runGen(d, fail){
  const wrap = $('[data-gen]', d); if (!wrap) return;
  (wrap._timers||[]).forEach(clearTimeout); wrap._timers = [];
  const body = $('.body', wrap), ava = $('.ava', wrap);
  const err = $('.errbox', body); if (err) err.remove();
  let m = $('.magic', body), status = $('[data-status]', body), acts = $('.gen-actions', body);
  m.style.display=''; m.className = 'magic';
  const say = $('.say', m); const setSay = t => { if (!say) return; say.classList.remove('pop'); void say.offsetWidth; say.textContent = t; say.classList.add('pop'); };
  setSay('Мотор!'); acts.hidden = true; ava.className = 'ava think';
  status.innerHTML = '<span class="d"></span><span class="shimmer">Создаю видео · ≈ 20 с</span>';
  const T = (ms, f) => wrap._timers.push(setTimeout(f, ms));
  if (fail) {
    T(2200, () => { m.style.display='none'; ava.className='ava'; status.innerHTML = '<span style="color:var(--error)">Не получилось создать видео</span>';
      body.insertAdjacentHTML('beforeend', `<div class="errbox"><span class="ic">${I.warn}</span><b>Не получилось создать видео</b><p>Сервис сейчас перегружен. Обычно помогает повторить через минуту.</p><span class="tok">Токены не списаны</span><button class="btnp" data-retrygen>${I.retry.replace('viewBox','width="18" height="18" viewBox')}Попробовать снова</button></div>`); });
    return;
  }
  let s = 20; const tick = () => { s -= 2; if (s > 4) { const sh = $('.shimmer', status); if (sh) sh.textContent = `Создаю видео · ≈ ${s} с`; $('.cap small', m).textContent = `≈ ${s} с`; T(700, tick); } };
  T(700, tick);
  T(1300, () => setSay('Снимаю сцену 1…'));
  T(2500, () => setSay('Снимаю сцену 2…'));
  T(3600, () => { setSay('Монтирую…'); m.classList.add('phase2'); status.innerHTML = '<span class="d"></span><span class="shimmer">Проявляю детали…</span>'; $('.cap', m).firstChild.textContent = 'Проявляю детали…'; });
  T(5300, () => { setSay('Готово!'); m.classList.add('wink'); });
  T(5600, () => { m.classList.remove('phase2'); m.classList.add('done'); ava.className='ava'; status.innerHTML = '<span style="color:var(--accent)">Видео готово · 0:08</span>'; acts.hidden = false; if (d.classList.contains('ideas')) burst(m); });
}

/* ---------- streaming answer ---------- */
const ANSWERS = [
  'Хороший вопрос. Коротко: да, это можно сделать без лишних сложностей. Начните с простого шага, проверьте результат и только потом усложняйте. Если что-то пойдёт не так — напишите, что именно получилось, и я подскажу, как поправить.',
  'Вот что получилось. Сначала соберите всё необходимое, затем действуйте по шагам: подготовка, основная часть и проверка. На каждый шаг уйдёт 5–10 минут. Главное — не торопиться на последнем этапе, там чаще всего ошибаются.'
];
async function send(d, text){
  const c = $('.col-chat', d), sc = $('.scroll', d), comp = $('.composer', d);
  c.insertAdjacentHTML('beforeend', `<div class="me" data-msg style="animation:fadein .25s"><div class="bubble"><div class="tx" data-text>${esc(text)}</div></div><div class="actions">${ib('copy','data-copy','Копировать')}${ib('pen','','Редактировать')}</div></div>`);
  c.insertAdjacentHTML('beforeend', `<div class="ai" data-msg style="animation:fadein .25s"><span class="ava think">${I.star}</span><div class="body"><span class="live"><span class="d"></span><span class="shimmer">Думаю…</span></span></div></div>`);
  const ai = c.lastElementChild, body = $('.body', ai), ava = $('.ava', ai);
  const near = () => sc.scrollHeight - sc.scrollTop - sc.clientHeight < 140;
  const follow = () => { if (near()) sc.scrollTop = sc.scrollHeight; else $('[data-newans]', d).classList.add('show'); };
  sc.scrollTop = sc.scrollHeight;
  d._streaming = true; d._stop = false; comp.classList.add('gen'); updGo(d);
  const wait = ms => new Promise(r => setTimeout(r, ms));
  for (const step of ['Ищу на Пикабу…','Читаю 6 постов…','Сверяю факты…']) { if (d._stop) break; $('.shimmer', body).textContent = step; await wait(800); }
  const t0 = 3;
  body.innerHTML = `<button class="think-t" data-think><span>Думала ${t0} с · 4 шага</span>${I.down}</button><div class="timeline"><div><b>Поиск по Пикабу</b>Нашла 6 постов по теме</div><div><b>Чтение</b>Выделяю главное</div><div><b>Проверка</b>Сверяю факты</div><div><b>Ответ</b></div></div><p data-text></p>`;
  ava.className = 'ava write';
  const p = $('p', body); const words = ANSWERS[Math.floor(Math.random()*ANSWERS.length)].split(' ');
  const cur = document.createElement('span'); cur.className='cursor'; cur.innerHTML = I.star; p.appendChild(cur);
  for (const w of words) { if (d._stop) break; const s = document.createElement('span'); s.className='w'; s.textContent = w + ' '; p.insertBefore(s, cur); follow(); await wait(55 + Math.random()*60); }
  cur.remove(); if (d._stop) p.insertAdjacentHTML('beforeend', '<span style="color:var(--muted);font-size:14px">— остановлено</span>');
  body.insertAdjacentHTML('beforeend', actionsAI());
  ava.className = 'ava'; d._streaming = false; comp.classList.remove('gen'); updGo(d); follow();
}

/* ---------- мои идеи ---------- */
const IDEAS = [
  ['cont','Продолжения после ответа','Чипы с вопросами-продолжениями — тап сразу отправляет вопрос'],
  ['ver','Версии ответа','После «Повторить» старый ответ не теряется: переключатель ‹ 2 / 3 ›'],
  ['sel','Спросить про выделенное','Выделите кусок ответа — появится «Спросить / Объяснить проще / Цитировать»'],
  ['post','Сделать пост на Пикабу','«Ещё» → «Сделать пост на Пикабу»: ответ становится черновиком поста'],
  ['src','Пост Пикабу как источник','Источник с Пикабу — карточка поста с автором, рейтингом и комментариями'],
  ['toc','Оглавление ответа (ДВ)','Мини-карта разделов длинного ответа, подсвечивает текущий'],
  ['swipe','Свайп — ответить','Потяните сообщение вправо — оно станет цитатой в новом вопросе'],
  ['dis','Причина дизлайка','👎 открывает быстрые причины — сигнал о качестве модели'],
  ['voice','Голос в композере','Микрофон: волна реагирует на голос, текст появляется прямо в поле'],
  ['drop','Дроп-зона на весь экран','Перетащите файл в окно — весь чат станет зоной загрузки'],
  ['spark','Искры на первой картинке','Один раз после первой генерации — маленький праздник'],
  ['empty','Пустой чат дышит','Новый чат: плывущие пятна и подсказки, которые сменяют друг друга'],
];
const ideaN = k => IDEAS.findIndex(x => x[0] === k) + 1;
const ideaLabel = k => `<span class="idea-l">💡 Идея ${ideaN(k)} · ${IDEAS[ideaN(k)-1][1]}</span>`;
function wrapIdea(el, k){ if (!el) return null; const w = document.createElement('div'); w.className = 'idea'; w.dataset.idea = k; el.parentNode.insertBefore(w, el); w.appendChild(el); w.insertAdjacentHTML('afterbegin', ideaLabel(k)); return w; }
const VERS = ['Вот три десерта на выходные — все готовятся меньше чем за полтора часа. Если нужно быстрее, берите блины: их можно сделать за 30 минут.','Подобрала три десерта, которые успеете приготовить за вечер: блины, шоколадный кекс и яблочный пирог. Самый быстрый — блины, 30 минут.','Если коротко: блины (30 мин), кекс (45 мин) и пирог (1 ч 15 мин). Начните с блинов — это проще всего.'];
const HINTS = ['Придумай подпись к посту про кота','Нарисуй дракона в стиле аниме','Объясни, как работает ипотека, на пальцах','Сделай таблицу сравнения смартфонов до 30 000 ₽'];
function burst(m){
  const host = m.parentElement; const r = host.getBoundingClientRect(), mr = m.getBoundingClientRect();
  for (let i = 0; i < 16; i++) { const s = document.createElement('span'); s.className = 'burst'; s.innerHTML = I.star; const a = Math.random()*Math.PI*2, dist = 90 + Math.random()*140;
    s.style.left = (mr.left - r.left + mr.width/2) + 'px'; s.style.top = (mr.top - r.top + mr.height/2) + 'px';
    s.style.setProperty('--dx', Math.cos(a)*dist + 'px'); s.style.setProperty('--dy', Math.sin(a)*dist + 'px'); s.style.color = ['#FFD15C','#FF7AB8','#8C99FF','#3DD6F5'][i%4]; s.style.animationDelay = (Math.random()*.15)+'s';
    host.appendChild(s); setTimeout(() => s.remove(), 1400); }
}
function enhanceIdeas(d){
  const isMV = st.device === 'mv';
  const main = $('.main', d), dockIn = $('.dock-in', d), ta = $('textarea', d);
  const ai1 = $('.ai', d), body1 = $('.body', ai1);
  const list = IDEAS.map((x,i) => `<button class="il" data-go-idea="${x[0]}"><span class="n">${i+1}</span><span><b>${x[1]}</b><small>${x[2]}</small></span></button>`).join('');
  const side = $('.side', d);
  if (side) side.innerHTML = `<div class="ideas-h">💡 Мои идеи</div><p class="ideas-sub">Сверх задачи. Нажмите на идею — покажу её вживую, или найдите подписи прямо в чате.</p><div class="ilist">${list}</div>`;
  if (isMV) main.insertAdjacentHTML('beforeend', `<button class="ideafab" data-ideas-sheet>💡 ${IDEAS.length} идей</button>`);
  const acts = $('.actions', body1);
  acts.insertAdjacentHTML('afterbegin', `<span class="ver"><button data-ver="-1" aria-label="Предыдущая версия">‹</button><b>3 / 3</b><button data-ver="1" aria-label="Следующая версия">›</button></span>`);
  d._ver = 2; wrapIdea(acts.parentElement, 'ver');
  const conts = document.createElement('div'); conts.className = 'conts';
  conts.innerHTML = ['А без яиц можно?','Сделай список покупок','Что из этого проще всего?'].map(q => `<button data-cont>${q}</button>`).join('');
  body1.appendChild(conts); wrapIdea(conts, 'cont');
  const p1 = $('p[data-text]', body1); wrapIdea(p1, 'sel');
  wrapIdea($('.srcpill', body1), 'src');
  wrapIdea($('.me .bubble', d), 'swipe');
  wrapIdea($('.magic', d), 'spark');
  $('.composer', d).insertAdjacentHTML('beforeend', `<span class="idea-abs">${ideaLabel('voice')}</span>`);
  if (!isMV) {
    const targets = [p1, $('h3', body1), $$('p[data-text]', body1)[1], $$('.block', body1)[1], $('.media', body1)];
    main.insertAdjacentHTML('beforeend', `<nav class="toc idea" data-idea="toc">${ideaLabel('toc')}<b>В этом ответе</b>${['Ответ','Что приготовить','Совет про тесто','Код','Видео'].map((t,i)=>`<a data-toc="${i}">${t}</a>`).join('')}</nav>`);
    const toc = $('.toc', d), sc = $('.scroll', d);
    toc.addEventListener('click', e => { const a = e.target.closest('[data-toc]'); if (a) targets[+a.dataset.toc].scrollIntoView({block:'center', behavior:'smooth'}); });
    const upd = () => { const top = sc.getBoundingClientRect().top + sc.clientHeight*0.35; let cur = 0; targets.forEach((el,i) => { if (el && el.getBoundingClientRect().top < top) cur = i; }); $$('[data-toc]', toc).forEach((a,i) => a.classList.toggle('on', i === cur)); };
    sc.addEventListener('scroll', upd); upd();
  }
  const quote = (text) => { $$('.qbar', d).forEach(x => x.remove()); dockIn.insertAdjacentHTML('afterbegin', `<div class="qbar"><span>↩</span><span class="qt">«${esc(text.slice(0,90))}${text.length>90?'…':''}»</span><button data-unq aria-label="Убрать цитату">${I.close}</button></div>`); ta.focus(); };
  const pop = document.createElement('div'); pop.className = 'selpop'; pop.innerHTML = `<button data-sel="ask">Спросить про это</button><button data-sel="easy">Объяснить проще</button><button data-sel="q">Цитировать</button>`; pop.hidden = true; d.appendChild(pop);
  const showPop = () => { const sel = window.getSelection(); const txt = sel && sel.toString().trim();
    if (!txt || txt.length < 3 || !sel.anchorNode || !$('.scroll', d).contains(sel.anchorNode) || !(sel.anchorNode.parentElement && sel.anchorNode.parentElement.closest('.body'))) { pop.hidden = true; return; }
    const r = sel.getRangeAt(0).getBoundingClientRect(), dr = d.getBoundingClientRect(); pop.hidden = false; pop._txt = txt;
    pop.style.left = Math.max(8, Math.min(r.left - dr.left + r.width/2 - pop.offsetWidth/2, d.clientWidth - pop.offsetWidth - 8)) + 'px'; pop.style.top = Math.max(8, r.top - dr.top - pop.offsetHeight - 8) + 'px'; };
  d.addEventListener('mouseup', () => setTimeout(showPop, 10));
  d.addEventListener('touchend', () => setTimeout(showPop, 250));
  const startRec = () => { const c = $('.composer', d); if (c.classList.contains('rec')) return; c.classList.add('rec'); ta.style.display = 'none';
    const w = document.createElement('div'); w.className = 'recw'; w.innerHTML = `<span class="rd"></span><span class="rt">0:00</span><span class="rb">${Array.from({length:28},()=>'<i></i>').join('')}</span>`; ta.after(w);
    const go = $('[data-go]', d); go.innerHTML = I.stop; const t0 = Date.now();
    d._rec = setInterval(() => { $$('.rb i', w).forEach(i => i.style.height = (4 + Math.random()*22) + 'px'); const s = Math.floor((Date.now()-t0)/1000); $('.rt', w).textContent = '0:' + String(s).padStart(2,'0'); }, 110); };
  const stopRec = () => { const c = $('.composer', d); clearInterval(d._rec); c.classList.remove('rec'); $$('.recw', d).forEach(x => x.remove()); ta.style.display = ''; ta.value = 'Нарисуй жирафа на закате, камера плавно пролетает мимо'; ta.focus(); updGo(d); };
  const dz = document.createElement('div'); dz.className = 'dropz'; dz.innerHTML = `<div>${ideaLabel('drop')}<span class="dzi">${I.plus}</span><b>Отпустите — Нейро посмотрит</b><small>PDF, таблицы, фото и видео до 50 МБ</small></div>`; d.appendChild(dz);
  let dc = 0; d.addEventListener('dragenter', e => { e.preventDefault(); dc++; dz.classList.add('on'); }); d.addEventListener('dragover', e => e.preventDefault());
  d.addEventListener('dragleave', () => { if (--dc <= 0) { dc = 0; dz.classList.remove('on'); } });
  d.addEventListener('drop', e => { e.preventDefault(); dc = 0; dz.classList.remove('on'); const f = e.dataTransfer.files[0]; quote('Файл: ' + (f ? f.name : 'документ')); });
  const showEmpty = () => { if ($('.empty', d)) return; main.insertAdjacentHTML('beforeend', `<div class="empty"><span class="blob b1"></span><span class="blob b2"></span><span class="blob b3"></span><div class="ein">${ideaLabel('empty')}<span class="ava write" style="width:56px;height:56px">${I.star}</span><h2>О чём сегодня поболтаем?</h2><p class="hint">${HINTS[0]}</p><div class="echips"><button>Создать изображение</button><button>Сгенерировать видео</button><button>Найти на Пикабу</button></div><button class="eback" data-eback>← Вернуться к чату</button></div></div>`);
    let i = 0; clearInterval(d._hint); d._hint = setInterval(() => { const h = $('.empty .hint', d); if (!h) return clearInterval(d._hint); i = (i+1) % HINTS.length; h.classList.remove('sw'); void h.offsetWidth; h.textContent = HINTS[i]; h.classList.add('sw'); }, 3000); };
  const openPost = () => { $$('.scrim,.postm,.menu,.sheet', d).forEach(x => x.remove()); const s = document.createElement('div'); s.className = 'scrim'; d.appendChild(s);
    d.insertAdjacentHTML('beforeend', `<div class="postm">${ideaLabel('post')}<div class="ph"><b>Черновик поста</b><button data-closepost aria-label="Закрыть">${I.close}</button></div><input value="Три десерта на выходные: быстрее, чем кажется"><div class="pb"><p>${VERS[0]}</p><div class="mini">Таблица «Что приготовить» · 3 строки</div><img src="img/giraffe.jpg" alt=""></div><div class="tags"><span>#рецепты</span><span>#десерты</span><span>#выходные</span></div><div class="pf"><button class="btnp" data-closepost>Открыть в редакторе Пикабу</button><button data-closepost class="ghost">Отмена</button></div></div>`);
    s.onclick = () => $$('.scrim,.postm', d).forEach(x => x.remove()); };
  const pikaCard = () => { setTimeout(() => { const f = $('.panel .src-i, .sheet .src-i', d); if (!f || f.dataset.card) return; f.dataset.card = 1; f.classList.add('pcard');
    f.innerHTML = `<span class="n">1</span><div style="flex:1">${ideaLabel('src')}<small><i style="width:14px;height:14px;border-radius:50%;background:#2BB673"></i>pikabu.ru · пост</small><b>Почему рвутся блины: 5 ошибок, которые делают все</b><div class="pmeta"><span class="pa"></span>@baker_mom<span class="pr">+1 240</span><span>💬 86</span></div><p>Главная причина — тесто не постояло. Клейковине нужно 15–20 минут…</p><span class="pread">Читать пост →</span></div>`; }, 20); };
  const flash = (k) => { const el = $(`[data-idea="${k}"]`, d) || (k === 'dis' && $('[data-idea="ver"]', d)) || (k === 'voice' && $('.composer', d)) || (k === 'post' && $('[data-idea="ver"]', d)); if (!el) return; el.scrollIntoView({block:'center', behavior:'smooth'}); el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); };
  const runIdea = (k) => {
    if (k !== 'empty' && k !== 'drop') flash(k);
    const later = (f, ms) => setTimeout(f, ms || 550);
    if (k === 'sel') later(() => { const n = $('p[data-text]', body1).lastChild; const txt = n.textContent; const frag = 'их можно сделать за 30 минут'; let a = txt.indexOf(frag); if (a < 0) a = 0; const r = document.createRange(); r.setStart(n, a); r.setEnd(n, Math.min(txt.length, a + frag.length)); const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r); showPop(); }, 650);
    if (k === 'post') later(openPost, 300);
    if (k === 'src') later(() => $('.srcpill', body1).click(), 600);
    if (k === 'swipe') later(() => { const b = $('[data-idea="swipe"] .bubble', d); b.style.transition = 'transform .35s'; b.style.transform = 'translateX(70px)'; setTimeout(() => { b.style.transform = ''; quote($('.tx', b).textContent); }, 450); }, 650);
    if (k === 'dis') later(() => { const btn = $$('[data-like]', $('.actions', body1))[1]; if (!btn.classList.contains('on')) btn.click(); }, 650);
    if (k === 'voice') later(startRec, 300);
    if (k === 'drop') { dz.classList.add('on'); setTimeout(() => dz.classList.remove('on'), 2600); }
    if (k === 'spark') later(() => runGen(d), 500);
    if (k === 'empty') showEmpty();
    if (k === 'ver') later(() => $('[data-ver="-1"]', d).click(), 700);
  };
  $$('.me .bubble', d).forEach(b => { let x0 = null, dx = 0;
    b.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') return; x0 = e.clientX; dx = 0; b.style.transition = 'none'; });
    b.addEventListener('pointermove', e => { if (x0 === null) return; dx = Math.max(0, Math.min(90, e.clientX - x0)); b.style.transform = `translateX(${dx}px)`; });
    const end = () => { if (x0 === null) return; b.style.transition = 'transform .25s'; b.style.transform = ''; if (dx > 60) { const t = $('.tx', b); quote(t ? t.textContent : 'Сообщение'); if (navigator.vibrate) navigator.vibrate(10); } x0 = null; };
    b.addEventListener('pointerup', end); b.addEventListener('pointercancel', end); });
  d.addEventListener('click', e => {
    const t = e.target; let b;
    if ((b = t.closest('[data-go-idea]'))) { runIdea(b.dataset.goIdea); return; }
    if (t.closest('[data-ideas-sheet]')) { $$('.scrim,.sheet', d).forEach(x => x.remove()); const s = document.createElement('div'); s.className = 'scrim'; d.appendChild(s); const sh = document.createElement('div'); sh.className = 'sheet'; sh.innerHTML = `<div class="hd"></div><h4>💡 Мои идеи · ${IDEAS.length}</h4><div class="ilist">${list}</div>`; d.appendChild(sh); s.onclick = () => { s.remove(); sh.remove(); }; sh.addEventListener('click', ev => { if (ev.target.closest('[data-go-idea]')) { s.remove(); sh.remove(); } }); return; }
    if ((b = t.closest('[data-ver]'))) { d._ver = Math.max(0, Math.min(2, d._ver + +b.dataset.ver)); const p = $('p[data-text]', body1); p.classList.remove('vsw'); void p.offsetWidth; p.lastChild.textContent = VERS[d._ver]; p.classList.add('vsw'); $('.ver b', d).textContent = `${d._ver+1} / 3`; return; }
    if ((b = t.closest('[data-cont]'))) { send(d, b.textContent); return; }
    if ((b = t.closest('[data-sel]'))) { const txt = pop._txt || ''; pop.hidden = true; window.getSelection().removeAllRanges(); if (b.dataset.sel === 'easy') send(d, `Объясни проще: «${txt}»`); else quote(txt); return; }
    if (t.closest('[data-unq]')) { t.closest('.qbar').remove(); return; }
    if (t.closest('[data-closepost]')) { $$('.scrim,.postm', d).forEach(x => x.remove()); return; }
    if (t.closest('[data-eback]')) { clearInterval(d._hint); $('.empty', d).remove(); return; }
    const tb = $$('.topbar .ib', d)[1]; if (tb && tb.contains(t)) { showEmpty(); return; }
    if ((b = t.closest('.menu button, .sheet button')) && /Сделать пост/.test(b.textContent)) { setTimeout(openPost, 30); return; }
    if (t.closest('[data-src]')) { pikaCard(); return; }
    if ((b = t.closest('[data-like]')) && b.parentElement.tagName === 'SPAN') { const host = b.closest('.idea') || b.closest('.actions');
      $$('[data-idea="dis"]', d).forEach(x => x.remove());
      if (b.classList.contains('on')) host.insertAdjacentHTML('afterend', `<div class="idea" data-idea="dis">${ideaLabel('dis')}<div class="reasons"><small>Что не так с ответом?</small><button>Неточно</button><button>Не по теме</button><button>Слишком длинно</button><button>Другое</button></div></div>`);
      return; }
    if (t.closest('.reasons button')) { t.closest('.reasons').innerHTML = '<small style="color:var(--accent)">Спасибо! Учтём это в следующих ответах ✓</small>'; return; }
    if (t.closest('[data-go]')) { if ($('.composer', d).classList.contains('rec')) { stopRec(); return; } if (!ta.value.trim() && !d._streaming) startRec(); return; }
  });
  document.addEventListener('mousedown', e => { if (!pop.contains(e.target)) pop.hidden = true; });
}

/* ---------- toolbar ---------- */
function grabPos(){
  const sc = $('#stage .scroll'); if (!sc) return null;
  const top = sc.getBoundingClientRect().top;
  const pins = $$('.pin[data-pin]', sc).filter(p => p.offsetParent).map(p => ({n:p.dataset.pin, y:p.parentElement.getBoundingClientRect().top - top}));
  // ближайший к верху экрана видимый (или чуть выше) номер
  let best = null; for (const p of pins) { if (p.y <= sc.clientHeight*0.5 && (!best || p.y > best.y)) best = p; }
  if (!best && pins.length) best = pins[0];
  return {pin: best && best.n, y: best ? best.y : 0, ratio: sc.scrollTop / Math.max(1, sc.scrollHeight - sc.clientHeight)};
}
function restorePos(pos){
  if (!pos) return;
  const sc = $('#stage .scroll'); if (!sc) return;
  sc.style.scrollBehavior = 'auto';
  const p = pos.pin && sc.querySelector(`.pin[data-pin="${pos.pin}"]`);
  if (p) { const top = sc.getBoundingClientRect().top; sc.scrollTop += (p.parentElement.getBoundingClientRect().top - top) - pos.y; }
  else sc.scrollTop = pos.ratio * (sc.scrollHeight - sc.clientHeight);
  requestAnimationFrame(() => { sc.style.scrollBehavior = ''; });
}
$$('.seg').forEach(s => s.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || st[s.dataset.key] === b.dataset.v) return; const pos = grabPos(); st[s.dataset.key] = b.dataset.v; render(); restorePos(pos); setTimeout(() => restorePos(pos), 120); }));
let _bp = window.innerWidth <= 760;
window.addEventListener('resize', () => { fit(); const bp = window.innerWidth <= 760; if (bp !== _bp) { _bp = bp; render(); } });
render();
})();

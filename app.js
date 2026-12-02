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
const NOTES = [
  ['Вложения внутри бабла; длинный текст свёрнут с затуханием и кнопкой «Развернуть», без счётчика символов','07 · 11'],
  ['Рассуждения свёрнуты в спокойную серую строку «Работа заняла 14 с ›», по клику — таймлайн; длинные описания шагов — 2 строки + «ещё»','10'],
  ['Ответ без бабла, как статья. Текст 16/24 вместо 14/20','01 · 04'],
  ['Таблица — блок внутри ответа: своя поверхность, копировать / скачать / на весь экран','04'],
  ['Сноска как в ChatGPT: серая плашка с кружком-логотипом сайта у фразы, по ховеру — короткая карточка','06'],
  ['Источники свёрнуты в плашку со стопкой favicon, по клику — панель (ДВ) или шторка (МВ)','06'],
  ['Одна панель действий на весь ответ: 36 px ДВ / 44 px МВ, галочка при копировании, оценка ответа, отдельная кнопка экспорта','02 · 03 · 08'],
  ['Голосовое: длительность и «Показать текст»','нашла сама'],
  ['Генерация: цветные пятна → размытое превью → проявление. Живой статус со временем','12'],
  ['«Новый ответ ↓» над композером, если ответ пришёл ниже экрана','нашла сама'],
  ['Композер — белая карточка с тенью; во время генерации по контуру бежит градиент, кнопка «Стоп». Микрофон доступен и при набранном тексте — можно дописать голосом','05 · 13'],
  ['Дисклеймер 13 px, бейдж модели кликабельный','нашла сама'],
];
const LONG = 'Текст написан очень длинный, например всё длиннее и длиннее, о нет, он стал длиннее чем одна строка. А теперь добавили фото, видео и файл. А теперь погнали разная вёрстка: заголовок, жирный, зачёркнутый, подчёркнутый. В коде предлагаю сохранить только отступы и писать обычным шрифтом, а ссылки на макеты оставить внизу сообщения — так их проще найти и скопировать.';
const SRC = [
  {n:1, type:'pikabu', d:'pikabu.ru', c:'#2BB673', t:'Почему рвутся блины: 5 ошибок, которые делают все', sn:'Главная причина — тесто не постояло. Клейковине нужно 15–20 минут, чтобы набухнуть…', au:'@baker_mom', r:'+1 240', cm:86},
  {n:2, type:'pikabu', d:'pikabu.ru', c:'#2BB673', t:'Мой рецепт тонких блинов, который не подводит 10 лет', sn:'Секрет в кипятке и в том, что тесто отдыхает, пока греется сковорода…', au:'@vkusno_i_tochka', r:'+3 512', cm:214},
  {n:3, type:'site', d:'eda.ru', c:'#FF6B00', t:'Блины на молоке — классический рецепт', sn:'Мука, молоко, яйца, сахар — пошаговый рецепт с фото, 30 минут.'},
  {n:4, type:'site', d:'povar.ru', c:'#5060D9', t:'Шоколадный кекс за 45 минут', sn:'Простой кекс в духовке: какао, яйца, мука, сахар, разрыхлитель.'},
  {n:5, type:'video', d:'youtube.com', c:'#E5594C', t:'Яблочный пирог из слоёного теста — видео', sn:'Видео-рецепт, 12:40 · 1,2 млн просмотров'},
  {type:'pikabu', d:'pikabu.ru', c:'#2BB673', t:'Блины-кружева: почему не получаются дырочки', sn:'Разобрался, какая сода и какая температура нужны…', au:'@kitchen_lab', r:'+640', cm:41},
  {type:'pikabu', d:'pikabu.ru', c:'#2BB673', t:'Пирог за 5 минут работы — проверено на семье', sn:'Слоёное тесто, яблоки, корица и немного терпения…', au:'@mama_pechet', r:'+2 108', cm:132},
  {type:'site', d:'eda.ru', c:'#FF6B00', t:'Кекс в микроволновке за 5 минут', sn:'Быстрый вариант для тех, у кого нет духовки.'},
  {type:'site', d:'eda.ru', c:'#FF6B00', t:'Сколько хранить тесто для блинов в холодильнике', sn:'До суток в закрытой посуде, перед жаркой перемешать.'},
  {type:'site', d:'gastronom.ru', c:'#B26BFF', t:'10 десертов на выходные', sn:'Подборка простых десертов от редакции.'},
  {type:'site', d:'povar.ru', c:'#5060D9', t:'Яблочный пирог: 7 рецептов', sn:'Шарлотка, пирог на кефире, слоёный и другие.'},
  {type:'site', d:'food.ru', c:'#2B9AF3', t:'Почему кекс опадает после духовки', sn:'Три причины и как их избежать.'},
];
const SRC_BY_N = n => SRC.find(x => x.n === n);
const favi = (c, ic) => `<i class="fv" style="background:${c}">${ic||''}</i>`;
const srcTopHTML = () => `<div class="srctop">${SRC.filter(x=>x.n).slice(0,3).map(x=>`<span class="stc" data-sn="${x.n}">${favi(x.c)}<span class="stc-d">${x.d}</span><span class="stc-t">${x.t}</span></span>`).join('')}<span class="stc more" data-srcmore>${favi('#FF6B00')}${favi('#E5594C')}+${SRC.length-3}</span></div>`;
const srcRows = (list) => list.map(x => `<div class="sl-row" data-sn="${x.n||''}">${favi(x.c, x.type==='video'?'▶':'')}<span class="sl-t">${x.t}</span><span class="sl-d">${x.d}${x.type==='pikabu'?` · <em class="rt">${x.r}</em>`:''}</span></div>`).join('');
const srcListA = (more) => { const L = [...SRC.filter(x=>x.n), ...SRC.filter(x=>!x.n)]; const sh = more ? L : L.slice(0,5);
  return `<div class="slist">${srcRows(sh)}${!more?`<span class="smore" data-slmore>Ещё ${L.length-5} источников</span>`:''}</div>`; };
const srcListB = (more) => { const c = SRC.filter(x=>x.n), o = SRC.filter(x=>!x.n);
  return `<div class="slist fnotes"><ol>${c.map(x=>`<li data-sn="${x.n}"><span class="fnn">${x.n}</span><span class="sl-t">${x.t}</span><span class="sl-d">${x.d}${x.type==='pikabu'?` · <em class="rt">${x.r}</em>`:''}</span></li>`).join('')}</ol>${more?`<div class="fn-sub">Также просмотрено</div>${srcRows(o)}`:`<span class="smore" data-slmore>Также просмотрено · ${o.length}</span>`}</div>`; };
const citeChip = (ns, pinN) => { const list = ns.map(SRC_BY_N); const f = list[0];
  return `<span class="cite anchor" data-cite="${ns.join(',')}">${pinN?pin(pinN):''}<span class="cd">${favi(f.c)}${f.d}${list.length>1?`<b>+${list.length-1}</b>`:''}</span><span class="cn">${ns.join(', ')}</span><span class="cg">${favi(f.c)}${f.d.replace(/\.(ru|com)$/,'')}${list.length>1?` +${list.length-1}`:''}</span><span class="pv" data-i="0">${list.map((x,i)=>`<span class="pvi" ${i?'hidden':''}><small>${favi(x.c)}${x.d}<span class="pva">${x.type==='pikabu'?` · ${x.au} · <em class="rt">${x.r}</em>`:''}</span></small><b>${x.t}</b><span class="pvs">${x.sn}</span></span>`).join('')}<span class="pvfoot"><span class="pvall" data-allsrc="${ns[0]}">Все источники · ${SRC.length} ↓</span>${list.length>1?`<span class="pvnav"><span data-pv="-1">‹</span><em>1 / ${list.length}</em><span data-pv="1">›</span></span>`:''}</span></span></span>`; };
const st = {view:'after', device:'dv', theme:'light', pins:false};
try { Object.assign(st, JSON.parse(localStorage.getItem('ncr')||'{}')); } catch(e){}
if (st.view !== 'before' && st.view !== 'after') st.view = 'after';
st.pins = false;
const save = () => { try{ localStorage.setItem('ncr', JSON.stringify(st)); }catch(e){} };
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const pin = n => `<span class="pin" data-pin="${n}">${n}<span class="pt">${NOTES[n-1][0]}<br><i style="opacity:.6">пункт ${NOTES[n-1][1]}</i></span></span>`;
const BEFORE = {10:'Кнопка «вниз» висит поверх контента и перекрывает таблицу',1:'Фото, файл и текст — три отдельных элемента; внизу бабла счётчик «2137 симв» и кнопка «Показать всё» — счётчик пользователю не нужен',2:'Свёрнуто в «Мышление / …» на английском, без времени и числа шагов. В раскрытом виде длинные описания идут сплошным текстом — отдельный шаг не свернуть, высота не ограничена',3:'Ответ в плашке, текст 14/20',4:'Таблица — отдельная плашка того же цвета, ответ распадается на куски',5:'Непонятно, откуда взят факт',6:'Источники — список полных URL, занимают много места',7:'Экспорт (PDF / Word / HTML) спрятан под иконкой «Поделиться» — по ней ждёшь ссылку, а получаешь скачивание; меню выпадает поверх бабла. Кнопки 24×24 с иконкой 16; при копировании ответа ИИ — тост, у сообщения пользователя — ничего; экспорт иконкой «скачать»',8:'Голосовое без длительности и текста, блеклое в светлой теме',9:'Скучная заглушка; ошибка — маленький красный крестик',11:'Композер того же цвета, что ответ ИИ, границы не видно',12:'Дисклеймер 12 px, бледный'};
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

const actionsAI = () => `<div class="actions anchor">${ib('retry','data-retry','Повторить')}${ib('copy','data-copy','Копировать')}${ib('download','data-more','Экспорт')}${ib('like','data-like','Хороший ответ')}<span style="display:inline-flex;transform:rotate(180deg)">${ib('like','data-like','Плохой ответ')}</span></div>`;

const after = () => `<div class="app after">${side()}<div class="main">${topbar()}
<div class="scroll"><div class="col-chat">
  <div class="me" data-msg>
    <div class="bubble anchor">${pin(1)}
      <div class="grid"><img src="img/sea.jpg" alt=""><img src="img/forest.jpg" alt=""></div>
      <div class="fchip"><span class="k">PDF</span><span><b>FileName.pdf</b><small>PDF · 2,4 МБ</small></span></div>
      <div class="tx clamp" data-text>${LONG}</div>
      <button class="pill-in" data-expand><span>Развернуть</span>${I.down}</button>
    </div>
    <div class="actions">${ib('copy','data-copy','Копировать')}${ib('pen','','Редактировать')}${ib('download','data-more','Экспорт')}</div>
  </div>
  <div class="ai" data-msg>
    <span class="ava">${I.star}</span>
    <div class="body">
      <button class="think-t anchor" data-think>${pin(2)}<span>Работа заняла 14 с</span><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 5l5 5-5 5"/></svg></button>
      <div class="timeline"><div><b>Поиск в интернете</b>Нашла 12 рецептов на pikabu.ru и eda.ru</div><div><b>Мышление</b><span class="tl-d">Сравниваю рецепты по времени готовки, сложности и ингредиентам, отбрасываю те, где нужна духовка, и проверяю, что всё готовится меньше чем за полтора часа — так в ответ попадут только быстрые десерты.</span><span class="tl-more" data-tlmore>ещё</span></div><div><b>Поиск по Пикабу</b>Смотрю посты с рейтингом выше 500</div><div><b>Мышление</b>Отбираю три самых быстрых</div><div><b>Составляю таблицу</b></div><div class="more">Показать ещё 10</div></div>
      ${srcTopHTML()}<p class="anchor" data-text>${pin(3)}Вот три десерта на выходные — все готовятся меньше чем за полтора часа. Если нужно быстрее, берите блины: их можно сделать за 30 минут. ${citeChip([1,2,3])}</p>
      <h3>Что приготовить</h3>
      <div class="block anchor" data-table>${pin(4)}
        <div class="block-h"><span>Таблица ${citeChip([3,4,5])}</span>${ib('copy','data-copy-block','Копировать таблицу')}${ib('download','data-dl','Скачать .xlsx')}${ib('full','data-full','На весь экран')}</div>
        <div class="tscroll"><table><tr><th>Десерт</th><th>Время</th><th>Ингредиенты</th><th>Сложность</th></tr><tr><td>Классические блины</td><td>30 мин</td><td>Мука, яйца, молоко, сахар</td><td>легко</td></tr><tr><td>Шоколадный кекс</td><td>45 мин</td><td>Яблоки, корица, слоёное тесто</td><td>сложно</td></tr><tr><td>Яблочный пирог</td><td>1 ч 15 мин</td><td>Яблоки, корица, слоёное тесто</td><td>сложно</td></tr></table><div class="tshadow"></div></div>
      </div>
      <p data-text>Главное — дать тесту для блинов постоять 15–20 минут: клейковина набухнет, и блины не будут рваться. ${citeChip([1],5)}</p>
      <div class="block"><div class="block-h"><span>css</span>${ib('copy','data-copy-block','Копировать код')}</div><pre>display: flex;
padding: var(--table-vertical, 12px);
align-items: flex-start;
gap: var(--s-gap-elementsExtra, 12px);</pre></div>
      <div class="media"><img src="img/giraffe.jpg" alt="Жирафы в саванне"><span class="play">${I.play}</span></div>
      <button class="srcpill anchor" data-src="-1">${pin(6)}<span class="stk"><i style="background:#2BB673"></i><i style="background:#FF6B00"></i><i style="background:#E5594C"></i></span><span class="srcpill-t">12 источников</span><span class="srcpill-c">▾</span></button>
      <div class="genvar srcvar"><small>Вариант источников:</small><button data-sv="a">1 · Список внизу</button><button data-sv="b">2 · Сноски-цифры</button><button data-sv="c">3 · Над ответом</button><button data-sv="d">4 · Как в ChatGPT</button></div>
      <div class="anchor">${pin(7)}${actionsAI()}</div>
    </div>
  </div>
  <div class="me" data-msg>
    <div class="bubble"><div class="fchip"><span class="k">PDF</span><span><b>Рецепты_бабушки.pdf</b><small>PDF · 2,4 МБ</small></span></div><div class="tx" data-text>Нарисуй постер в стиле fashion по мотивам этого файла</div></div>
    <div class="actions">${ib('copy','data-copy','Копировать')}${ib('pen','','Редактировать')}${ib('download','data-more','Экспорт')}</div>
  </div>
  <div class="ai" data-msg><span class="ava">${I.star}</span><div class="body">
    <p data-text>Готово — постер в чёрно-белой графике, формат 3:4.</p>
    <div class="poster"><img src="img/fashion.jpg" alt="Постер Fashion Icon"></div>
    ${actionsAI()}
  </div></div>
  <div class="me" data-msg><div class="bubble anchor">${pin(8)}<div class="voice"><span class="pb">${I.play}</span><span class="wave">${[10,18,26,14,22,30,16,24,12,20,28,14,18,10,22,16].map(h=>`<i style="height:${h}px"></i>`).join('')}</span><small>0:12</small></div><button class="pill-in" data-voice><span>Показать текст</span></button></div></div>
  <div class="ai" data-msg data-gen><span class="ava think">${I.star}</span><div class="body">
    <span class="live anchor" data-status><span class="d"></span><span class="shimmer">Создаю видео · ≈ 20 с</span></span>
    <div class="anchor magic-wrap">${pin(9)}<div class="magic"></div></div>
    <div class="genvar"><small>Вариант заглушки:</small><button data-gv="blobs">1 · Пятна</button><button data-gv="glow">2 · Свечение и искры</button></div>
    <div class="gen-actions" hidden>${actionsAI()}</div>
  </div></div>
</div></div>
<div class="dock anchor">${pin(10).replace('class="pin"','class="pin" style="left:max(4px, calc(50% - 436px));top:-34px"')}
  <div class="dock-in">
    <button class="newans" data-newans>${I.arrowDown}Новый ответ</button>
    <div class="composer anchor">${pin(11).replace('class="pin"','class="pin" style="left:-36px;top:12px"')}
      ${ib('plus','','Прикрепить')}<textarea rows="1" placeholder="${st.device==='mv'?'Спросить Нейро…':'Спросить Пикабу Нейро…'}"></textarea>${ib('filter','','Параметры')}<button class="ib micb" data-mic2 aria-label="Продиктовать" hidden>${I.mic}</button><button class="ib go" data-go aria-label="Голосовой ввод">${I.mic}</button>
    </div>
    <div class="disc anchor">${pin(12).replace('class="pin"','class="pin" style="left:-34px;top:-4px"')}ИИ может ошибаться. Проверяйте важную информацию<span class="mb">Gemini 2.5</span></div>
  </div>
</div></div></div>`;

const bsmall = (copyAttr) => `<div class="small"><button data-noop>${I.pen}</button><button ${copyAttr}>${I.copy}</button><button data-bexport aria-label="Поделиться">${I.share}</button></div>`;
const before = () => `<div class="app before">${side()}<div class="main">${topbar()}<button class="bnew" aria-label="Новый чат"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6"/><path d="M17.5 3.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4z"/></svg></button>
<div class="scroll"><div class="col-chat">
  <div class="me"><div class="files"><img src="img/sea.jpg" alt=""></div><span class="file">${I.doc.replace('viewBox','width="16" height="16" viewBox')} FileName.pdf</span>
    <div class="bub anchor">${pinB(1)}<div class="bclamp">${LONG}<h2>А теперь погнали разная вёрстка (Это заголовок):</h2><h4>А теперь погнали разная вёрстка</h4><p><b>Жирный</b>, <s>Зачёркнутый</s>, <u>Подчёркнутый</u></p></div><div class="bfoot"><span class="bcount">2137 симв</span><button class="bshow" data-bexpand><svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3h5v5M17 3l-6 6M8 17H3v-5M3 17l6-6"/></svg><span>Показать всё</span></button></div></div>
    ${bsmall('data-bcopy-me')}
  </div>
  <div class="aiw">
    <div class="bthink anchor">${pinB(2)}<button class="bth" data-bthink><span>Мышление / Developing detailed design concept</span>${I.down}</button><div class="bsteps" hidden><b>Developing detailed design concept</b><b>Refining color and visual themes</b><b>Visualizing dynamic light levels</b><b>Outlining detailed UX and dashboard design</b><p>I'm organizing the UX architecture with clear dashboard sections, typography choices, interaction guidelines, and onboarding flows, focusing on simplicity, clarity, and user trust without overpromising or medical claims.</p><b>Designing multi-screen app with detailed prompts</b></div></div>
    <div class="pl anchor">${pinB(3)}Вот три десерта на выходные — все готовятся меньше чем за полтора часа. Если нужно быстрее, берите блины: их можно сделать за 30 минут.</div>
    <div class="pl anchor">${pinB(4)}<span class="bdown anchor">${pinB(10)}${I.arrowDown}</span><div class="bh">${I.copy}${I.download}${I.full}</div><table style="font-size:13px"><tr><th>Десерт</th><th>Время</th><th>Ингредиенты</th><th>Сложность</th></tr><tr><td>Классические блины</td><td>30 мин</td><td>Мука, яйца, молоко, сахар</td><td>легко</td></tr><tr><td>Шоколадный кекс</td><td>45 мин</td><td>Яблоки, корица, слоёное тесто</td><td>сложно</td></tr><tr><td>Яблочный пирог</td><td>1 ч 15 мин</td><td>Яблоки, корица, слоёное тесто</td><td>сложно</td></tr></table></div>
    <div class="pl"><div class="bh">${I.copy}${I.download}${I.full}</div><pre style="background:none;padding:0;font-size:13px">display: flex;
padding: var(--table-vertical, 12px);
align-items: flex-start;</pre></div>
    <div class="pl anchor">${pinB(5)}Главное — дать тесту для блинов постоять 15–20 минут: клейковина набухнет, и блины не будут рваться.</div>
    <img src="img/giraffe.jpg" alt="" style="border-radius:12px;aspect-ratio:16/9;object-fit:cover">
    <div class="srcs anchor">${pinB(6)}<b style="color:var(--accent);font-size:13px;font-weight:500">Источники ⌃</b>${['https://www.figma.com/design/Aq09uUHNBS6spfgLkDvBPz/%F0%9F%A4%96--AI--Product-Map?node-id=732','https://www.figma.com/design/Aq09uUHNBS6spfgLkDvBPz/%F0%9F%A4%96--AI--Product-Map?node-id=733','https://www.figma.com/design/Aq09uUHNBS6spfgLkDvBPz/%F0%9F%A4%96--AI--Product-Map?node-id=734'].map(u=>`<div><i></i>${u}</div>`).join('')}</div>
    <div class="anchor" style="align-self:flex-start">${pinB(7)}${bsmall('data-bcopy-ai').replace(I.pen,I.download)}</div>
  </div>
  <div class="me"><span class="file">${I.doc.replace('viewBox','width="16" height="16" viewBox')} Рецепты_бабушки.pdf</span><div class="bub">Нарисуй постер в стиле fashion по мотивам этого файла</div></div>
  <div class="aiw"><img src="img/fashion.jpg" alt="" style="width:390px;max-width:100%;border-radius:12px"><div class="small"><button data-bdl>${I.download}</button></div></div>
  <div class="me"><div class="bub anchor" style="display:flex;gap:8px;align-items:center">${pinB(8)}<span style="width:32px;height:32px;border-radius:50%;background:#fff;color:#5060D9;display:grid;place-items:center">${I.play}</span><span class="wave">${[10,18,26,14,22,30,16,24,12,20].map(h=>`<i style="height:${h}px;opacity:.55"></i>`).join('')}</span></div></div>
  <div class="aiw" style="flex-direction:row;align-items:flex-end;gap:8px"><div class="ph anchor">${pinB(9)}</div><span style="width:16px;height:16px;border-radius:50%;background:#E5594C;color:#fff;font-size:11px;display:grid;place-items:center">✕</span></div>
</div></div>
<div class="bdock"><div class="bcomp anchor">${pinB(11)}${I.plus.replace('viewBox','width="24" height="24" style="color:var(--accent)" viewBox')}<input placeholder="Введите запрос" data-binput>${I.filter.replace('viewBox','width="24" height="24" style="color:var(--accent)" viewBox')}<span class="bmic">${I.mic.replace('viewBox','width="24" height="24" viewBox')}</span></div><div class="bdisc anchor">${pinB(12)}ИИ может ошибаться. Проверяйте важную информацию</div></div>
</div></div>`;

/* ---------- render ---------- */
function render(){
  $$('.seg').forEach(s => $$('button', s).forEach(b => b.classList.toggle('on', st[s.dataset.key] === b.dataset.v)));
  const stage = $('#stage'); stage.innerHTML = '';
  st.device = window.innerWidth <= 760 ? 'mv' : 'dv';
  document.body.className = 'theme-' + st.theme;
  const v = st.view;
  const d = document.createElement('div');
  if (!st.svPick) { st.sv = 'd'; st.svPick = 1; }
  if (!['a','b','c','d'].includes(st.sv)) st.sv = 'd';
  d.className = `device site ${st.device} theme-${st.theme} sv-${st.sv}`;
  d.innerHTML = v === 'before' ? before() : after();
  stage.appendChild(d);
  bind(d, v);
  if (v === 'after') runGen(d);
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
    ? `<h4>Экспорт</h4><button>${I.doc}PDF</button><button>${I.doc}Word (DOCX)</button><button>${I.doc}HTML</button><button>${I.md}Markdown</button><hr><button>${I.md}Копировать как Markdown</button><button>${I.link}Поделиться ссылкой</button>`
    : `<div class="g">Скачать</div><button>${I.doc}PDF</button><button>${I.doc}Word (DOCX)</button><button>${I.doc}HTML</button><button>${I.md}Markdown (.md)</button><hr><button>${I.md}Копировать как Markdown</button><button>${I.link}Поделиться ссылкой</button>`;
  const srcItem = (x) => `<div class="src-i${x.type==='pikabu'?' pk':''}" data-sn="${x.n||''}">${x.n?`<span class="n">${x.n}</span>`:''}<div class="sb"><small>${favi(x.c, x.type==='video'?'▶':'')}${x.d}${x.type==='pikabu'?' · пост':''}${x.type==='video'?' · видео':''}</small><b>${x.t}</b>${x.type==='pikabu'?`<div class="pmeta"><span class="pa"></span>${x.au}<em class="rt">${x.r}</em><span class="cm">${x.cm} комм.</span></div>`:''}<p>${x.sn}</p></div></div>`;
  const srcBody = (flt, more) => { const L = SRC.filter(x => flt==='all' || x.type===flt); const cited = L.filter(x => x.n), seen = L.filter(x => !x.n);
    const cnt = k => SRC.filter(x => k==='all' || x.type===k).length;
    const groups = {}; seen.forEach(x => (groups[x.d] = groups[x.d] || []).push(x));
    const seenRows = Object.values(groups).flatMap(g => g.length > 1 ? [g[0], {grp:true, d:g[0].d, c:g[0].c, k:g.length-1}] : g);
    const shown = more ? seenRows : seenRows.slice(0, 3);
    return `<div class="sfilt">${[['all','Все'],['pikabu','Пикабу'],['site','Сайты'],['video','Видео']].map(([k,l])=>`<span class="sf${k===flt?' on':''}" data-sf="${k}">${l} <em>${cnt(k)}</em></span>`).join('')}</div>
      ${cited.length?`<div class="ssec">В ответе · ${cited.length}</div>${cited.map(srcItem).join('')}`:''}
      ${seen.length?`<div class="ssec">Ещё просмотрено · ${seen.length}</div>${shown.map(x => x.grp ? `<div class="sgrp">${favi(x.c)}ещё ${x.k} ${x.k===1?'страница':'страницы'} с ${x.d}</div>` : srcItem(x)).join('')}${!more && seenRows.length>3?`<span class="smore" data-smore>Показать ещё ${seenRows.length-3}</span>`:''}`:''}`; };
  const srcCard = (x) => `<div class="scard${x.type==='pikabu'?' pk':''}" data-sn="${x.n||''}"><small><span class="n">${x.n}</span>${favi(x.c, x.type==='video'?'▶':'')}${x.d}</small><b>${x.t}</b>${x.type==='pikabu'?`<div class="pmeta"><span class="pa"></span>${x.au}<em class="rt">${x.r}</em><span class="cm">${x.cm} комм.</span></div>`:`<p>${x.sn}</p>`}</div>`;
  const srcRow = (x) => x.grp ? `<div class="sgrp">${favi(x.c)}ещё ${x.k} ${x.k===1?'страница':'страницы'} с ${x.d}</div>` : `<div class="srow" data-sn="">${favi(x.c, x.type==='video'?'▶':'')}<span class="sd">${x.d}</span><span class="st">${x.t}</span>${x.type==='pikabu'?`<em class="rt">${x.r}</em>`:''}</div>`;
  const srcInline = (flt, more) => { const L = SRC.filter(x => flt==='all' || x.type===flt); const cited = L.filter(x => x.n), seen = L.filter(x => !x.n);
    const cnt = k => SRC.filter(x => k==='all' || x.type===k).length;
    const groups = {}; seen.forEach(x => (groups[x.d] = groups[x.d] || []).push(x));
    const rows = Object.values(groups).flatMap(g => g.length > 1 ? [g[0], {grp:true, d:g[0].d, c:g[0].c, k:g.length-1}] : g);
    const shown = more ? rows : rows.slice(0, 3);
    return `<div class="sihead"><b>Источники · ${SRC.length}</b><div class="sfilt">${[['all','Все'],['pikabu','Пикабу'],['site','Сайты'],['video','Видео']].map(([k,l])=>`<span class="sf${k===flt?' on':''}" data-sf="${k}">${l} <em>${cnt(k)}</em></span>`).join('')}</div></div>
      ${cited.length?`<div class="ssec">В ответе · ${cited.length}</div><div class="scards">${cited.map(srcCard).join('')}</div>`:''}
      ${seen.length?`<div class="ssec">Ещё просмотрено · ${seen.length}</div><div class="srows">${shown.map(srcRow).join('')}</div>${!more && rows.length>3?`<span class="smore" data-smore>Показать ещё ${rows.length-3}</span>`:''}`:''}`; };
  const openInline = (n) => { const pill = $('.srcpill', d); let box = $('.sinline', d);
    if (!box) { pill.insertAdjacentHTML('afterend', `<div class="sinline sbox" data-mode="inline" data-f="all">${srcInline('all', false)}</div>`); box = $('.sinline', d);
      box.addEventListener('mouseover', ev => { const it = ev.target.closest('[data-sn]'); $$('.cite.hl', d).forEach(c => c.classList.remove('hl')); if (it && it.dataset.sn) $$('[data-cite]', d).filter(c => c.dataset.cite.split(',').includes(it.dataset.sn)).forEach(c => c.classList.add('hl')); });
      box.addEventListener('mouseleave', () => $$('.cite.hl', d).forEach(c => c.classList.remove('hl'))); }
    pill.classList.add('open'); $('.srcpill-t', pill).textContent = 'Скрыть источники';
    if (n) { box.scrollIntoView({block:'center', behavior:'smooth'}); setTimeout(() => { const it = box.querySelector(`[data-sn="${n}"]`); if (it) { it.scrollIntoView({block:'nearest', inline:'center', behavior:'smooth'}); it.classList.remove('flash'); void it.offsetWidth; it.classList.add('flash'); } }, 350); } };
  const closeInline = () => { const box = $('.sinline', d); if (box) box.remove(); const pill = $('.srcpill', d); pill.classList.remove('open'); $('.srcpill-t', pill).textContent = `${SRC.length} источников`; };
  const gItem = x => `<div class="gs-i" data-sn="${x.n||''}"><small>${favi(x.c, x.type==='video'?'▶':'')}${x.d}${x.type==='pikabu'?` · <em class="rt">${x.r}</em>`:''}</small><b>${x.t}</b><p>${x.sn}</p></div>`;
  const gBody = () => `<div class="gs-sec">Цитаты</div>${SRC.filter(x=>x.n).map(gItem).join('')}<div class="gs-sec">Ещё</div>${SRC.filter(x=>!x.n).map(gItem).join('')}`;
  const openSide = (n) => {
    if (isMV) { sheet(`<h4>Источники</h4><div class="gs-b">${gBody()}</div>`); const sh = $('.sheet', d); sh.classList.add('ssheet'); if (n) { const it = sh.querySelector(`[data-sn="${n}"]`); if (it) { it.scrollIntoView({block:'center'}); it.classList.add('flash'); } } return; }
    const main = $('.main', d); let side = $('.gside', d);
    if (!side) { main.insertAdjacentHTML('beforeend', `<aside class="gside"><div class="gs-h"><b>Источники</b>${ib('close','data-gclose','Закрыть')}</div><div class="gs-b">${gBody()}</div></aside>`); side = $('.gside', d); main.classList.add('withsrc');
      side.addEventListener('mouseover', ev => { const it = ev.target.closest('[data-sn]'); $$('.cite.hl', d).forEach(c => c.classList.remove('hl')); if (it && it.dataset.sn) $$('[data-cite]', d).filter(c => c.dataset.cite.split(',').includes(it.dataset.sn)).forEach(c => c.classList.add('hl')); });
      side.addEventListener('mouseleave', () => $$('.cite.hl', d).forEach(c => c.classList.remove('hl'))); }
    $('.srcpill', d).classList.add('open');
    if (n) { const it = side.querySelector(`[data-sn="${n}"]`); if (it) { it.scrollIntoView({block:'center', behavior:'smooth'}); it.classList.remove('flash'); void it.offsetWidth; it.classList.add('flash'); } } };
  const closeSide = () => { const sd = $('.gside', d); if (sd) sd.remove(); const m = $('.main', d); if (m) m.classList.remove('withsrc'); const p = $('.srcpill', d); if (p) p.classList.remove('open'); };
  const openList = (n) => { const pill = $('.srcpill', d); if (!$('.sv-list', d)) { pill.insertAdjacentHTML('afterend', `<div class="sv-list">${(st.sv === 'b' ? srcListB : srcListA)(false)}</div>`); }
    pill.classList.add('open'); $('.srcpill-t', pill).textContent = 'Скрыть источники';
    if (n) { const box = $('.sv-list', d); let it = box.querySelector(`[data-sn="${n}"]`); if (!it) { box.innerHTML = (st.sv === 'b' ? srcListB : srcListA)(true); it = box.querySelector(`[data-sn="${n}"]`); }
      if (it) { it.scrollIntoView({block:'center', behavior:'smooth'}); it.classList.remove('flash'); void it.offsetWidth; it.classList.add('flash'); } } };
  const closeList = () => { const l = $('.sv-list', d); if (l) l.remove(); const pill = $('.srcpill', d); if (!pill) return; pill.classList.remove('open'); $('.srcpill-t', pill).textContent = `${SRC.length} источников`; };
  const srcFocus = (box, n) => { if (!n) return; const it = box.querySelector(`[data-sn="${n}"]`); if (it) { it.scrollIntoView({block:'center'}); it.classList.remove('flash'); void it.offsetWidth; it.classList.add('flash'); } };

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
      if ((b = t.closest('[data-tlmore]'))) { const it = b.parentElement; it.classList.toggle('open'); b.textContent = it.classList.contains('open') ? 'свернуть' : 'ещё'; return; }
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
      if ((b = t.closest('[data-sv]'))) { st.sv = b.dataset.sv; save(); d.classList.remove('sv-a','sv-b','sv-c','sv-d'); closeSide(); d.classList.add('sv-' + st.sv); closeList(); $$('.cite.open', d).forEach(c => c.classList.remove('open')); $$('[data-sv]', d).forEach(x => x.classList.toggle('on', x.dataset.sv === st.sv)); return; }
      if (t.closest('[data-slmore]')) { const box = t.closest('.slist'); box.outerHTML = (st.sv === 'b' ? srcListB : srcListA)(true); return; }
      if (t.closest('[data-srcmore]')) { const rows = `<div class="slist">${srcRows([...SRC.filter(x=>x.n), ...SRC.filter(x=>!x.n)])}</div>`;
        if (isMV) { sheet(`<h4>Источники · ${SRC.length}</h4>${rows}`); $('.sheet', d).classList.add('ssheet'); return; }
        closeOv(); const m = document.createElement('div'); m.className = 'menu srcmenu'; m.innerHTML = `<div class="g">Источники · ${SRC.length}</div>${rows}`; const r = t.closest('[data-srcmore]').getBoundingClientRect(), dr = d.getBoundingClientRect(); d.appendChild(m); m.style.left = Math.min(r.left - dr.left, d.clientWidth - 390) + 'px'; m.style.top = (r.bottom - dr.top + 6) + 'px';
        setTimeout(() => document.addEventListener('click', function h(ev){ if (!m.contains(ev.target)) { m.remove(); document.removeEventListener('click', h); } }), 0); return; }
      if (t.closest('.srctop .stc')) { return; }
      if (t.closest('[data-gclose]')) { closeSide(); return; }
      if (st.sv === 'd' && t.closest('.srcpill')) { $('.gside', d) ? closeSide() : openSide(); return; }
      if (st.sv === 'd' && (b = t.closest('[data-allsrc]'))) { e.stopPropagation(); $$('.cite.open', d).forEach(c => c.classList.remove('open')); openSide(+b.dataset.allsrc); return; }
      if (st.sv === 'd' && !isMV && t.closest('[data-cite]')) { return; }
      if (st.sv === 'd' && isMV && !t.closest('.pv') && (b = t.closest('[data-cite]'))) { const sc0 = b.closest('.scroll'); if (sc0) b.classList.toggle('flip', b.getBoundingClientRect().left + 270 > sc0.getBoundingClientRect().right); const was = b.classList.contains('open'); $$('.cite.open', d).forEach(c => c.classList.remove('open')); if (!was) b.classList.add('open'); return; }
      if ((b = t.closest('.srcpill'))) { $('.sv-list', d) ? closeList() : openList(); return; }
      if ((b = t.closest('[data-allsrc]'))) { e.stopPropagation(); $$('.cite.open', d).forEach(c => c.classList.remove('open')); openList(+b.dataset.allsrc); return; }
      if (!t.closest('.pv') && (b = t.closest('[data-cite]')) && (st.sv === 'b' || isMV)) { openList(+b.dataset.cite.split(',')[0]); return; }
      if ((b = t.closest('[data-pv]'))) { e.stopPropagation(); const pv = b.closest('.pv'); const items = $$('.pvi', pv); let i = (+pv.dataset.i + +b.dataset.pv + items.length) % items.length; pv.dataset.i = i; items.forEach((x,k) => x.hidden = k!==i); $('.pvnav em', pv).textContent = `${i+1} / ${items.length}`; return; }
      if ((b = t.closest('[data-sf]'))) { const box = b.closest('.sbox'); box.dataset.f = b.dataset.sf; box.innerHTML = (box.dataset.mode==='inline'?srcInline:srcBody)(box.dataset.f, false); return; }
      if (t.closest('[data-smore]')) { const box = t.closest('.sbox'); box.innerHTML = (box.dataset.mode==='inline'?srcInline:srcBody)(box.dataset.f||'all', true); return; }
      if ((b = t.closest('[data-allsrc]'))) { e.stopPropagation(); $$('.cite.open', d).forEach(c => c.classList.remove('open')); if (isMV) { b.closest('.cite').click(); return; } openInline(+b.dataset.allsrc); return; }
      if (!isMV && t.closest('.cite .pv')) { return; }
      if (!isMV && (b = t.closest('[data-cite]'))) { const was = b.classList.contains('open'); $$('.cite.open', d).forEach(c => c.classList.remove('open')); if (!was) b.classList.add('open'); return; }
      if (!isMV && (b = t.closest('.srcpill'))) { $('.sinline', d) ? closeInline() : openInline(); return; }
      if ((b = t.closest('[data-cite]')) || (b = t.closest('[data-src]'))) {
        const ns = b.dataset.cite ? b.dataset.cite.split(',').map(Number) : []; const f = ns[0];
        const head = `<div class="shead"><b>Источники · ${SRC.length}</b>${isMV?'':ib('close','data-closep','Закрыть')}</div><div class="sbox" data-f="all">${srcBody('all', false)}</div>`;
        if (isMV) { sheet(head); const sh = $('.sheet', d); sh.classList.add('ssheet'); srcFocus(sh, f); return; }
        closeOv(); const pnl = document.createElement('div'); pnl.className='panel spanel'; pnl.innerHTML = head; d.appendChild(pnl); srcFocus(pnl, f);
        pnl.addEventListener('mouseover', ev => { const it = ev.target.closest('[data-sn]'); $$('.cite.hl', d).forEach(c => c.classList.remove('hl')); if (it && it.dataset.sn) $$('[data-cite]', d).filter(c => c.dataset.cite.split(',').includes(it.dataset.sn)).forEach(c => c.classList.add('hl')); });
        return; }
      if (false) {
        const f = +b.dataset.src;
        if (isMV) { sheet(`<h4>Источники · 3</h4>${srcHTML(f)}`); return; }
        closeOv(); const pnl = document.createElement('div'); pnl.className='panel'; pnl.innerHTML = `<div style="display:flex;align-items:center"><b style="flex:1;font-size:17px">Источники · 3</b>${ib('close','data-closep','Закрыть')}</div>${srcHTML(f)}`; d.appendChild(pnl); return; }
      if (t.closest('[data-closep]')) { closeOv(); return; }
      if ((b = t.closest('[data-full]'))) {
        const open = () => { closeOv(); scrim(); const f = document.createElement('div'); f.className='full'; f.innerHTML = `<div class="block-h" style="padding:8px 8px 8px 20px;font-size:15px;color:var(--text)"><span>Что приготовить</span>${ib('copy','data-copy-block','Копировать')}${ib('download','','Скачать .xlsx')}${ib('close','data-closep','Закрыть')}</div><div style="overflow:auto">${$('table', b.closest('.block')).outerHTML}</div>`; f.classList.add('block'); d.appendChild(f); };
        document.startViewTransition ? document.startViewTransition(open) : open(); return; }
      if (t.closest('[data-dl]')) { return; }
      if (t.closest('[data-newans]')) { const sc = $('.scroll', d); sc.scrollTop = sc.scrollHeight; return; }
      if ((b = t.closest('[data-gv]'))) { st.gv = b.dataset.gv; save(); runGen(d); return; }
      if (t.closest('[data-retrygen]')) { runGen(d); return; }
      if (t.closest('[data-mic2]')) { const ta = $('textarea', d), comp = $('.composer', d), go = $('[data-go]', d); d._dict = true; comp.classList.add('rec'); $('[data-mic2]', d).hidden = true; go.innerHTML = I.stop;
        const add = ' и чтобы камера плавно пролетала мимо'; let i = 0; d._dt = setInterval(() => { ta.value += add[i++] || ''; ta.dispatchEvent(new Event('input')); if (i > add.length) { clearInterval(d._dt); d._dict = false; comp.classList.remove('rec'); updGo(d); } }, 45); return; }
      if (d._dict && t.closest('[data-go]')) { clearInterval(d._dt); d._dict = false; $('.composer', d).classList.remove('rec'); updGo(d); return; }
      if ((b = t.closest('[data-go]'))) { if (d._streaming) { d._stop = true; return; } const ta = $('textarea', d); if (ta.value.trim()) { send(d, ta.value.trim()); ta.value=''; ta.style.height=''; updGo(d); } else { b.classList.toggle('on'); } return; }
    } else {
      let b;
      if ((b = t.closest('[data-bcopy-ai]'))) { const to = document.createElement('div'); to.className='toast'; to.style.background='#292A2E'; to.textContent='Текст скопирован'; d.appendChild(to); setTimeout(()=>to.remove(),1800); return; }
      if (t.closest('[data-bcopy-me]')) { return; /* сейчас — никакой реакции */ }
      if ((b = t.closest('[data-bthink]'))) { const st2 = b.nextElementSibling; st2.hidden = !st2.hidden; b.classList.toggle('open', !st2.hidden); return; }
      if ((b = t.closest('[data-bexpand]'))) { const c = $('.bclamp', b.closest('.bub')); c.classList.toggle('open'); $('span', b).textContent = c.classList.contains('open') ? 'Свернуть' : 'Показать всё'; return; }
      if ((b = t.closest('[data-bexport]'))) { e.stopPropagation(); closeOv(); const fi = (lbl) => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>${lbl}</svg>`;
        const m = document.createElement('div'); m.className = 'bmenu bexp'; m.innerHTML = `<button>${fi('<path d="M9 12h6M9 15h6M9 18h4" stroke-linecap="round"/>')}PDF</button><button>${fi('<path d="M9.5 12h5M12 12v6" stroke-linecap="round"/>')}Word (DOCX)</button><button>${fi('<path d="M10.5 12.5 9 14.5l1.5 2M13.5 12.5l1.5 2-1.5 2" stroke-linecap="round"/>')}HTML</button>`;
        d.appendChild(m); const r = b.getBoundingClientRect(), dr = d.getBoundingClientRect(); let left = r.left - dr.left - 16; if (left + m.offsetWidth > d.clientWidth - 8) left = d.clientWidth - m.offsetWidth - 8; m.style.left = left + 'px'; m.style.top = Math.max(8, r.top - dr.top - m.offsetHeight - 22) + 'px';
        m.onclick = () => m.remove(); setTimeout(() => document.addEventListener('click', function h(ev){ if (!m.contains(ev.target)) { m.remove(); document.removeEventListener('click', h); } }), 0); return; }
      if (t.closest('[data-bdl]')) { return; }
    }
  });
  d.addEventListener('mouseover', e => { const c = e.target.closest('.cite'); if (!c) return; const sc = c.closest('.scroll'); if (!sc) return; const cr = c.getBoundingClientRect(), sr = sc.getBoundingClientRect(); c.classList.toggle('flip', cr.left + 372 > sr.right); });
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
  const has = ta.value.trim().length > 0; const m2 = $('[data-mic2]', d); if (m2) m2.hidden = !has || d._dict;
  if (g.classList.contains('is-send') !== has) { g.innerHTML = has ? I.send : I.mic; g.classList.toggle('is-send', has); }
  g.setAttribute('aria-label', has ? 'Отправить' : 'Голосовой ввод');
}

/* ---------- generation magic ---------- */
const SPARK = (x, y, sz, dl) => `<span class="sp" style="left:${x}%;top:${y}%;width:${sz}px;height:${sz}px;animation-delay:${dl}s">${I.star}</span>`;
function genHTML(gv){
  const play = `<span class="play">${I.play}</span>`, reveal = `<img class="reveal" src="img/giraffe.jpg" alt="">`, pline = `<div class="pline"><i></i></div>`;
  if (gv === 'glow') return `<span class="mglow"></span>${[[36,22,16,0],[64,18,22,.5],[70,70,14,1],[30,72,18,1.5],[50,84,10,.7],[24,44,10,1.2],[76,44,12,.3],[50,46,26,.9]].map(a=>SPARK(...a)).join('')}<span class="mdot d1"></span><span class="mdot d2"></span>${reveal}${pline}${play}`;
  return `<span class="blob b1"></span><span class="blob b2"></span><span class="blob b3"></span><span class="blob b4"></span>${[[12,22],[78,18],[60,62],[28,70],[88,72]].map(([x,y],i)=>`<span class="sp" style="left:${x}%;top:${y}%;animation-delay:${i*.5}s">${I.star}</span>`).join('')}${reveal}${play}`;
}
function runGen(d, fail){
  const wrap = $('[data-gen]', d); if (!wrap) return;
  (wrap._timers||[]).forEach(clearTimeout); wrap._timers = []; cancelAnimationFrame(wrap._raf);
  const body = $('.body', wrap), ava = $('.ava', wrap);
  const err = $('.errbox', body); if (err) err.remove();
  const m = $('.magic', body), status = $('[data-status]', body), acts = $('.gen-actions', body);
  const gv = ['blobs','glow'].includes(st.gv) ? st.gv : 'blobs';
  $$('[data-gv]', body).forEach(x => x.classList.toggle('on', x.dataset.gv === gv));
  m.innerHTML = genHTML(gv); m.style.display = ''; m.className = 'magic v-' + gv; m.style.setProperty('--p', 0);
  acts.hidden = true; ava.className = 'ava think';
  status.innerHTML = '<span class="d"></span><span class="shimmer">Создаю видео · ≈ 20 с</span>';
  const T = (ms, f) => wrap._timers.push(setTimeout(f, ms));
  if (fail) {
    T(2200, () => { m.style.display='none'; ava.className='ava'; status.innerHTML = '<span style="color:var(--error)">Не получилось создать видео</span>'; cancelAnimationFrame(wrap._raf);
      body.insertAdjacentHTML('beforeend', `<div class="errbox"><span class="ic">${I.warn}</span><b>Не получилось создать видео</b><p>Сервис сейчас перегружен. Обычно помогает повторить через минуту.</p><span class="tok">Токены не списаны</span><button class="btnp" data-retrygen>${I.retry.replace('viewBox','width="18" height="18" viewBox')}Попробовать снова</button></div>`); });
    return;
  }
  const DUR = 5600, t0 = performance.now();
  const loop = (now) => { const p = Math.min(1, (now - t0) / DUR); m.style.setProperty('--p', p.toFixed(3)); if (p < 1) wrap._raf = requestAnimationFrame(loop); };
  if (gv !== 'blobs') wrap._raf = requestAnimationFrame(loop);
  let s = 20; const tick = () => { s -= 2; if (s > 4) { const sh = $('.shimmer', status); if (sh) sh.textContent = `Создаю видео · ≈ ${s} с`; T(700, tick); } };
  T(700, tick);
  if (gv === 'blobs') T(3600, () => { m.classList.add('phase2'); status.innerHTML = '<span class="d"></span><span class="shimmer">Проявляю детали…</span>'; });
  T(DUR, () => { m.classList.remove('phase2'); m.classList.add('done'); ava.className='ava'; status.innerHTML = '<span style="color:var(--accent)">Видео готово · 0:08</span>'; acts.hidden = false; setTimeout(() => cancelAnimationFrame(wrap._raf), 1200); });
}

/* ---------- streaming answer ---------- */
const ANSWERS = [
  'Хороший вопрос. Коротко: да, это можно сделать без лишних сложностей. Начните с простого шага, проверьте результат и только потом усложняйте. Если что-то пойдёт не так — напишите, что именно получилось, и я подскажу, как поправить.',
  'Вот что получилось. Сначала соберите всё необходимое, затем действуйте по шагам: подготовка, основная часть и проверка. На каждый шаг уйдёт 5–10 минут. Главное — не торопиться на последнем этапе, там чаще всего ошибаются.'
];
async function send(d, text){
  const c = $('.col-chat', d), sc = $('.scroll', d), comp = $('.composer', d);
  c.insertAdjacentHTML('beforeend', `<div class="me" data-msg style="animation:fadein .25s"><div class="bubble"><div class="tx" data-text>${esc(text)}</div></div><div class="actions">${ib('copy','data-copy','Копировать')}${ib('pen','','Редактировать')}${ib('download','data-more','Экспорт')}</div></div>`);
  c.insertAdjacentHTML('beforeend', `<div class="ai" data-msg style="animation:fadein .25s"><span class="ava think">${I.star}</span><div class="body"><span class="live"><span class="d"></span><span class="shimmer">Думаю…</span></span></div></div>`);
  const ai = c.lastElementChild, body = $('.body', ai), ava = $('.ava', ai);
  const near = () => sc.scrollHeight - sc.scrollTop - sc.clientHeight < 140;
  const follow = () => { if (near()) sc.scrollTop = sc.scrollHeight; else $('[data-newans]', d).classList.add('show'); };
  sc.scrollTop = sc.scrollHeight;
  d._streaming = true; d._stop = false; comp.classList.add('gen'); updGo(d);
  const wait = ms => new Promise(r => setTimeout(r, ms));
  for (const step of ['Ищу на Пикабу…','Читаю 6 постов…','Сверяю факты…']) { if (d._stop) break; $('.shimmer', body).textContent = step; await wait(800); }
  const t0 = 3;
  body.innerHTML = `<button class="think-t" data-think><span>Работа заняла ${t0} с</span><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 5l5 5-5 5"/></svg></button><div class="timeline"><div><b>Поиск по Пикабу</b>Нашла 6 постов по теме</div><div><b>Чтение</b>Выделяю главное</div><div><b>Проверка</b>Сверяю факты</div><div><b>Ответ</b></div></div><p data-text></p>`;
  ava.className = 'ava write';
  const p = $('p', body); const words = ANSWERS[Math.floor(Math.random()*ANSWERS.length)].split(' ');
  const cur = document.createElement('span'); cur.className='cursor'; cur.innerHTML = I.star; p.appendChild(cur);
  for (const w of words) { if (d._stop) break; const s = document.createElement('span'); s.className='w'; s.textContent = w + ' '; p.insertBefore(s, cur); follow(); await wait(55 + Math.random()*60); }
  cur.remove(); if (d._stop) p.insertAdjacentHTML('beforeend', '<span style="color:var(--muted);font-size:14px">— остановлено</span>');
  body.insertAdjacentHTML('beforeend', actionsAI());
  ava.className = 'ava'; d._streaming = false; comp.classList.remove('gen'); updGo(d); follow();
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

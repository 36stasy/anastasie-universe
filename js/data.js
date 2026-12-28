// Данные товаров и медиа-галерей — Anastasie Universe

const yantrasData = {
  surya: {
    name: 'Усиленная Сурья янтра',
    img: 'images/surya.jpg',
    desc: 'Пять месяцев создавалась в молитве, в состоянии глубокой связи с энергией Сурьи, слой за слоем, с намерением в каждом движении кисти.\n\nСурья Янтра усиливает солнечное начало в поле человека, возвращает лидерство, достоинство и силу духа. Когда стоишь перед ней вживую - вас буквально сносит назад. Огромный поток энергии Солнца.\n\nХолст на подрамнике, масло, акрил, золотая поталь. 80×80 см.',
    digitalUrl: 'https://payform.ru/94bVtn7/',
    digital: '5 900 ₽',
    digitalNote: 'Цифровая версия + гайд по активации',
    original: '450 000 ₽',
    originalNote: 'Оригинал 80×80 см · В наличии',
    sizes: [
      { code: 's', label: 'S', dim: '30×30', price: '10 900 ₽', url: 'https://payform.ru/7dbVtmc/' },
      { code: 'm', label: 'M', dim: '40×40', price: '12 900 ₽', url: 'https://payform.ru/42bVtkq/' },
      { code: 'l', label: 'L', dim: '50×50', price: '15 900 ₽', url: 'https://payform.ru/5tbVtlo/' }
    ]
  },
  lakshmi: {
    name: 'Великая Шри МахаЛакшми янтра',
    img: 'images/lakshmi.jpg',
    desc: 'Создавалась два года. В молчании, в молитве, в состоянии глубокой связи с Богиней.\n\nМаха Лакшми - это сила, которая открывает путь. Возвращает то, что принадлежит по праву - изобилие, удачу, наилучшее течение событий. Активирована по Джйотиш и Ведам. Усилена тысячным прочтением мантры. Поверхность обработана золотой поталью.\n\nХолст, акрил, масло, золото. 60×60 см.',
    digitalUrl: 'https://payform.ru/srbVujZ/',
    digital: '5 900 ₽',
    digitalNote: 'Цифровая версия + гайд по активации',
    original: '333 000 ₽',
    originalNote: 'Оригинал 60×60 см · В наличии',
    sizes: [
      { code: 's', label: 'S', dim: '30×30', price: '10 900 ₽', url: 'https://payform.ru/nvbVuxw/' },
      { code: 'm', label: 'M', dim: '40×40', price: '12 900 ₽', url: 'https://payform.ru/rtbVuzC/' },
      { code: 'l', label: 'L', dim: '50×50', price: '15 900 ₽', url: 'https://payform.ru/bsbVur5/' }
    ]
  },
  tara: {
    name: 'Великая Тибетская Янтра Зелёной Тары',
    img: 'images/tara.jpg',
    desc: 'Зелёная Тара - мать всех Будд, защитница и освободительница. Она отвечает на зов мгновенно и устраняет страх со скоростью мысли.\n\nЭта Янтра создана для защиты, избавления от препятствий и быстрого исполнения намерений. Выравнивает поле, убирает тревогу, возвращает ощущение, что всё идёт правильно.',
    digitalUrl: 'https://payform.ru/bhbVtoo/',
    digital: '5 900 ₽',
    digitalNote: 'Цифровая версия + гайд по активации',
    original: 'от 200 000 ₽',
    originalNote: 'Оригинал под заказ · Срок согласовывается',
    sizes: [
      { code: 's', label: 'S', dim: '30×30', price: '10 900 ₽', url: 'https://payform.ru/cqbVtp4/' },
      { code: 'm', label: 'M', dim: '40×40', price: '12 900 ₽', url: 'https://payform.ru/e2bVtpK/' },
      { code: 'l', label: 'L', dim: '50×50', price: '15 900 ₽', url: 'https://payform.ru/gobVtra/' }
    ]
  },
  kubera: {
    name: 'Янтра Куберы',
    img: 'images/kubera.jpg',
    desc: 'Кубера - хранитель сокровищ и повелитель богатства. Его Янтра работает с финансовым потоком напрямую: убирает страх недостатка, открывает новые источники дохода и стабилизирует то, что уже есть.\n\nПоместите в северо-восточном углу дома или кабинета.',
    digitalUrl: 'https://payform.ru/5ebVuDN/',
    digital: '2 900 ₽',
    digitalNote: 'Цифровая версия + гайд по активации',
    original: '40 000 ₽',
    originalNote: 'Оригинал 30×30 см · под заказ',
    sizes: [
      { code: 's', label: 'S', dim: '20×20', price: '7 900 ₽', url: 'https://payform.ru/3mbVuCR/' },
      { code: 'm', label: 'M', dim: '30×30', price: '9 900 ₽', url: 'https://payform.ru/5bbVuC6/' },
      { code: 'l', label: 'L', dim: '40×40', price: '11 900 ₽', url: 'https://payform.ru/5bbVuBk/' }
    ]
  },
  ganesha: {
    name: 'Усиленная янтра Ганеши',
    img: 'images/ganesha.jpg',
    desc: 'Ганеша - устранитель препятствий, покровитель новых начинаний. Там, где вы застряли - он уже работает.\n\nЕго Янтра открывает новые пути там, где казалось, что выхода нет. Особенно мощна при запуске нового дела, переезде, важном решении.',
    digitalUrl: 'https://payform.ru/dwbVuIl/',
    digital: '2 900 ₽',
    digitalNote: 'Цифровая версия + гайд по активации',
    original: '40 000 ₽',
    originalNote: 'Оригинал 30×30 см · под заказ',
    sizes: [
      { code: 's', label: 'S', dim: '20×20', price: '7 900 ₽', url: 'https://payform.ru/b8bVuGT/' },
      { code: 'm', label: 'M', dim: '30×30', price: '9 900 ₽', url: 'https://anastasieuniverse.online/contact.html' },
      { code: 'l', label: 'L', dim: '40×40', price: '11 900 ₽', url: 'https://payform.ru/gjbVuJJ/' }
    ]
  }
};

const paintingsData = {
  'predvkushenie': {
    title: '«Предвкушение»',
    size: 'Холст, масло. Частная коллекция',
    price: '',
    label: 'Частная коллекция',
    img: 'images/sold/predvkushenie.jpg',
    gallery: ['images/sold/predvkushenie.jpg', 'images/sold/predvkushenie-3.jpg', 'images/sold/predvkushenie-4.jpg', 'images/sold/predvkushenie-5.jpg'],
    text: `«Предвкушение» открывает поток исполнения желаний и даёт лёгкость в достижении целей - картина усилена мантрой исполнения желаний.

У заказчицы очень быстро начали исполняться желания, которые долгое время стопорились.`
  },
  'tara-yantra-original': {
    title: '«Великая тибетская янтра Зелёной Тары»',
    size: 'Холст, акрил, инкрустация камнями. Частная коллекция',
    price: '',
    label: 'Частная коллекция',
    img: 'images/sold/tara-yantra-original.jpg',
    gallery: ['images/sold/tara-yantra-original.jpg', 'images/tara-3.jpg', 'images/tara-4.jpg', 'images/tara-5.jpg'],
    text: `Энергетический портал исполнения желаний. Открывает поток изобилия в жизни и даёт лёгкое разрешение любых ситуаций.

Этот артефакт создавался под более чем 10 000 повторений мантры Зелёной Тары и инкрустирован драгоценными камнями.

После активации янтры открыли успешный новый бизнес, открылся большой финансовый поток, деньги начали поступать из разных источников, ушли страхи нового и открылось видение новых возможностей.`
  },
  'vdohnovenie': {
    title: '«Вдохновение и жизненная сила»',
    size: 'Холст, акрил. Частная коллекция',
    price: '',
    label: 'Частная коллекция',
    img: 'images/sold/vdohnovenie.jpg',
    gallery: ['images/sold/vdohnovenie.jpg', 'images/sold/vdohnovenie-2.jpg', 'images/sold/vdohnovenie-3.jpg', 'images/sold/vdohnovenie-4.jpg'],
    text: `«Вдохновение и жизненная сила» даёт благоприятные перемены и помогает успешно начать новый проект в бизнесе.

Эта картина дала девушке силы выйти из абьюзивных отношений - она изменила свою жизнь на 180 градусов и продолжает развиваться в любимом деле.`
  },
  'sila-roda': {
    title: '«Сила рода»',
    size: 'Холст, акрил. Частная коллекция',
    price: '',
    label: 'Частная коллекция',
    img: 'images/sold/sila-roda.jpg',
    gallery: ['images/sold/sila-roda.jpg', 'images/sold/sila-roda-2.jpg', 'images/sold/sila-roda-3.jpg'],
    text: `«Сила рода» улучшает отношения в семье и роду, разблокирует кармические узлы.

После того как картина оказалась дома у заказчицы, в её жизнь начали приходить помощь, забота и поддержка от родных - она перестала нести всё на своих плечах и стала свободнее. Жизнь улучшилась во всех сферах.`
  },
  'izobilie-dushi': {
    title: '«Изобилие Души»',
    size: 'Холст, акрил, золотая поталь. Продана',
    price: '',
    label: 'Продана',
    img: 'images/sold/izobilie-dushi.jpg',
    gallery: ['images/sold/izobilie-dushi.jpg', 'images/sold/izobilie-dushi-2.jpg', 'images/sold/izobilie-dushi-3.jpg', 'images/sold/izobilie-dushi-4.jpg', 'images/sold/izobilie-dushi-5.jpg', 'images/sold/izobilie-dushi-6.jpg'],
    text: `«Изобилие Души» - утка-монах, парящая на лотосе и дающая всё процветание этого мира. Ещё одна энергетическая картина уехала к новым хозяевам - и получилась невероятно мощной.

Это была моя новая ступень: здесь я применила не только сакральную геометрию, но и свои недавние внутренние распаковки.`
  },
  'lions': {
    title: '«Beyond together»',
    size: 'Холст, акрил. Продана',
    price: '',
    label: 'Продана',
    img: 'images/sold/beyond-together.jpg',
    gallery: ['images/sold/beyond-together.jpg', 'images/sold/beyond-together-2.jpg', 'images/sold/beyond-together-3.jpg'],
    text: `Эту картину я писала под конкретный запрос - девушка хотела найти своего мужчину, встретить настоящую любовь.

Картина создаёт вокруг счастливые, гармоничные отношения и притягивает родственную душу - того самого родного человека.`
  },
  'toucans': {
    title: '«Эдем»',
    size: 'Холст, акрил. Продана',
    price: '',
    label: 'Продана',
    img: 'images/sold/toucans.jpg',
    gallery: ['images/sold/toucans.jpg', 'images/case-eden-1.jpg', 'images/case-eden-2.jpg', 'images/case-eden-3.jpg'],
    text: `Мы познакомились с очень красивой, живой девушкой - всё было при ней, кроме одного: счастливых отношений. Последние пять лет одна, при очень яркой внешности. Моя клиентка хотела одного - счастья быть любимой.

Она заказала у меня картину. Никто не ожидал, что картина начнёт действовать настолько быстро: на следующий день, после того как клиентка повесила у себя дома картину, выйдя из магазина за клубникой, она встретила мужчину, который остановился и попросил номер телефона.

Через два года она вышла замуж, а потом родила дочь - естественным образом, без кесарева, хотя врачи говорили, что для неё это невозможно. После родов она написала мне, попросив: «Пожалуйста, дорисуй птенчика» - и с того дня на картине три тукана, а не два.`
  },
  'intuicia': {
    title: '«Интуиция»',
    size: 'Холст, акрил. Продана',
    price: '',
    label: 'Продана',
    img: 'images/sold/intuicia.jpg',
    gallery: ['images/sold/intuicia.jpg', 'images/sold/intuicia-2.jpg', 'images/sold/intuicia-3.jpg', 'images/sold/intuicia-4.jpg', 'images/sold/intuicia-5.jpg'],
    text: `Портал к Высшим силам. Позволяет напрямую задать вопрос в тонкий мир и получить ответ.

Эта картина работала с людьми в рамках ретрита. Вот что говорят организаторы:

«Поработали с энергетическими картинами, которые создаёт Анастасия. Особенно с картиной "Интуиция", которая позволяет выбрать правильное решение. Каждый получил ответ на свой сокровенный запрос. Кого-то раскачивало при взаимодействии с картиной, кто-то чувствовал жар, меня самого закручивало в прямом смысле этого слова, когда я был в контакте с энергетикой этой картины».

После картину приобрели, и когда повесили дома, заказчице начали сниться вещие сны - люди и события, с которыми она сталкивается уже на следующий день.`
  },
  'angel-cloud': {
    title: '«Защита Архангела Михаила»',
    size: 'Холст, акрил. Продана',
    price: '',
    label: 'Продана',
    img: 'images/sold/angel-cloud.jpg',
    gallery: ['images/sold/angel-cloud.jpg', 'images/sold/angel-cloud-2.jpg', 'images/sold/angel-cloud-3.jpg', 'images/sold/angel-cloud-4.jpg', 'images/sold/angel-cloud-5.jpg', 'images/sold/angel-cloud-6.jpg'],
    text: `Эту картину я писала для защиты семьи и рода.

Лик проступает из облаков так, как проступает из повседневной суеты ощущение, что тебя ведут - мягко, бережно, не подсказывая прямых ответов, но никогда не оставляя один на один с трудным.

Эта картина даёт защиту человеку, его семье и целому роду. Очень мощный защитный артефакт.`
  },
  'wave-mountain': {
    title: '«Мудрость и могущество»',
    size: 'Холст, акрил. Продана',
    price: '',
    label: 'Продана',
    img: 'images/sold/wave-mountain.jpg',
    gallery: ['images/sold/wave-mountain.jpg', 'images/sold/wave-mountain-2.jpg', 'images/sold/wave-mountain-3.jpg', 'images/sold/wave-mountain-4.jpg'],
    text: `Эта картина - гармонизация бизнеса. Она улучшает отношения с деловыми партнёрами и настраивает дела на лучший исход, а также работает как коррекция и гармонизация дома.

У картины гипнотическое свойство: когда смотришь на неё, останавливается бесконечный поток мыслей, всё неважное уходит из головы, и вы оказываетесь в состоянии медитации и полного спокойствия.`
  },
  'canyon': {
    title: '«Изобилие и богатство»',
    size: 'Холст, акрил. Продана',
    price: '',
    label: 'Продана',
    img: 'images/sold/canyon.jpg',
    gallery: ['images/sold/canyon.jpg', 'images/sold/canyon-2.jpg', 'images/sold/canyon-3.jpg', 'images/sold/canyon-4.jpg', 'images/case-club100.jpg'],
    text: `Эту картину я писала о заземлении - о том ощущении опоры, которое не зависит от обстоятельств снаружи, потому что растёт из глубины, из самой земли, из миллионов лет, которые она помнит и хранит в каждом своём слое.

Каньон здесь - метафора пути: слой за слоем, эпоха за эпохой, и каждый оставляет свой цвет, свой оттенок, ничего не стирая, а просто добавляя глубины.

Она про стабильность, которая приходит не от того, что вы держитесь за что-то одно, а от того, что вы наконец разрешаете себе быть частью чего-то большего и куда более древнего, чем сегодняшняя тревога.

Эту картину заказал трейдер из закрытого чата «Клуб 100» - в тот момент он никак не мог сдвинуть с места важную сделку. После того как картина оказалась у него дома, дела пошли: сделка закрылась, а вскоре он купил квартиру в Турции.`
  },
  'vodopad': {
    title: '«Водопад Флорес»',
    size: 'Холст, акрил',
    price: '36 000 ₽',
    label: 'Картина в наличии',
    img: 'images/vodopad.jpg',
    gallery: ['images/vodopad.jpg', 'images/vodopad-2.jpg', 'images/vodopad-3.jpg', 'images/vodopad-4.jpg', 'images/vodopad-5.jpg'],
    text: `Портал в состояние, когда мир перестает давить, а душа обретает свободу.

Картина создана для обретения состояния спокойствия. Это состояние, в которое вы входите - и остаётесь.

Вода падает так, будто знает: торопиться некуда. Джунгли дышат своим густым, живым дыханием. Небо тяжёлое и бархатное обнимает всё вокруг, удерживает в этом моменте.

Я писала эту картину в полной тишине, в состоянии, когда время перестаёт иметь значение.

Флорес - это про своё время, своё пространство, свой ритм, который вы наконец разрешаете себе слышать, не оправдываясь и не объясняя это никому.

Повесьте её там, где вы проводите время. Она работает без слов и без усилий с вашей стороны.`
  },
  'slianie': {
    title: '«Слияние миров»',
    size: 'Холст, акрил. 60×100 см',
    price: '57 000 ₽',
    label: 'Картина в наличии',
    img: 'images/slianie.jpg',
    gallery: ['images/slianie.jpg', 'images/slianie-2.jpg', 'images/slianie-3.jpg', 'images/slianie-4.jpg', 'images/slianie-5.jpg'],
    text: `Это картина о самом главном, что происходит между двумя людьми - о встрече, в которой оба остаются собой и при этом становятся чем-то большим.

Она написана для пространства, где живёт любовь. Или где любовь только готовится прийти.

Если вы в отношениях - она мягко выравнивает поле между вами, возвращает нежность и уважение. Если вы в браке - укрепляет то невидимое, что держит двух людей вместе сильнее любых слов. Если вы пока одни - создаёт в вашем пространстве почву, в которой настоящая, глубокая любовь способна прорасти.

Является коррекцией и гармонизацией дома.

Я писала её в состоянии благодарности и тишины - в состоянии, когда мир за окном перестаёт существовать, а между кистью и холстом рождается что-то живое.

Это картина, которая говорит на языке, который слова не передают. Она просто есть - и рядом с ней что-то внутри начинает медленно оттаивать.`
  },
  'put': {
    title: '«Путь к себе»',
    size: 'Холст-диптих, акрил, масло. 120×40 см',
    price: '63 000 ₽',
    label: 'Картина в наличии',
    img: 'images/put.jpg',
    gallery: ['images/put.jpg', 'images/put-2.jpg', 'images/put-3.jpg', 'images/put-4.jpg', 'images/put-5.jpg'],
    text: `Монах совершает восхождение к священной горе Амадаблам. На пути ему встречается страж, который охраняет священную гору.

Страж должен проверить монаха на его благочестие - ведь ни одно существо не сможет подойти к святыне с плохими побуждениями. От монаха зависит, насколько чисты его побуждения и готов ли он пройти к истине.

Картина заряжена на раскрытие духовных качеств человека и открытие истины.

Картина несёт в пространстве именно это: силу идти, когда страшно. Ясность, когда туман. Доверие к своему пути, когда снаружи нет ни одного ориентира.`
  },
  'obitel': {
    title: '«Обитель Шивы»',
    size: 'Холст, акрил. 50×70 см',
    price: '58 000 ₽',
    label: 'Картина в наличии',
    img: 'images/obitel.jpg',
    gallery: ['images/obitel.jpg', 'images/obitel-2.jpg'],
    text: `Энергетический портал к истинным глубинным знаниям. Соединение со своим Высшим Я.

Шива - это не разрушение. Это то, что приходит после разрушения. Это пространство, в котором становится возможным что-то новое.

Обитель Шивы - это место, где нет лишнего. Где горит только то, что должно гореть. И именно в этой чистоте рождается настоящая сила.

Является коррекцией и гармонизацией дома.

Я писала эту картину в состоянии, которое сложно описать словами. Когда чувствуешь что-то огромное за спиной - и это огромное не пугает, а держит. Защищает. Ведёт.

Если в вашей жизни сейчас идёт трансформация - эта картина будет рядом. Не как украшение стены. Как свидетель и хранитель.`
  },
  'sverxsoznanie': {
    title: '«Сверхсознание»',
    size: 'Холст, акрил',
    price: '66 000 ₽',
    label: 'Картина в наличии',
    img: 'images/sverxsoznanie.jpg',
    text: `Есть уровень, до которого большинство людей никогда не добирается - не потому что не способны, а потому что не знают, что он существует.

Сверхсознание - это не интеллект. Это не эмоции. Это то, что стоит над ними. Та часть вас, которая уже знает ответ ещё до того, как вы задали вопрос.

Когда я писала эту картину - я не думала. Я просто была в потоке. Рука двигалась сама. И в какой-то момент я поняла, что то, что происходит на холсте - это не я. Это через меня.

Она для тех, кто хочет жить не только умом. Кто чувствует, что внутри есть что-то большее - и хочет научиться с этим работать. Она - как антенна. Настраивает на более высокую частоту.`
  }
};

const GALLERIES = {
  about: [
    { type: 'video', src: 'images/about-video-7.mp4' },
    { type: 'image', src: 'images/about-9.jpg' },
    { type: 'image', src: 'images/about-10.jpg' },
    { type: 'image', src: 'images/about-11.jpg' },
    { type: 'image', src: 'images/about-12.jpg' },
    { type: 'video', src: 'images/about-video-2.mp4' },
    { type: 'video', src: 'images/about-video-3.mp4' },
    { type: 'video', src: 'images/about-video-5.mp4' },
    { type: 'video', src: 'images/about-video-6.mp4' },
    { type: 'image', src: 'images/about-13.jpg' },
    { type: 'video', src: 'images/about-video-singing-bowl.mp4' },
    { type: 'video', src: 'images/about-video-piano.mp4' }
  ],
  yantraWhat: [
    { type: 'video', src: 'images/yantra-videos/yantra-making.mp4' },
    { type: 'video', src: 'images/yantra-videos/yantra-mahalakshmi-making.mp4' },
    { type: 'video', src: 'images/yantra-videos/yantra-mahalakshmi-2years.mp4' },
    { type: 'video', src: 'images/yantra-videos/yantra-mahalakshmi-final.mp4' },
    { type: 'video', src: 'images/yantra-videos/yantra-kubera-making.mp4' },
    { type: 'video', src: 'images/yantra-videos/yantra-surya-making.mp4' },
    { type: 'video', src: 'images/yantra-videos/yantra-surya-making-2.mp4' },
    { type: 'video', src: 'images/yantra-videos/yantra-surya-show.mp4' },
    { type: 'video', src: 'images/yantra-videos/yantra-union-making.mp4' },
    { type: 'video', src: 'images/yantra-videos/yantra-union-making-2.mp4' },
    { type: 'video', src: 'images/yantra-videos/yantra-making-3.mp4' }
  ],
  paintingMake: [
    { type: 'video', src: 'images/process-video.mp4' },
    { type: 'image', src: 'images/process-inprogress.jpg' },
    { type: 'image', src: 'images/process-materials.jpg' },
    { type: 'video', src: 'images/paint-videos/paint-1.mp4' },
    { type: 'video', src: 'images/paint-videos/paint-2.mp4' },
    { type: 'video', src: 'images/paint-videos/paint-3.mp4' },
    { type: 'video', src: 'images/paint-videos/paint-4.mp4' },
    { type: 'video', src: 'images/paint-videos/paint-5.mp4' },
    { type: 'video', src: 'images/paint-videos/paint-6.mp4' },
    { type: 'video', src: 'images/paint-videos/paint-7.mp4' },
    { type: 'video', src: 'images/paint-videos/paint-8.mp4' },
    { type: 'video', src: 'images/paint-videos/paint-9.mp4' },
    { type: 'video', src: 'images/paint-videos/paint-10.mp4' },
    { type: 'video', src: 'images/paint-videos/paint-11.mp4' },
    { type: 'video', src: 'images/paint-videos/paint-12.mp4' },
    { type: 'video', src: 'images/paint-videos/paint-13.mp4' }
  ],
  clients: [
    { type: 'video', src: 'images/case-elena.mp4' },
    { type: 'image', src: 'images/case-elena.jpg' },
    { type: 'video', src: 'images/case-zlata.mp4' },
    { type: 'video', src: 'images/case-anastasia.mp4' }
  ],
};

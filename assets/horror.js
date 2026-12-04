const games=[
 { "scene":"bloodborne","title":"Bloodborne","type":"survival","device":"ps4","note":"النجاة من المدينة الغارقة في الظلمات","summary":"تدخل مدينة يارنام بحثًا عن علاج، فتجد شوارعها وقد اجتاحها وباء يحوّل أهلها إلى وحوش. تتقدّم بين الأزقة والكنائس، وتتعلم متى تراوغ ومتى تبادر بالهجوم أثناء ليلة الصيد.","img":"https://image.api.playstation.com/vulcan/img/rnd/202011/0713/WSZqsrnejjt85wYmUqeBQvMQ.png","url":"https://www.playstation.com/en-us/games/bloodborne/"},
 { "scene":"dying-light","title":"Dying Light","type":"survival","note":"باركور وهروب بعد حلول الظلام","summary":"يدخل كايل كرين مدينة حرّان الخاضعة للحجر، ويتنقّل فوق أسطحها بحثًا عن المؤن والناجين. حين يحلّ الليل تخرج كائنات أشد خطرًا، ويصبح الوصول إلى أقرب ملجأ جزءًا من خطة النجاة.","img":"https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/239140/header.jpg","url":"https://dyinglightgame.com/dying-light-1/?lang=en"},
 { "scene":"silent-hill-2",title:'Silent Hill 2',device:'ps2',type:'psych',note:'ضباب وعزلة ورعب نفسي',summary:"يتلقّى جيمس رسالة من زوجته الراحلة تطلب منه لقاءها في سايلنت هيل. يقوده البحث عنها عبر شوارع يبتلعها الضباب، فيما تزداد أسئلته كلما اقترب من المكان الذي وعدته بالانتظار فيه.",img:'https://upload.wikimedia.org/wikipedia/en/9/95/Silent_Hill_2.jpg',url:'https://www.konami.com/games/silenthill/'},
 { "scene":"resident-evil-4",sceneImage:"resident-evil-4.png",sceneAlt:"شعار Resident Evil 4 أمام غابة حمراء",title:'Resident Evil 4',device:'gamecube',type:'survival',note:'موارد محدودة ومواجهة مباشرة',summary:"يصل ليون إلى قرية نائية بحثًا عن ابنة الرئيس الأمريكي. أهل القرية في استقباله، لكنهم يطاردونه بالأدوات التي كانوا يعملون بها. وفّر ذخيرتك واختر أين تقف قبل أن تحاصرك المجموعة.",img:'https://upload.wikimedia.org/wikipedia/en/d/d9/Resi4-gc-cover.jpg',url:'https://store.steampowered.com/app/254700/Resident_Evil_4_2005/'},
 { "scene":"dead-space",title:'Dead Space',device:'ps3',type:'survival',note:'عزلة على متن سفينة فضائية',summary:"يصعد المهندس آيزك كلارك إلى سفينة التعدين إيشيمورا بعد انقطاع الاتصال بها. سرعان ما يجد نفسه يواجه مخلوقات لا تسقط بسهولة. التصويب على أطرافها أهم من سرعة إطلاق النار.",img:'https://upload.wikimedia.org/wikipedia/en/5/57/Dead_Space_Box_Art.jpg',url:'https://store.steampowered.com/app/17470/Dead_Space_2008/'},
 { "scene":"at-dead-of-night",title:'At Dead of Night',type:'chase',note:'اختباء ومطاردة داخل فندق',summary:"تحتجز مايا في فندق يطاردها فيه صاحبه جيمي. تنتقل بين الغرف، وتستخدم جهازًا للتواصل مع الأرواح حتى تعرف ما جرى للنزلاء، فيما تصغي لخطوات جيمي في الممر.",img:'assets/covers/gems/at-dead-of-night.webp',url:'https://store.steampowered.com/app/1450830/At_Dead_Of_Night/'},
 { "scene":"silent-hill-3","title":"Silent Hill 3","type":"psych","note":"توتر نفسي وغموض","summary":"تبدأ حكاية هيذر في مركز تسوّق مألوف، ثم تتبدل قاعاته إلى مكان يصعب التعرّف عليه. وكلما حاولت الخروج، ظهرت دلائل تربط ما تراه بماضيها وببلدة سايلنت هيل.","device":"ps2","img":"https://thumb.wikimedia.org/wikipedia/en/thumb/c/ca/Sh3_boxart.jpg/250px-Sh3_boxart.jpg","url":"https://en.wikipedia.org/wiki/Silent_Hill_3"},
 { "scene":"resident-evil-2","title":"Resident Evil 2 (Biohazard 2)","type":"survival","note":"استكشاف ونجاة","summary":"يصل الشرطي ليون في يومه الأول إلى راكون سيتي، بينما تدخلها كلير بحثًا عن أخيها. ينتهي بهما المطاف في مركز الشرطة، حيث تساعدك معرفة طرق العودة بقدر ما تساعدك الذخيرة.","device":"ps1","img":"https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Resident%20Evil%202%20%28USA%29.png","url":"https://psxdatacenter.com/games/U/R/SLUS-00421.html"},
 { "scene":"resident-evil-3","title":"Resident Evil 3: Nemesis (Biohazard 3 – Last Escape)","type":"chase","note":"اختباء ومطاردة","summary":"تحاول جيل فالنتاين الخروج من راكون سيتي قبل أن يطبق عليها الوباء. يلاحقها نيميسيس من شارع إلى آخر، وعليك أن تقرر بسرعة إن كانت مواجهته تستحق ما تبقّى من ذخيرة.","device":"ps1","img":"https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Resident%20Evil%203%20-%20Nemesis%20%28USA%29.png","url":"https://psxdatacenter.com/games/U/R/SLUS-00923.html"},
 { "scene":"until-dawn","title":"Until Dawn","type":"psych","note":"توتر نفسي وغموض","summary":"يعود ثمانية أصدقاء إلى نُزل جبلي بعد عام من اختفاء فتاتين من المجموعة. تتنقّل بينهم طوال الليل، وقد يتوقف وصول أحدهم إلى الفجر على قرار بدا بسيطًا حين اتخذته.","url":"https://www.mobygames.com/game/74492/until-dawn/","img":"assets/covers/horror/until-dawn.jpg"},
 { "scene":"pt","title":"P.T.","type":"psych","note":"توتر نفسي وغموض","summary":"تفتح بابًا في نهاية ممر منزلي فتجد نفسك عند بدايته. مع كل دورة يتغيّر تفصيل صغير، من صوت المذياع إلى ما تلمحه قرب الباب. كانت هذه التجربة القصيرة الإعلان التفاعلي عن مشروع Silent Hills.","img":"assets/covers/horror/pt.jpg","url":"https://www.gematsu.com/2014/08/p-t-announced-ps4-demo-released"},
 { "scene":"resident-evil-7","title":"Resident Evil 7: Biohazard","type":"survival","note":"استكشاف ونجاة","summary":"تصل إلى إيثان رسالة تقوده إلى منزل آل بيكر في لويزيانا بحثًا عن زوجته المفقودة. ومن منظور الشخص الأول، يصبح الاختباء خلف باب مغلق أو العودة إلى ممر سبق أن مررت به قرارًا تحسب له حسابه.","img":"https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/418370/header.jpg","url":"https://store.steampowered.com/app/418370/"},
 { "scene":"little-nightmares","title":"Little Nightmares","type":"chase","note":"اختباء ومطاردة","summary":"تحاول طفلة تُدعى سيكس الهرب من سفينة ضخمة يسكنها أشخاص يفوقونها حجمًا. تتسلّق الأثاث وتزحف تحت الطاولات، وتنتظر اللحظة المناسبة للعبور قبل أن يلمحها أحد.","img":"https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/424840/header.jpg","url":"https://store.steampowered.com/app/424840/"},
 {"scene":"little-nightmares-ii","title":"Little Nightmares II","type":"chase","note":"اختباء ومطاردة","summary":"يتعاون الصبي مونو مع سيكس، صاحبة معطف المطر الأصفر، للوصول إلى برج الإشارة. وفي الطريق يتسللان بين سكان عالم شوّهته إشارات البرج، ويحلّان ألغازًا تساعدهما على مواصلة الرحلة.","img":"https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/860510/header.jpg","url":"https://store.steampowered.com/app/860510/Little_Nightmares_II/"},
 { "scene":"five-nights-at-freddys","title":"Five Nights at Freddy’s","type":"survival","note":"استكشاف ونجاة","summary":"تتولّى الحراسة الليلية في مطعم عائلي تتحرك فيه الدمى الآلية بعد الإغلاق. تراقبها بالكاميرات وتغلق الأبواب عند اقترابها. وكل مرة تستخدم فيها هذه الأجهزة تقلّ الطاقة المتبقية حتى الصباح.","img":"https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/319510/header.jpg","url":"https://store.steampowered.com/app/319510/"},
 { "scene":"the-evil-within-2","title":"The Evil Within 2","type":"survival","note":"استكشاف ونجاة","summary":"يدخل المحقّق سيباستيان عالمًا مصطنعًا بحثًا عن ابنته. في شوارع بلدة يونيون يمكنك الالتفاف حول الخطر أو تفتيش البيوت بحثًا عن مؤن، فيما تتداعى البلدة من حولك.","img":"https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/601430/header.jpg","url":"https://store.steampowered.com/app/601430/"},
 { "scene":"the-quarry","title":"The Quarry","type":"psych","note":"توتر نفسي وغموض","summary":"يقضي مرشدو مخيم هاكيتس كواري ليلة إضافية بعد مغادرة الأطفال. تبدأ الليلة بتجمّع حول النار، ثم تتنقّل بين شخصيات تتوقف سلامتها على ما تختاره لها، وعلى توقيت رد فعلك.","img":"https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1577120/header.jpg","url":"https://store.steampowered.com/app/1577120/"},
 { "scene":"bendy-and-the-ink-machine","title":"Bendy and the Ink Machine","type":"chase","note":"اختباء ومطاردة","summary":"يعود رسّام التحريك هنري إلى الاستوديو الذي عمل فيه قديمًا بعد دعوة من زميله السابق. رسوم الجدران مألوفة، لكن الحبر المتسرّب من الآلة الكبيرة أخذ يمنح بعضها حياةً خاصة.","img":"https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/622650/header.jpg","url":"https://store.steampowered.com/app/622650/"},
 { "scene":"amanda-the-adventurer","title":"Amanda the Adventurer","type":"psych","note":"توتر نفسي وغموض","summary":"تعثر على أشرطة برنامج أطفال وتكتشف أن أماندا تنتظر منك كتابة الإجابات بنفسك. وما تكتبه على الشاشة قد يغيّر ما يحدث في البرنامج، أو يكشف شيئًا جديدًا في الغرفة التي تشاهده منها.","img":"https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2166060/header.jpg","url":"https://store.steampowered.com/app/2166060/"},
 { "scene":"fears-to-fathom","title":"Fears to Fathom","type":"psych","note":"توتر نفسي وغموض","summary":"تقدّم السلسلة حكايات قصيرة يرويها أشخاص نجوا منها. تبدأ إحداها بمساء عادي في منزل خالٍ، ويتولد القلق من أشياء يسهل تجاهلها، مثل رسالة على الهاتف أو صوت يأتي من الطابق السفلي.","img":"https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1671340/header.jpg","url":"https://store.steampowered.com/app/1671340/"},
 { "scene":"poppy-playtime","title":"Poppy Playtime","type":"chase","note":"اختباء ومطاردة","summary":"تعود إلى مصنع الألعاب الذي كنت تعمل فيه بعد سنوات من اختفاء زملائك. تساعدك اليدان القابلتان للتمدد على تشغيل الآلات وفتح الأبواب، وقد تحتاجهما وأنت تحاول الإفلات مما يتحرك داخل المصنع.","img":"https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1721470/header.jpg","url":"https://store.steampowered.com/app/1721470/"},
 { "scene":"outlast","title":"Outlast","type":"chase","note":"اختباء ومطاردة","summary":"يدخل الصحفي مايلز أبشور مصحّة ماونت ماسيف ليتقصّى بلاغًا مجهولًا. كاميرته تتيح له الرؤية في العتمة، وبطارياتها محدودة. وحين يقترب أحد، أقرب خزانة قد تكون أفضل مكان تنتظر فيه.","img":"https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/238320/header.jpg","url":"https://store.steampowered.com/app/238320/"},
 { "scene":"choo-choo-charles","title":"Choo-Choo Charles","type":"chase","note":"اختباء ومطاردة","summary":"تعبر جزيرة على متن قطار صغير، تجمع له قطع الغيار وتطوّر سلاحه. يمكنك النزول لاستطلاع المكان، لكن تشارلز، القطار الذي يمشي على أرجل طويلة، قد يقطع عليك طريق العودة.","img":"https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1766740/header.jpg","url":"https://store.steampowered.com/app/1766740/"},
 { "scene":"backrooms-escape-together","title":"Backrooms: Escape Together","type":"chase","note":"اختباء ومطاردة","summary":"تبحث مع رفاقك عن مخرج من غرف متشابهة وممرات يسهل أن تضلّوا فيها. يتبدل ترتيب الأماكن بين المحاولات، لذا يفيد أن تتبادلوا ما رأيتموه بدل أن ينطلق كل واحد في اتجاه.","img":"https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2141730/header.jpg","url":"https://store.steampowered.com/app/2141730/"},
 { "scene":"alien-isolation","title":"Alien: Isolation","type":"survival","note":"استكشاف ونجاة","summary":"تصل أماندا ريبلي إلى محطة سيفاستوبول بحثًا عن تسجيل قد يفسّر اختفاء أمها. وحين يلتقط كاشف الحركة إشارة، عليك أن تقرر إن كان الوقت يكفي للعبور أم أن الأفضل أن تبقى في مخبئك.","img":"https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/214490/header.jpg","url":"https://store.steampowered.com/app/214490/"},
 { "scene":"alone-in-the-dark","title":"Alone in the Dark: The New Nightmare","type":"survival","note":"استكشاف ونجاة","summary":"يصل إدوارد كارنبي وألين سيدراك إلى جزيرة شادو في ظروف غامضة، ويمكنك متابعة التحقيق من منظور أيٍّ منهما. يفتح المصباح طريقك عبر العتمة، ويكشف تفاصيل قد تفوتك وأنت تبحث عن مفاتيح وأدلة.","device":"ps1","img":"https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Alone%20in%20the%20Dark%20-%20The%20New%20Nightmare%20%28USA%29.png","url":"https://psxdatacenter.com/games/U/A/SLUS-01201.html"}
];
const labels={psych:'رعب نفسي',survival:'رعب البقاء',chase:'مطاردة'};
const magazineQueries={
 'Resident Evil 2 (Biohazard 2)':'ريزدنت إيفل 2',
 'Resident Evil 3: Nemesis (Biohazard 3 – Last Escape)':'ريزدنت إيفل 3',
 'Resident Evil 4':'ريزدنت إيفل 4',
 'Silent Hill 3':'سايلنت هيل 3',
};
const cards=document.querySelector('#gameGrid'), dialog=document.querySelector('#gameDialog');
const sceneMotion = matchMedia('(prefers-reduced-motion: reduce)');
const quickTunes = new Set([
 'alien-isolation',
 'little-nightmares',
 'little-nightmares-ii',
 'resident-evil-2',
 'resident-evil-3',
 'backrooms-escape-together',
 'poppy-playtime',
 'the-quarry',
 'the-evil-within-2',
 'fears-to-fathom',
 'pt',
 'dead-space',
 'until-dawn',
 'amanda-the-adventurer',
 'bendy-and-the-ink-machine',
 'alone-in-the-dark',
 'outlast',
 'choo-choo-charles',
 'five-nights-at-freddys',
 'at-dead-of-night',
]);
const cardTunes = new Set([
 ...quickTunes,
 'silent-hill-2',
 'silent-hill-3',
 'resident-evil-4',
 'resident-evil-7',
 'bloodborne',
 'dying-light',
]);
const replacedTunes = new Set(['little-nightmares-ii', 'resident-evil-4']);
const preparedTunes = new Map();
let activeTune;

function prepareTune(key, preload = 'metadata') {
 if (!window.CartoAudio?.enabled || document.hidden) return;
 let audio = preparedTunes.get(key);
 if (!audio || audio.error) {
  audio = new Audio();
  audio.preload = preload;
  const folder = quickTunes.has(key) ? 'quick/' : '';
  const version = replacedTunes.has(key) ? '?v=horror-audio-3' : '';
  audio.src = 'assets/horror/sounds/' + folder + key + '.mp3' + version;
  preparedTunes.set(key, audio);
 } else if (preload === 'auto') {
  audio.preload = 'auto';
 }
 return audio;
}

function stopTune() {
 if (!activeTune) return;
 activeTune.pause();
 if (activeTune.currentTime > 0) activeTune.currentTime = 0;
 activeTune = null;
}

const tuneObserver = 'IntersectionObserver' in window && !navigator.connection?.saveData
 ? new IntersectionObserver((entries, observer) => {
  for (const entry of entries) {
   if (entry.isIntersecting && prepareTune(entry.target.dataset.tune)) observer.unobserve(entry.target);
  }
 }, { rootMargin: '160px 0px' })
 : null;
const translationLink = document.createElement('a');
translationLink.className = 'horror-more';
translationLink.href = 'translation.html?id=alien-isolation';
translationLink.textContent = 'تعريب اللعبة';
const dialogActions = dialog.querySelector('.horror-dialog-actions');
const scene = dialog.querySelector('#gameScene');
const sceneFrame = scene.parentElement;
let currentGame;
function updateScene() {
 const still = currentGame?.sceneImage;
 const animation = !sceneMotion.matches && currentGame?.scene;
 if (dialog.open && (still || animation)) {
  scene.alt = still ? currentGame.sceneAlt : '';
  scene.src = 'assets/horror/scenes/' + (still || animation + '.gif?v=clear-1');
  sceneFrame.hidden = false;
 } else {
  sceneFrame.hidden = true;
  scene.alt = '';
  scene.removeAttribute('src');
 }
}
scene.addEventListener('error', () => {
 sceneFrame.hidden = true;
});
dialog.addEventListener('close', () => {
 if (dialog.open) return;
 currentGame = null;
 updateScene();
 stopTune();
});
document.addEventListener('visibilitychange', () => { if (document.hidden) stopTune(); });
window.addEventListener('pagehide', stopTune);
document.addEventListener('click', event => {
 if (event.target.closest('.arcade-sound')) {
  queueMicrotask(() => { if (!window.CartoAudio?.enabled) stopTune(); });
 }
});

for(const game of games){
 const card=document.createElement('article');
 card.className='horror-card gamecard';card.dataset.type=game.type;
 card.innerHTML='<div class="horror-art"><img alt="" loading="lazy" decoding="async"></div><div class="horror-card-body"><div class="horror-card-meta"><span class="horror-kind"></span><img class="horror-eye horror-card-eye" src="assets/horror-eye.png" width="24" height="24" alt="" decoding="async"></div><h3 lang="en" dir="ltr"></h3><p></p><div class="horror-card-actions cardbottom"><button class="horror-more" type="button" data-details>تفاصيل اللعبة</button></div></div>';
 const image=card.querySelector('img');if(game.img){
  image.addEventListener('error',()=>image.remove(),{once:true});
  image.src=game.img;
 }else image.remove();
 card.querySelector('.horror-kind').textContent=labels[game.type];card.querySelector('h3').textContent=game.title;card.querySelector('p').textContent=game.note;
 const button=card.querySelector('[data-details]');button.dataset.details=game.title;
 button.dataset.device=game.device||'unknown';
 button.setAttribute('aria-label','تفاصيل '+game.title);
 if (cardTunes.has(game.scene)) {
  button.dataset.tune = game.scene;
  tuneObserver?.observe(button);
  button.addEventListener('pointerenter', event => {
   if (event.pointerType === 'mouse' && !navigator.connection?.saveData) prepareTune(game.scene, 'auto');
  });
  button.addEventListener('focus', () => {
   if (!navigator.connection?.saveData) prepareTune(game.scene, 'auto');
  });
 }
 button.addEventListener('click',()=>{
  dialog.querySelector('#gameTitle').textContent=game.title;
  dialog.querySelector('#gameSummary').textContent=game.summary;
  dialog.querySelector('#gameSource').href=game.url;
  const query=magazineQueries[game.title]||game.title.split(' (')[0];
  dialog.querySelector('#gameMagazines').href='magazines.html?'+new URLSearchParams({q:query});
  if (game.scene === 'alien-isolation') dialogActions.prepend(translationLink);
  else translationLink.remove();
  currentGame = game;
  dialog.showModal();
  stopTune();
  if (cardTunes.has(game.scene)) {
   activeTune = prepareTune(game.scene, 'auto');
   activeTune?.play().catch(() => {});
  }
  updateScene();
  dialog.dispatchEvent(new Event('carto:game-details-open'));
 });
 cards.append(card);
}
sceneMotion.addEventListener('change', updateScene);
const filters=[...document.querySelectorAll('[data-filter]')];
const search=document.querySelector('#horrorSearch'), empty=document.querySelector('#horrorEmpty');
let selected='all';
function applyFilters(){
 const query=search.value.trim().toLowerCase();
 let shown=0;
 for(const [index,card] of [...cards.children].entries()){
  const game=games[index];
  card.hidden=(selected!=='all'&&game.type!==selected)||
    !(`${game.title} ${game.note}`.toLowerCase().includes(query));
  if(!card.hidden)shown++;
 }
 empty.hidden=shown!==0;
}
for(const button of filters)button.addEventListener('click',()=>{
 selected=button.dataset.filter;
 for(const other of filters)other.setAttribute('aria-pressed',String(other===button));
 applyFilters();
});
search.addEventListener('input',applyFilters);
const entrance=document.querySelector('.horror-entrance'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
let timer;
function finish(){clearTimeout(timer);entrance.hidden=true}
function play(){finish();if(reduced.matches)return;entrance.hidden=false;timer=setTimeout(finish,1900)}
entrance.addEventListener('animationend',event=>{if(event.target===entrance && event.animationName==='signal-end')finish()});
reduced.addEventListener('change',()=>{if(reduced.matches)finish()});
window.addEventListener('keydown',event=>{if(event.key==='Escape')finish()});
window.addEventListener('pagehide',finish);
if(!location.hash&&performance.getEntriesByType('navigation')[0]?.type==='navigate')play();

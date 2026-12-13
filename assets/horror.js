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
 { "scene":"alone-in-the-dark","title":"Alone in the Dark: The New Nightmare","type":"survival","note":"استكشاف ونجاة","summary":"يصل إدوارد كارنبي وألين سيدراك إلى جزيرة شادو في ظروف غامضة، ويمكنك متابعة التحقيق من منظور أيٍّ منهما. يفتح المصباح طريقك عبر العتمة، ويكشف تفاصيل قد تفوتك وأنت تبحث عن مفاتيح وأدلة.","device":"ps1","img":"https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Alone%20in%20the%20Dark%20-%20The%20New%20Nightmare%20%28USA%29.png","url":"https://psxdatacenter.com/games/U/A/SLUS-01201.html"},
 {"scene":"luigis-mansion-dark-moon","title":"Luigi's Mansion: Dark Moon","type":"chase","note":"مطاردة الأشباح وحلّ الألغاز","summary":"يحمل لويجي مكنسة بولترغست ويجول في قصور وادي إيفرشيد بحثًا عن شظايا القمر المظلم. تكشف الإضاءة أسرار الغرف وتساعده على الإمساك بالأشباح.","url":"https://nextlevelgames.com/games/luigis-mansion-dark-moon/","img":"assets/horror/screenshots/luigis-mansion-dark-moon-cover.webp","screenshots":[{"file":"luigis-mansion-dark-moon-1.webp","alt":"لويجي يواجه أشباحًا، وأسفل المشهد خريطة الغرف على شاشة 3DS"},{"file":"luigis-mansion-dark-moon-2.webp","alt":"دوامة خضراء في قصر مسكون فوق خريطة القصر"}],"device":"3ds"},
 {"scene":"slendermans-shadow-returns","title":"Slenderman’s Shadow Returns","type":"chase","note":"مطاردة في خرائط مظلمة","summary":"تعيد اللعبة تقديم Slenderman’s Shadow بخرائط مألوفة. تستكشف الغابات والمباني وتنجز أهداف كل خريطة بينما يتعقّبك رجل طويل بلا وجه.","url":"https://store.steampowered.com/app/4670920/","img":"assets/horror/screenshots/slendermans-shadow-returns-cover.webp","screenshots":[{"file":"slendermans-shadow-returns-1.webp","alt":"غابة ليلية ومصباح يضيء جذع شجرة"},{"file":"slendermans-shadow-returns-2.webp","alt":"ممر مهجور يتسلّل إليه الضوء من السقف"}]},
 {"scene":"sons-of-the-forest","title":"Sons Of The Forest","type":"survival","note":"بناء ونجاة على جزيرة معزولة","summary":"تصل إلى جزيرة نائية للبحث عن ملياردير مفقود. تجمع الموارد وتصنع الأدوات وتبني مأوى، وتستكشف الجزيرة وحدك أو مع رفاقك.","url":"https://store.steampowered.com/app/1326470/","img":"assets/horror/screenshots/sons-of-the-forest-cover.webp","screenshots":[{"file":"sons-of-the-forest-1.webp","alt":"جدول وشلال صغير وسط الصخور"},{"file":"sons-of-the-forest-2.webp","alt":"أشجار كثيفة على طريق داخل الجزيرة"}]},
 {"scene":"lethal-company","title":"Lethal Company","type":"survival","note":"جمع الخردة ضمن فريق","summary":"تعمل مع طاقم يجمع الخردة من أقمار مهجورة لتلبية حصة الشركة. تساعدك أجهزة الاتصال على التنسيق بينما تحاول أنت ورفاقك العودة إلى السفينة.","url":"https://store.steampowered.com/app/1966720/","img":"assets/horror/screenshots/lethal-company-cover.webp","screenshots":[{"file":"lethal-company-1.webp","alt":"جهاز كشف محمول أثناء الاستكشاف بين الأشجار"},{"file":"lethal-company-2.webp","alt":"لاعب يحمل لافتة أمام مدخل مظلم"}]},
 {"scene":"friday-the-13th-the-game","title":"Friday the 13th: The Game","type":"chase","note":"مطاردة في مخيم كريستال ليك","summary":"تدور المواجهة حول جيسون فورهيس ومرشدي المخيم. يبحث المرشدون عن وسيلة للهرب عبر الكبائن والغابة، فيما يتعقّبهم جيسون.","url":"https://store.steampowered.com/app/438740/","img":"assets/horror/screenshots/friday-the-13th-the-game-cover.webp","screenshots":[{"file":"friday-the-13th-the-game-1.webp","alt":"أحد مرشدي المخيم ينظر عبر نافذة الكابينة"},{"file":"friday-the-13th-the-game-2.webp","alt":"سيارة متوقفة أمام كابينة في الظلام"}]},
 {"scene":"subliminal","title":"Subliminal","type":"psych","note":"مساحات مألوفة تتحوّل إلى متاهة","summary":"تتجوّل في مساحات مستوحاة من حكايات الباكرومز. يخفي كل مكان طرقًا وألغازًا تعتمد على الإضاءة والمنظور، حتى في الغرف التي تبدو مألوفة.","url":"https://store.steampowered.com/app/2300840/","img":"assets/horror/screenshots/subliminal-cover.webp","screenshots":[{"file":"subliminal-1.webp","alt":"مساحة ألعاب داخلية فيها منزلقات ملوّنة"},{"file":"subliminal-2.webp","alt":"ممر بإضاءة زرقاء وحمراء"}]},
 {"scene":"halloween-the-game","title":"Halloween: The Game","type":"chase","note":"مطاردة ليلة الهالوين","summary":"في هادونفيلد عام 1978، يمكنك أن تلعب بشخصية مايكل مايرز أو تحاول الإفلات منه بشخصية أحد سكان البلدة. تفيدك أماكن الاختباء ومعرفتك بالشوارع والمنازل.","url":"https://store.steampowered.com/app/3219630/","img":"assets/horror/screenshots/halloween-the-game-cover.webp","screenshots":[{"file":"halloween-the-game-1.webp","alt":"شخصية تستكشف شارعًا ليليًا في هادونفيلد"},{"file":"halloween-the-game-2.webp","alt":"مايكل مايرز يقف أعلى درج داخل منزل"}]},
 {"scene":"reanimal","title":"REANIMAL","type":"chase","note":"هروب وتعاون على جزيرة موحشة","summary":"يعود أخ وأخته إلى جزيرة كانت موطنهما لإنقاذ أصدقائهما المفقودين. يجتازان الممرات والأماكن المنعزلة معًا، ويتسللان بعيدًا عن المخلوقات التي تلاحقهما.","url":"https://store.steampowered.com/app/2129530/","img":"assets/horror/screenshots/reanimal-cover.webp","screenshots":[{"file":"reanimal-1.webp","alt":"شخصيتان صغيرتان أمام بوابة مستديرة داخل نفق"},{"file":"reanimal-2.webp","alt":"الشخصيتان وسط مشهد ليلي صخري"}]},
 {"scene":"no-im-not-a-human","title":"No, I'm not a Human","type":"psych","note":"شكّ ورعب خلف باب مغلق","summary":"يلجأ الزوّار إلى باب منزلك في عالم ينهار من حولك. تتحدث إليهم وتفحص العلامات التي قد تميّز البشر عمّن يتظاهرون بأنهم بشر.","url":"https://store.steampowered.com/app/3180070/","img":"assets/horror/screenshots/no-im-not-a-human-cover.webp","screenshots":[{"file":"no-im-not-a-human-1.webp","alt":"حوار مع زائر في غرفة خافتة الإضاءة"},{"file":"no-im-not-a-human-2.webp","alt":"فحص يد إحدى الشخصيات داخل المنزل"}]},
 {"scene":"soma","title":"SOMA","type":"psych","note":"عزلة وأسئلة عن الهوية تحت المحيط","summary":"تستكشف منشأة باثوس-2 في قاع المحيط الأطلسي. تكشف الآلات وسجلات العاملين ما حدث للمنشأة، وتطرح عليك أسئلة عن الذاكرة والهوية وأنت تبحث عن مخرج.","url":"https://store.steampowered.com/app/282140/","img":"assets/horror/screenshots/soma-cover.webp","screenshots":[{"file":"soma-1.webp","alt":"حطام ومنشآت على قاع المحيط"},{"file":"soma-2.webp","alt":"معدات وأضواء داخل منشأة باثوس-2"}]}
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
// Only the intended game may preload media; visible cards do not download audio.
let preparedTune = null, activeTune = null, preparedPoster = null;
let activeKey = '', pausedByVisibility = false, tuneRequest = 0;
const optimized = 'assets/horror/optimized/';
function originalTune(key) {
 const folder = quickTunes.has(key) ? 'quick/' : '';
 return 'assets/horror/sounds/' + folder + key + '.mp3' + (replacedTunes.has(key) ? '?v=horror-audio-3' : '');
}
function soundEnabled() {
 return window.CartoAudio?.enabled === true;
}
function releaseAudio(audio) {
 if (!audio) return;
 audio.pause();
 audio.removeAttribute('src');
 audio.load();
}
function prepareTune(key, preload = 'metadata') {
 if (!soundEnabled() || document.hidden) return null;
 if (preparedTune?.key !== key || preparedTune?.audio.error) {
  if (preparedTune?.audio !== activeTune) releaseAudio(preparedTune?.audio);
  const audio = new Audio();
  audio.preload = preload;
  audio.loop = true;
  audio.src = optimized + key + '.mp3';
  preparedTune = { key, audio };
 } else if (preload === 'auto') preparedTune.audio.preload = 'auto';
 return preparedTune.audio;
}
function setTuneStatus(text = '', retry = false) {
 tuneStatus.textContent = text;
 tuneRetry.hidden = !retry;
 tunePanel.hidden = !text && !retry;
}
function stopTune() {
 tuneRequest++;
 pausedByVisibility = false;
 if (activeTune) {
  const old = activeTune;
  activeTune = null;
  activeKey = '';
  old.pause();
  try { old.currentTime = 0; } catch (_) {}
  if (preparedTune?.audio !== old) releaseAudio(old);
 }
 setTuneStatus();
}
function startTune(key) {
 stopTune();
 if (!soundEnabled() || document.hidden) return;
 const player = prepareTune(key, 'auto');
 if (!player) return;
 activeTune = player;
 activeKey = key;
 const request = ++tuneRequest;
 let fallback = player.dataset.fallback === 'yes';
 const current = () => dialog.open && activeTune === player && activeKey === key && tuneRequest === request;
 const play = () => {
  if (!current() || !soundEnabled() || document.hidden) return;
  setTuneStatus('جارٍ تشغيل صوت اللعبة…');
  player.play().catch(error => {
   if (!current() || error.name === 'AbortError') return;
   if (player.error && !fallback) { useFallback(); return; }
   setTuneStatus('تعذر تشغيل الصوت تلقائيًا.', true);
  });
 };
 const useFallback = () => {
  if (!current() || fallback) { if (current()) setTuneStatus('تعذر تحميل صوت اللعبة.', true); return; }
  fallback = true;
  player.dataset.fallback = 'yes';
  player.src = originalTune(key);
  play();
 };
 player.onplaying = () => { if (current()) setTuneStatus(); };
 player.onwaiting = () => { if (current() && !player.paused && !document.hidden) setTuneStatus('جارٍ تخزين الصوت مؤقتًا…'); };
 player.onstalled = () => { if (current() && player.readyState < 3 && !player.paused) setTuneStatus('جارٍ استكمال تحميل الصوت…'); };
 player.onerror = useFallback;
 play();
}
function warmGame(game, withSound = true) {
 if (navigator.connection?.saveData || document.hidden) return;
 if (withSound && cardTunes.has(game.scene)) prepareTune(game.scene);
 if (!game.sceneImage && !game.screenshots?.length && preparedPoster?.key !== game.scene) {
  const image = new Image();
  image.decoding = 'async';
  image.src = optimized + game.scene + '.webp';
  preparedPoster = { key: game.scene, image };
 }
}
const translationLink = document.createElement('a');
translationLink.className = 'horror-more';
translationLink.href = 'translation.html?id=alien-isolation';
translationLink.textContent = 'تعريب اللعبة';
const dialogActions = dialog.querySelector('.horror-dialog-actions');
const scene = dialog.querySelector('#gameScene');
const video = dialog.querySelector('#gameVideo');
const sceneFrame = scene.parentElement;
const gallery = dialog.querySelector('#gameShots');
const tunePanel = dialog.querySelector('#gameTunePanel');
const tuneStatus = dialog.querySelector('#gameTuneStatus');
const tuneRetry = dialog.querySelector('#gameTuneRetry');
let currentGame;
let displayedScene = '';
function clearScene() {
 displayedScene = '';
 video.pause();
 video.removeAttribute('src');
 video.removeAttribute('poster');
 video.load();
 video.hidden = true;
 scene.hidden = true;
 scene.alt = '';
 scene.removeAttribute('src');
 sceneFrame.hidden = true;
}
function updateScene() {
 const still = currentGame?.sceneImage;
 const animation = !currentGame?.screenshots?.length && currentGame?.scene;
 if (!dialog.open || (!still && !animation)) { clearScene(); return; }
 const mode = still ? 'still' : sceneMotion.matches ? 'poster' : 'video';
 const key = currentGame.scene;
 if (displayedScene === key + ':' + mode) return;
 clearScene();
 displayedScene = key + ':' + mode;
 sceneFrame.hidden = false;
 if (mode !== 'video') {
  scene.alt = still ? currentGame.sceneAlt : 'مشهد من ' + currentGame.title;
  scene.src = still ? 'assets/horror/scenes/' + still : optimized + key + '.webp';
  scene.hidden = false;
  return;
 }
 // A small poster appears before frames arrive; video keeps original timing.
 video.poster = optimized + key + '.webp';
 video.src = optimized + key + '.mp4';
 video.muted = true;
 video.hidden = false;
 video.play().catch(error => {
  if (error.name !== 'AbortError' && dialog.open && currentGame?.scene === key && !video.hidden && displayedScene.endsWith(':video')) {
   scene.src = video.poster;
   scene.hidden = false;
   video.hidden = true;
  }
 });
}
video.addEventListener('error', () => {
 if (!dialog.open || !currentGame || video.hidden || !video.error || !displayedScene.endsWith(':video')) return;
 // Original GIF is only a fallback for a device that cannot decode the optimized video.
 const key = currentGame.scene;
 video.hidden = true;
 video.pause();
 scene.src = 'assets/horror/scenes/' + key + '.gif?v=clear-1';
 scene.hidden = false;
});
tuneRetry.addEventListener('click', () => {
 if (currentGame && cardTunes.has(currentGame.scene)) startTune(currentGame.scene);
});
function updateGallery() {
 const screenshots = currentGame?.screenshots ?? [];
 const images = screenshots.map(({ file, alt }) => {
  const picture = document.createElement('img');
  picture.alt = alt;
  picture.decoding = 'async';
  picture.src = 'assets/horror/screenshots/' + file;
  return picture;
 });
 gallery.replaceChildren(...images);
 gallery.hidden = images.length === 0;
}
scene.addEventListener('error', () => {
 if (!scene.hidden) sceneFrame.hidden = true;
});
dialog.addEventListener('close', () => {
 if (dialog.open) return;
 currentGame = null;
 updateGallery();
 updateScene();
 stopTune();
 releaseAudio(preparedTune?.audio);
 preparedTune = null;
});
document.addEventListener('visibilitychange', () => {
 if (document.hidden) {
  pausedByVisibility = !!activeTune && !activeTune.paused;
  activeTune?.pause();
  video.pause();
 } else if (dialog.open && currentGame) {
  if (pausedByVisibility && soundEnabled() && activeTune) activeTune.play().catch(() => setTuneStatus('اضغط لاستئناف الصوت.', true));
  pausedByVisibility = false;
  if (!video.hidden) video.play().catch(() => {});
 }
});
window.addEventListener('pagehide', () => { stopTune(); clearScene(); releaseAudio(preparedTune?.audio); preparedTune = null; });
document.addEventListener('carto:audio-setting', () => {
 if (!soundEnabled()) { stopTune(); releaseAudio(preparedTune?.audio); preparedTune = null; }
 else if (dialog.open && currentGame && cardTunes.has(currentGame.scene)) startTune(currentGame.scene);
});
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
 button.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') warmGame(game); });
 button.addEventListener('focus', () => warmGame(game));
 button.addEventListener('pointerdown', () => warmGame(game));
 button.addEventListener('click',()=>{
  dialog.querySelector('#gameTitle').textContent=game.title;
  dialog.querySelector('#gameSummary').textContent=game.summary;
  dialog.querySelector('#gameSource').href=game.url;
  const query=magazineQueries[game.title]||game.title.split(' (')[0];
  dialog.querySelector('#gameMagazines').href='magazines.html?'+new URLSearchParams({q:query});
  if (game.scene === 'alien-isolation') dialogActions.prepend(translationLink);
  else translationLink.remove();
  currentGame = game;
  updateGallery();
  dialog.showModal();
  document.dispatchEvent(new Event('carto:horror-details-open'));
  if (cardTunes.has(game.scene)) startTune(game.scene);
  else stopTune();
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

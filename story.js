window.STORY_TEXT = `
[meta]
title="Искатель огня"
projectId=iskatel-ognya-72
lang=ru
startScene=prologue
mode=debug
engine.optimized=false
transition=fade

[bg]
forge_night file=assets/backgrounds/forge_night.png
marsh_sign file=assets/backgrounds/marsh_sign.png
blocked file=assets/backgrounds/blocked.png
ancient_hall file=assets/backgrounds/ancient_hall.webp
anselm_archive file=assets/backgrounds/anselm_archive.webp
ash_hearth file=assets/backgrounds/ash_hearth.webp
ash_mountain_path file=assets/backgrounds/ash_mountain_path.webp
ash_storage file=assets/backgrounds/ash_storage.webp
ash_village file=assets/backgrounds/ash_village.webp
catacombs_entrance file=assets/backgrounds/catacombs_entrance.webp
city_gate file=assets/backgrounds/city_gate.webp
council_entrance file=assets/backgrounds/council_entrance.webp
council_hall file=assets/backgrounds/council_hall.webp
country_road file=assets/backgrounds/country_road.webp
forest_crossroads file=assets/backgrounds/forest_crossroads.webp
gart_smithy file=assets/backgrounds/gart_smithy.webp
guard_training_yard file=assets/backgrounds/guard_training_yard.webp
guild_hall file=assets/backgrounds/guild_hall.webp
lyra_garden file=assets/backgrounds/lyra_garden.webp
misty_marsh file=assets/backgrounds/misty_marsh.webp
north_outpost file=assets/backgrounds/north_outpost.webp
old_bridge file=assets/backgrounds/old_bridge.webp
prayer_furnace file=assets/backgrounds/prayer_furnace.webp
ribbon_hall file=assets/backgrounds/ribbon_hall.webp
river_bank file=assets/backgrounds/river_bank.webp
river_ferry file=assets/backgrounds/river_ferry.webp
roadside_workshop file=assets/backgrounds/roadside_workshop.webp
side_catacombs file=assets/backgrounds/side_catacombs.webp
torna_workshop file=assets/backgrounds/torna_workshop.webp
tournament_square file=assets/backgrounds/tournament_square.webp
vesk_shop file=assets/backgrounds/vesk_shop.webp
village_square file=assets/backgrounds/village_square.webp
wanderer_shelter file=assets/backgrounds/wanderer_shelter.webp

[char]
aldar_verin file=assets/characters/aldar_verin_neutral.png name="Альдар-Верин"
aldar_verin emotion=angry file=assets/characters/aldar_verin_angry.png
aldar_verin emotion=happy file=assets/characters/aldar_verin_happy.png
aldar_verin emotion=laughing file=assets/characters/aldar_verin_laughing.png
aldar_verin emotion=proud file=assets/characters/aldar_verin_proud.png
aldar_verin emotion=talking file=assets/characters/aldar_verin_talking.png
anselm file=assets/characters/anselm_neutral.png name="Ансельм"
anselm emotion=amused file=assets/characters/anselm_amused.png
anselm emotion=angry file=assets/characters/anselm_angry.png
anselm emotion=laughing file=assets/characters/anselm_laughing.png
anselm emotion=talking file=assets/characters/anselm_talking.png
anselm emotion=thoughtful file=assets/characters/anselm_thoughtful.png
ash_thorn_resident file=assets/characters/ash_thorn_resident_neutral.png name="Житель"
ash_thorn_resident emotion=happy file=assets/characters/ash_thorn_resident_happy.png
ash_thorn_resident emotion=irritated file=assets/characters/ash_thorn_resident_irritated.png
ash_thorn_resident emotion=relaxed file=assets/characters/ash_thorn_resident_relaxed.png
ash_thorn_resident emotion=serious file=assets/characters/ash_thorn_resident_serious.png
ash_thorn_resident emotion=surprised file=assets/characters/ash_thorn_resident_surprised.png
ash_thorn_resident emotion=talking file=assets/characters/ash_thorn_resident_talking.png
caravan_driver file=assets/characters/caravan_driver_neutral.png name="Возница"
caravan_driver emotion=happy file=assets/characters/caravan_driver_happy.png
caravan_driver emotion=irritated file=assets/characters/caravan_driver_irritated.png
caravan_driver emotion=relaxed file=assets/characters/caravan_driver_relaxed.png
caravan_driver emotion=serious file=assets/characters/caravan_driver_serious.png
caravan_driver emotion=surprised file=assets/characters/caravan_driver_surprised.png
caravan_driver emotion=talking file=assets/characters/caravan_driver_talking.png
council_chairman file=assets/characters/council_chairman_neutral.png name="Председатель"
council_chairman emotion=happy file=assets/characters/council_chairman_happy.png
council_chairman emotion=irritated file=assets/characters/council_chairman_irritated.png
council_chairman emotion=relaxed file=assets/characters/council_chairman_relaxed.png
council_chairman emotion=serious file=assets/characters/council_chairman_serious.png
council_chairman emotion=surprised file=assets/characters/council_chairman_surprised.png
council_chairman emotion=talking file=assets/characters/council_chairman_talking.png
council_clerk file=assets/characters/council_clerk_neutral.png name="Писарь"
council_clerk emotion=happy file=assets/characters/council_clerk_happy.png
council_clerk emotion=irritated file=assets/characters/council_clerk_irritated.png
council_clerk emotion=relaxed file=assets/characters/council_clerk_relaxed.png
council_clerk emotion=serious file=assets/characters/council_clerk_serious.png
council_clerk emotion=surprised file=assets/characters/council_clerk_surprised.png
council_clerk emotion=talking file=assets/characters/council_clerk_talking.png
farran file=assets/characters/farran_neutral.png name="Фарран"
farran emotion=amused file=assets/characters/farran_amused.png
farran emotion=angry file=assets/characters/farran_angry.png
farran emotion=laughing file=assets/characters/farran_laughing.png
farran emotion=talking file=assets/characters/farran_talking.png
farran emotion=thoughtful file=assets/characters/farran_thoughtful.png
gart file=assets/characters/gart_neutral.png name="Гарт"
gart emotion=amused file=assets/characters/gart_amused.png
gart emotion=angry file=assets/characters/gart_angry.png
gart emotion=laughing file=assets/characters/gart_laughing.png
gart emotion=talking file=assets/characters/gart_talking.png
gart emotion=thoughtful file=assets/characters/gart_thoughtful.png
kairen file=assets/characters/kairen_neutral.png name="Кайрен"
kairen emotion=angry file=assets/characters/kairen_angry.png
kairen emotion=embarrassed file=assets/characters/kairen_embarrassed.png
kairen emotion=laughing file=assets/characters/kairen_laughing.png
kairen emotion=talking file=assets/characters/kairen_talking.png
kairen emotion=thoughtful file=assets/characters/kairen_thoughtful.png
lira file=assets/characters/lira_neutral.png name="Лира"
lira emotion=angry file=assets/characters/lira_angry.png
lira emotion=happy file=assets/characters/lira_happy.png
lira emotion=laughing file=assets/characters/lira_laughing.png
lira emotion=talking file=assets/characters/lira_talking.png
lira emotion=thoughtful file=assets/characters/lira_thoughtful.png
little_girl file=assets/characters/little_girl_frightened.png name="Девочка"
little_girl emotion=angry file=assets/characters/little_girl_angry.png
little_girl emotion=happy file=assets/characters/little_girl_happy.png
little_girl emotion=laughing file=assets/characters/little_girl_laughing.png
little_girl emotion=sad file=assets/characters/little_girl_sad.png
little_girl emotion=thoughtful file=assets/characters/little_girl_thoughtful.png
mara file=assets/characters/mara_neutral.png name="Мара"
mara emotion=angry file=assets/characters/mara_angry.png
mara emotion=happy file=assets/characters/mara_happy.png
mara emotion=laughing file=assets/characters/mara_laughing.png
mara emotion=talking file=assets/characters/mara_talking.png
mara emotion=thoughtful file=assets/characters/mara_thoughtful.png
palach file=assets/characters/palach_dormant.png name="Палач"
palach emotion=active file=assets/characters/palach_active.png
road_master file=assets/characters/road_master_neutral.png name="Мастер"
road_master emotion=happy file=assets/characters/road_master_happy.png
road_master emotion=irritated file=assets/characters/road_master_irritated.png
road_master emotion=relaxed file=assets/characters/road_master_relaxed.png
road_master emotion=serious file=assets/characters/road_master_serious.png
road_master emotion=surprised file=assets/characters/road_master_surprised.png
road_master emotion=talking file=assets/characters/road_master_talking.png
strannik file=assets/characters/strannik_neutral.png name="Странник"
strannik emotion=amused file=assets/characters/strannik_amused.png
strannik emotion=angry file=assets/characters/strannik_angry.png
strannik emotion=laughing file=assets/characters/strannik_laughing.png
strannik emotion=talking file=assets/characters/strannik_talking.png
strannik emotion=thoughtful file=assets/characters/strannik_thoughtful.png
torna file=assets/characters/torna_neutral.png name="Торна"
torna emotion=angry file=assets/characters/torna_angry.png
torna emotion=happy file=assets/characters/torna_happy.png
torna emotion=laughing file=assets/characters/torna_laughing.png
torna emotion=proud file=assets/characters/torna_proud.png
torna emotion=talking file=assets/characters/torna_talking.png
tournament_participant file=assets/characters/tournament_participant_neutral.png name="Участник"
tournament_participant emotion=happy file=assets/characters/tournament_participant_happy.png
tournament_participant emotion=irritated file=assets/characters/tournament_participant_irritated.png
tournament_participant emotion=relaxed file=assets/characters/tournament_participant_relaxed.png
tournament_participant emotion=serious file=assets/characters/tournament_participant_serious.png
tournament_participant emotion=surprised file=assets/characters/tournament_participant_surprised.png
tournament_participant emotion=talking file=assets/characters/tournament_participant_talking.png
tournament_steward file=assets/characters/tournament_steward_neutral.png name="Распорядитель"
tournament_steward emotion=happy file=assets/characters/tournament_steward_happy.png
tournament_steward emotion=irritated file=assets/characters/tournament_steward_irritated.png
tournament_steward emotion=relaxed file=assets/characters/tournament_steward_relaxed.png
tournament_steward emotion=serious file=assets/characters/tournament_steward_serious.png
tournament_steward emotion=surprised file=assets/characters/tournament_steward_surprised.png
tournament_steward emotion=talking file=assets/characters/tournament_steward_talking.png
tumannitsa file=assets/characters/tumannitsa_calm.png name="Туманница"
tumannitsa emotion=alert file=assets/characters/tumannitsa_alert.png
vesk file=assets/characters/vesk_thoughtful.png name="Веск"
vesk emotion=amused file=assets/characters/vesk_amused.png
vesk emotion=angry file=assets/characters/vesk_angry.png
vesk emotion=laughing file=assets/characters/vesk_laughing.png
vesk emotion=proud file=assets/characters/vesk_proud.png
vesk emotion=talking file=assets/characters/vesk_talking.png
village_elder file=assets/characters/village_elder_neutral.png name="Староста"
village_elder emotion=happy file=assets/characters/village_elder_happy.png
village_elder emotion=irritated file=assets/characters/village_elder_irritated.png
village_elder emotion=relaxed file=assets/characters/village_elder_relaxed.png
village_elder emotion=serious file=assets/characters/village_elder_serious.png
village_elder emotion=surprised file=assets/characters/village_elder_surprised.png
village_elder emotion=talking file=assets/characters/village_elder_talking.png
vulture file=assets/characters/vulture_calm.png name="Стервятник"
vulture emotion=alert file=assets/characters/vulture_alert.png

[var]
recommended = 0
karma = 0
helped = 0
shared = 0
proof = 0
confessed = 0
silent = 0

[scene]

scene prologue
hide all
bg river_bank
"В Плесах утро начинается задолго до рассвета. Сначала в темноте слышен скрип калитки. Потом по улице плывёт крошечная красная звезда."
bg village_square
"Это кто-то несёт от общего очага уголёк в глиняном горшке. Следом открывается вторая калитка, третья. К восходу солнца дым идёт уже над каждой крышей."
bg gart_smithy
"От одного уголька пекарь разжигает печь, травница греет воду для больного, кузнец раскаляет железо. А вечером каждый оставляет в золе немного жара для соседа."
bg country_road
"Так живут люди по обе стороны реки. Они спорят о цене зерна, годами судятся из-за клочка земли, но стоит в ночи постучать и попросить огня — дверь откроют."
bg guild_hall
"Для обычного очага хватит уголька от соседа. Но чтобы зажечь Чашу целого поселения, нужен священный огонь. Его хранят в Каменном Броде, в гильдии Искателей."
bg ash_village
"Искатели везут пламя туда, где его ждут. А кому его вручить, решает Совет. На Пепельном Шипе своей Чаши так и не дождались. Там по ночам дежурят у жаровни по двое."
bg village_square
"Каждую весну в Плесах проходит Испытание. Юноши и девушки подносят ладони к Чаше. К кому потянется пламя, того гильдия приглашает учиться."
bg forge_night
"В ту ночь в доме кузнеца Гарта и травницы Лиры долго горел свет. Их шестнадцатилетний сын Кайрен мечтал стать Искателем. Первым делом он отнёс бы огонь на Пепельный Шип."
"Кайрен знал, как по цвету железа угадать жар горна. Знал, как сберечь искру под дождём. Но что он будет делать, если Чаша промолчит?"
bg village_square
"Наутро с площади доносится первый удар колокола. Кайрен разжимает ладони и шагает за порог."
goto s1

scene s1
hide all
bg village_square
show village_elder
"У калитки его ждут родители. За их спинами, над головами собравшихся на площади людей, дрожит золотой язычок пламени."
lira: "Дай руку. Золотую нить я вплела сама. Помнишь, что я тебе говорила?"
kairen: "Если станет страшно, нащупать узелок. Мам, я помню."
"Гарт провожает сына к Чаше. Кайрен раскрывает ладони. Пламя вздрагивает и гаснет. По площади проходит гул."
village_elder: "До решения Совета Плесы не получат нового священного огня. Лира, ты отвечала за Чашу. Пока мы не узнаем, что случилось, я не могу подпустить тебя к ней."
lira: "Я отдала этому очагу двадцать лет. Хоть выслушайте мальчика!"
"Кайрен стискивает оберег. В толпе уже спорят, кто виноват."
menu
"Признать неудачу и вернуться домой" -> x1_0
"Обвинить других и остаться на площади" -> x1_1
"Уйти к реке" -> x1_2

scene x1_0
set karma = karma + 5
kairen: "Я не знаю, почему огонь погас. Но это случилось под моими руками. Папа, пойдём домой."
goto s2

scene x1_1
set karma = karma - 10
kairen: "Кто-то трогал Чашу до меня! Почему вы смотрите только на нас?"
goto s3

scene x1_2
"Кайрен избегает толпы и идёт по тропе за деревню."
goto s4

scene s2
hide all
bg gart_smithy
show gart
gart: "Видишь этот шрам на наковальне? Первый удар в моей жизни. Промахнулся по железу."
kairen: "Тебе за это тоже запретили подходить к горну?"
gart: "Нет. Наутро отец снова дал мне молот. Хочешь, сегодня поработаем вместе?"
lira: "А я иду за травами. Если хочешь проветрить голову, бери корзину."
menu
"Принять урок Гарта" -> x2_0
"Помочь Лире" -> x2_1

scene x2_0
set karma = karma + 5
"Кайрен остаётся в кузнице и готовится выполнить работу."
goto s5

scene x2_1
set karma = karma + 5
"Кайрен отправляется с матерью за лекарственными травами."
goto s6

scene s3
hide all
bg village_square
show aldar_verin angry
aldar_verin: "Эй, хватит! Сами бы попробовали выстоять перед всей деревней."
kairen: "Я слышал, как ты смеялся, Альдар."
aldar_verin: "До испытания. А сейчас мне совсем не смешно."
village_elder: "У колодца прогорела жаровня. Кто-нибудь из вас возьмётся за дело?"
menu
"Извиниться и поговорить с Альдаром" -> x3_0
"Принять общественное поручение" -> x3_1

scene x3_0
set karma = karma + 5
"Кайрен признаёт, что обвинения были несправедливы."
goto s7

scene x3_1
"Кайрен соглашается исправить испорченную деревенскую жаровню."
goto s8

scene s4
hide all
bg river_bank
show strannik
"Странник сидит у самой воды. Заметив золотую нить на запястье Кайрена, он подвигается, освобождая место."
strannik: "Лира всё ещё вяжет такие узелки?"
kairen: "Вы знаете мою мать?"
strannik: "Она однажды дала мне огня. Хочешь, расскажу, куда я его унёс?"
menu
"Выслушать Странника" -> x4_0
"Вернуться к Лире" -> x4_1

scene x4_0
set karma = karma + 5
strannik: "К самой кромке Топей. Там я и научился ждать, пока огонь сам покажет дорогу."
goto s9

scene x4_1
"Кайрен решает не рисковать и помогает матери."
goto s6

scene s5
hide all
bg gart_smithy
show gart talking
gart: "Сто ровных ударов. Спешить начнёшь — поведёт край."
kairen: "А если я успею ещё и соседские клещи выправить?"
gart: "Тогда у нас будет на одну причину гордиться тобой больше."
"За дверью звякают сбруи. Обоз вот-вот тронется."
menu
"Завершить работу" -> x5_0
"Оставить работу и уйти" -> x5_1

scene x5_0
set karma = karma + 5
"Кайрен заканчивает заказ и берёт исправные инструменты."
goto s10

scene x5_1
"Кайрен покидает деревню без подготовленного заказа."
goto s11

scene s6
hide all
bg lyra_garden
show lira happy
lira: "Режь над нижней парой листьев. Тогда к осени здесь опять будет что собирать."
kairen: "А как же твои отвары, если к Чаше теперь нельзя?"
lira: "Для отвара и нашего очага хватит. В городе ждут этот сбор. Возьмёшься доставить?"
menu
"Взять травы для доставки" -> x6_0
"Остаться и помочь соседям" -> x6_1

scene x6_0
set karma = karma + 5
"Кайрен становится посыльным и готовит свёрток для дороги."
goto s12

scene x6_1
set karma = karma + 5
"Кайрен завершает домашние дела вместе с семьёй."
goto s10

scene s7
hide all
bg village_square
show aldar_verin proud
aldar_verin: "Покажешь у ворот моё письмо. Торговцы хотя бы дадут тебе договорить."
kairen: "И что ты им про меня написал?"
aldar_verin: "Что ты кузнец. А уж хороший ли — сам покажешь."
menu
"Принять письмо" -> x7_0
"Отказаться от рекомендации" -> x7_1

scene x7_0
set karma = karma + 5
"Альдар объясняет, как предъявить рекомендацию у городских ворот."
goto s13

scene x7_1
"Кайрен выбирает самостоятельное путешествие."
goto s11

scene s8
hide all
bg village_square
show village_elder
village_elder: "К утру за водой придёт полдеревни. Сумеешь залатать жаровню до темноты?"
kairen: "Если найдётся полоска железа. Здесь дно совсем прогорело."
menu
"Починить жаровню" -> x8_0
"Бросить поручение и уйти с обозом" -> x8_1

scene x8_0
set karma = karma + 10
"Кайрен исправляет последствия спора и получает благодарность."
goto s10

scene x8_1
set karma = karma - 10
"Кузнец из соседнего двора завершит работу, а Кайрен лишается благодарности."
goto s14

scene s9
hide all
bg river_bank
show strannik
strannik: "Перестань дуть на уголёк. Подожди. Видишь, край покраснел?"
kairen: "А я думал, он уже погас."
strannik: "За лесом дорога раздваивается. Можешь нагнать обоз или поискать старый камень с женским силуэтом."
menu
"Помочь обозу" -> x9_0
"Исследовать старый знак" -> x9_1

scene x9_0
set karma = karma + 5
"Кайрен отправляется к возчикам, нуждающимся в сопровождающем."
goto s14

scene x9_1
set karma = karma + 5
"Странник объясняет, где искать лесную развилку."
goto s15

scene s10
hide all
bg gart_smithy
show gart
gart: "Держи клещи. Теперь губки сходятся ровно, сам проверь."
kairen: "Твои любимые? А ты чем работать будешь?"
gart: "Пока ты доберёшься до моста, я себе ещё одни выкую."
menu
"Идти через старый мост" -> x10_0
"Идти к торговым воротам" -> x10_1

scene x10_0
"Кайрен выбирает дорогу ремесленников к мосту."
goto s16

scene x10_1
"Кайрен идёт напрямую к рынку Каменного Брода."
goto s17

scene s11
hide all
bg country_road
show kairen thoughtful
"Кайрен выходит из Плесов один. К полудню дорога раздваивается."
"На одной стрелке вырезан мост, на другой — еловая ветка."

menu
"Выбрать мост" -> x11_0
"Выбрать лесную тропу" -> x11_1

scene x11_0
"Путь выводит к переправе с повреждённым настилом."
goto s16

scene x11_1
"Кайрен отправляется к развилке у старого знака."
goto s15

scene s12
hide all
bg lyra_garden
show lira
"Кайрен несёт свёрток трав для городских жителей."
"По пути он узнаёт, что к городу можно попасть через лес или торговые ворота."
menu
"Доставить травы через рынок" -> x12_0
"Пойти через лес" -> x12_1

scene x12_0
set karma = karma + 5
"Кайрен выбирает короткую торговую дорогу."
goto s17

scene x12_1
"Кайрен прячет травы под плащ и сворачивает к лесу."
goto s15

scene s13
hide all
bg country_road
show aldar_verin talking
"Рекомендация позволяет выбрать, с кем познакомиться в городе."
"На письме указаны торговая площадь и северная застава, где служит Фарран."
menu
"Показать письмо торговцам" -> x13_0
"Пойти на северную заставу" -> x13_1

scene x13_0
"С площади доносится гомон торговцев. Кайрен идёт на голоса."
goto s17

scene x13_1
"Он отправляется к командиру городской стражи."
goto s20

scene s14
hide all
bg country_road
show caravan_driver
caravan_driver: "За воротами обоз обыщут. Если пойдёшь с нами, помоги с тюками."
kairen: "А по лесу быстрее?"
caravan_driver: "Если не собьёшься с тропы. Я бы на это не ставил."
menu
"Остаться с обозом" -> x14_0
"Оставить обоз" -> x14_1

scene x14_0
set karma = karma + 5
"Кайрен помогает доставить груз на заставу."
goto s20

scene x14_1
"Кайрен отправляется по лесной тропе самостоятельно."
goto s15

scene s15
hide all
bg forest_crossroads
show kairen thoughtful
"Под старым каменным знаком Кайрен различает две тропы. Одна уходит к мосту, другую заволокло туманом."
"На камне проступает женский силуэт."
kairen: "Если туман сгустится, вернусь по своим следам. Вот этот зарубленный дуб я запомню."

menu
"Выбрать Туманные Топи" -> x15_0
"Выбрать обход к мосту" -> x15_1

scene x15_0
"Кайрен спускается к границе болота."
goto s18

scene x15_1
"Кайрен избегает Туманницы и идёт к переправе."
goto s16

scene s16
hide all
bg old_bridge
show kairen
"У моста расшатались перила. Один из рабочих придерживает тяжёлую балку."
road_master: "Парень, подержи с той стороны! Без второй пары рук мне скобу не забить."
"Кайрен слышит с реки звон паромного колокола."
menu
"Помочь починить перила" -> x16_0
"Не задерживаться и идти к парому" -> x16_1

scene x16_0
set karma = karma + 10
"Рабочие пропускают Кайрена в торговый квартал."
goto s21

scene x16_1
"Кайрен пропускает рынок и спускается к пристани."
goto s23

scene s17
hide all
bg city_gate
show vesk
"У городских ворот колесо телеги Веска увязло в колее."
vesk: "Только не тяни за спицы! Подставь камень под ось."
kairen: "А если ось уже треснула?"
vesk: "Тогда мне очень повезло, что ты остановился."
menu
"Освободить телегу" -> x17_0
"Пройти к ремесленным рядам" -> x17_1

scene x17_0
set karma = karma + 5
"Веск приглашает Кайрена в магазин и предлагает сделку."
goto s21

scene x17_1
"Кайрен проходит мимо лавки Веска."
goto s24

scene s18
hide all
bg marsh_sign
show kairen embarrassed
"На сухом островке у мостков Кайрен разбирает надпись на камне. «Не буди ту, что ходит по воде»."
"В тумане скрипит доска. Справа ещё видна тропа к переправе."
menu
"Войти в туман" -> x18_0
"Выбрать безопасный обход" -> x18_1

scene x18_0
"Кайрен проходит от островка к старым мосткам, где разбирает предупреждающие знаки."
goto s19

scene x18_1
"Кайрен обходит болото вдоль берега."
goto s23

scene s19
hide all
bg misty_marsh
show kairen
"На мостках видны белые отметки, оставленные прежними путниками."
"Кайрен замечает предупреждение: громкие звуки рассеивают безопасный туман."
"Можно продолжить путь по отметкам или сойти на берег и воспользоваться паромом."
menu
"Идти по отметкам" -> x19_0
"Сойти на берег" -> x19_1

scene x19_0
"Туманница пропускает Кайрена на мостки."
goto s22

scene x19_1
"Кайрен сходит с мостков на песчаный берег."
goto s23

scene s20
hide all
bg north_outpost
show farran
farran: "Ты из Плесов? До нас уже дошла весть о Чаше."
kairen: "Тогда вы знаете, зачем я ищу Совет."
farran: "Сперва помоги мне с пошлинами. У меня три жалобы от возчиков и ни одного свидетеля."
menu
"Принять поручение Фаррана" -> x20_0
"Отказаться от поручения" -> x20_1

scene x20_0
set karma = karma + 5
"Кайрен получает разрешение присутствовать у сборщиков."
goto s25

scene x20_1
"Кайрен отправляется к свободным мастерам."
goto s24

scene s21
hide all
bg vesk_shop
show vesk proud
vesk: "Смотри, с каким блеском вышла деталь. За такую и вдвое заплатят."
kairen: "А под блеском-то что?"
"На сгибе темнеет тонкая трещина. Веск уже отсчитывает монеты."
menu
"Сказать об изъяне" -> x21_0
"Скрыть изъян" -> x21_1

scene x21_0
set karma = karma + 5
"Веск соглашается на честный ремонт и новый договор."
goto s26

scene x21_1
set karma = karma - 10
"Веск обнаруживает дефект после расчёта и требует объяснений."
goto s27

scene s22
hide all
bg misty_marsh
show tumannitsa alert
"Из белой дымки выступает Туманница. В её ладонях мерцает янтарное зерно."
"Кайрен задерживает дыхание. Когда он переступает с ноги на ногу, доска скрипит."
"Туманница вскидывает руку. Вода у самых досок идёт кругами."
menu
"Пройти спокойно" -> x22_0
"Потревожить Туманницу" -> x22_1

scene x22_0
set karma = karma + 10
"Туманница открывает мостки к речному парому."
goto s23

scene x22_1
set karma = karma - 10
"Стерев белые метки с досок, туман ложится поперёк мостков."
"Кайрен отступает к островку и находит свои следы у кромки леса."

goto s15R

scene s23
hide all
bg river_ferry
show caravan_driver
"На пристани Странник переворачивает пустую флягу. На ладонь падает последняя капля."
strannik: "Знал бы, что паром задержится, набрал бы воды у колодца."
kairen: "До сторожки ещё далеко?"
strannik: "С полчаса пешком. Можно переждать там жару."
menu
"Разделить воду и поговорить" -> x23_0
"Продолжить путь без остановки" -> x23_1

scene x23_0
set karma = karma + 5
"Странник приглашает Кайрена на привал и знакомит с жизнью дорожных мастеровых."
goto s28

scene x23_1
"Кайрен сразу идёт в ремесленный квартал."
goto s24

scene s24
hide all
bg torna_workshop
show torna
torna: "Руки покажи. Ага, мозоли настоящие. Умеешь держать металл под чужим молотом?"
kairen: "С отцом мы меняемся после каждого десятого удара."
torna: "У нас после пятого. Вставай рядом, если хочешь попробовать."
menu
"Согласиться работать вместе" -> x24_0
"Выбрать самостоятельное состязание" -> x24_1

scene x24_0
set karma = karma + 5
"Кайрен получает место в общей кузнице и совет Торны."
goto s29

scene x24_1
"Кайрен направляется на ярмарочную площадку без поддержки Торны."
goto s30

scene s25
hide all
bg north_outpost
show farran
farran: "Вот устав, вот ведомость. Сколько положено брать с телеги?"
kairen: "Две медные. А здесь у каждого третьего возчика записано по четыре."
menu
"Сообщить о расхождении" -> x25_0
"Не вмешиваться" -> x25_1

scene x25_0
set karma = karma + 10
"Фарран начинает проверку и просит помочь разобраться с записями."
goto s31

scene x25_1
"Кайрен оставляет ведомость без изменений и отправляется на ярмарку."
goto s30

scene s26
hide all
bg vesk_shop
show vesk
vesk: "Я обещал заказ и слово сдержу. Печать гильдии тебе нужна?"
kairen: "А если я хочу к мастерам, которые работают сами по себе?"
vesk: "Тогда отнеси эту деталь Торне."
menu
"Взять официальный заказ" -> x26_0
"Помочь независимым мастерам" -> x26_1

scene x26_0
set karma = karma + 5
"Кайрен отправляется к гильдейскому секретарю с документами."
goto s32

scene x26_1
set karma = karma + 5
"Кайрен отвозит товар в общую кузницу Торны."
goto s29

scene s27
hide all
bg vesk_shop
show vesk angry
vesk: "Видишь трещину? Теперь за весь заказ отвечать мне."
kairen: "Дайте мне час. Я могу всё переделать."
vesk: "Есть и другой способ. Одна моя знакомая в гильдии любит выручать должников."
menu
"Признать ошибку и отработать долг" -> x27_0
"Принять сомнительное покровительство" -> x27_1

scene x27_0
set karma = karma + 10
"Кайрен ремонтирует деталь в общей кузнице и начинает восстанавливать доверие."
goto s29

scene x27_1
set karma = karma - 5
"Веск знакомит Кайрена с Марой, которая предлагает лёгкое решение."
goto s37

scene s28
hide all
bg wanderer_shelter
show strannik
strannik: "Я видел, как люди на Шипе всю ночь передавали по кругу последний уголёк."
kairen: "Почему Совет не даёт им Чашу?"
strannik: "Ищи Ансельма в архиве. А если хочешь сперва заработать на дорогу, спроси у Торны."
menu
"Попросить дорогу к Ансельму" -> x28_0
"Пойти в общую кузницу" -> x28_1

scene x28_0
set karma = karma + 5
"Странник объясняет, где расположен архив гильдии."
goto s36

scene x28_1
"Кайрен выбирает практическую помощь независимым мастерам."
goto s29

scene s29
hide all
bg torna_workshop
show torna talking
torna: "Заготовка у нас одна. Испортишь — на турнир пойдём зрителями."
kairen: "А если мне важнее добраться до архива?"
torna: "Тогда я закончу сама. Скажешь Ансельму, что ты от меня."
menu
"Подготовиться к турниру" -> x29_0
"Искать совет Ансельма" -> x29_1

scene x29_0
set karma = karma + 5
"Торна помогает собрать инструменты для рыночного испытания."
goto s33

scene x29_1
set karma = karma + 5
"Кайрен отправляется в архив, чтобы узнать историю гильдии."
goto s36

scene s30
hide all
bg tournament_square
show tournament_participant
tournament_participant: "Очередь вон от того навеса. Если кто-то предлагает провести тебя без очереди, сперва спроси, что он за это возьмёт."
kairen: "Почему ты меня предупреждаешь?"
tournament_participant: "В прошлом году мою работу показывали под чужим именем."
menu
"Записаться по правилам" -> x30_0
"Встретиться с покровителем" -> x30_1

scene x30_0
"Кайрен выбирает открытую подготовку к турниру."
goto s33

scene x30_1
set karma = karma - 5
"Кайрен получает аудиенцию у Мары."
goto s37

scene s31
hide all
bg north_outpost
show farran
farran: "Ты был прав. Возчикам вернут деньги до заката."
kairen: "А кто ответит за эти записи?"
farran: "Копии нужны архивариусу. Можешь отнести сам или оставить их мне и идти в гильдию."
menu
"Отнести копии в архив" -> x31_0
"Подать заявку на вступление" -> x31_1

scene x31_0
set karma = karma + 5
"Кайрен узнаёт, что хозяйственные нарушения связаны с правилами гильдии."
goto s36

scene x31_1
"Кайрен получает разрешение обратиться к секретарю."
goto s32

scene s32
hide all
bg guild_hall
show council_clerk
"В глубине цеха высится Доска имён. Мара проводит пальцем по пустой строке."
mara: "Здесь хватит места ещё для одного имени. Расскажи, отчего погасла Чаша."
kairen: "Я видел только, как дрогнул огонь."
mara: "В журнал войдут твои слова. Подумай, каким тебя запомнят."
menu
"Рассказать правду" -> x32_0
"Приукрасить историю" -> x32_1

scene x32_0
set karma = karma + 5
"Секретарь направляет Кайрена к Ансельму для знакомства с уставом."
goto s36

scene x32_1
set karma = karma - 5
"Мара предлагает превратить красивую историю в официальную рекомендацию."
goto s37

scene s33
hide all
bg torna_workshop
show torna
torna: "У распорядителя на столе две стопки. Слева заявки на турнир, справа прошения в Совет."
kairen: "А если мою работу не примут?"
torna: "Второго выступления не дадут. Вернёшься ко мне, напишем прошение вместе."

menu
"Выйти на турнир" -> x33_0
"Подать независимое прошение" -> x33_1

scene x33_0
set karma = karma + 5
"Кайрен готовит заявку и идёт к распорядителю."
goto s34

scene x33_1
"Он не участвует в состязании и идёт к писарю Совета."
goto s38

scene s34
hide all
bg tournament_square
show tournament_steward
tournament_steward: "Назови мастера, который сделал деталь."
kairen: "Кайрен из Плесов."
tournament_steward: "Подпись здесь. Как только выйдешь на площадь, заменить работу уже нельзя."
menu
"Подать заявку" -> x34_0
"Отозвать заявку" -> x34_1

scene x34_0
"Кайрен получает место в очереди и идёт к проверочному столу."
goto s35

scene x34_1
"Кайрен выбирает независимое прошение, не участвуя в турнире."
goto s38

scene s35
hide all
bg torna_workshop
show tournament_participant
"На соседнем столе лопается ремешок сумки. Мелкие шестерёнки раскатываются под ногами."
tournament_participant: "Только не в щель! У меня нет запасных."
"Кайрен нагибается за ближайшей шестерёнкой. С помоста уже выкликают его имя."
menu
"Выйти на состязание" -> x35_0
"Помочь соседу и уйти" -> x35_1

scene x35_0
"Кайрен успевает к столу распорядителя перед последним ударом колокола."
goto s39

scene x35_1
set karma = karma + 5
"Кайрен отказывается от турнира."
"Фарран замечает помощь и поручает поиск знака."
goto s42

scene s36
hide all
bg anselm_archive
show anselm thoughtful
anselm: "Поднеси лист к свету. Видишь, как истончилась бумага под подписью?"
kairen: "Здесь соскоблили чьё-то имя."
anselm: "И не на одной странице. Дальше читай сам."
menu
"Изучить исправления" -> x36_0
"Не заниматься архивом" -> x36_1

scene x36_0
set karma = karma + 5
"Ансельм даёт доступ к части журналов и предлагает проверить записи."
goto s40

scene x36_1
"Кайрен выбирает собственное прошение к Совету."
goto s38

scene s37
hide all
bg guild_hall
show mara talking
mara: "Я дам тебе печать сегодня. Взамен на твоей работе будет стоять моё имя."
kairen: "А если меня спросят, кто её сделал?"
mara: "Покажешь печать. После этого обычно ни о чём не спрашивают."
menu
"Отказаться от сделки" -> x37_0
"Принять сделку" -> x37_1

scene x37_0
set karma = karma + 10
"Кайрен отказывается от покровительства и подаёт независимое прошение."
goto s38

scene x37_1
set karma = karma - 30
"Мара кладёт печать ему в ладонь. Кайрен сжимает пальцы, пряча чужой знак."
goto s41

scene s38
hide all
bg council_entrance
show council_clerk
council_clerk: "На турнир можно не выходить. Подпиши прошение и оставь у меня."
kairen: "А что там за объявление у двери?"
council_clerk: "Потерян знак стражи. Фарран всё утро обыскивает ступени."
menu
"Подать прошение сразу" -> x38_0
"Помочь найти знак" -> x38_1

scene x38_0
set karma = karma + 5
"Кайрен предоставляет честное описание своего пути Совету."
goto s44

scene x38_1
set karma = karma + 5
"Кайрен направляется к Фаррану для отдельного поручения."
goto s42

scene s39
hide all
bg tournament_square
show tournament_steward
"Участники раскладывают изделия на длинном столе. Распорядитель берёт деталь Кайрена и заглядывает в журнал."
tournament_steward: "У нас принято спрашивать о мастере тех, с кем он работал."
kairen: "И что обо мне написали?"
if karma >= 15 -> x39_0
goto x39_1

scene x39_0
"Распорядитель принимает работу, а Фарран предлагает новое поручение."
goto s42

scene x39_1
tournament_steward: "Сегодня я не могу поручиться за тебя. Забери работу."
"Кайрен проходит мимо опустевших столов и сворачивает к кузнице Торны."
goto s33R

scene s40
hide all
bg anselm_archive
show anselm
"Под свежими чернилами Кайрен различает подписи нескольких мастеров. Поверх каждой выведено одно имя — Мара."
mara: "Отдай журналы. Печать уже у меня с собой."
kairen: "Сколько человек до меня согласились на это?"
menu
"Сохранить копии и сообщить Совету" -> x40_0
"Передать журналы Маре" -> x40_1

scene x40_0
set karma = karma + 10
"Кайрен приносит сведения о расхождениях; окончательные доказательства ещё предстоит получить у Печи."
goto s44

scene x40_1
set karma = karma - 30
"Мара выдаёт Кайрену печать в обмен на молчание."
goto s41

scene s41
hide all
bg council_entrance
show mara angry
"На обороте печати выгравировано имя Мары."
mara: "Перед Советом скажешь, что был моим подмастерьем."
kairen: "Мы договаривались о работе. Теперь вы хотите, чтобы я солгал им в лицо?"
mara: "Они уже ждут за дверью."
menu
"Публично сознаться" -> x41_0
"Сохранить молчание" -> x41_1

scene x41_0
set karma = karma + 20
set confessed = 1
"Кайрен возвращает печать, рассказывает о сделке и отказывается от несправедливого продвижения."
goto s45

scene x41_1
set karma = karma - 40
set silent = 1
"Кайрен скрывает соглашение, а Совет начинает проверку."
goto s46

scene s42
hide all
bg council_entrance
show farran
"На ступенях Совета что-то блеснуло. Кайрен поднимает знак стражи."
farran: "Парень, тебе здесь медная бляха не попадалась? На обороте две зарубки."
"Кайрен проводит пальцем по двум глубоким насечкам."
menu
"Вернуть знак владельцу" -> x42_0
"Утаить находку" -> x42_1

scene x42_0
set karma = karma + 10
"Фарран благодарит Кайрена и направляет его к Совету."
goto s44

scene x42_1
set karma = karma - 10
"Пропажа обнаруживается; Кайрен направляется на обычную городскую работу."
goto s43

scene s43
hide all
bg tournament_square
show farran
farran: "После ярмарки осталось полдюжины сломанных инструментов. Починишь — я отнесу твоё прошение."
kairen: "А если я уйду до вечера?"
farran: "Тогда забери бумагу с собой."
menu
"Выполнить работу и подать прошение" -> x43_0
"Уйти на вольную дорогу" -> x43_1

scene x43_0
set karma = karma + 5
"На прошении появляется последняя подпись. Теперь Кайрена примут в Совете."
goto s44

scene x43_1
"Кайрен сознательно выбирает самостоятельную жизнь, минуя распределение Совета."
goto s53

scene s44
hide all
bg council_hall
show council_chairman
"Председатель раскладывает перед собой письма и расправляет ладонью загнутые уголки."
council_chairman: "Кайрен из Плесов. Мы прочли всё, что о тебе прислали. Подойди ближе."
if karma < 10 -> x44_0
if karma < 15 -> x44_1
if karma < 25 -> x44_2
goto x44_3

scene x44_0
"Совет направляет Кайрена на Пепельный Шип."
goto s47

scene x44_1
"Кайрен становится странствующим работником."
goto s53

scene x44_2
"Фарран берёт Кайрена на испытательную службу."
goto s55

scene x44_3
"Ансельм получает разрешение провести Кайрена к Печи."
goto s57

scene s45
hide all
bg council_hall
show council_clerk
kairen: "Вот печать. Я согласился на сделку и теперь хочу, чтобы вы записали всё, как было."
council_clerk: "Даже ту часть, где ты сам дал согласие?"
kairen: "С неё и начните."
goto x45_0

scene x45_0
"Писарь подвигает ему лист. Под признанием Кайрен ставит своё имя."
goto s72

scene s46
hide all
bg council_hall
show council_chairman irritated
"Председатель кладёт рядом два листа с разными подписями."
council_chairman: "Тебя спрашивали о сделке. Почему ты промолчал?"
"Кайрен смотрит, как писарь перечёркивает оттиск печати."
goto x46_0

scene x46_0
"Щелчок закрывшейся чернильницы слышен во всём зале."
goto s72

scene s47
hide all
bg ash_village
show little_girl
"На перекрёстке Пепельного Шипа девочка в красном платке пытается сдвинуть тележку с дровами."
little_girl: "Ты кузнец? У тебя молоток за поясом."
kairen: "А что у тебя с колесом?"
little_girl: "Слетает на каждом камне. Я его уже три раза надевала. Поможешь?"

menu
"Помочь девочке" -> x47_0
"Не помогать девочке" -> x47_1

scene x47_0
set karma = karma + 15
set helped = 1
show little_girl happy
"Кайрен выправляет чеку и ставит колесо на место. Девочка толкает тележку, сперва робко, потом бежит за ней."
little_girl: "Смотри, держится! Давай до склада наперегонки!"
goto s48

scene x47_1
set karma = karma - 5
show little_girl sad
"Кайрен проходит мимо."
"У поворота двое взрослых подхватывают тележку и помогают девочке довезти дрова."
goto s51

scene s48
hide all
bg ash_storage
show ash_thorn_resident
ash_thorn_resident: "Остались последние связки. Дотащишь их до площадки?"
kairen: "А кто у вас смотрит за огнём?"
ash_thorn_resident: "Сегодня моя очередь. Если останешься здесь, помоги у очага."
menu
"Донести связки" -> x48_0
"Остаться у очага" -> x48_1

scene x48_0
"Кайрен доставляет дрова к площадке распределения."
goto s49

scene x48_1
"Кайрен остаётся у жаровни. До смены он успевает починить ещё две решётки."
goto s51

scene s49
hide all
bg ash_village
show ash_thorn_resident
ash_thorn_resident: "Возьми хлеб. На тропе увидишь большую серую птицу."
kairen: "Она подпустит меня?"
ash_thorn_resident: "Всё зависит от того, что будет у тебя в руках."
menu
"Идти к птице" -> x49_0
"Вернуться к очагу" -> x49_1

scene x49_0
"Кайрен выходит на охраняемую тропу."
goto s50

scene x49_1
"Кайрен возвращает хлеб и идёт на запах древесного дыма."
goto s51

scene s50
hide all
bg ash_mountain_path
show vulture alert
"Поперёк тропы стоит пепельный стервятник. Он следит за каждым движением Кайрена."
"В руках у Кайрена его хлеб. На камне рядом лежит ещё один свёрток, оставленный для следующего путника."

menu
"Поделиться пайком" -> x50_0
"Забрать чужой паёк" -> x50_1

scene x50_0
set karma = karma + 10
set shared = 1
"Птица освобождает проход, а жители высказываются в поддержку Кайрена."
goto s52

scene x50_1
set karma = karma - 10
"Птица расправляет крылья. Кайрен отступает и идёт обратно мимо склада."
"Из-за поворота доносится знакомый скрип колёс."

goto s47R

scene s51
hide all
bg ash_hearth
show ash_thorn_resident
ash_thorn_resident: "Дров теперь хватит, да жар уходит сквозь щели."
kairen: "А глину для обмазки вы где берёте?"
ash_thorn_resident: "Под навесом целое ведро. До ночи как раз успеем."

menu
"Помочь с общей жаровней" -> x51_0
"Уйти без помощи" -> x51_1

scene x51_0
set karma = karma + 5
"Кайрен замазывает последнюю щель. Впервые за вечер пламя стоит ровно."
goto s52

scene x51_1
"Кайрен спускается по тропе. Дым ещё долго тянется за ним по ветру."
goto s72

scene s52
hide all
bg ash_hearth
show ash_thorn_resident happy
ash_thorn_resident: "Сегодня в Совет уходит письмо. Мы вписали туда и твоё имя."
kairen: "Что вы обо мне написали?"
ash_thorn_resident: "То, что видели своими глазами."
goto x52_0

scene x52_0
"Письмо заворачивают в промасленную ткань и отдают гонцу."
goto s72

scene s53
hide all
bg country_road
show road_master
"Пыль скрипит на зубах. У старой сторожки Кайрен видит Странника с пустой флягой."
strannik: "Далеко ещё до ручья?"
kairen: "До самого заката идти. У меня осталось полфляги."
menu
"Передать флягу" -> x53_0
"Пройти мимо" -> x53_1

scene x53_0
set karma = karma + 5
"Странник показывает дорогу к честному заказчику."
goto s54

scene x53_1
"Кайрен не узнаёт о заказчике и ищет обычную работу в посёлке."
goto s65

scene s54
hide all
bg roadside_workshop
show road_master
road_master: "Вот плата за жаровню. Сосчитай, пока я здесь."
"Кайрен пересчитывает медяки. Под последней монетой прилипла ещё одна."

menu
"Вернуть лишнюю монету" -> x54_0
"Скрыть лишнюю плату" -> x54_1

scene x54_0
set karma = karma + 5
"Заказчик благодарит Кайрена и советует ему постоянную работу."
goto s65

scene x54_1
set karma = karma - 10
"Заказчик молча кладёт испорченную вещь на прилавок. Кайрен отводит глаза."
goto s67

scene s55
hide all
bg guard_training_yard
show farran
farran: "Сверь поступления с заставы. Потом приходи во двор. Посмотрим, как ты держишь учебный меч."
kairen: "Погодите. В двух строках один и тот же номер телеги."
"Капитан уже у двери. Достаточно окликнуть его."
menu
"Доложить о нарушении" -> x55_0
"Промолчать" -> x55_1

scene x55_0
set karma = karma + 10
"Фарран возвращает лишние сборы и допускает Кайрена к учебному заданию."
goto s56

scene x55_1
"Кайрен закрывает книгу и заступает в обычный наряд."
goto s67

scene s56
hide all
bg guard_training_yard
show tournament_participant serious
farran: "Задача простая. Коснись щита и отступи за черту."
kairen: "А если я успею ударить второй раз?"
farran: "Тогда ты пропустил вторую половину приказа. Начали!"
"Деревянный клинок стучит о щит. Фарран поднимает руку."
if karma >= 30 -> x56_0
goto x56_1

scene x56_0
"Фарран достаёт из ящика сложенное вдвое письмо."
goto s68

scene x56_1
"Фарран назначает обычное поручение вместо ответственной работы."
goto s67

scene s57
hide all
bg council_hall
show anselm
anselm: "Вход под залом Совета. Держи фонарь повыше, на лестнице скользко."
kairen: "Отсюда две двери. Какая ведёт к Печи?"
anselm: "Обе. За первой — зал лент. За второй придётся разобрать старую решётку."

menu
"Попросить совет и войти в главный проход" -> x57_0
"Выбрать боковую дверь" -> x57_1

scene x57_0
set karma = karma + 5
"Наставник объясняет назначение древних знаков; Кайрен спускается в преддверие."
goto s58

scene x57_1
"Кайрен направляется к другой части катакомб."
goto s61

scene s58
hide all
bg catacombs_entrance
show anselm
"На стене кто-то вырезал слова. «Узел помнит руки, которые его связали»."
kairen: "Кто оставил эту надпись?"
anselm: "Первый мастер, вернувшийся из зала лент. Ниже он оставил нам ещё одну подсказку."
menu
"Прочитать знаки" -> x58_0
"Выбрать боковую дверь" -> x58_1

scene x58_0
"Кайрен изучает предупреждение и подходит к залу древних лент."
goto s59

scene x58_1
"Кайрен поворачивает к боковой двери. С той стороны тянет холодом."
goto s61

scene s59
hide all
bg ribbon_hall
show anselm
anselm: "За каждой лентой — имя мастера. Не тяни за концы, иначе узел затянется."
kairen: "А если я не смогу его развязать?"
anselm: "Оставь как есть. Назад я тебя проведу."
menu
"Идти к статуе" -> x59_0
"Отказаться от испытания" -> x59_1

scene x59_0
"Кайрен подходит к статуе и поднимает фонарь."
goto s60

scene x59_1
"Кайрен покидает катакомбы и возвращается к обычному ремеслу."
goto s65

scene s60
hide all
bg ancient_hall
show palach active
"В янтарных трещинах каменной фигуры загорается свет. Кисти статуи сжимают древко секиры."
"Между пальцами зажаты концы выцветших лент. Один узел поддаётся, остальные впились в камень."

menu
"Снять ленты бережно" -> x60_0
"Сорвать ленты" -> x60_1

scene x60_0
set karma = karma + 15
"Статуя уходит в нишу и открывает путь к Печи."
goto s62

scene x60_1
set karma = karma - 15
"Камень с грохотом опускается перед входом."
hide all
bg ribbon_hall
"Кайрен пятится через зал лент к лестнице. За спиной оседает пыль."
bg catacombs_entrance
"Из-под боковой двери всё ещё тянет холодом."
goto s57R

scene s61
hide all
bg blocked
show anselm
"Боковую дверь заклинило. Поперёк порога лежат погнутые прутья."
anselm: "Я приподниму край рычагом. Поможешь оттащить решётку?"
kairen: "Если подложить камень, её можно будет сдвинуть по одному пруту."
menu
"Помочь расчистить дверь" -> x61_0
"Отказаться и вернуться к ремеслу" -> x61_1

scene x61_0
bg side_catacombs
set karma = karma + 10
"Последний прут с лязгом падает на пол. За дверью открывается тёплый, залитый светом коридор."
goto s62

scene x61_1
"Кайрен отказывается от магического испытания и уезжает."
goto s65

scene s62
hide all
bg prayer_furnace
show anselm
"Перед Молитвенной Печью Кайрен невольно прячет руки за спину."
kairen: "На площади было так же тихо. А потом огонь погас."
anselm: "Вспомни, кому ты помогал этими руками. Теперь протяни их к огню."
if karma >= 45 -> x62_0
goto x62_1

scene x62_0
"Языки пламени выравниваются. Сквозь них проступают имена мастеров."
goto s66

scene x62_1
"Огонь отступает в глубину Печи. Ансельм кладёт руку Кайрену на плечо."
goto s63

scene s63
hide all
bg ancient_hall
show anselm
anselm: "В старом зале обвалилась полка. Глиняные таблички до сих пор лежат в пыли."
kairen: "Вы думаете, если я их подниму, Печь меня услышит?"
anselm: "Не знаю. Но если мы уйдём, завтра на них кто-нибудь наступит."
menu
"Помочь наставнику" -> x63_0
"Отказаться от задания" -> x63_1

scene x63_0
set karma = karma + 5
"Кайрен возвращает на полку последнюю табличку. На ней — клеймо мастера из Плесов."
goto s64

scene x63_1
"Кайрен покидает катакомбы и возвращается к обычному ремеслу."
goto s65

scene s64
hide all
bg prayer_furnace
show anselm
"Ансельм открывает узкую дверь позади Печи. Здесь жар сильнее."
anselm: "Мы не сможем держать эту дверь открытой долго."
kairen: "Я готов. Уберите засов."
if karma >= 45 -> x64_0
goto x64_1

scene x64_0
"Огонь тянется к пальцам Кайрена. В его свете на стене проступают имена."
goto s66

scene x64_1
"Дверь медленно закрывается. На ладонях Кайрена осталась только глиняная пыль."
goto s65

scene s65
hide all
bg roadside_workshop
show road_master
road_master: "Мне до вечера надо выправить три скобы. За работу заплачу сразу."
kairen: "Даже не спросите, есть ли моё имя на Доске?"
road_master: "А мне скобы нужны. Покажи, как ты держишь молот."
menu
"Выполнить заказ" -> x65_0
"Оставить заказ без объяснения" -> x65_1

scene x65_0
set karma = karma + 5
"Кайрен получает благодарность и возвращается в Плесы с полезным опытом."
goto s71

scene x65_1
set karma = karma - 5
"Мастера находят другого исполнителя, но доверие к Кайрену падает."
goto s67

scene s66
hide all
bg council_hall
show mara
"В свете Печи Кайрен разглядел имена настоящих мастеров. В книге напротив тех же работ стоит имя Мары."
mara: "Закрой книгу. Я ещё могу устроить тебя в хорошую мастерскую."
kairen: "И чьё имя будет на моих работах?"
menu
"Предъявить доказательства" -> x66_0
"Уступить Маре" -> x66_1

scene x66_0
set karma = karma + 15
set proof = 1
"Совет получает документы, а Мара вызывается для объяснений."
goto s69

scene x66_1
"Кайрен не раскрывает записи, и Мара сохраняет право распоряжаться открытием."
goto s70

scene s67
hide all
bg guard_training_yard
show farran
farran: "Ко мне пришли с жалобой. Я хочу услышать и тебя."
kairen: "Если я вернусь и всё исправлю, вы дадите мне время?"
farran: "До заката. Дальше решай сам."
menu
"Принять ответственность" -> x67_0
"Уйти без объяснения" -> x67_1

scene x67_0
set karma = karma + 5
"Кайрен исправляет то, что возможно, и возвращается домой."
goto s71

scene x67_1
set karma = karma - 10
"Совет принимает во внимание потерю доверия."
goto s72

scene s68
set recommended = 1
hide all
bg guard_training_yard
show farran amused
farran: "Возьми. Здесь моя подпись. С завтрашнего дня в кузнице при заставе свободно место."
kairen: "Вы готовы за меня поручиться?"
farran: "Уже поручился. Только не опаздывай."
goto x68_0

scene x68_0
"Кайрен аккуратно складывает письмо и прячет его за пазуху."
goto s72

scene s69
hide all
bg council_hall
show council_chairman
"Председатель сверяет подписи и снимает с плеча Мары гильдейский знак."
council_chairman: "Писарь, верните каждой работе имя её мастера."
kairen: "А что будет с нашей Чашей? Мать всё ещё ждёт ответа."
goto x69_0

scene x69_0
"Писарь разворачивает на столе письмо из Плесов."
goto s72

scene s70
hide all
bg council_hall
show mara
"Кайрен отступает от стола. Мара обмакивает перо в чернила."
mara: "Подержи свечу. Я плохо вижу последнюю строку."
"Он поднимает свечу и смотрит, как под открытием появляется её подпись."
goto x70_0

scene x70_0
"Когда чернила высыхают, Кайрен молча выходит из зала."
goto s72

scene s71
hide all
bg gart_smithy
show gart amused
"На пороге кузницы Кайрен останавливается. Изнутри доносится знакомый стук."
gart: "Что стоишь? Фартук на старом месте."
kairen: "Я думал, ты сначала спросишь про Чашу."
gart: "Успею. Подержи-ка с того края."
goto x71_0

scene x71_0
"Отец и сын поднимают с пола длинную полосу железа."
goto s72

scene s72
hide all
bg council_hall
show council_chairman
if silent == 1 -> E4
if confessed == 1 -> E3
if karma <= -40 -> E4
if proof == 1 -> verdict
if shared == 1 -> community
goto E3
scene verdict
if karma >= 40 -> E1
goto E3
scene community
if helped == 0 -> E3
if karma >= 20 -> E2
goto E3

scene s15R
hide all
bg forest_crossroads
show kairen
"Зарубленный дуб. Чуть дальше — знакомый силуэт на камне. За спиной уже не видно даже первой доски."
kairen: "Ну здравствуй, старый знакомый. Показывай, где тут мост."
goto s16

scene s33R
hide all
bg torna_workshop
show torna
torna: "Ну что, достать бумагу?"
kairen: "Доставайте. На этот раз я сам расскажу Совету, что умею."
goto s38

scene s47R
hide all
bg ash_village
show ash_thorn_resident
ash_thorn_resident: "Тележка уже на складе. А к жаровне тебе в другую сторону, мимо каменной стены."
kairen: "Спасибо. Дальше я дорогу найду."
goto s51

scene s57R
hide all
bg catacombs_entrance
show anselm
anselm: "Цел? Дай-ка сюда фонарь."
kairen: "Простите. Я думал, что смогу сорвать все ленты разом."
anselm: "Слышишь, как свистит ветер? За решёткой есть проход. Давай расчистим его вместе."
goto s61

scene E1
hide all
bg gart_smithy
show gart amused
"«Имя на Доске»"
"В Плесы приходит решение Совета. Деревне вернут священное пламя. Лире снова доверена Чаша, а доставить огонь поручено новому Искателю."
lira: "Сынок, я трижды перечитала твоё имя. Всё боялась, что ошиблась."
kairen: "И куда мне теперь с пустыми руками?"
gart: "Кто сказал, что с пустыми? Держи."
"Гарт отдаёт ему свой молот. На рукояти, чуть ниже отцовского клейма, вырезано имя Кайрена."
goto credits

scene E2
hide all
bg ash_hearth
show little_girl happy
"«Пепельная заря»"
"Кайрен остаётся на Пепельном Шипе. На рассвете гонец привозит разрешение зажечь здесь собственную Чашу."
little_girl: "Теперь нам больше не надо будет дежурить у жаровни?"
kairen: "Сегодня я подежурю. А ты иди поспи."
"Когда над крышами встаёт солнце, девочка уже спит, прислонившись к его плечу."
goto credits

scene E3
if recommended == 1 -> quietGuard
if confessed == 1 -> quietConfession
goto quietHome

scene quietGuard
hide all
bg guard_training_yard
show farran
"«Тихий огонь»"
"На рассвете Кайрен отдаёт Фаррану письмо с его же подписью. Капитан протягивает ему ключ от кузницы при заставе."
farran: "Первый заказ уже ждёт. Ворота опять скрипят."
kairen: "К полудню перестанут."
"К вечеру через ворота проходит первый обоз. Кайрен слышит только стук колёс."
goto credits

scene quietConfession
hide all
bg gart_smithy
show gart
"«Тихий огонь»"
"В Плесах Кайрен впервые рассказывает отцу о сделке с Марой. Доходит до признания перед Советом и замолкает."
gart: "А печать?"
kairen: "Вернул. Теперь за каждую работу отвечаю сам."
"Гарт подвигает к сыну первое за день изделие. Кайрен ставит на нём собственное клеймо."
goto credits

scene quietHome
hide all
bg gart_smithy
show lira happy
"«Тихий огонь»"
"Первый снег застаёт Кайрена в родной кузнице. На двери висит выкованная им вывеска. Под именем Гарта теперь выбито и его имя."
lira: "У калитки соседка. У них за ночь остыла печь."
kairen: "Сейчас, мам. Я сам отнесу."
"Он берёт глиняный горшок с угольком. Через минуту по тёмной улице Плесов плывёт крошечная красная звезда."
goto credits

scene E4
hide all
bg council_hall
show kairen embarrassed
"«Пустой с печатью»"
"Писарь проводит черту поперёк прошения. На этот раз никто из мастеров не встаёт, чтобы поручиться за Кайрена."
council_chairman: "Звания ты не получишь. На этом слушание окончено."
"На ступенях Кайрен нащупывает под рукавом узелок. Нить истёрлась, но держит. До Плесов три дня пешком. Он поднимает сумку и идёт домой."
goto credits

scene credits
"Конец."
`;
window.STORY_TEXT = `
[meta]
title="Искатель огня"
projectId=iskatel-ognya-branches
lang=ru
startScene=prologue
mode=release
engine.optimized=false
transition=fade

[bg]
marsh file=assets/backgrounds/marsh/main.png
ash file=assets/backgrounds/ash-plains/main.png
forge file=assets/backgrounds/catacombs/main.png
hall file=assets/backgrounds/council-hall/main.png

village file=assets/backgrounds/village/main.png
villageAlt file=assets/backgrounds/village/alternate.png
smithy file=assets/backgrounds/smithy/main.png
smithyAlt file=assets/backgrounds/smithy/alternate.png
market file=assets/backgrounds/market/main.png
marketAlt file=assets/backgrounds/market/alternate.png
guildhouse file=assets/backgrounds/guildhouse/main.png
guildhouseAlt file=assets/backgrounds/guildhouse/alternate.png

marshAlt file=assets/backgrounds/marsh/alternate.png

ashAlt file=assets/backgrounds/ash-plains/alternate.png

forgeAlt file=assets/backgrounds/catacombs/alternate.png

hallAlt file=assets/backgrounds/council-hall/alternate.png

[char]
kairen file=assets/sprites/kairen/neutral.png name="Кайрен"
kairen emotion=speaking file=assets/sprites/kairen/speaking.png
kairen emotion=thinking file=assets/sprites/kairen/thinking.png
kairen emotion=smile file=assets/sprites/kairen/smile.png
gart file=assets/sprites/gart/neutral.png name="Гарт"
gart emotion=speaking file=assets/sprites/gart/speaking.png
lira file=assets/sprites/lira/neutral.png name="Лира"
lira emotion=speaking file=assets/sprites/lira/speaking.png
lira emotion=relaxed file=assets/sprites/lira/relaxed.png
stranger file=assets/sprites/stranger/neutral.png name="Старец"
stranger emotion=speaking file=assets/sprites/stranger/speaking.png
mist file=assets/sprites/mist/neutral.png name="Туманница"

aldar file=assets/sprites/aldar/neutral.png name="Альдар"
aldar emotion=speaking file=assets/sprites/aldar/speaking.png
vesk file=assets/sprites/vesk/neutral.png name="Веск"
vesk emotion=speaking file=assets/sprites/vesk/speaking.png
mara file=assets/sprites/mara/neutral.png name="Святая Мара"
mara emotion=speaking file=assets/sprites/mara/speaking.png
torna file=assets/sprites/torna/neutral.png name="Торна"
torna emotion=speaking file=assets/sprites/torna/speaking.png
farran file=assets/sprites/farran/neutral.png name="Фарран"
farran emotion=speaking file=assets/sprites/farran/speaking.png
farran emotion=relaxed file=assets/sprites/farran/relaxed.png
anselm file=assets/sprites/anselm/neutral.png name="Брат Ансельм"
anselm emotion=speaking file=assets/sprites/anselm/speaking.png
vulture file=assets/sprites/vulture/neutral.png name="Стервятник"
vulture emotion=alternate file=assets/sprites/vulture/alternate.png
statue file=assets/sprites/statue/neutral.png name="Палач"
statue emotion=alternate file=assets/sprites/statue/alternate.png

[var]
aldar = 0
tournamentLost = 0
admitted = 0
trained = 0
extraHour = 0
herbalKit = 0
breathing = 0
cartHelp = 0
tradeOpen = 0
maraTruth = 0
aldarHelp = 0
tornaCalm = 0
foundReturned = 0

[scene]
scene prologue
bg village
"В деревне Плесы огонь берут из общей Чаши. Сегодня Кайрену предстоит принять из неё первую искру."
show gart
"Гарт провожает сына до площади и молча кивает ему у Чаши."
hide all
show lira
lira: "Возьми мой оберег. Золотая нить вытерпит жар."
hide all
show kairen
kairen: "Мама, я приду за тобой после обряда."
goto trial

scene trial
hide all
bg villageAlt
"Кайрен тянет ладони к Чаше. Последняя искра касается старого ожога и гаснет. Толпа затихает."
menu
"Признать неудачу" -> honest
"Обвинить человека у Чаши" -> blame

scene honest
set admitted = 1
kairen: "Я не удержал искру. Дайте мне отойти."
goto well

scene blame
kairen: "Кто-то толкнул меня у Чаши!"
"Староста задерживается на площади, чтобы расспросить свидетелей. Кайрен уходит без записи о случившемся."
goto well

scene well
if admitted == 1 -> wellWitness
goto wellChoice

scene wellWitness
"Кайрен сам доносит до старосты весть о погасшей Чаше. Староста записывает его показания и отпускает. Остальные ждут у колодца."
goto wellChoice

scene wellChoice
show aldar
"У колодца сверстники догоняют Кайрена. Альдар заслоняет ему дорогу от толпы и велит насмешникам разойтись."
menu
"Поблагодарить Альдара" -> gratitude
"Ответить резко" -> dismiss

scene gratitude
set aldar = 1
kairen: "Спасибо. Я этого не забуду."
goto forgeNight

scene dismiss
kairen: "Я мог справиться сам."
goto forgeNight

scene forgeNight
hide all
bg smithy
show gart
gart: "Сто ударов. Считай каждый."
menu
"Взяться за молот" -> practice
"Уйти спать" -> herbs

scene practice
set trained = 1
"К сотому удару железо под молотом больше не ведёт в сторону."
menu
"Остаться ещё на час" -> overtime
"Закончить на сегодня" -> herbs

scene overtime
set extraHour = 1
"К концу лишнего часа Кайрен выковывает запасную скобу и берёт её с собой."
goto herbs

scene herbs
bg village
hide all
show lira
lira: "Мне нужны травы для настойки. Поможешь?"
menu
"Собрать травы" -> helpLira
"Отправиться в путь" -> road

scene helpLira
set herbalKit = 1
"Лира даёт Кайрену настойку. Руки перестают дрожать после тяжёлой ночи."
goto road

scene road
hide all
bg marsh
if herbalKit == 1 -> roadMedicine
goto roadChoice

scene roadMedicine
"У дорожного камня Старец обжёг ладонь. Кайрен перевязывает её с помощью настойки Лиры. Старец проводит его к безопасному переходу через ручей."
goto roadChoice

scene roadChoice
show stranger
stranger: "Огонь дружит с тем, кто дышит."
menu
"Расспросить Странника" -> lesson
"Идти дальше" -> ford

scene lesson
set breathing = 1
stranger: "Выдохни перед ударом. Молот попадёт туда, куда ты смотришь."
goto ford

scene ford
hide all
bg market
"У ворот Каменного Брода девочка пытается вытащить колесо телеги из колеи."
menu
"Помочь с телегой" -> cart
"Пройти к лавке Веска" -> market

scene cart
set cartHelp = 1
"Колесо высвобождается. Девочка указывает короткую дорогу к рынку."
goto market

scene marketWitness
hide all
"Девочка приводит владельца телеги. Он поручается за Кайрена перед Веском и отдаёт ему запасный ремень. Веск соглашается сначала осмотреть товар."
goto marketTrade

scene market
if cartHelp == 1 -> marketWitness
goto marketTrade

scene marketTrade
bg marketAlt
show vesk
"Веск берёт в руки выкованную Кайреном скобу. На внутренней стороне видна трещина."
menu
"Показать трещину" -> fairTrade
"Скрыть изъян" -> falseTrade

scene fairTrade
set tradeOpen = 1
goto bog

scene falseTrade
"Скоба ломается при проверке. Веск оставляет товар у себя и отказывается поручиться за Кайрена."
goto bog

scene bog
hide all
bg marsh
show mist
"У болотного фонаря туман складывается в фигуру в капюшоне. Из-под него светятся два холодных глаза."
menu
"Подождать и пройти тихо" -> respect
"Рвануть через топь" -> detour

scene respect
"Глаза исчезают в тумане. Туманница освобождает тропу."
goto guild

scene detour
"Кочка уходит из-под ног. Кайрен выбирается на берег."
goto bogReturn

scene bogReturn
hide all
bg marsh
"Кайрен снова у болотного фонаря. Прежняя тропа ушла под воду, и до гильдии приходится идти сухим обходом."
goto guild

scene guild
hide all
bg guildhouse
if tradeOpen == 1 -> guildSponsor
goto guildOutside

scene guildSponsor
"Веск заранее отправил записку о честной торговле. По ней Кайрена пропускают через ремесленный вход к Доске имён."
goto guildMeeting

scene guildOutside
"За дверями гильдии видна Доска имён. За спиной слышатся шаги."
goto guildMeeting

scene guildMeeting
bg guildhouseAlt
show mara
mara: "Мне сказали, что на твоём Испытании погасла Чаша. Расскажи, как это было."
menu
"Честно рассказать о неудаче" -> tellTruth
"Приукрасить историю" -> addColor

scene tellTruth
set maraTruth = 1
kairen: "Огонь погас у меня в ладонях. Я до сих пор не понимаю почему."
goto workshop

scene addColor
kairen: "В Чаше и до меня почти ничего не осталось. Любого ждало бы то же."
goto workshop

scene workshop
hide all
bg guildhouse
if tournamentLost == 1 -> afterTournament
if maraTruth == 1 -> guildReview
goto workshopTraining

scene guildReview
show mara
mara: "Твои слова о Чаше подтверждены. Вот свободное место у горна."
hide all
goto workshopTraining

scene workshopTraining
if trained == 1 -> workshopReady
"Кайрен пропустил сто ударов. Прежде чем пустить его к заготовке, мастер велит отработать хват на холодном железе."
goto workshopReady

scene workshopReady
show aldar
aldar: "Не держи заготовку голой рукой. Поможешь заново зажать её?"
if aldar == 1 -> aldarReturnsFavor
goto workshopChoice

scene aldarReturnsFavor
aldar: "У колодца ты меня выслушал. Если в цехе будут вопросы, скажу, что видел сам."
goto workshopChoice

scene workshopChoice
menu
"Помочь Альдару с заготовкой" -> helpAldar
"Вернуться к своей работе" -> meetTorna

scene helpAldar
set aldarHelp = 1
aldar: "Вот теперь держится. Спасибо."
goto meetTorna

scene meetTorna
hide all
if aldarHelp == 1 -> tornaTogether
goto tornaChoice

scene tornaTogether
show aldar
"Заготовка, которую они закрепили вдвоём, выдерживает проверку. Альдар остаётся у стола и поручается за работу Кайрена перед Торной."
goto tornaChoice

scene tornaChoice
show torna
torna: "Так это ты из Плесов? Чаша тебя не запомнила, зато весь цех уже знает."
menu
"Выдержать насмешку" -> holdTongue
"Ответить Торне" -> snapAtTorna

scene holdTongue
set tornaCalm = 1
"Кайрен проверяет крепление молота и возвращается к работе."
goto tournament

scene snapAtTorna
kairen: "На турнире посмотрим, кто тут запоминается."
goto tournament

scene tournament
hide all
bg guildhouseAlt
if extraHour == 1 -> tournamentSpare
goto tournamentCalmCheck

scene tournamentSpare
"Кайрен достаёт запасную скобу, выкованную после сотого удара, и заменяет крепление. Теперь можно поправить заготовку, пока не подан последний сигнал."
goto tournamentCalmCheck

scene tournamentCalmCheck
if tornaCalm == 1 -> tournamentTip
goto tournamentChoice

scene tournamentTip
show torna
torna: "Ты не стал спорить у стола. Посмотри на край: выправляй его с середины."
goto tournamentChoice

scene tournamentChoice
hide all
"Заготовка ведёт в сторону. До сигнала судьи остался один удар."
menu
"Остановиться и выровнять заготовку" -> tournamentSuccess
"Ударить, пока есть время" -> tournamentReturn

scene tournamentReturn
set tournamentLost = 1
"Край заготовки ломается. Кайрен возвращается в цех, а запись на турнир уже закрыта."
goto workshop

scene tournamentSuccess
"Судья проводит пальцем по ровному краю изделия и отмечает работу Кайрена."
goto afterTournament

scene afterTournament
hide all
show farran
farran: "У тебя в сумке чужая застёжка. Её уже ищут."
menu
"Вернуть находку" -> returnFind
"Спрятать находку" -> hideFind

scene returnFind
set foundReturned = 1
goto offer

scene hideFind
"Вещь остаётся в сумке. Фарран велит Кайрену явиться в Совет через обычную очередь."
goto offer

scene offer
hide all
bg hall
if foundReturned == 1 -> offerWithWitness
goto offerChoice

scene offerWithWitness
show farran
"Фарран приводит владельца застёжки. Тот подтверждает, что Кайрен вернул вещь. Стражник передаёт свидетельство писарю и провожает юношу к Маре."
goto offerChoice

scene offerChoice
show mara
mara: "Работу запишут на меня. Зато я проведу тебя туда, куда одиночке вход закрыт."
menu
"Отказаться от сделки" -> refuseOffer
"Принять печать гильдии" -> acceptOffer

scene refuseOffer
goto night

scene acceptOffer
goto pact

scene night
hide all
bg smithyAlt
"Накануне Совета в кузнице холодно. Кайрен смотрит на оберег Лиры и вспоминает свои первые удары."
menu
"Разобрать свои ошибки за день" -> reflect
"Лечь спать" -> route

scene reflect
goto route

scene route
hide all
bg hall
"Перед Советом Кайрену предстоит решить, куда идти дальше."
menu
"Отправиться к отверженным на Пепельный Шип" -> exile
"Искать работу на дорогах королевства" -> traveler
"Пойти на службу к Фаррану" -> guard
"Попросить испытания у Молитвенной Печи" -> council

scene exile
bg ash
"Охристая тропа тянется между острыми скалами Пепельного Шипа. Здесь живут изгнанные, у которых отняли право на огонь."
goto meetVulture

scene meetVulture
show vulture
"Пепельная птица цепляется когтями за камень. На тропу выходят отверженные."
menu
"Поделиться пайком" -> shareFood
"Отнять припасы" -> takeFood

scene shareFood
hide all
"Стервятник складывает крылья. Отверженные пропускают Кайрена к своему очагу."
goto endingAsh

scene takeFood
hide all
"Птица бьёт крыльями. Камни засыпают тропу, и Кайрен возвращается в лагерь по старой дороге."
goto exileReturn

scene exileReturn
"На Шипе темнеет. Кайрен уходит обходным путём к городу."
goto endingSeal

scene traveler
bg marsh
show stranger
"У Странника на обочине пустая фляга."
menu
"Поделиться водой" -> giveWater
"Пройти мимо" -> endingQuiet

scene giveWater
stranger: "Ремеслу дорога всегда найдётся. Даже если гильдия её не видит."
goto endingQuiet

scene guard
hide all
bg guildhouseAlt
show farran
farran: "Стража берёт с ремесленников больше, чем положено. Ты это видел?"
menu
"Рассказать о поборах" -> report
"Промолчать" -> keepQuiet

scene report
"Фарран принимает показания и отправляет их в Совет."
goto drill

scene keepQuiet
"Кайрен промолчит о поборах. На тренировке он ещё может показать, чему научился."
goto drillQuiet

scene drill
"Во время учебного боя напарник теряет равновесие."
menu
"Прикрыть напарника и удержать строй" -> endingCraft
"Гнаться за победой в одиночку" -> drillFailed

scene drillQuiet
"Во время учебного боя напарник теряет равновесие."
menu
"Прикрыть напарника и удержать строй" -> endingQuiet
"Гнаться за победой в одиночку" -> drillFailed

scene drillFailed
"Кайрена отправляют в наряд вне очереди. Повторного боя не будет."
goto endingQuiet

scene council
hide all
bg hall
"Под люстрой тянется красная дорожка к трону. Совет велит Кайрену спуститься к Молитвенной Печи."
goto catacombs

scene catacombs
hide all
bg forge
show statue
"У решётки с огнём стоит каменный Палач. Повязка скрывает его глаза, на плаще и каменных оковах видны трещины."
menu
"Бережно снять ленты" -> liftRibbons
"Сорвать ленты" -> tearRibbons

scene liftRibbons
hide all
"Каменный Палач отступает в нишу и открывает путь к Печи."
goto furnace

scene tearRibbons
hide all
"Камень закрывает вход. Кайрен возвращается в зал Совета."
goto councilReturn

scene councilReturn
hide all
bg hall
"Обратно к Печи уже не пройти. Совет выслушает Кайрена, но испытание останется незавершённым."
goto conclusion

scene furnace
bg forge
if breathing == 1 -> furnaceBreath
goto furnaceChoice

scene furnaceBreath
"Кайрен вспоминает урок Старца и задерживает руку на выдохе. Сквозняк сбивает пламя в сторону нижнего отверстия. Он успевает заметить направление тяги."
goto furnaceChoice

scene furnaceChoice
"Пламя тянется к дверце, а заслонка едва двигается."
menu
"Приоткрыть нижнюю заслонку" -> expose
"Открыть дверцу шире" -> furnaceRetry

scene furnaceRetry
show anselm
anselm: "Посмотри, куда тянется пламя. Ему нужен воздух снизу."
menu
"Последовать совету Ансельма" -> expose
"Остановить испытание" -> conclusion

scene expose
hide all
bg hall
show mara
mara: "Подумай, Кайрен. Совет услышит только одну версию."
menu
"Предъявить свидетельства" -> evidence
"Уступить Маре" -> conclusion

scene evidence
"Кайрен предъявляет свидетельства. Совет отстраняет Мару от должности."
goto endingNames

scene pact
mara: "Печать у тебя. Теперь я жду, что ты сдержишь слово."
menu
"Сознаться публично" -> confess
"Промолчать" -> conceal

scene confess
"Кайрен перед Советом рассказывает, как получил печать."
goto endingQuiet

scene conceal
goto endingSeal

scene conclusion
hide all
bg hall
"Совет заканчивает заседание. Кайрен решает вернуться домой и работать в семейной кузнице."
goto endingQuiet

scene endingNames
hide all
bg forge
"Имя на Доске"
"Деревне возвращают право на огонь, с трав Лиры снимают запрет. Гарт молча протягивает сыну молот. Имя Кайрена появляется на Доске имён."
goto credits

scene endingAsh
hide all
bg ash
"Пепельная заря"
"Отверженные зажигают свою Чашу. Совет признаёт их право на огонь. Кайрен остаётся работать рядом с ними."
goto credits

scene endingCraft
hide all
bg smithy
"Мастер"
"Фарран приводит Кайрена к мастерам. Его принимают за работу, которую он показал в цехе."
goto credits

scene endingQuiet
hide all
bg smithyAlt
"Тихий огонь"
"Кайрен возвращается в Плесы и поднимает кузницу Гарта. Огонь остаётся в кругу семьи."
goto credits

scene endingSeal
hide all
bg hall
"Пустой с печатью"
"Гильдия отказывает Кайрену в праве на огонь. Печать остаётся лишь знаком решения Совета."
goto credits

scene credits
"Конец."
`;

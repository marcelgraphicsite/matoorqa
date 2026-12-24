// matoorqa: odzywki maturki w powiadomieniach. Tu się dopisuje i zmienia teksty, reszta (kiedy i do kogo) siedzi w send.mjs.
// Jedna odzywka: { i: 'emotka', t: 'tytuł', b: 'zdanie', w: warunek }. Tytuł i zdanie mogą być funkcją od c (dane ucznia).
// Zasady: tytuł do 32 znaków, zdanie do 80. Bez form z rodzajem („zrobiłeś”), bez pauz, bez wulgaryzmów wprost.
// Emotki: push/<nazwa>-128.png i -192.png, rysuje je narzedzia/push/grafiki/emotki.py.
// c: st (seria), s („12 dni”), g (brakujące XP), td (XP dziś), nm (imię), dm (dni do matury), h (teraz), H (umówiona godzina),
//    idle (ile dni temu była ostatnia lekcja), id („3 dni”), wd (1 = dzień szkolny, 0 = wolne, null = nie wiadomo), n, m, sl i inne z konkretnego powiadomienia.

export const plf = (n, a, b, c) => { n = Math.abs(n); if (n === 1) return a; const d = n % 10, h = n % 100; return d >= 2 && d <= 4 && !(h >= 12 && h <= 14) ? b : c; };
export const dni = n => `${n} ${plf(n, 'dzień', 'dni', 'dni')}`;
export const hsh = t => { let x = 0; for (const c of String(t)) x = (x * 31 + c.charCodeAt(0)) >>> 0; return x; };
const lekcji = n => `${n} ${plf(n, 'lekcja', 'lekcje', 'lekcji')}`;

export const T = {
  // ---------- o wybranej godzinie ----------
  seria: [
    { i: 'zerka', t: '👀 Widzę cię', b: 'Telefon już w ręku. To może lekcja?' },
    { i: 'ogien', t: c => `🔥 ${c.s} w ogniu`, b: 'Szkoda gasić. Jedna lekcja i płonie dalej.' },
    { i: 'nuda', t: '🥱 Znowu ten sam filmik?', b: c => c.st > 1 ? `On wróci jutro. Seria ${c.s} nie.` : 'On wróci jutro. Twoja seria nie.' },
    { i: 'oczko', t: '😏 Tylko jedna lekcja', b: 'Nikt nie musi wiedzieć, że się uczysz.' },
    { i: 'foch', t: '😒 Dziś jeszcze nic?', b: 'Nie obrażam się. Po prostu patrzę w bok.' },
    { i: 'szok', t: '😳 Seria sama się nie zrobi', b: c => `Masz ${c.s}. Dopisz dzisiejszy.` },
    { i: 'serca', t: '💜 Trochę tęsknię', b: 'Dosłownie na jedną lekcję. Potem cię puszczam.' },
    { i: 'kujon', t: '🤓 Szybka matma', b: c => `Lekcja dziennie do matury to ${lekcji(c.dm)}. Dziś ta jedna.`, w: c => c.dm > 1 },
    { i: 'bluzg', t: '🤬 Znowu ta nauka', b: 'Wiem. Jedna lekcja i masz mnie z głowy.' },
    { i: 'cool', t: '😎 Luz, to jedna lekcja', b: c => c.st > 1 ? `Seria ${c.s} robi się prawie z automatu.` : 'Druga z rzędu. Tak się robi serię.' },
    { i: 'pytanie', t: '🤔 Zagadka', b: c => `Ma ${c.s} i znika o północy. Co to? Twoja seria.`, w: c => !c.frz },
    { i: 'smutek', t: '🥺 Siedzę i czekam', b: c => c.st > 1 ? `Seria ${c.s} siedzi obok. Wpadnij na lekcję.` : 'Twoja seria siedzi obok. Wpadnij na lekcję.' },
    { i: 'gwiazdy', t: c => `🤩 ${c.st + 1} brzmi lepiej niż ${c.st}`, b: 'Jedna lekcja i taka jest twoja seria.' },
    { i: 'budzik', t: '⏰ To ta godzina', b: c => `Umowa była na ${c.H}:00. Ja jestem.`, w: c => c.h === c.H },
    { i: 'spi', t: '😴 Zanim padniesz', b: 'Jedna lekcja i seria śpi spokojnie.', w: c => c.h >= 20 },
    { i: 'kaluza', t: '🫠 Rozpływam się z nudów', b: 'Jedna lekcja i wracam do kształtu.' },
  ],
  zero: [
    { i: 'oczko', t: '😏 To jak, dzień pierwszy?', b: 'Jedna lekcja i seria rusza.' },
    { i: 'zerka', t: '👀 Widzę cię', b: 'Telefon już w ręku. To może lekcja?' },
    { i: 'ogien', t: '🔥 Masz zapałki?', b: 'Jedna lekcja rozpala serię. Dalej pali się prawie samo.' },
    { i: 'nuda', t: '🥱 Nudno tu bez ciebie', b: 'Wpadnij na pięć minut. Zrobimy jedną lekcję.' },
    { i: 'kujon', t: '🤓 Szybka matma', b: c => `Lekcja dziennie do matury to ${lekcji(c.dm)}. Dziś ta pierwsza.`, w: c => c.dm > 1 },
    { i: 'szok', t: '😳 Matury nie da się pominąć', b: 'Za to jedna lekcja trwa ok. 5 minut.' },
    { i: 'cool', t: '😎 Zacznij po cichu', b: 'Jedna lekcja. Chwalić się będziesz jutro.' },
    { i: 'smutek', t: '🥺 Seria: 0', b: 'Smutna liczba. Jedna lekcja i już nie jest.' },
    { i: 'pytanie', t: '🤔 Od czego dziś?', b: 'Wybierz jeden temat. Reszta poczeka do jutra.' },
    { i: 'budzik', t: '⏰ To ta godzina', b: c => `Umowa była na ${c.H}:00. Ja jestem.`, w: c => c.h === c.H },
    { i: 'bluzg', t: '🤬 Znowu ta nauka', b: 'Wiem. Jedna lekcja i masz mnie z głowy.' },
    { i: 'gwiazdy', t: '🤩 Jutro podziękujesz', b: 'Za tę jedną lekcję, którą zrobisz dziś.' },
    { i: 'kaluza', t: '🫠 Rozpływam się z nudów', b: 'Jedna lekcja i wracam do kształtu.' },
  ],
  // ostatnia lekcja 2–5 dni temu
  przerwa: [
    { i: 'kaluza', t: '🫠 Rozpływam się', b: c => `Ostatnia lekcja ${c.id} temu. Zbierz mnie z podłogi.` },
    { i: 'ryk', t: '😭 Nie odzywasz się', b: 'Nawet logarytmy już pytają, gdzie jesteś.' },
    { i: 'foch', t: '😒 Aha. Czyli tak.', b: 'Jedna lekcja i udajemy, że nic nie było.' },
    { i: 'zerka', t: '👀 Halo, tu maturka', b: c => `Ostatnia lekcja ${c.id} temu. Czas na następną.` },
    { i: 'nuda', t: '😶 Ghosting?', b: 'Bez pretensji. Wróć na jedną lekcję.' },
    { i: 'list', t: '📬 Masz zaległy list', b: 'W środku jedna lekcja. Nie gryzie.' },
    { i: 'smutek', t: '🥺 Wczoraj było tu pusto', b: 'Dziś wystarczy pięć minut.' },
    { i: 'bluzg', t: '🤬 No ile można czekać', b: 'Dobra, już spokojnie. Jedna lekcja?' },
    { i: 'oczko', t: '😏 Wracasz po cichu?', b: 'Nikomu nie powiem. Jedna lekcja.' },
    { i: 'mroz', t: '🥶 Zimno tu bez ciebie', b: 'Rozgrzej mnie jedną lekcją.' },
  ],
  // od 6 dni ciszy: raz „odpuszczam”, potem co trzy dni
  odpuszczam: [{ i: 'nuda', t: '🏳️ Dobra, odpuszczam', b: 'Od teraz piszę co trzy dni. Jak coś, jestem.' }],
  cisza: [
    { i: 'nuda', t: '😶 Dalej tu jestem', b: 'Bez spiny. Jedna lekcja i wracamy do gry.' },
    { i: 'ryk', t: '😭 Zostawiasz mnie z logarytmami', b: 'One są straszne. Wpadnij chociaż na chwilę.' },
    { i: 'zerka', t: '👀 Tylko zaglądam', b: c => `Do matury ${dni(c.dm)}. Twoje miejsce czeka.`, w: c => c.dm > 0 },
    { i: 'kaluza', t: '🫠 Została ze mnie plama', b: 'Da się odratować. Wystarczy jedna lekcja.' },
    { i: 'kujon', t: '🤓 Ciekawostka', b: 'Powrót trwa jedną lekcję. Zbieranie się dłużej.' },
    { i: 'list', t: '📬 Pocztówka z apki', b: 'Wszyscy zdrowi. Brakuje tylko ciebie.' },
    { i: 'oczko', t: '😏 Zero pytań', b: 'Wróć na jedną lekcję, jakby nigdy nic.' },
    { i: 'smutek', t: '🥺 Notatki się kurzą', b: 'Jedna lekcja i znowu do czegoś służą.' },
    { i: 'mroz', t: '🥶 Zamarzam tu', b: 'Jedna lekcja i od razu cieplej.' },
  ],

  // ---------- rano ----------
  wrocisz: [
    { i: 'poranek', t: '☀️ Wczoraj przerwa, dziś reset', b: 'Nowa seria zaczyna się od jednej lekcji.' },
    { i: 'oczko', t: '😏 Wczoraj się nie liczy', b: 'Dziś liczy się jedna lekcja.' },
  ],
  liga_start: [
    { i: 'korona', t: '👑 Korona do wzięcia', b: 'Nowy tydzień w lidze, wszyscy od zera.' },
    { i: 'pojedynek', t: '🏁 Liga rusza od zera', b: 'Kto pierwszy z lekcją, ten na czele.' },
  ],
  rano: [
    { i: 'poranek', t: c => c.nm ? `☀️ Dzień dobry, ${c.nm}` : '☀️ Dzień dobry', b: 'Jedno oko już otwarte. Drugie otworzy lekcja.' },
    { i: 'poranek', t: '☕ Kawa i jedna lekcja?', b: 'Teraz chwila, wieczorem święty spokój.' },
    { i: 'zerka', t: '🚌 Autobus, nuda, telefon', b: 'Idealny moment na jedną lekcję.', w: c => c.wd === 1 },
    { i: 'cool', t: '😎 Zrób to przed szkołą', b: 'I przez cały dzień masz to z głowy.', w: c => c.wd === 1 },
    { i: 'oczko', t: '😏 Zanim wstaniesz', b: 'Jedna lekcja spod kołdry też się liczy.' },
    { i: 'pytanie', t: '🤔 Kiedy dziś lekcja?', b: 'Może teraz, skoro i tak trzymasz telefon.' },
    { i: 'gwiazdy', t: '🤩 Nowy dzień, nowe punkty', b: 'Pierwsza lekcja już czeka.' },
    { i: 'nuda', t: '🥱 Wolne? To tylko lekcja', b: 'Jedna, a potem wracaj pod kołdrę.', w: c => c.wd === 0 },
    { i: 'kujon', t: c => `🤓 ${c.sl} na dziś`, b: c => c.wd === 1 ? 'W sam raz na drogę do szkoły.' : 'W sam raz do śniadania.', u: '#slowka', w: c => c.fc >= 5 },
  ],

  // ---------- w południe ----------
  wczoraj: [
    { i: 'pytanie', t: '🤔 Ile zostało z wczoraj?', b: c => `${c.pq} na sprawdzenie, ok. ${c.m} min.` },
    { i: 'lupa', t: '🔍 Sprawdzam wczoraj', b: c => `${c.pq}, ok. ${c.m} min. Zobaczymy, co siedzi.` },
    { i: 'oczko', t: '😏 Pamiętasz wczoraj?', b: c => `Sprawdźmy. ${c.pq}, ok. ${c.m} min.` },
    { i: 'szok', t: '😳 Kartkówka z wczoraj', b: c => `Żartuję. ${c.pq}, bez ocen, ok. ${c.m} min.` },
    { i: 'gasnie', t: '💨 Wczorajsze ulatuje', b: c => `${c.pq} i wraca na miejsce. Ok. ${c.m} min.` },
    { i: 'cool', t: '😎 Wczoraj na rozgrzewkę', b: c => `${c.pq}, ok. ${c.m} min. Znasz to.` },
    { i: 'kujon', t: '🤓 Powtórka z wczoraj', b: c => `${c.pq}, ok. ${c.m} min. Potem wolne.` },
  ],
  slowka: [
    { i: 'kujon', t: c => `🤓 ${c.sl} do powtórki`, b: c => `Dziś ich termin. Ok. ${c.m} min.` },
    { i: 'kujon', t: c => `🔤 W kolejce: ${c.sl}`, b: c => `Szybka powtórka, ok. ${c.m} min.` },
    { i: 'gasnie', t: c => `💨 ${c.sl} na wylocie`, b: c => `Złap je, zanim uciekną. Ok. ${c.m} min.` },
  ],
  bledy: [
    { i: 'lupa', t: c => `🔍 ${c.bl} do poprawy`, b: c => `Każdy poprawiony znika z listy. Ok. ${c.m} min.` },
    { i: 'pojedynek', t: '🥊 Rewanż na błędach', b: c => `W kolejce: ${c.bl}. Ok. ${c.m} min i po sprawie.` },
    { i: 'lupa', t: c => `🕵️ Mam ${c.n} podejrzanych`, b: c => `To twoje błędy. Śledztwo zajmie ok. ${c.m} min.` },
  ],
  powtorki: [
    { i: 'oczko', t: c => `🔁 ${c.zd} do powtórki`, b: c => `Już je znasz. Przypomnij sobie, ok. ${c.m} min.` },
    { i: 'cool', t: c => `😎 ${c.zd} na rozgrzewkę`, b: c => `Same znajome. Ok. ${c.m} min.` },
  ],

  // ---------- dogrywka (2 h po przypomnieniu) ----------
  czesc: [
    { i: 'oczko', t: '😏 Zaczęte, niedokończone', b: c => `Masz ${c.td} XP. Brakuje ${c.g} i dzień zaliczony.` },
    { i: 'gwiazdy', t: c => `🤏 Brakuje tylko ${c.g} XP`, b: 'Jedna krótka lekcja i dzień jest twój.' },
  ],
  dogrywka: [
    { i: 'nuda', t: '🥱 Dalej zero?', b: 'Dzień ucieka. Łap go jedną lekcją.' },
    { i: 'foch', t: '😒 Znowu ja', b: 'Drugi raz dziś. Trzeciego wolę nie pisać.' },
    { i: 'szok', t: c => `😳 Już ${c.h}:00`, b: 'Jedna lekcja jeszcze się zmieści. Na luzie.' },
    { i: 'bluzg', t: '🤬 Ej, no weź', b: 'Jedna lekcja. JEDNA.' },
    { i: 'pytanie', t: '🤔 Serial czy lekcja?', b: 'Lekcja krótsza i bez cliffhangera.' },
    { i: 'kaluza', t: '🫠 Topię się', b: 'Rzuć koło ratunkowe. Może być lekcja.' },
    { i: 'kujon', t: '🤓 Policzmy', b: 'Zero lekcji plus jedna równa się spokój.' },
    { i: 'cool', t: '😎 Jeszcze zdążysz', b: 'Pięć minut i wieczór jest twój.' },
  ],

  // ---------- ostatni dzwonek o 21 ----------
  dzwonek: [
    { i: 'budzik', t: '⏰ 21:00. Seria czeka', b: c => c.st > 1 ? `Seria ${c.s} znika o północy. Ratuj ją lekcją.` : 'Dopiero ruszyła. Jedna lekcja i przetrwa noc.' },
    { i: 'gasnie', t: '🕯️ Ledwo się tli', b: c => c.st > 1 ? `Seria ${c.s} gaśnie o północy. Dorzuć lekcję.` : 'Wczoraj się zapaliło. Dorzuć lekcję, zanim zgaśnie.' },
    { i: 'ryk', t: '😭 Nie dziś, błagam', b: c => `${c.s} i wszystko na nic? Zostały ${c.zost}.`, w: c => c.st > 2 },
    { i: 'spi', t: '😴 Zanim zaśniesz', b: 'Jedna lekcja i twoja seria śpi spokojnie.' },
    { i: 'szok', t: '😱 Seria wisi na włosku', b: c => `Do północy ${c.zost}. Jedna lekcja wystarczy.` },
    { i: 'kaluza', t: '🫠 Zaraz się rozpuszczę', b: c => `Do północy ${c.zost}. Seria czeka na jedną lekcję.` },
  ],
  // ma zamrożenie: seria nie zniknie, tylko zużyje się zamrożenie
  dzwonek_mroz: [{ i: 'mroz', t: '🧊 Zamrożenie idzie w ruch', b: 'O północy zużyje się jedno. Jedna lekcja i zostaje.' }],

  // ---------- po stuknięciu „Przypomnij później” (podmienia treść następnego przypomnienia tego dnia) ----------
  pozniej: [
    { i: 'budzik', t: '⏰ Prosisz i masz', b: 'Miało być później. Jest później.' },
    { i: 'zerka', t: '👀 Umowa to umowa', b: 'Było „później”. No to jest.' },
    { i: 'foch', t: '😒 „Później” właśnie przyszło', b: 'Jedna lekcja i nie ma tematu.' },
  ],
  pozniej21: [
    { i: 'budzik', t: '⏰ Prosisz i masz', b: c => c.frz ? 'Miało być później. O północy idzie zamrożenie.' : 'Miało być później. Seria znika o północy.' },
    { i: 'zerka', t: '👀 Umowa to umowa', b: 'Było „później”. Późniejszego później już dziś nie ma.' },
  ],

  // ---------- znajomi ----------
  wyzwanie: [
    { i: 'pojedynek', t: c => `⚔️ @${c.x} rzuca wyzwanie`, b: c => `${c.ile} na czas. Do pobicia: ${c.sc}/${c.n}.` },
    { i: 'pojedynek', t: c => `🥊 @${c.x} ma coś do ciebie`, b: c => `${c.ile} na czas. Do pobicia: ${c.sc}/${c.n}.` },
  ],
  wygrana: [{ i: 'gwiazdy', t: c => `🏆 Wygrywasz z @${c.x}`, b: c => `${c.a}/${c.n} do ${c.z}/${c.n}. +20 XP czeka w apce.` }],
  przegrana: [{ i: 'ko', t: c => `😵 @${c.x} wygrywa`, b: c => `${c.z}/${c.n} do twoich ${c.a}/${c.n}. Rewanż?` }],
  remis: [{ i: 'pojedynek', t: c => `🤝 Remis z @${c.x}`, b: c => `Po równo: ${c.a}/${c.n}. Tak tego nie zostawimy.` }],
  szturch: [
    { i: 'szok', t: c => `👉 @${c.x} cię szturcha`, b: c => c.ok ? 'Dzień masz zaliczony. Odszturchnij.' : 'Jedna lekcja i możesz oddać.' },
    { i: 'zerka', t: c => `👉 Dźgu, dźgu. To @${c.x}`, b: c => c.ok ? 'Dzień masz zaliczony. Odszturchnij.' : 'Jedna lekcja i możesz oddać.' },
  ],
  piatka: [
    { i: 'radosc', t: c => `🖐️ Piątka od @${c.x}`, b: c => c.wcz ? 'Za wczoraj. Należało się.' : 'Za dzisiejszy dzień. Należało się.' },
    { i: 'gwiazdy', t: c => `🙌 @${c.x} bije brawo`, b: c => c.wcz ? 'Za wczorajszą lekcję.' : 'Za dzisiejszą lekcję.' },
  ],
  znajomy: [{ i: 'list', t: '📬 Zaproszenie do znajomych', b: c => `Od @${c.x}. Przyjmij i widzicie się w lidze.` }],
  zespol: [{ i: 'list', t: '📬 Zespół cię chce', b: c => `„${c.zn}”, zaprasza @${c.x}. Dołącz w apce.` }],
  dolacza: [{ i: 'list', t: '🙋 Ktoś puka do zespołu', b: c => `@${c.x} chce do „${c.zn}”. Wpuszczasz?` }],
  przyjal: [{ i: 'radosc', t: '🎉 Macie się w znajomych', b: c => `Ty i @${c.x}. Sprawdź, kto prowadzi w lidze.` }],
  passa_zapr: [{ i: 'dwa_ognie', t: '🔥 Wspólna passa?', b: c => `Zaprasza @${c.x}. Dwie lekcje dziennie, jeden ogień.` }],
  passa_ok: [
    { i: 'dwa_ognie', t: c => `🔥 ${c.v} w duecie`, b: c => `@${c.x} też już po lekcji. Ogień rośnie.` },
    { i: 'radosc', t: '🔥 Zgrany duet', b: c => `Ty i @${c.x}: ${c.v} razem.` },
    { i: 'dwa_ognie', t: '🔥 Ogień podsycony', b: c => `Ty i @${c.x} po lekcji. Razem ${c.v}.` },
  ],
  passa_ty: [
    { i: 'dwa_ognie', t: c => `🔥 @${c.x} już po lekcji`, b: c => `Wspólna passa ${c.v} czeka tylko na ciebie.` },
    { i: 'zerka', t: c => `👀 @${c.x} na ciebie patrzy`, b: c => `Lekcja zrobiona, passa ${c.v} czeka na twoją.` },
  ],
  wyprzedza: [
    { i: 'zlosc', t: c => `😤 @${c.x} cię wyprzedza`, b: c => `O ${c.g} XP. Tak po prostu to oddasz?` },
    { i: 'foch', t: c => `🙄 @${c.x} przed tobą`, b: c => `Jesteś ${c.poz}. Do odbicia ${c.g} XP.` },
    { i: 'szok', t: '😱 Tracisz miejsce w lidze', b: c => `@${c.x} jest wyżej o ${c.g} XP. Jedna lekcja?`, w: c => c.mala },
  ],
  final1: [
    { i: 'korona', t: '👑 Prowadzisz. Do północy', b: c => c.mala ? `@${c.x} traci tylko ${c.g} XP. Jedna lekcja i masz spokój.` : `Przewaga nad @${c.x}: ${c.g} XP. Dowieź to.`, w: c => !c.rowno },
    { i: 'pojedynek', t: '⚔️ Remis na szczycie ligi', b: c => `Ty i @${c.x} macie tyle samo XP. Jedna lekcja rozstrzyga.`, w: c => c.rowno },
  ],
  final: [{ i: 'budzik', t: '⏳ Liga kończy się dziś', b: c => `Jesteś ${c.poz}. Do ${c.wyz}. miejsca brakuje ${c.g} XP.` }],
  cel_ekipy: [{ i: 'impreza', t: c => c.zes ? '🎉 Zespół dowiózł cel' : '🎉 Ekipa dowiozła cel', b: c => `${c.sum} XP razem. Za tydzień cel rośnie o ${c.o} XP.` }],
  pytanie_dnia: [
    { i: 'pytanie', t: c => `❓ @${c.x} już wie`, b: c => `Pytanie dnia w ${c.cz}. Pobijesz?` },
    { i: 'szok', t: c => `⏱️ ${c.cz}. Tyle ma @${c.x}`, b: 'To samo pytanie dnia czeka na ciebie.' },
    { i: 'kujon', t: '🤓 Pytanie dnia', b: c => `Czas do pobicia: ${c.cz}, @${c.x}.` },
    { i: 'zerka', t: c => `👀 @${c.x} podbija stawkę`, b: c => `Pytanie dnia w ${c.cz}. Twoja kolej.` },
  ],
  zdjecia: [{ i: 'lupa', t: c => c.n > 1 ? `🔍 ${c.n} ${c.zdj} do sprawdzenia` : '🔍 Nowe zdjęcie do sprawdzenia', b: c => `@${c.x}${c.n > 1 ? ' i inni' : ''}. Zaakceptuj albo odrzuć w apce.` }],
  proba: [{ i: 'oczko', t: '👋 matoorqa działa', b: 'Powiadomienia dochodzą. Stuknij i wchodź.' }],
};

// ---------- odliczanie do matury: rano, w te dni; emotka to kartka z liczbą ----------
export const DO_MATURY = {
  200: 'Brzmi jak dużo. Wakacje też tak brzmiały.', 150: 'Lekcja dziennie i robi się z tego 150 lekcji.', 120: 'Cztery miesiące. Spokojnie, ale już bez „od jutra”.',
  100: 'Równo sto. Od dziś liczymy w dół.', 90: 'Trzy miesiące. Jedna lekcja dziennie robi robotę.', 75: 'Lekcja dziennie to jeszcze 75 lekcji.', 60: 'Dwa miesiące. Zacznij od działów za najwięcej punktów.',
  50: 'Pół setki. Każda lekcja waży teraz więcej.', 45: 'Półtora miesiąca. Jedna lekcja, potem luz.', 40: 'Dasz radę, tylko nie od jutra.', 35: 'Pięć tygodni. Arkusz w weekend?',
  30: 'Miesiąc. Bez paniki, z planem.', 25: 'Arkusz, poprawka błędów, sen. I od nowa.', 21: 'Trzy tygodnie. Pora na powtórki.', 14: 'Dwa tygodnie. Powtarzaj to, co już umiesz.', 10: 'Krótko, codziennie, bez zarywania nocy.',
  7: 'Tydzień. Dziś powtórki, nie nowy materiał.', 6: 'Ostatnia prosta. Lekka powtórka i spacer.', 5: 'Zrób dziś to, co siedzi najsłabiej.', 4: 'Jedna powtórka i wolne.', 3: 'Nic nowego. Same powtórki.', 2: 'Krótka powtórka i wcześnie spać.',
};
export const doMatury = dm => dm === 0 ? { i: 'matura_dzis', t: '💜 To dziś', b: 'Oddychaj. Umiesz więcej, niż teraz czujesz.' }
  : dm === 1 ? { i: 'dni_1', t: '🗓️ Matura jutro', b: 'Dowód, czarny długopis i sen. Mrugam na szczęście.' }
  : DO_MATURY[dm] ? { i: 'dni_' + dm, t: `🗓️ ${dni(dm)} do matury`, b: DO_MATURY[dm] } : null;

// ---------- okrągłe serie: rano, następnego dnia ----------
const REK = { 3: ['ogien', 'Trzy to już nie przypadek.'], 7: ['impreza', 'Tydzień bez przerwy. Kto by pomyślał. Ja.'], 14: ['cool', 'Dwa tygodnie. Robi się poważnie.'], 21: ['gwiazdy', 'Trzy tygodnie. Weszło ci w krew.'], 30: ['impreza', 'Miesiąc. To już nawyk, nie wysiłek.'],
  50: ['cool', 'Pół setki. Zakładam okulary, bo razi.'], 75: ['ogien', 'I dalej się pali.'], 100: ['korona', 'Setka. Korona jest twoja.'], 150: ['korona', 'Sto pięćdziesiąt. Brak mi słów, mrugam.'], 200: ['korona', 'Dwieście. Legenda.'] };
export const rekord = st => REK[st] ? { i: REK[st][0], t: `🔥 ${dni(st)} z rzędu`, b: REK[st][1] } : null;

// ---------- dni specjalne (miesiąc-dzień): zamiast zwykłego przypomnienia o wybranej godzinie ----------
// raz = tego dnia bez dogrywki i bez południa; ok = życzenia dla kogoś, kto już ma lekcję; y = tylko w tym roku
export const SWIETA = {
  '12-24': { raz: 1, i: 'mikolaj', t: '🎄 Wesołych świąt', b: 'Barszcz, pierogi, jedna lekcja. W tej kolejności.', ok: 'Dzień zaliczony, sumienie czyste. Odpoczywaj.' },
  '12-25': { raz: 1, i: 'prezent', t: '🎁 Prezent ode mnie', b: 'Jedna lekcja. Bez paragonu i bez zwrotów.' },
  '12-26': { raz: 1, i: 'kaluza', t: '🫠 Też już nie mogę', b: 'Jedna lekcja na trawienie i wracamy na kanapę.' },
  '12-31': { i: 'impreza', t: '🎆 Ostatnia lekcja roku', b: 'Zrób ją przed północą i wchodź w nowy rok z serią.' },
  '1-1': { raz: 1, i: 'impreza', t: '🥳 Rok matury', b: 'Właśnie się zaczął. Pierwsza lekcja w tym roku?' },
  '2-14': { i: 'serca', t: '💜 Walentynka', b: 'Nie umiem w kwiaty. Mam dla ciebie lekcję.' },
  '3-21': { i: 'zerka', t: '🌷 Dzień wagarowicza', b: 'W tym roku w niedzielę. Ale pech. To może lekcja?', y: 2027 },
  '3-28': { raz: 1, i: 'oczko', t: '🐣 Wesołego jajka', b: 'Żurek, mazurek, jedna lekcja.', y: 2027 },
  '3-29': { raz: 1, i: 'ryk', t: '💦 Śmigus-dyngus', b: 'To nie łzy, to wiadro. Jedna lekcja na suszenie.', y: 2027 },
  '4-1': { i: 'oczko', t: '🤡 Dziś zero lekcji', b: 'Prima aprilis. Jedna jest.' },
};
export const swieto = day => { const d = new Date(day * 864e5), s = SWIETA[`${d.getUTCMonth() + 1}-${d.getUTCDate()}`]; return s && (!s.y || s.y === d.getUTCFullYear()) ? s : null; };

// ---------- wybór ----------
// spójnik nie zostaje sam na końcu linijki, a liczba nie odrywa się od jednostki
const spoj = t => t.replace(/(^|[\s(„])([aiouwzAIOUWZ]) /g, '$1$2\u00a0');
export const twarde = t => spoj(spoj(String(t))).replace(/(\d) (?=XP|min|dni|dzie|lekcj|godz|pyta|zada|słów|błęd|h\b)/g, '$1\u00a0');
const wart = (x, c) => typeof x === 'function' ? x(c) : x;
export const idOf = (n, k, x) => (typeof x.t === 'string' ? hsh(x.t) : hsh(n + k)).toString(36);
// nazwa kategorii, dane ucznia, st = pamięć (tx: ostatnie odzywki, ti: ostatnia emotka), ziarno = osoba i dzień.
// Kolejność: najpierw te, których jeszcze nie było, potem najdawniejsze. Dwa razy z rzędu ta sama emotka tylko wtedy, gdy nie ma innej.
export function wybierz(n, c, st, ziarno) {
  const L = T[n].map((x, k) => ({ x, id: idOf(n, k, x) })).filter(o => !o.x.w || o.x.w(c)), ost = (st && st.tx) || [];
  if (!L.length) return null;
  const wiek = o => { const k = ost.lastIndexOf(o.id); return k < 0 ? 1e9 : ost.length - k; };
  const S = L.slice().sort((a, b) => wiek(b) - wiek(a)), swieze = S.filter(o => wiek(o) === 1e9);
  let P = swieze.length ? swieze : S.slice(0, Math.max(1, Math.ceil(S.length / 3)));
  const inne = P.filter(o => o.x.i !== (st && st.ti)); if (inne.length) P = inne;
  const o = P[hsh(ziarno + n) % P.length];
  return { i: o.x.i, t: twarde(wart(o.x.t, c)), b: twarde(wart(o.x.b, c)), id: o.id, ...(o.x.u ? { u: o.x.u } : {}) };
}

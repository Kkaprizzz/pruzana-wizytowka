// Treść strony-wizytówki miasta Prużana (Pružany), obwód brzeski, Białoruś.
// Wszystkie teksty po polsku. Zdjęcia: Wikimedia Commons (licencje CC / domena publiczna).

export const city = {
  name: 'Prużana',
  nameLocal: 'Pružany · Пружаны',
  tagline: 'Poleskie miasteczko z renesansowym sercem',
  intro:
    'Prużana to kameralne miasto na Polesiu, w obwodzie brzeskim na Białorusi. ' +
    'Słynie z eleganckiego pałacyku w stylu włoskiej willi, starego parku i ponad ' +
    'pięciu wieków burzliwej historii — od czasów królowej Bony Sforzy po dzień dzisiejszy. ' +
    'To także wygodna brama na skraj Puszczy Białowieskiej.',
}

// Szybkie liczby (sekcja statystyk na stronie głównej)
export const stats = [
  { icon: 'i-calendar', value: '1487', label: 'Pierwsza wzmianka' },
  { icon: 'i-people', value: '≈ 18 800', label: 'Mieszkańców (2025)' },
  { icon: 'i-pin', value: '≈ 90 km', label: 'Na płn.-wsch. od Brześcia' },
  { icon: 'i-crown', value: 'XVI w.', label: 'Własność królowej Bony' },
]

// Oś czasu — strona „Historia”
export const timeline = [
  {
    year: '1487',
    title: 'Pierwsza wzmianka',
    text:
      'Osada pojawia się w źródłach pod nazwą Dobuczyn. Z czasem przyjmuje się nazwa Prużana, ' +
      'wywodzona od rzeczki przepływającej przez okolicę.',
  },
  {
    year: 'XVI w.',
    title: 'Czasy królowej Bony',
    text:
      'Miasteczko trafia w ręce królowej Bony Sforzy, która sprowadza na te ziemie włoski duch ' +
      'renesansu, porządkuje gospodarkę i rozwija rzemiosło, zwłaszcza garncarstwo.',
  },
  {
    year: '1589',
    title: 'Prawa miejskie i herb',
    text:
      'Córka Bony, Anna Jagiellonka, nadaje Prużanie przywilej lokacyjny na prawie magdeburskim ' +
      'oraz herb z wężem Sforzów — symbolem rodu z Mediolanu.',
  },
  {
    year: 'XIX w.',
    title: 'Pałacyk Szwykowskich',
    text:
      'Ziemianin Walenty Szwykowski wznosi nad miejscowym parkiem rezydencję wzorowaną na ' +
      'włoskiej willi. Powstają też murowane „białe” kramy handlowe w centrum.',
  },
  {
    year: '1857–1866',
    title: 'Sobór prawosławny',
    text:
      'W centrum miasta staje okazały sobór prawosławny — do dziś jedna z najbardziej ' +
      'rozpoznawalnych budowli Prużany.',
  },
  {
    year: '1915–1918',
    title: 'Wielka Wojna',
    text:
      'Front I wojny światowej przetacza się przez miasto. Z tego okresu zachowały się liczne ' +
      'fotografie ulic Zamkowej i Rynku, dziś bezcenne źródło ikonograficzne.',
  },
  {
    year: '1921–1939',
    title: 'W II Rzeczypospolitej',
    text:
      'Prużana (Prużany) jest siedzibą powiatu w województwie poleskim. Miasteczko tętni ' +
      'wielokulturowym życiem polsko-żydowsko-białoruskim.',
  },
  {
    year: '1941–1944',
    title: 'Okupacja i Zagłada',
    text:
      'Lata niemieckiej okupacji to tragedia społeczności żydowskiej Prużany — getto zostaje ' +
      'zlikwidowane na przełomie stycznia i lutego 1943 r. Pamięć o tych wydarzeniach trwa.',
  },
  {
    year: 'Dziś',
    title: 'Współczesna Prużana',
    text:
      'Ośrodek powiatowy z ok. 18,8 tys. mieszkańców. Odrestaurowany pałacyk mieści muzeum, ' +
      'a miasto przyciąga miłośników historii i przyrody Polesia.',
  },
]

// Atrakcje — strona „Atrakcje”
export const attractions = [
  {
    id: 'palacyk',
    icon: 'i-castle',
    title: 'Pałacyk Szwykowskich',
    image: '/images/palacyk-zima.jpg',
    text:
      'Perła Prużany — XIX-wieczna rezydencja wzorowana na włoskiej willi, z charakterystyczną ' +
      'wieżyczką i loggią. Dziś mieści muzeum z kolekcją poświęconą historii i sztuce regionu.',
    tag: 'Muzeum',
  },
  {
    id: 'sobor',
    icon: 'i-church',
    title: 'Sobór prawosławny',
    image: '/images/cerkiew.jpg',
    text:
      'Monumentalna świątynia z 2. połowy XIX wieku, z jasną fasadą i błyszczącymi kopułami — ' +
      'duchowe i architektoniczne centrum miasta.',
    tag: 'Zabytek sakralny',
  },
  {
    id: 'park',
    icon: 'i-tree',
    title: 'Stary park dworski',
    image: '/images/park.jpg',
    text:
      'Romantyczny park otaczający pałacyk: cieniste aleje, stawy i pomnikowe drzewa. ' +
      'Ulubione miejsce spacerów mieszkańców o każdej porze roku.',
    tag: 'Przyroda',
  },
  {
    id: 'kramy',
    icon: 'i-pottery',
    title: 'Garncarstwo i „białe” kramy',
    image: '/images/ceramika.jpg',
    text:
      'Prużana od XVI wieku słynęła z czarnej ceramiki poleskiej. W centrum przetrwały ' +
      'zabytkowe murowane kramy handlowe, świadkowie kupieckiej przeszłości miasta.',
    tag: 'Rzemiosło',
  },
  {
    id: 'rynek',
    icon: 'i-pin',
    title: 'Historyczne centrum',
    image: '/images/centrum.jpg',
    text:
      'Niska, kameralna zabudowa wokół dawnego rynku zachowała skalę i klimat dawnego ' +
      'miasteczka kresowego — idealna na spacer z aparatem.',
    tag: 'Spacer',
  },
  {
    id: 'puszcza',
    icon: 'i-leaf',
    title: 'W stronę Puszczy Białowieskiej',
    image: '/images/okolice.jpg',
    text:
      'Powiat prużański sięga skraju Puszczy Białowieskiej — ostatniego pierwotnego lasu ' +
      'nizinnej Europy, z żubrami i wiekowymi dębami. Prużana to dobra baza wypadowa.',
    tag: 'Natura',
  },
]

// Ciekawostki — strona „Ciekawostki”
export const facts = [
  {
    icon: 'i-crown',
    title: 'Miasto królowej Bony',
    text:
      'W XVI wieku Prużana należała do królowej Bony Sforzy. To dzięki jej rodowi w herbie ' +
      'miasta pojawił się słynny wąż — biscione z Mediolanu.',
  },
  {
    icon: 'i-star',
    title: 'Wąż w herbie',
    text:
      'Herb Prużany przedstawia błękitnego węża połykającego dziecię na srebrnym polu — znak ' +
      'zapożyczony wprost od włoskiego rodu Sforzów.',
  },
  {
    icon: 'i-pottery',
    title: 'Stolica czarnej ceramiki',
    text:
      'W XVI–XVII wieku miasto było ważnym ośrodkiem garncarstwa. Charakterystyczna czarna, ' +
      'dymiona ceramika poleska była rozpoznawalna w całym regionie.',
  },
  {
    icon: 'i-scroll',
    title: 'Prawo magdeburskie',
    text:
      'Pełnię praw miejskich Prużana otrzymała w 1589 roku — to wtedy zaczęła rządzić się ' +
      'własnym samorządem i pieczętować nadanym herbem.',
  },
  {
    icon: 'i-people',
    title: 'Miasto wielu kultur',
    text:
      'Przez wieki Prużanę współtworzyli Polacy, Białorusini i Żydzi. Przed wojną ludność ' +
      'żydowska stanowiła znaczną część mieszkańców miasteczka.',
  },
  {
    icon: 'i-castle',
    title: 'Willa pod poleskim niebem',
    text:
      'Pałacyk Szwykowskich celowo zaprojektowano na wzór śródziemnomorskiej willi — ' +
      'śmiały, „włoski” akcent w krajobrazie Polesia.',
  },
  {
    icon: 'i-leaf',
    title: 'Sąsiedztwo żubrów',
    text:
      'Stąd blisko do Puszczy Białowieskiej — można w jeden dzień połączyć zwiedzanie ' +
      'miasteczka z wyprawą do królestwa żubra.',
  },
  {
    icon: 'i-globe',
    title: 'Trzy nazwy, jedno miasto',
    text:
      'Po polsku Prużana, po białorusku i rosyjsku Пружаны (Pružany) — różne języki, ' +
      'jedna wielowiekowa tożsamość kresowego miasteczka.',
  },
]

// Galeria — strona „Galeria”
export const gallery = [
  { src: '/images/palacyk-zima.jpg', caption: 'Pałacyk Szwykowskich zimą', span: 'wide' },
  { src: '/images/palacyk-lato.jpg', caption: 'Pałacyk latem' },
  { src: '/images/palacyk-dziedziniec.jpg', caption: 'Dziedziniec pałacyku' },
  { src: '/images/cerkiew.jpg', caption: 'Sobór prawosławny', span: 'tall' },
  { src: '/images/park.jpg', caption: 'Stary park', span: 'wide' },
  { src: '/images/park-manor.jpg', caption: 'Dworek w parku' },
  { src: '/images/park-dab.jpg', caption: 'Pomnikowy dąb', span: 'tall' },
  { src: '/images/centrum.jpg', caption: 'Zabudowa centrum' },
  { src: '/images/plac.jpg', caption: 'Plac w centrum miasta' },
  { src: '/images/miasto.jpg', caption: 'Panorama miasteczka', span: 'tall' },
  { src: '/images/ceramika.jpg', caption: 'Poleskie rzemiosło i ceramika' },
  { src: '/images/okolice.jpg', caption: 'Okolice Prużany', span: 'wide' },
  { src: '/images/okolice2.jpg', caption: 'Krajobraz powiatu prużańskiego' },
  { src: '/images/hist-palacyk.jpg', caption: 'Pałacyk na dawnej fotografii' },
  { src: '/images/hist-rynek.jpg', caption: 'Rynek, ok. 1916 r.', span: 'wide' },
  { src: '/images/hist-ulica.jpg', caption: 'Ulica Zamkowa, ok. 1916 r.' },
  { src: '/images/hist-parada.jpg', caption: 'Parada ułanów, 1938 r.' },
]

// Strona „Kontakt” / informacje praktyczne
export const practical = [
  { icon: 'i-pin', label: 'Położenie', value: 'Obwód brzeski, Białoruś (Polesie)' },
  { icon: 'i-compass', label: 'Współrzędne', value: '52°33′ N, 24°28′ E' },
  { icon: 'i-train', label: 'Dojazd', value: '≈ 90 km od Brześcia, ≈ 110 km od Białowieży' },
  { icon: 'i-people', label: 'Mieszkańcy', value: 'około 18 800 (2025)' },
  { icon: 'i-clock', label: 'Strefa czasowa', value: 'UTC+3 (czas miński)' },
  { icon: 'i-globe', label: 'Najlepszy sezon', value: 'maj–wrzesień oraz śnieżna zima' },
]

// Sekcje — używane w nawigacji i na stronie głównej
export const sections = [
  { to: '/historia', icon: 'i-scroll', title: 'Historia', desc: 'Pięć wieków dziejów — od Dobuczyna po dziś.' },
  { to: '/atrakcje', icon: 'i-castle', title: 'Atrakcje', desc: 'Pałacyk, sobór, park i okolice.' },
  { to: '/ciekawostki', icon: 'i-star', title: 'Ciekawostki', desc: 'Królowa Bona, wąż w herbie i więcej.' },
  { to: '/galeria', icon: 'i-camera', title: 'Galeria', desc: 'Miasto dawniej i dziś w obiektywie.' },
]

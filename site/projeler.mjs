// Project content. To add a project, add an entry here and run `node site/build.mjs`.
// An entry with `taslak: true` is a draft: it is left out of the site. Its images wait in site/taslak/images/;
// to publish it, move them to public/images/ and remove the flag.
// Each entry becomes a page at /<slug> and a card on the home page.
export const projeler = [
  {
    slug: 'rebox', ad: 'Rebox', renk: '#4640bd', yazi: '#fff', genis: true,
    ozet: 'Your computer\'s dashboard, on your phone.',
    giris: 'Check processor and memory use, pause the music and run your shortcuts with one tap. On your desk the phone is a second screen. When you are out, it keeps an eye on things.',
    kunye: [['Platforms', 'iOS, Android, web'], ['Computers', 'macOS, Windows, Linux'], ['Built with', 'Go, Swift, Kotlin, .NET']],
    kart: { tur: 'telefon', gorsel: [['rebox-alerts', 'Rebox alert settings'], ['rebox-dashboard', 'Rebox dashboard with music, memory and network use']] },
    kapak: { tur: 'telefon', gorsel: [['rebox-dashboard', 'Rebox dashboard with music, memory and network use'], ['rebox-ai', 'Sessions and quotas of AI coding tools']] },
    bolumler: [
      { baslik: 'On the dashboard', liste: [
        ['System status', 'Processor, graphics card, memory and network use at a glance.'],
        ['Music and shortcuts', 'The current track with its controls, plus shortcuts to apps and commands.'],
        ['AI coding tools', 'Running sessions and the quota that is left.'],
        ['Smart alerts', 'A notification when the computer goes offline, a website stops answering, a 3D print finishes or a disk fills up.']] },
      { baslik: 'Private, even from afar', metin: 'On the same network, the phone connects to the computer directly. Away from it, the connection goes through the cloud and the dashboard is end-to-end encrypted, so the server can\'t read it. There is no router port to open.' },
      { baslik: 'Set up in three steps', adimlar: ['Install the agent on your computer.', 'Sign in with Google or Apple.', 'Scan the QR code on the screen with your phone.'] },
    ],
    galeri: { tur: 'telefon', gorsel: [['rebox-computers', 'Computer list'], ['rebox-alerts', 'Smart alerts'], ['rebox-packs', 'Ready-made dashboard packs']] },
    not: 'The Rebox dashboard is adapted from PhoneBox, an open-source project under the MIT license.',
  },
  {
    slug: 'yoldas', ad: 'Yoldaş', renk: '#101a2b', yazi: '#fff',
    ozet: 'Keeps drivers who travel together on the same map.',
    giris: 'Set up a trip and share its code. Everyone who joins sees the route and each other on one map, talks by voice on the road and stops for breaks together.',
    kunye: [['Platforms', 'iOS, Android'], ['Built with', 'Flutter, Firebase'], ['Voice chat', 'WebRTC, Cloudflare Realtime']],
    kart: { tur: 'harita' }, kapak: { tur: 'harita' },
    bolumler: [
      { baslik: 'On the road', liste: [
        ['Join with a code', 'A trip takes a few steps to set up. Others join with its code or a QR scan.'],
        ['Shared map', 'The route, the planned stops and everyone sharing their location, on one map.'],
        ['Voice chat', 'The group talks in a shared voice room while driving.'],
        ['Communities', 'Communities plan events and group trips.']] },
      { baslik: 'You control your location', metin: 'Your location is shared only if you turn it on, and only people on the same trip can see it.' },
    ],
  },
  {
    slug: 'sea-battle', ad: 'Sea Battle', renk: '#f2aa43', yazi: '#1c1608',
    ozet: 'The pencil-and-paper naval game, on a phone.',
    giris: 'Place your fleet on a 10×10 sea, find your opponent\'s ships and sink them all. Play the computer, a friend or someone online.',
    kunye: [['Platforms', 'iOS, Android'], ['Languages', 'English, Turkish, Spanish, German, French'], ['Price', 'Free, no ads']],
    kart: { tur: 'telefon', gorsel: [['sea-battle-battle', 'Sea Battle, mid-game']] },
    kapak: { tur: 'telefon', gorsel: [['sea-battle-menu', 'Sea Battle main menu'], ['sea-battle-battle', 'Sea Battle, mid-game']] },
    bolumler: [
      { baslik: 'Three ways to play', liste: [
        ['Against the computer', 'Easy, medium or hard. No internet needed.'],
        ['Online', 'Get matched with someone who is waiting, or play a friend with a 6-digit code.'],
        ['Two players, one phone', 'Ships are hidden when the turn changes.']] },
      { baslik: 'Scored out of 100', metin: 'Few shots, good accuracy, speed and surviving ships earn points. Recent matches are kept in the player\'s profile. There is no sign-up.' },
    ],
    galeri: { tur: 'telefon', gorsel: [['sea-battle-fleet', 'Placing the fleet'], ['sea-battle-online', 'Online play'], ['sea-battle-result', 'Match result']] },
  },
  {
    slug: 'beggar-simulator', taslak: true, ad: 'Beggar Simulator', renk: '#d3a66c', yazi: '#2a1d14',
    ozet: 'Thirty days on the street in the dead of winter.',
    giris: 'You have thirty days to get off the street. Read the people walking by, pick the right words, spend the evening\'s money and time well, and find somewhere to sleep.',
    kunye: [['Platforms', 'iOS, Android'], ['Languages', 'English, Turkish, Spanish, Arabic'], ['Built with', 'JavaScript, Canvas, Web Audio']],
    kart: { tur: 'sahne', gorsel: [['beggar-mosque', 'The player sitting in a mosque courtyard']] },
    kapak: { tur: 'sahne', gorsel: [['beggar-market', 'The player sitting at a street market']] },
    bolumler: [
      { baslik: 'A day in the game', adimlar: ['Pick your spot in the morning: a mosque courtyard, a market, an underpass…', 'Read passers-by and avoid the municipal police.', 'Spend your money and time in the evening.', 'Decide what to do about the night\'s events.'] },
      { baslik: 'Whose story', liste: [
        ['Bankrupt grocer', 'A chain store opened. The shop went, then the house.'],
        ['Out-of-work musician', 'The wedding hall closed. All that is left is a bağlama, a long-necked folk lute.'],
        ['Old construction worker', 'Forty years of work, and nobody paid into the pension.']] },
      { baslik: 'Drawn in code', metin: 'The game\'s code and scenes live in a single HTML file. The scenery, music and sound effects are all generated in code, with no libraries and no build step.' },
    ],
    galeri: { tur: 'sahne', gorsel: [['beggar-mosque', 'Mosque courtyard'], ['beggar-underpass', 'Station underpass']] },
  },
  {
    slug: 'app-manager', ad: 'App Manager', renk: '#e8eaee', yazi: '#15171c', genis: true,
    ozet: 'The app factory I built to develop my own apps.',
    giris: 'Work sits on a board as cards. AI sessions running in a sandbox plan, build, test and review each one.',
    kunye: [['Runs on', 'My own computer'], ['Built with', 'Node.js, SQLite, Claude Code'], ['Dependencies', 'No npm packages']],
    kart: { tur: 'pano' }, kapak: { tur: 'pano' },
    bolumler: [
      { baslik: 'The path of a card', adimlar: ['The product owner role clarifies the work.', 'It is built inside a sandbox.', 'It has to pass tests and an independent review.', 'It is merged and pushed.'] },
      { baslik: 'Behind the scenes', liste: [
        ['Parallel work', 'Several apps move forward at once, with one development task per app.'],
        ['Security limits', 'A sandbox, encrypted secrets and command checks.'],
        ['Resource checks', 'Heavy jobs wait when memory or disk space is short.'],
        ['Builds itself', 'App Manager is also an app on its own board.']] },
    ],
  },
];

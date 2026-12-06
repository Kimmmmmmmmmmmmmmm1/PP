const SPRITE_PALETTE: Record<string, string | null> = {
  '.': null,
  K: '#000000',
  R: '#E82018',
  r: '#9E1410',
  L: '#FF6B5B',
  W: '#FFFFFF',
  w: '#B8F0FF',
  S: '#FFC898',
  s: '#DF9A64',
  H: '#482810',
  h: '#8C5229',
  B: '#182038',
  b: '#0C101E',
  T: '#5E92F3',
  Y: '#FFD700',
  y: '#D98A00',
  g: '#FFF5A8',
  O: '#F8A038',
  o: '#C86818',
  u: '#F8D8B0',
  G: '#28B838',
  d: '#107018',
  l: '#88F070',
  M: '#E88028',
  m: '#984808',
  n: '#F8D8B0',
  A: '#A8A399',
  a: '#6D6860',
  e: '#DED9CF',
  P: '#B89B7A',
  p: '#7A6146',
  q: '#DBC4A8',
  E: '#EFECE4',
  v: '#CDC6B8',
  C: '#8CE8F8',
  J: '#1E1E24',
  j: '#3E404A',
  Z: '#4B4C52',
  z: '#323338',
  V: '#6C6E76',
  I: '#151519',
  f: '#D08068',
};

const FIRE_MAP: Record<string, string> = {
  R: 'W',
  L: 'W',
  r: 'w',
  Z: 'W',
  z: 'E',
  V: 'w',
  I: 'R',
  B: 'R',
  b: 'r',
  T: 'L',
};

const M_HEAD = [
  '....KKKKKKKK....',
  '..KKJJjJJJjJKK..',
  '.KJJjJJJJJjJJJK.',
  '.KJJJJJKJJJJJJK.',
  '.KJJJJJSSJJJJJK.',
  '.KJJJJSSSSSJJJK.',
  '..KJJSSKSSKSSK..',
  '..KJJSSKSSKSSK..',
  '..KJJSSSSSSSSK..',
  '...KJSSsffSSK...',
  '....KssssssK....',
];

const SPRITE_DEFS: Record<string, string[]> = {
  player_idle: [...M_HEAD, '...KKVZZZZVKK...', '..KVVZIIIIZVZK..', '..KZZZIIIIZZZK..', '..KzzZVZIZVzzK..', '..KSSKZZZZKSSK..', '...KKKzzzzKKK...', '....KBBBBBBK....', '....KbbKKbbK....', '....KBBKKBBK....', '...KJJK..KJJK...', '...KJJjK.KJJjK..', '...KeeeK.KeeeK..', '...KKKKK.KKKKK..'],
  player_wave1: [...M_HEAD.slice(0, 8), '..KJJSSSSSSSKSSK', '...KJSSsffSSKZZK', '....KssssssKVVZK', '...KKVZZZZZKZZK.', '..KVVZIIIIZKzzK.', '..KZZZIIIIZKKK..', '..KzzZVZIZVK....', '..KSSKZZZZZK....', '...KKKzzzzZK....', '....KBBBBBBK....', '....KbbKKbbK....', '....KBBKKBBK....', '...KJJK..KJJK...', '...KJJjK.KJJjK..', '...KeeeK.KeeeK..', '...KKKKK.KKKKK..'],
  player_wave2: [...M_HEAD.slice(0, 7), '..KJJSSKSSKSKSSK', '..KJJSSSSSSSKZZK', '...KJSSsffSSKZZK', '....KssssssKzzK.', '...KKVZZZZZKKK..', '..KVVZIIIIZK....', '..KZZZIIIIZK....', '..KzzZVZIZVK....', '..KSSKZZZZZK....', '...KKKzzzzZK....', '....KBBBBBBK....', '....KbbKKbbK....', '....KBBKKBBK....', '...KJJK..KJJK...', '...KJJjK.KJJjK..', '...KeeeK.KeeeK..', '...KKKKK.KKKKK..'],
  player_walk1: [...M_HEAD, '...KKVZZZZVKK...', '..KVVZIIIIZVZK..', '.KZZZKIIIIKZZK..', '.KSSKZVZIZVKSSK.', '..KK.KzzzzK.KK..', '....KBBBBBBK....', '...KBBBK.KBBK...', '..KbbBK...KBBK..', '.KJJJK.....KJJK.', '.KJJjK.....KJJjK', '..Keee.....KeeeK', '..KKKK.....KKKKK', '................'],
  player_walk2: [...M_HEAD, '....KVZZZZVK....', '...KVVZIIIZVK...', '...KZZZIIIZZK...', '...KzzVZIZVzK...', '...KSSKZZZKSSK..', '....KKzzzzKK....', '....KBBBBBBK....', '.....KBBBBK.....', '....KbbKKBBK....', '....KJJKJJJK....', '....KJJjKJJjK...', '....KeeeKeeeK...', '....KKKKKKKKK...'],
  player_walk3: [...M_HEAD, '...KKVZZZZVKK...', '..KVVZIIIIZVZK..', '..KZZZIIIIZZZK..', '..KSSZVZIZVKSSK.', '...KKKzzzzKKK...', '....KBBBBBBK....', '...KBBK.KBBBK...', '..KBBK...KbbBK..', '..KJJK....KJJJK.', '.KJJjK....KJJjK.', '.KeeeK....KeeeK.', '.KKKKK.....KKKK.', '................'],
  player_pspeed: [...M_HEAD, '.KKKVZZZZZVKKK..', 'KSSKZZZZZZZKSSK.', '.KKKZZIIIIZZKK..', '....KZVZIZVK....', '....KBBBBBBK....', '...KBBBK.KBBBK..', '..KbbBK...KbbBK.', '.KJJJK.....KJJJK', '.KJJjK.....KJJjK', '.KeeeK.....KeeeK', '..KKKK.....KKKK.', '................', '................'],
  player_skid: [...M_HEAD, '...KKVZZZZVKK...', '..KZZKZZZZKK....', '.KSSKKIIIIKZZK..', '..KK.KZVZIZVK...', '.....KBBBBBBK...', '....KBBBK.KBBK..', '...KbbBK..KBBK..', '..KJJJK...KJJJK.', '..KJJjK...KJJjK.', '..KeeeK...KeeeK.', '..KKKKK...KKKKK.', '................', '................'],
  player_crouch: ['................', '................', '................', '................', '................', '................', ...M_HEAD.slice(0, 9), '..KKKVZZZZVKKK..', '.KSSKZIIIIZVKSSK', '..KKKZVZIZVZKK..', '....KBBBBBBBK...', '...KJJKeeKJJK...', '...KKKK..KKKK...'],
  player_jump: [...M_HEAD.slice(0, 9), '...KJSSsffSSKSSK', '....KssssssKVVZK', '..KKKVZZZZZKZZK.', '.KVVZZIIIIZKzzK.', '.KSSKZIIIIZKKK..', '..KK.KZVZIZVK...', '....KBBBBBBK....', '...KBBBK.KBBBK..', '..KJJJK...KJJjK.', '..KJJjK...KeeeK.', '..KeeeK...KKKKK.', '..KKKK..........', '................', '................', '................'],
  player_fall: [...M_HEAD, '.KKK.KZZZZK.KKK.', 'KSSKVZIIIIZVKSSK', '.KKKZZIIIIZZKKK.', '....KZVZIZVK....', '....KBBBBBBK....', '...KBBBK.KBBK...', '...KbbK...KbbK..', '..KJJJK...KJJK..', '..KJJjK...KJJjK.', '..KeeeK...KeeeK.', '..KKKKK...KKKKK.', '................', '................'],
  player_pound: ['................', '................', ...M_HEAD.slice(0, 10), '...KKVZZZZVKK...', '..KVVZIIIIZVZK..', '..KSSZVZIZVKSSK.', '...KKBBBBBBKK...', '...KJJKBBKJJK...', '..KJJjKKKKjJJK..', '..KeeeK..KeeeK..', '..KKKKK..KKKKK..', '................', '................', '................', '................'],
  player_land: ['................', '................', '................', '................', ...M_HEAD.slice(0, 10), '..KKKVZZZZVKKK..', '.KVVZZIIIIZZVVK.', '.KSSKZVZIZVKSSK.', '..KK.KzzzzK.KK..', '..KBBBKKKKBBBK..', '.KJJJK....KJJJK.', '.KJJjK....KJJjK.', '.KeeeK....KeeeK.', '.KKKKK....KKKKK.', '................'],
  goomba_0: ['.....KKKKKK.....', '...KKnnMMMMKK...', '..KnnMMMMMMMMK..', '.KnMMMMMMMMMMmK.', '.KMMKKMMMMKKMMK.', 'KMMMKWKMMKWKMMmK', 'KMMMKWKMMKWKMMmK', 'KMMMKWKKKKWKMMmK', 'KmmmmMMMMMMMMmmK', '.KKKKSSSSSSKKKK.', '....KSSSSSSK....', '...KSSssssSSK...', '..KHHKKKKKKHHK..', '.KHHHK....KHHhK.', '.KHHHK.....KKKK.', '..KKKK..........'],
  goomba_1: ['.....KKKKKK.....', '...KKnnMMMMKK...', '..KnnMMMMMMMMK..', '.KnMMMMMMMMMMmK.', '.KMMKKMMMMKKMMK.', 'KMMMKWKMMKWKMMmK', 'KMMMKWKMMKWKMMmK', 'KMMMKWKKKKWKMMmK', 'KmmmmMMMMMMMMmmK', '.KKKKSSSSSSKKKK.', '....KSSSSSSK....', '...KSSssssSSK...', '..KHHKKKKKKHHK..', '..KHHhK..KHHHK..', '...KKKK..KHHHK..', '..........KKKK..'],
  goomba_flat: ['................', '................', '................', '................', '................', '................', '................', '................', '..KKKKKKKKKKKK..', '.KnMMMMMMMMMMmK.', 'KMMKKWKKKKWKKMmK', 'KmmmmMMMMMMmmmmK', '.KKKSSSSSSSSKKK.', '.KHHKKKKKKKKHHK.', '..KKKKKKKKKKKK..', '................'],
  koopa_0: ['........KKKK....', '.......KYYYYK...', '......KYKWKYYK..', '......KYKWKYYYK.', '......KYYYYYYYK.', '...KKKKKYYYYKK..', '..KlGGGdKYYK....', '.KlGGGGGdKYK....', '.KGGdGGGdKYYK...', 'KlGGGGGGGdKYYK..', 'KGGdGGGGdKYYYK..', 'KGGGGGGGdKYYYK..', 'KdddddddKKYYK...', '.KKKKKKKKYYK....', '..KWWWWWKKK.....', '...KYYKKYYK.....', '..KYYK..KYYK....', '.KHHHK...KHHK...', '.KHHhK...KHHhK..', '..KKKK....KKKK..'],
  koopa_1: ['........KKKK....', '.......KYYYYK...', '......KYKWKYYK..', '......KYKWKYYYK.', '......KYYYYYYYK.', '...KKKKKYYYYKK..', '..KlGGGdKYYK....', '.KlGGGGGdKYK....', '.KGGdGGGdKYYK...', 'KlGGGGGGGdKYYK..', 'KGGdGGGGdKYYYK..', 'KGGGGGGGdKYYYK..', 'KdddddddKKYYK...', '.KKKKKKKKYYK....', '..KWWWWWKKK.....', '....KYYKYYK.....', '...KYYK.KYYK....', '...KHHK..KHHHK..', '...KHHhK.KHHhK..', '....KKKK..KKKK..'],
  koopa_shell: ['................', '................', '................', '................', '....KKKKKKKK....', '..KKlGGGGGGdKK..', '.KlGGGdGGdGGGGK.', 'KlGGGGGGGGGGGGdK', 'KGGdGGGGGGGGdGdK', 'KGGGGGGGGGGGGGdK', 'KddddGGGGGGddddK', 'KKKKKKKKKKKKKKKK', '.KWWWWWWWWWWWWK.', '..KKKKKKKKKKKK..', '................', '................'],
  koopa_shell_spin: ['................', '................', '................', '................', '....KKKKKKKK....', '..KKGGGllGGdKK..', '.KGGdGGGGllGGGK.', 'KGGGGGGGdGGGGGdK', 'KGdGGGGGGGGGGGdK', 'KGGGGdGGGGdGGGdK', 'KddGGGGGGGGddddK', 'KKKKKKKKKKKKKKKK', '.KWWWWWWWWWWWWK.', '..KKKKKKKKKKKK..', '................', '................'],
  koopa_naked_0: [
    '.......KKKK.....',
    '......KYYYYK....',
    '.....KYWWKYYK...',
    '.....KYWKKYYYK..',
    '.....KYYYYYYYK..',
    '....KKKYYYYKK...',
    '..KK..KYYK..KK..',
    '.KYYKKYYYYKKYYK.',
    '..KKKWWWWWWKKK..',
    '....KWWWWWWK....',
    '....KWWYYWWK....',
    '....KWWWWWWK....',
    '....KYYYYYYK....',
    '...KKYYYYYYKK...',
    '..KYYK....KYYK..',
    '.KHHHK....KHHHK.',
    '.KHHhK....KHHhK.',
    '..KKKK....KKKK..',
    '................',
    '................',
  ],
  koopa_naked_1: [
    '.......KKKK.....',
    '......KYYYYK....',
    '.....KYWWKYYK...',
    '.....KYWKKYYYK..',
    '.....KYYYYYYYK..',
    '....KKKYYYYKK...',
    '......KYYK......',
    '....KKYYYYKK....',
    '...KWWWWWWWWK...',
    '..KYYKWWWWKYYK..',
    '..KK.KWWWWK.KK..',
    '.....KWWWWK.....',
    '....KYYYYYYK....',
    '....KYYKKYYK....',
    '...KYYK..KYYK...',
    '...KHHK..KHHK...',
    '...KHHhKKHHhK...',
    '...KKKKKKKKKK...',
    '................',
    '................',
  ],
  piranha_0: [
    '....KKKKKKKK....',
    '..KKRRRRRRRRKK..',
    '.KRWWKWWWWKWWKK.',
    'KRRRRKKKKKKRRRWK',
    'KRRKW......WKRRK',
    'KRWW........WWRK',
    'KRRRWWKKKKWWRRRK',
    '.KRRRRWWWWWRRRK.',
    '..KKRRRRRRRRKK..',
    '....KKKKGKKK....',
    '..KKllKKGKKllKK.',
    '.KllGGKGGGKGGllK',
    '.KGGGGKGGGKGGGGK',
    '..KdddKGGGKdddK.',
    '...KKKKGGGKKKK..',
    '......KGGGK.....',
    '......KGGGK.....',
    '......KKKKK.....',
  ],
  piranha_1: [
    '....KKKKKKKK....',
    '..KKRRRRRRRRKK..',
    '.KRWWWRRRRWWWRK.',
    'KRRRRRRRRRRRRRRK',
    'KRRWWWRRRRWWWRRK',
    'KRRRRRKKKKRRRRRK',
    'KRRRRWWWWWRRRRRK',
    '.KRRRRRRRRRRRRK.',
    '..KKRRRRRRRRKK..',
    '....KKKKGKKK....',
    '..KKllKKGKKllKK.',
    '.KllGGKGGGKGGllK',
    '.KGGGGKGGGKGGGGK',
    '..KdddKGGGKdddK.',
    '...KKKKGGGKKKK..',
    '......KGGGK.....',
    '......KGGGK.....',
    '......KKKKK.....',
  ],
  item_mushroom: ['.....KKKKKK.....', '...KKRRRRRRKK...', '..KRRWWWRRWWWK..', '.KRRWWWWWRWWWWK.', '.KRWWWWWRRWWWWK.', 'KRRRWWWRRRRRRRrK', 'KRRRRRRRRWWWRRrK', 'KRRWWRRRWWWWWRrK', 'KrrWWRRRWWWWWrrK', '.KKKKKKKKKKKKKK.', '...KSSKSSKSSK...', '...KSSKSSKSSK...', '...KSSSSSSSSK...', '...KssSSSSssK...', '....KKKKKKKK....', '................'],
  item_flower_0: ['....KKKKKKKK....', '..KKRRRRRRRRKK..', '.KRRYYYYYYYYRRK.', 'KRYWWKKKKKKWWYRK', 'KRYWKWWKKWWKWYRK', 'KRYWKWWKKWWKWYRK', '.KRRYYYYYYYYRRK.', '..KKRRRRRRRRKK..', '....KKKKGKKK....', '..KKllKKGKKllKK.', '.KllGGKGGGKGGllK', '.KGGGGKGGGKGGGGK', '..KdddKGGGKdddK.', '...KKKKGGGKKKK..', '......KGGGK.....', '......KKKKK.....'],
  item_flower_1: ['....KKKKKKKK....', '..KKYYYYYYYYKK..', '.KYYRRRRRRRRYYK.', 'KYRWWKKKKKKWWRYK', 'KYRWKWWKKWWKWRYK', 'KYRWKWWKKWWKWRYK', '.KYYRRRRRRRRYYK.', '..KKYYYYYYYYKK..', '....KKKKGKKK....', '..KKllKKGKKllKK.', '.KllGGKGGGKGGllK', '.KGGGGKGGGKGGGGK', '..KdddKGGGKdddK.', '...KKKKGGGKKKK..', '......KGGGK.....', '......KKKKK.....'],
  item_star_0: ['.......KK.......', '......KggK......', '......KgYK......', '.....KgYYYK.....', 'KKKKKgYYYYgKKKKK', 'KggggYYYYYYyyyyK', '.KggYYKYYKYYyyK.', '..KgYYKYYKYYyK..', '...KYYKYYKYYK...', '...KYYYYYYYYK...', '..KYYYYYYYYYYK..', '..KYYyKKKKyYYK..', '.KYYyK....KyYYK.', '.KyyK......KyyK.', '.KKK........KKK.', '................'],
  item_star_1: ['.......KK.......', '......KWWK......', '......KWgK......', '.....KWgggK.....', 'KKKKKWggggWKKKKK', 'KWWWWggggggYYYYK', '.KWWggKggKggYYK.', '..KWggKggKggYK..', '...KggKggKggK...', '...KggggggggK...', '..KggggggggggK..', '..KggYKKKKYggK..', '.KggYK....KYggK.', '.KYYK......KYYK.', '.KKK........KKK.', '................'],
  fireball: ['..KKKK..', '.KRRRRK.', 'KRYYYYRK', 'KRYWWYRK', 'KRYWWYRK', 'KRYYYYRK', '.KrrrrK.', '..KKKK..'],
  qblock_0: [
    'KKKKKKKKKKKKKKKK',
    'KuuuuuuuuuuuuuuK',
    'KuKOOOOOOOOOOKuK',
    'KuOOOOKKKKOOOOoK',
    'KuOOOKuuuuKOOOoK',
    'KuOOKuKOOOKuKOoK',
    'KuOOKuKOOOKuKOoK',
    'KuOOOKKOOOKuKOoK',
    'KuOOOOOOOKuKOOoK',
    'KuOOOOOOOKuKOOoK',
    'KuOOOOOOOOKOOOoK',
    'KuOOOOOOKuKOOOoK',
    'KuOOOOOOOKOOOOoK',
    'KuKOOOOOOOOOOKoK',
    'KooooooooooooooK',
    'KKKKKKKKKKKKKKKK',
  ],
  qblock_1: [
    'KKKKKKKKKKKKKKKK',
    'KWWWWWWWWWWWWWWK',
    'KWKuuuuuuuuuuKWK',
    'KWuuuuKKKKuuuuoK',
    'KWuuuKWWWWKuuuoK',
    'KWuuKWKuuKWKuuoK',
    'KWuuKWKuuKWKuuoK',
    'KWuuuKKuuKWKuuoK',
    'KWuuuuuuuKWKuuoK',
    'KWuuuuuuuKWKuuoK',
    'KWuuuuuuuuKuuuoK',
    'KWuuuuuuKWKuuuoK',
    'KWuuuuuuuKuuuuoK',
    'KWKuuuuuuuuuuKoK',
    'KOOOOOOOOOOOOOOK',
    'KKKKKKKKKKKKKKKK',
  ],
  qblock_2: [
    'KKKKKKKKKKKKKKKK',
    'KOOOOOOOOOOOOOOK',
    'KOKooooooooooKOK',
    'KOooooKKKKoooooK',
    'KOoooKOOOOKooooK',
    'KOooKOKooKOKoooK',
    'KOooKOKooKOKoooK',
    'KOoooKKooKOKoooK',
    'KOoooooooKOKoooK',
    'KOoooooooKOKoooK',
    'KOooooooooKooooK',
    'KOooooooKOKooooK',
    'KOoooooooKoooooK',
    'KOKooooooooooKoK',
    'KmmmmmmmmmmmmmmK',
    'KKKKKKKKKKKKKKKK',
  ],
  qblock_used: [
    'KKKKKKKKKKKKKKKK',
    'KqqqqqqqqqqqqqpK',
    'KqKPPPPPPPPPPKpK',
    'KqPPPPPPPPPPPPpK',
    'KqPPPPPPPPPPPPpK',
    'KqPPPPPPPPPPPPpK',
    'KqPPPPPPPPPPPPpK',
    'KqPPPPPPPPPPPPpK',
    'KqPPPPPPPPPPPPpK',
    'KqPPPPPPPPPPPPpK',
    'KqPPPPPPPPPPPPpK',
    'KqPPPPPPPPPPPPpK',
    'KqPPPPPPPPPPPPpK',
    'KqKPPPPPPPPPPKpK',
    'KppppppppppppppK',
    'KKKKKKKKKKKKKKKK',
  ],
  pipe_top: ['KKKKKKKKKKKKKKKK', 'KllllGGGGGddddGK', 'KlWWlGGGGdddddGK', 'KlWWlGGGGdddddGK', 'KlWWlGGGGdddddGK', 'KlWWlGGGGdddddGK', 'KlWWlGGGGdddddGK', 'KdddddddddddddGK', 'KKKKKKKKKKKKKKKK', '.KlllGGGGddddGK.', '.KlWlGGGGddddGK.', '.KlWlGGGGddddGK.', '.KlWlGGGGddddGK.', '.KlWlGGGGddddGK.', '.KlWlGGGGddddGK.', '.KlWlGGGGddddGK.'],
  pipe_body: Array.from({ length: 16 }, () => '.KlWlGGGGddddGK.'),
  brick: [
    'KKKKKKKKKKKKKKKK',
    'KuuuuuuuuuuuuuuK',
    'KuKOOOOOOOOOOKoK',
    'KuOOOOOOOOOOOOoK',
    'KuOOOOOOOOOOOOoK',
    'KuOOOOOOOOOOOOoK',
    'KuOOOOOOOOOOOOoK',
    'KuOOOOOOOOOOOOoK',
    'KuOOOOOOOOOOOOoK',
    'KuOOOOOOOOOOOOoK',
    'KuOOOOOOOOOOOOoK',
    'KuOOOOOOOOOOOOoK',
    'KuOOOOOOOOOOOOoK',
    'KuKOOOOOOOOOOKoK',
    'KooooooooooooooK',
    'KKKKKKKKKKKKKKKK',
  ],
  stone: ['KKKKKKKKKKKKKKKK', 'KeeeeeeeeeeeeeaK', 'KeKAAAAAAAAAAKaK', 'KeAAAAAAAAAAAAaK', 'KeAAeeeeeeeeAAaK', 'KeAAeAAAAAAaAAaK', 'KeAAeAAAAAAaAAaK', 'KeAAeAAAAAAaAAaK', 'KeAAeAAAAAAaAAaK', 'KeAAeAAAAAAaAAaK', 'KeAAeAAAAAAaAAaK', 'KeAAaaaaaaaaAAaK', 'KeAAAAAAAAAAAAaK', 'KeKAAAAAAAAAAKaK', 'KaaaaaaaaaaaaaaK', 'KKKKKKKKKKKKKKKK'],
  ground_top: [
    'KKKKKKKKKKKKKKKK',
    'uuuuuuuuuuuuuuuu',
    'uuuuuuuuuuuuuuuu',
    'KKKKKKKKKKKKKKKK',
    'KMMKKMMKKMMKKMMK',
    'MMKKMMKKMMKKMMKK',
    'MKKMMKKMMKKMMKKM',
    'KKMMKKMMKKMMKKMM',
    'KMMKKMMKKMMKKMMK',
    'MMKKMMKKMMKKMMKK',
    'MKKMMKKMMKKMMKKM',
    'KKMMKKMMKKMMKKMM',
    'KMMKKMMKKMMKKMMK',
    'MMKKMMKKMMKKMMKK',
    'MKKMMKKMMKKMMKKM',
    'KKMMKKMMKKMMKKMM',
  ],
  ground_dirt: [
    'KMMKKMMKKMMKKMMK',
    'MMKKMMKKMMKKMMKK',
    'MKKMMKKMMKKMMKKM',
    'KKMMKKMMKKMMKKMM',
    'KMMKKMMKKMMKKMMK',
    'MMKKMMKKMMKKMMKK',
    'MKKMMKKMMKKMMKKM',
    'KKMMKKMMKKMMKKMM',
    'KMMKKMMKKMMKKMMK',
    'MMKKMMKKMMKKMMKK',
    'MKKMMKKMMKKMMKKM',
    'KKMMKKMMKKMMKKMM',
    'KMMKKMMKKMMKKMMK',
    'MMKKMMKKMMKKMMKK',
    'MKKMMKKMMKKMMKKM',
    'KKMMKKMMKKMMKKMM',
  ],
  cliff_top: [
    'KKKKKKKKKKKKKKKK',
    'llllllllllllllll',
    'lGGGGGGGGGGGGGGd',
    'KKKKKKKKKKKKKKKK',
    'KooKKooKKooKKooK',
    'ooKKooKKooKKooKK',
    'oKKooKKooKKooKKo',
    'KKooKKooKKooKKoo',
    'KooKKooKKooKKooK',
    'ooKKooKKooKKooKK',
    'oKKooKKooKKooKKo',
    'KKooKKooKKooKKoo',
    'KooKKooKKooKKooK',
    'ooKKooKKooKKooKK',
    'oKKooKKooKKooKKo',
    'KKooKKooKKooKKoo',
  ],
  cliff_dirt: [
    'KooKKooKKooKKooK',
    'ooKKooKKooKKooKK',
    'oKKooKKooKKooKKo',
    'KKooKKooKKooKKoo',
    'KooKKooKKooKKooK',
    'ooKKooKKooKKooKK',
    'oKKooKKooKKooKKo',
    'KKooKKooKKooKKoo',
    'KooKKooKKooKKooK',
    'ooKKooKKooKKooKK',
    'oKKooKKooKKooKKo',
    'KKooKKooKKooKKoo',
    'KooKKooKKooKKooK',
    'ooKKooKKooKKooKK',
    'oKKooKKooKKooKKo',
    'KKooKKooKKooKKoo',
  ],
  coin_0: ['...KKKKKK...', '..KggYYYYK..', '.KgYYYYYYyK.', '.KgYYggYYyK.', 'KgYYgKYgYYyK', 'KgYYgKYgYYyK', 'KgYYgKYgYYyK', 'KgYYgKYgYYyK', 'KgYYgKYgYYyK', 'KgYYgKYgYYyK', '.KgYYyyYYyK.', '.KYYYYYYyyK.', '..KyyyyyyK..', '...KKKKKK...'],
  coin_1: ['....KKKK....', '...KgYYyK...', '..KgYYYYyK..', '..KgYgYYyK..', '..KgYgYYyK..', '..KgYgYYyK..', '..KgYgYYyK..', '..KgYgYYyK..', '..KgYgYYyK..', '..KgYgYYyK..', '..KgYyyYyK..', '..KYYYYyyK..', '...KyyyyK...', '....KKKK....'],
  coin_2: ['.....KK.....', '....KgYK....', '....KgYK....', '....KgYK....', '....KgYK....', '....KgYK....', '....KgYK....', '....KgYK....', '....KgYK....', '....KgYK....', '....KYyK....', '....KYyK....', '....KyyK....', '.....KK.....'],
  coin_3: ['....KKKK....', '...KYYgyK...', '..KYYYYgyK..', '..KYYgYgyK..', '..KYYgYgyK..', '..KYYgYgyK..', '..KYYgYgyK..', '..KYYgYgyK..', '..KYYgYgyK..', '..KYYgYgyK..', '..KYYyygyK..', '..KYYYYyyK..', '...KyyyyK...', '....KKKK....'],
  cloud: [
    '........KKKKKK..........',
    '......KKWWWWWWKK........',
    '....KKWWWWWWWWWWKK......',
    '...KWWWWWWWWWWWWWWKK....',
    '..KWWWWWKWWWWKWWWWWWKK..',
    '.KWWWWWWKWWWWKWWWWWWWWK.',
    'KWWWWWWWWWWWWWWWWWWWWWWK',
    'KWWWWWWWWWWWWWWWWWWWWWCK',
    'KCWWWWWWWWWWWWWWWWWWWWCK',
    '.KCCWWWWWWWWWWWWWWWWCCK.',
    '..KKCCCCCCCCCCCCCCCCKK..',
    '....KKKKKKKKKKKKKKKK....',
  ],
  bush: [
    '.....KKKK..KKKK.....',
    '...KKlGGdKKlGGdKK...',
    '..KlGGllGKKGllGGdK..',
    '.KlGllGGGKKGGGllGdK.',
    '.KGGGGGGdKKdGGGGGGK.',
    'KGGllGGGddddGGGllGGK',
    'KGGGGGGGGGGGGGGGGGGK',
    'KddddddddddddddddddK',
    'KKKKKKKKKKKKKKKKKKKK',
  ],
  flag_orb: ['..KKKK..', '.KggYYK.', 'KgYYYYyK', 'KgYYYYyK', 'KYYYYyyK', 'KYYYYyyK', '.KyyyyK.', '..KKKK..'],
  flag: ['KKK...............', 'KLLKKK............', 'KLRRRRKKK.........', 'KLRRWWRRRKKK......', 'KLRRWWRRRRRRKKK...', 'KLRRRRRRRRRRRRRKK.', 'KLRRRRRRRRRRKKK...', 'KrrrrrrrKKKK......', 'KrrrKKKK..........', 'KKKK..............'],
  castle: ['KKKK..KKKK..KKKK..KKKK..KKKK', 'KEEK..KEEK..KEEK..KEEK..KEEK', 'KEvK..KEvK..KEvK..KEvK..KEvK', 'KEEK..KEEK..KEEK..KEEK..KEEK', 'KKKKKKKEEK..KEEK..KEEK..KKKK', 'KEEEEEEKKKEEEEEEKKKEEEEEEKK.', 'KEEEEEEEEEEEEEEEEEEEEEEEEEvK', 'KEvEEEvEEEvEEEvEEEvEEEvEEEvK', 'KvvvvvvvvvvvvvvvvvvvvvvvvvvK', 'KEEEEEEKOOOOOOOOOOOOKEEEEEvK', 'KEEEEEEKuuuuuuuuuuuuKvEEEEvK', 'KEEEEEEKOOOOOOOOOOOOKEEEEEvK', 'KEEEEEEKooooooooooooKEEEEEvK', 'KEEEEEEKKKKKKKKKKKKKKEEEEEvK', 'KEvEEEvEEEvEEEvEEEvEEEvEEEvK', 'KEEEEEEEEEEEEEEEEEEEEEEEEEvK', 'KvvvvvvvvvvKKKKKKvvvvvvvvvvK', 'KEEEEEEKKKBBBBBBBBKKKEEEEEvK', 'KEEEEEvKBBBBBBBBBBBBKvvEEEvK', 'KEEEEEvKBBbBBBBBBbBBKvvEEEvK', 'KEvEEEvKBBBBBBBBBBBBKvvEEEvK', 'KEEEEEvKBBbBBBBBBbBBKvvEEEvK', 'KEEEEEvKBBBBBBBBBBBBKvvEEEvK', 'KvvvvvvKBBbBBBBBBbBBKvvvvvvK', 'KEEEEEvKBBBBBBBBBBBBKvvEEEvK', 'KEEEEEvKBBbBBBBBBbBBKvvEEEvK', 'KEEEEEvKBBBBBBBBBBBBKvvEEEvK', 'KKKKKKKKKKKKKKKKKKKKKKKKKKKK'],
};

interface SpriteRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

let spriteAtlas: HTMLCanvasElement | null = null;
const SPRITES: Record<string, SpriteRect> = {};
let baked = false;

export function bakeSpriteSheet(): void {
  if (baked) return;
  baked = true;
  spriteAtlas = document.createElement('canvas');

  const PIXEL_SCALE = 4;
  const pad = 8;
  const atlasW = 2048;
  let cx = pad;
  let cy = pad;
  let rowMaxH = 0;

  const allDefs: Record<string, string[]> = { ...SPRITE_DEFS };
  for (const [name, rows] of Object.entries(SPRITE_DEFS)) {
    if (name.startsWith('player_')) {
      allDefs['fire_' + name.slice(7)] = rows.map((line) =>
        line
          .split('')
          .map((ch) => FIRE_MAP[ch] || ch)
          .join('')
      );
    }
  }

  for (const [name, rows] of Object.entries(allDefs)) {
    const h = rows.length * PIXEL_SCALE;
    const w = rows[0].length * PIXEL_SCALE;
    if (cx + w + pad > atlasW) {
      cx = pad;
      cy += rowMaxH + pad;
      rowMaxH = 0;
    }
    SPRITES[name] = { x: cx, y: cy, w, h };
    cx += w + pad;
    if (h > rowMaxH) rowMaxH = h;
  }

  spriteAtlas.width = atlasW;
  spriteAtlas.height = cy + rowMaxH + pad;
  const actx = spriteAtlas.getContext('2d');
  if (!actx) return;
  actx.imageSmoothingEnabled = false;

  for (const [name, rows] of Object.entries(allDefs)) {
    const rect = SPRITES[name];
    for (let ry = 0; ry < rows.length; ry++) {
      const line = rows[ry];
      for (let rx = 0; rx < line.length; rx++) {
        const col = SPRITE_PALETTE[line[rx]];
        if (!col) continue;
        actx.fillStyle = col;
        actx.fillRect(rect.x + rx * PIXEL_SCALE, rect.y + ry * PIXEL_SCALE, PIXEL_SCALE, PIXEL_SCALE);
      }
    }
  }
}

export function drawSprite(
  ctx: CanvasRenderingContext2D,
  name: string,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
  flipX = false
): void {
  const s = SPRITES[name];
  if (!s || !spriteAtlas) return;
  if (flipX) {
    ctx.save();
    ctx.translate(dx + dw, dy);
    ctx.scale(-1, 1);
    ctx.drawImage(spriteAtlas, s.x, s.y, s.w, s.h, 0, 0, dw, dh);
    ctx.restore();
  } else {
    ctx.drawImage(spriteAtlas, s.x, s.y, s.w, s.h, dx, dy, dw, dh);
  }
}

export function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

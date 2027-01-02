(function (global) {
    'use strict';

    var teamAliases = {
        'man city': 'mancity', 'manchester city': 'mancity', 'mancity': 'mancity',
        'man united': 'manunited', 'man utd': 'manunited', 'manchester united': 'manunited', 'manunited': 'manunited',
        'paris saint germain': 'psg', 'paris saint-germain': 'psg', 'parissaintgermain': 'psg', 'paris sg': 'psg', 'psg': 'psg',
        'chelsea': 'chelsea', 'liverpool': 'liverpool', 'arsenal': 'arsenal',
        'tottenham': 'tottenham', 'tottenham hotspur': 'tottenham', 'spurs': 'tottenham',
        'newcastle': 'newcastle', 'newcastle united': 'newcastle',
        'barcelona': 'barcelona', 'barca': 'barcelona', 'fc barcelona': 'barcelona',
        'real madrid': 'realmadrid', 'realmadrid': 'realmadrid',
        'atletico': 'atletico', 'atletico madrid': 'atletico', 'atlético madrid': 'atletico', 'atletico de madrid': 'atletico',
        'bayern': 'bayern', 'bayern munich': 'bayern', 'fc bayern': 'bayern', 'bayern munchen': 'bayern', 'bayern münchen': 'bayern',
        'paderborn': 'paderborn', 'sc paderborn 07': 'paderborn', 'sc paderborn': 'paderborn', 'paderborn 07': 'paderborn',
        'dortmund': 'dortmund', 'borussia dortmund': 'dortmund',
        'bayer leverkusen': 'leverkusen', 'leverkusen': 'leverkusen',
        'vfb stuttgart': 'stuttgart', 'stuttgart': 'stuttgart',
        'ac milan': 'milan', 'milan': 'milan',
        'inter': 'inter', 'inter milan': 'inter', 'internazionale': 'inter',
        'juventus': 'juventus', 'roma': 'roma', 'as roma': 'roma', 'napoli': 'napoli',
        'leeds': 'leeds', 'leeds united': 'leeds',
        'bournemouth': 'bournemouth', 'afc bournemouth': 'bournemouth',
        'brighton': 'brighton', 'brighton hove albion': 'brighton', 'brighton and hove albion': 'brighton',
        'nottingham forest': 'nottingham', 'nottingham': 'nottingham', 'forest': 'nottingham',
        'sunderland': 'sunderland',
        'ipswich town': 'ipswich', 'ipswich': 'ipswich',
        'aston villa': 'astonvilla', 'villa': 'astonvilla',
        'wolves': 'wolves', 'wolverhampton': 'wolves', 'wolverhampton wanderers': 'wolves',
        'west ham': 'westham', 'west ham united': 'westham',
        'sheffield united': 'sheffutd', 'sheffield utd': 'sheffutd', 'sheffield': 'sheffutd',
        'al nassr': 'alnassr', 'al nassr fc': 'alnassr', 'alnassr': 'alnassr',
        'al qadsiah': 'alqadsiah', 'alqadsiah': 'alqadsiah', 'al qadisiyah': 'alqadsiah',
        'galatasaray': 'galatasaray',
        'caykur rizespor': 'rizespor', 'rizespor': 'rizespor', 'çaykur rizespor': 'rizespor',
        'sporting cp': 'sportingcp', 'sporting lisbon': 'sportingcp', 'sporting': 'sportingcp',
        'maritimo': 'maritimo', 'cs maritimo': 'maritimo',
        'alaves': 'alaves', 'deportivo alaves': 'alaves',
        'espanyol': 'espanyol', 'rcd espanyol': 'espanyol',
        'canelo': 'canelo', 'canelo alvarez': 'canelo',
        'mbilli': 'mbilli', 'christian mbilli': 'mbilli',
        'pakistan': 'pak', 'pak': 'pak',
        'sri lanka': 'sl', 'sl': 'sl',
        'f1 qatar gp': 'qatargrandprix', 'qatar airways qatar grand prix': 'qatargrandprix', 'qatar grand prix': 'qatargrandprix',
        'abu dhabi grand prix': 'abudhabigp', 'abu dhabi gp': 'abudhabigp', 'abu dhabi': 'abudhabigp'
    };

    // Fallback map from Trendy/internal slugs -> working TimStreams shoewiki URLs (overlaid dynamically from tim-streams.com/api/channels)
    var STATIC_CHANNEL_FALLBACKS = {
        'daznf1-es':                'https://prodigyliquise.ddns.net/5rvazszz-6983',
        'skysportsf1-uk':           'https://prodigyliquise.ddns.net/f596f98r-6977',
        'skysportsf1':              'https://prodigyliquise.ddns.net/f596f98r-6977',
        'skyf1':                    'https://prodigyliquise.ddns.net/f596f98r-6977',
        'skysportsf1uhd-uk':        'https://prodigyliquise.ddns.net/c89vxrvc-5087',
        'skysportf1-it':            'https://prodigyliquise.ddns.net/t5mpn192-6504',
        'skysportf1-de':            'https://prodigyliquise.ddns.net/78hy66n6-8198',
        'tntsports1-uk':            'https://prodigyliquise.ddns.net/e0lyrkhr-1002',
        'tntsports2-uk':            'https://prodigyliquise.ddns.net/it7aytqh-1540',
        'tntsports3-uk':            'https://prodigyliquise.ddns.net/bjarzxf9-1713',
        'tntsports4-uk':            'https://prodigyliquise.ddns.net/3u2rfhmp-8468',
        'tntsportsultimate-uk':     'https://prodigyliquise.ddns.net/d9db4gnt-4039',
        'tnt-usa':                  'https://prodigyliquise.ddns.net/2szx41ik-7079',
        '9shjacii':                 'https://prodigyliquise.ddns.net/9shjacii-7101',
        'beinsports-usa':           'https://prodigyliquise.ddns.net/9shjacii-7101',
        'beinsports1-sa':           'https://prodigyliquise.ddns.net/gh9m7u89-8471',
        'beinsports2-sa':           'https://prodigyliquise.ddns.net/klk0j7p2-3347',
        'beinsports3-sa':           'https://prodigyliquise.ddns.net/ketbclv0-4795',
        'beinsports4-sa':           'https://prodigyliquise.ddns.net/pxx4l615-6526',
        'beinsports1-fr':           'https://prodigyliquise.ddns.net/gbw09ann-983',
        'beinsports2-fr':           'https://prodigyliquise.ddns.net/ahl77cgo-3597',
        'beinsports3-fr':           'https://prodigyliquise.ddns.net/fcxpeb2i-9275',
        'skysportsmainevent-uk':    'https://prodigyliquise.ddns.net/n58ajgfx-472',
        'skysportspremierleague-uk':'https://prodigyliquise.ddns.net/kzd3hrqz-4314',
        'skysportsfootball-uk':     'https://prodigyliquise.ddns.net/a80q8j3i-2187',
        'skysportscricket-uk':      'https://prodigyliquise.ddns.net/qfx4038p-95',
        'skysportsaction-uk':       'https://prodigyliquise.ddns.net/3ym6q5iy-878',
        'skysportsgolf-uk':         'https://prodigyliquise.ddns.net/0bydvmgs-4755',
        'skysportstennis-uk':       'https://prodigyliquise.ddns.net/kkbb5x8i-1991',
        'skysportsplus-uk':         'https://prodigyliquise.ddns.net/jwrj2d6p-8874',
        'skysportsmix-uk':          'https://prodigyliquise.ddns.net/kt8jus5e-7693',
        'skysportsnews-uk':         'https://prodigyliquise.ddns.net/sawtuw4t-1803',
        'skysportsracing-uk':       'https://prodigyliquise.ddns.net/2jlx4p7r-552',
        'skysport1-nz':             'https://prodigyliquise.ddns.net/8num3afh-8204',
        'skysport2-nz':             'https://prodigyliquise.ddns.net/sl9un97j-4474',
        'skysport3-nz':             'https://prodigyliquise.ddns.net/ldfbs8gf-7885',
        'skysport4-nz':             'https://prodigyliquise.ddns.net/h0ryosf9-1736',
        'skysport5-nz':             'https://prodigyliquise.ddns.net/32f9u4no-5828',
        'skysport6-nz':             'https://prodigyliquise.ddns.net/wghuk9nx-1967',
        'skysport7-nz':             'https://prodigyliquise.ddns.net/dohvga1l-2284',
        'skysport8-nz':             'https://prodigyliquise.ddns.net/asxdfczr-9050',
        'asxdfczr':                 'https://prodigyliquise.ddns.net/asxdfczr-9050',
        'skysport9-nz':             'https://prodigyliquise.ddns.net/kb1ngcei-9972',
        'espn-usa':                 'https://prodigyliquise.ddns.net/o9bl8cai-7223',
        'espn2-usa':                'https://prodigyliquise.ddns.net/33jhpzfr-936',
        'espnews-usa':              'https://prodigyliquise.ddns.net/mftslez4-3364',
        'espnu-usa':                'https://prodigyliquise.ddns.net/u2zt5c5h-1214',
        'u2zt5c5h':                 'https://prodigyliquise.ddns.net/u2zt5c5h-1214',
        'espndeportes-usa':         'https://prodigyliquise.ddns.net/6trsant7-1421',
        'fox-sports-1':             'https://prodigyliquise.ddns.net/f4ijr4sl-187',
        'fox-sports-2':             'https://prodigyliquise.ddns.net/p5562bwm-3285',
        'foxdeportes-usa':          'https://prodigyliquise.ddns.net/8p0wjr6t-3317',
        'fox-sports-501':           'https://prodigyliquise.ddns.net/imifneoj-1417',
        'fox-sports-502':           'https://prodigyliquise.ddns.net/caxq9d5g-1854',
        'fox-sports-503':           'https://prodigyliquise.ddns.net/t1ilns5i-746',
        'fox-sports-504':           'https://prodigyliquise.ddns.net/m5ys2t2z-7410',
        'fox-sports-505':           'https://prodigyliquise.ddns.net/p0jkpm12-1140',
        'fox-sports-506':           'https://prodigyliquise.ddns.net/9hg9rzzh-2937',
        'fox-sports-507':           'https://prodigyliquise.ddns.net/s1npqmod-9335',
        'dazn1-usa':                'https://prodigyliquise.ddns.net/jyqzet0b-2901',
        'dazn1-pt':                 'https://prodigyliquise.ddns.net/3zhczzbl-9086',
        'dazn1-it':                 'https://prodigyliquise.ddns.net/gmoqoz7b-4945',
        'dazn1-es':                 'https://prodigyliquise.ddns.net/sq26inyf-2660',
        'dazn1-de':                 'https://prodigyliquise.ddns.net/3dk8rxui-6212',
        'daznlaliga-es':            'https://prodigyliquise.ddns.net/fw2jrum9-448',
        'movistarlaliga-es':        'https://prodigyliquise.ddns.net/vowrwhdn-2491',
        'movistardeportes-es':      'https://prodigyliquise.ddns.net/gzli3jta-570',
        'willow-usa':               'https://prodigyliquise.ddns.net/spd8gpoh-6586',
        'willow2-usa':              'https://prodigyliquise.ddns.net/14quawd5-8819',
        'nf1skh2l':                 'https://prodigyliquise.ddns.net/nf1skh2l-1926',
        'premiersports1-ie':        'https://prodigyliquise.ddns.net/nf1skh2l-1926',
        'c8prf9yh':                 'https://prodigyliquise.ddns.net/c8prf9yh-2498',
        'premiersports2-ie':        'https://prodigyliquise.ddns.net/c8prf9yh-2498',
        'sonysportsnetwork-in':     'https://prodigyliquise.ddns.net/toarnao3-525',
        'sonysportsnetwork2-in':    'https://prodigyliquise.ddns.net/umicawgj-6598',
        'sonysportsnetwork3-in':    'https://prodigyliquise.ddns.net/iit0e7qs-6560',
        'sonysportsnetwork4-in':    'https://prodigyliquise.ddns.net/dxclfs9n-2151',
        'sonysportsnetwork5-in':    'https://prodigyliquise.ddns.net/oay9sxar-3985',
        'ozdaxj35':                 'https://prodigyliquise.ddns.net/ozdaxj35-7742',
        '77jkgpj2':                 'https://prodigyliquise.ddns.net/77jkgpj2-8058',
        'o1go0bro':                 'https://prodigyliquise.ddns.net/o1go0bro-1198',
        'usanetwork-usa':           'https://prodigyliquise.ddns.net/nloc37sc-2693',
        'nbatv-usa':                'https://prodigyliquise.ddns.net/8tl2ksef-2775',
        'nba-tv-m':                 'https://prodigyliquise.ddns.net/8tl2ksef-2775',
        'nflnetwork-usa':           'https://prodigyliquise.ddns.net/a40czx8e-4022',
        'nfl-network-m':            'https://prodigyliquise.ddns.net/a40czx8e-4022',
        'nhlnetwork-usa':           'https://prodigyliquise.ddns.net/kelcwql2-1938',
        'mlbnetwork-usa':           'https://prodigyliquise.ddns.net/kbrqp0d5-1689',
        'cbssn-usa':                'https://prodigyliquise.ddns.net/9c2jwr40-3407',
        'ufc-fight-pass':           'https://prodigyliquise.ddns.net/c2g6ggzm-2981',
        'tennischannel-usa':        'https://prodigyliquise.ddns.net/80nrh660-13',
        'golfchannel-usa':          'https://prodigyliquise.ddns.net/p8wos5q1-1333',
        'canalsport-pl':            'https://prodigyliquise.ddns.net/jr4cynbo-9272',
        'canalsport2-pl':           'https://prodigyliquise.ddns.net/vz0b8dai-3533',
        'fudllnwj':                 'https://prodigyliquise.ddns.net/fudllnwj-3516',
        'canalextra1-pl':           'https://prodigyliquise.ddns.net/9nllxks8-4883'
    };

    // Maps old Trendy slugs -> TimStreams channel `url` slugs in /api/channels
    var SLUG_TO_TIM_CHANNEL = {
        'daznf1-es': 'dazn-f1',
        'skysportsf1-uk': 'sky-sports-f1',
        'skysportsf1': 'sky-sports-f1',
        'skyf1': 'sky-sports-f1',
        'skysportsf1uhd-uk': 'sky-sports-f1|3',
        'skysportf1-it': 'sky-sports-f1|1',
        'skysportf1-de': 'sky-sports-f1|2',
        'tntsports1-uk': 'tnt-sports-1',
        'tntsports2-uk': 'tnt-sports-2',
        'tntsports3-uk': 'tnt-sports-3',
        'tntsports4-uk': 'tnt-sports-4',
        'tntsportsultimate-uk': 'tnt-sports-1|1',
        'tnt-usa': 'tnt',
        '9shjacii': 'bein-sports',
        'beinsports-usa': 'bein-sports',
        'beinsports1-sa': 'bein-sports-mena-1',
        'beinsports2-sa': 'bein-sports-mena-2',
        'beinsports3-sa': 'bein-sports-mena-3',
        'beinsports4-sa': 'bein-sports-mena-4',
        'beinsports1-fr': 'bein-sports-francais-1',
        'beinsports2-fr': 'bein-sports-francais-2',
        'beinsports3-fr': 'bein-sports-francais-3',
        'skysportsmainevent-uk': 'sky-sports-main-event',
        'skysportspremierleague-uk': 'sky-sports-premier-league',
        'skysportsfootball-uk': 'sky-sports-football',
        'skysportscricket-uk': 'sky-sports-cricket',
        'skysportsaction-uk': 'sky-sports-action',
        'skysportsgolf-uk': 'sky-sports-golf',
        'skysportstennis-uk': 'sky-sports-tennis',
        'skysportsplus-uk': 'sky-sports-plus',
        'skysportsmix-uk': 'sky-sports-mix',
        'skysportsnews-uk': 'sky-sports-news',
        'skysportsracing-uk': 'sky-sports-racing',
        'skysport1-nz': 'sky-sport-1-nz',
        'skysport2-nz': 'sky-sport-2-nz',
        'skysport3-nz': 'sky-sport-3-nz',
        'skysport4-nz': 'sky-sport-4-nz',
        'skysport5-nz': 'sky-sport-5-nz',
        'skysport6-nz': 'sky-sport-6-nz',
        'skysport7-nz': 'sky-sport-7-nz',
        'skysport8-nz': 'sky-sport-8-nz',
        'asxdfczr': 'sky-sport-8-nz',
        'skysport9-nz': 'sky-sport-9-nz',
        'espn-usa': 'espn',
        'espn2-usa': 'espn2',
        'espnews-usa': 'espnews',
        'espnu-usa': 'espnu',
        'u2zt5c5h': 'espnu',
        'espndeportes-usa': 'espn-deportes',
        'fox-sports-1': 'fox-sports-1',
        'fox-sports-2': 'fox-sports-2',
        'foxdeportes-usa': 'fox-deportes',
        'fox-sports-501': 'fox-sports-501-cricket',
        'fox-sports-502': 'fox-sports-502-league',
        'fox-sports-503': 'fox-sports-503',
        'fox-sports-504': 'fox-sports-504-footy',
        'fox-sports-505': 'fox-sports-505',
        'fox-sports-506': 'fox-sports-506',
        'fox-sports-507': 'fox-sports-507',
        'dazn1-usa': 'dazn-1-usa',
        'dazn1-pt': 'dazn-1-portugal',
        'dazn1-it': 'dazn-1-italia',
        'dazn1-es': 'dazn-1-spain',
        'dazn1-de': 'dazn-1-germany',
        'daznlaliga-es': 'dazn-laliga',
        'movistarlaliga-es': 'movistar-laliga',
        'movistardeportes-es': 'movistar-deportes',
        'willow-usa': 'willow-cricket',
        'willow2-usa': 'willow-cricket-2',
        'nf1skh2l': 'premier-sports-1-ie',
        'premiersports1-ie': 'premier-sports-1-ie',
        'c8prf9yh': 'premier-sports-2-ie',
        'premiersports2-ie': 'premier-sports-2-ie',
        'sonysportsnetwork-in': 'sony-sports-network',
        'sonysportsnetwork2-in': 'sony-sports-network-2',
        'sonysportsnetwork3-in': 'sony-sports-network-3',
        'sonysportsnetwork4-in': 'sony-sports-network-4',
        'sonysportsnetwork5-in': 'sony-sports-network-5',
        'ozdaxj35': 'supersport-premier-league',
        '77jkgpj2': 'supersport-cricket',
        'o1go0bro': 'supersport-motorsport',
        'usanetwork-usa': 'usa-network',
        'nbatv-usa': 'nba-tv',
        'nba-tv-m': 'nba-tv',
        'nflnetwork-usa': 'nfl-network',
        'nfl-network-m': 'nfl-network',
        'nhlnetwork-usa': 'nhl-network',
        'mlbnetwork-usa': 'mlb-network',
        'cbssn-usa': 'cbs-sports-network',
        'ufc-fight-pass': 'ufc-fight-pass-24-7',
        'tennischannel-usa': 'tennis-channel',
        'golfchannel-usa': 'golf-channel',
        'canalsport-pl': 'canal-sport-pl',
        'canalsport2-pl': 'canal-sport-2-pl',
        'fudllnwj': 'canal-extra-2',
        'canalextra1-pl': 'canal-extra-1'
    };

    var STREAMKEY_TO_TIM_CHANNEL = {
        'daznf1_web': 'dazn-f1', 'daznf1': 'dazn-f1',
        'skyf1_web': 'sky-sports-f1', 'skyf1uhd_web': 'sky-sports-f1|3', 'skyf1it_web': 'sky-sports-f1|1', 'skyf1de_web': 'sky-sports-f1|2',
        'f1_sky3': 'sky-sports-f1',
        'tnt1_web': 'tnt-sports-1', 'tnt1_direct': 'tnt-sports-1',
        'tnt2_web': 'tnt-sports-2', 'tnt2_direct': 'tnt-sports-2',
        'tnt3_web': 'tnt-sports-3', 'tnt4_web': 'tnt-sports-4', 'tntu4k': 'tnt-sports-1|1', 'tnt_usa_web': 'tnt',
        'bein1_web': 'bein-sports-mena-1', 'beinsports1': 'bein-sports-mena-1',
        'bein2_web': 'bein-sports-mena-2', 'beinsports2': 'bein-sports-mena-2',
        'bein3_web': 'bein-sports-mena-3', 'beinsports3': 'bein-sports-mena-3',
        'bein4_web': 'bein-sports-mena-4', 'beinsports4': 'bein-sports-mena-4',
        'beinus_web': 'bein-sports', 'beinsports_web': 'bein-sports', 'beinsportsusa_web': 'bein-sports',
        'beinus': 'bein-sports', 'beinusa': 'bein-sports', 'beinsports': 'bein-sports', 'beinsport': 'bein-sports',
        'beinsportsusa': 'bein-sports', 'beinsports_usa': 'bein-sports', 'beinus_direct': 'bein-sports', 'beinsports_direct': 'bein-sports',
        'psg': 'bein-sports', 'psg1': 'bein-sports', 'psg_web': 'bein-sports', 'parissaintgermain': 'bein-sports', 'paris_saint_germain': 'bein-sports',
        'psg2': 'bein-sports-francais-1', 'psg3': 'bein-sports-mena-1', 'psg4': 'bein-sports-francais-2', 'psg5': 'bein-sports-mena-2', 'psg6': 'bein-sports-mena-3',
        'bein1fr_web': 'bein-sports-francais-1', 'bein2fr_web': 'bein-sports-francais-2', 'bein3fr_web': 'bein-sports-francais-3',
        'skymain_web': 'sky-sports-main-event', 'skypl_web': 'sky-sports-premier-league', 'skyfootball_web': 'sky-sports-football',
        'skycricket_web': 'sky-sports-cricket', 'skyaction_web': 'sky-sports-action', 'skygolf_web': 'sky-sports-golf',
        'skytennis_web': 'sky-sports-tennis', 'skyplus_web': 'sky-sports-plus', 'skymix_web': 'sky-sports-mix',
        'skynews_web': 'sky-sports-news', 'skyracing_web': 'sky-sports-racing',
        'espn_web': 'espn', 'espn2_web': 'espn2', 'espnews_web': 'espnews', 'espnu_web': 'espnu', 'espndep_web': 'espn-deportes',
        'fs1_web': 'fox-sports-1', 'fs2_web': 'fox-sports-2', 'foxdep_web': 'fox-deportes',
        'dazn1_web': 'dazn-1-usa', 'daznlaliga_web': 'dazn-laliga',
        'willow_web': 'willow-cricket', 'willow2_web': 'willow-cricket-2',
        'premier1_web': 'premier-sports-1-ie', 'premier2_web': 'premier-sports-2-ie', 'premier1': 'premier-sports-1-ie', 'premiersports1': 'premier-sports-1-ie',
        'sony1_web': 'sony-sports-network', 'sony2_web': 'sony-sports-network-2', 'sony3_web': 'sony-sports-network-3', 'ten3_web': 'sony-sports-network-3',
        'sony4_web': 'sony-sports-network-4', 'sony5_web': 'sony-sports-network-5',
        'fox501_web': 'fox-sports-501-cricket', 'fox502_web': 'fox-sports-502-league', 'fox503_web': 'fox-sports-503',
        'fox504_web': 'fox-sports-504-footy', 'fox505_web': 'fox-sports-505', 'fox506_web': 'fox-sports-506', 'fox507_web': 'fox-sports-507',
        'movistarlaliga_web': 'movistar-laliga', 'mliga_web': 'movistar-laliga', 'movistardeportes_web': 'movistar-deportes',
        'canalsport_web': 'canal-sport-pl', 'canalsport2_web': 'canal-sport-2-pl', 'canalextra2_web': 'canal-extra-2',
        'nbatv_web': 'nba-tv', 'nfl_web': 'nfl-network', 'nflnetwork_web': 'nfl-network',
        'nhl_web': 'nhl-network', 'nhlnetwork_web': 'nhl-network', 'mlb_web': 'mlb-network', 'mlbnetwork_web': 'mlb-network',
        'ufc_web': 'ufc-fight-pass-24-7', 'tennis_web': 'tennis-channel', 'golf_web': 'golf-channel'
    };

    var cachedTimChannelMap = null;
    var cachedTimChannelPromise = null;
    var activeTrendBase = 'https://rigiy.st';
    var TREND_MIRRORS = ['https://rigiy.st', 'https://trengdft.st'];
    var UNIFIED_CACHE_KEY = 'asop_unified_cache_v7';
    var UNIFIED_CACHE_TTL_MS = 45 * 1000;
    var SERVER_ORDER_KEY = 'asop_server_order_v1';

    function getSourceFingerprint(src) {
        if (!src) return '';
        var u = String(src.url || src.playerUrl || '').trim();
        var evM = u.match(/\/event\/([^/?#]+)/i);
        if (evM) return 'trend-ev:' + evM[1].toLowerCase();
        var chM = u.match(/\/live-tv\?ch=([^&#]+)/i);
        if (chM) return 'trend-ch:' + chM[1].toLowerCase();
        if (src.isFutx) {
            var fp = String(src.livePage || u).split('?')[0].toLowerCase();
            var d = String(src.detail || '').toLowerCase();
            return 'futx:' + fp + '|' + d;
        }
        if (src.isPpv) {
            return 'ppv:' + u.split('?')[0].replace(/\/+$/, '').toLowerCase();
        }
        if (u) return 'stream:' + u.split('?')[0].replace(/\/+$/, '').toLowerCase();
        return 'detail:' + String(src.detail || src.name || '').toLowerCase();
    }

    function readServerOrderStore() {
        try {
            if (typeof localStorage === 'undefined') return {};
            var raw = localStorage.getItem(SERVER_ORDER_KEY);
            var parsed = raw ? JSON.parse(raw) : {};
            return (parsed && typeof parsed === 'object') ? parsed : {};
        } catch (e) {
            return {};
        }
    }

    function writeServerOrderStore(store) {
        try {
            if (typeof localStorage === 'undefined' || !store) return;
            var keys = Object.keys(store);
            if (keys.length > 160) {
                keys.sort(function (a, b) {
                    return ((store[b] && store[b].ts) || 0) - ((store[a] && store[a].ts) || 0);
                });
                var trimmed = {};
                keys.slice(0, 120).forEach(function (k) { trimmed[k] = store[k]; });
                store = trimmed;
            }
            localStorage.setItem(SERVER_ORDER_KEY, JSON.stringify(store));
        } catch (e) {}
    }

    function canonicalMatchOrderKey(m) {
        if (!m || !m.teams || !m.teams.t1) return '';
        var a = m.teams.t1, b = m.teams.t2 || '';
        if (b && a > b) { var tmp = a; a = b; b = tmp; }
        return String(m.category || 'sports').toLowerCase() + '|' + a + '|' + b;
    }

    function applyStickyServerOrder(match, store, nowTs) {
        if (!match || !Array.isArray(match.sources) || match.sources.length === 0) return;
        var canonicalKey = canonicalMatchOrderKey(match);
        var entry = store[match.id] || (canonicalKey ? store[canonicalKey] : null);
        var savedOrder = (entry && Array.isArray(entry.fps)) ? entry.fps.slice() : [];

        if (savedOrder.length > 0) {
            var orderIndex = {};
            savedOrder.forEach(function (fp, i) { orderIndex[fp] = i; });
            var existing = [];
            var brandNew = [];
            match.sources.forEach(function (s, idx) {
                var fp = getSourceFingerprint(s);
                if (Object.prototype.hasOwnProperty.call(orderIndex, fp)) {
                    existing.push({ s: s, pos: orderIndex[fp], idx: idx });
                } else {
                    brandNew.push({ s: s, fp: fp });
                }
            });
            existing.sort(function (a, b) {
                return a.pos !== b.pos ? (a.pos - b.pos) : (a.idx - b.idx);
            });
            match.sources = existing.map(function (x) { return x.s; }).concat(brandNew.map(function (x) { return x.s; }));
            brandNew.forEach(function (x) {
                if (x.fp && savedOrder.indexOf(x.fp) === -1) savedOrder.push(x.fp);
            });
        } else {
            savedOrder = [];
            match.sources.forEach(function (s) {
                var fp = getSourceFingerprint(s);
                if (fp && savedOrder.indexOf(fp) === -1) savedOrder.push(fp);
            });
        }

        var updated = { ts: nowTs, fps: savedOrder };
        if (match.id) store[match.id] = updated;
        if (canonicalKey) store[canonicalKey] = updated;
    }

    function rewriteTrendHost(url, preferredBase) {
        var base = (preferredBase || activeTrendBase || 'https://rigiy.st').replace(/\/+$/, '');
        if (!url) return url;
        return String(url).replace(/^https?:\/\/(?:pijirege\.st|trend48\.st|trend8\.st|trendy48\.online|trendy48\.site)/i, base);
    }

    function parsePijiregeEventsFromHtml(html, fallbackOrigin) {
        var list = [];
        if (!html) return list;
        var siteM = html.match(/var\s+SITE\s*=\s*['"]([^'"]+)['"]/i);
        var discoveredBase = (siteM && siteM[1]) ? siteM[1].replace(/\/+$/, '') : (fallbackOrigin || activeTrendBase);
        if (discoveredBase && !/pijirege\.st|trendy48\.online/i.test(discoveredBase)) {
            activeTrendBase = discoveredBase;
        }
        var m = html.match(/var\s+EVENTS\s*=\s*(\{[\s\S]*?\});\s*\n/);
        if (!m) return list;
        try {
            var parsed = JSON.parse(m[1]);
            var byDate = (parsed && parsed.byDate) || {};
            var seen = {};
            Object.keys(byDate).sort().forEach(function (dk) {
                var cats = byDate[dk] || {};
                Object.keys(cats).forEach(function (cat) {
                    (cats[cat] || []).forEach(function (item) {
                        if (!item || !item.pathPart || seen[item.pathPart]) return;
                        seen[item.pathPart] = true;
                        list.push({
                            id: item.pathPart,
                            title: item.t || '',
                            category: cat,
                            date: Number(item.start || 0),
                            tm: item.tm || '',
                            isLive: String(item.tm || '').toLowerCase() === 'live' || Number(item.start || 0) === 0,
                            watch_url: activeTrendBase + '/event/' + encodeURIComponent(item.pathPart)
                        });
                    });
                });
            });
        } catch (e) {}
        return list;
    }

    function fetchTrendyEvents(basePrefix, signal) {
        var pSynced = fetchJsonWithTimeout(basePrefix + 'data/events/trendy.json?_=' + Date.now(), 2500, { events: [] }, signal)
            .then(function (d) {
                if (d && d.site_base && !/pijirege\.st|trendy48\.online/i.test(d.site_base)) {
                    activeTrendBase = String(d.site_base).replace(/\/+$/, '');
                }
                var evs = (d && Array.isArray(d.events)) ? d.events : [];
                return evs.map(function (ev) {
                    if (ev && ev.watch_url) ev.watch_url = rewriteTrendHost(ev.watch_url, activeTrendBase);
                    return ev;
                });
            });

        var proxyBase = 'https://aryan-sony.pages.dev/api/proxy?url=';
        var pLive = fetch(proxyBase + encodeURIComponent(activeTrendBase + '/'), { signal: signal }).then(function (r) {
            return r.ok ? r.text() : '';
        }).then(function (html) {
            return parsePijiregeEventsFromHtml(html, activeTrendBase);
        }).catch(function () { return []; });

        return Promise.all([pLive, pSynced]).then(function (res) {
            return (res[0] && res[0].length > 0) ? res[0] : (res[1] || []);
        });
    }

    function fetchJsonWithTimeout(url, timeoutMs, fallback, externalSignal) {
        var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
        var abortedByParent = false;
        var onParentAbort = function () {
            abortedByParent = true;
            if (controller) controller.abort();
        };
        if (externalSignal && externalSignal.aborted) {
            return Promise.resolve(fallback);
        }
        if (externalSignal && typeof externalSignal.addEventListener === 'function') {
            externalSignal.addEventListener('abort', onParentAbort, { once: true });
        }
        var timer = controller ? setTimeout(function () { controller.abort(); }, timeoutMs || 3500) : null;
        return fetch(url, { signal: controller ? controller.signal : undefined })
            .then(function (r) {
                if (!r.ok) throw new Error('HTTP ' + r.status);
                return r.json();
            })
            .catch(function () {
                return abortedByParent ? fallback : fallback;
            })
            .finally(function () {
                if (timer) clearTimeout(timer);
                if (externalSignal && typeof externalSignal.removeEventListener === 'function') {
                    externalSignal.removeEventListener('abort', onParentAbort);
                }
            });
    }

    function readCachedUnifiedMatches(maxAgeMs) {
        try {
            if (typeof localStorage === 'undefined') return null;
            var raw = localStorage.getItem(UNIFIED_CACHE_KEY);
            if (!raw) return null;
            var parsed = JSON.parse(raw);
            if (!parsed || !Array.isArray(parsed.unified) || !parsed.ts) return null;
            if (Date.now() - parsed.ts > (maxAgeMs || UNIFIED_CACHE_TTL_MS)) return null;
            var now = Date.now();
            parsed.unified = parsed.unified.filter(function (m) {
                return m && Array.isArray(m.sources) && m.sources.length > 0 && !isMatchExpired(m, 0, false, m.category, now);
            });
            return parsed;
        } catch (e) {
            return null;
        }
    }

    function writeCachedUnifiedMatches(payload) {
        try {
            if (typeof localStorage === 'undefined' || !payload || !Array.isArray(payload.unified)) return;
            localStorage.setItem(UNIFIED_CACHE_KEY, JSON.stringify({
                ts: Date.now(),
                unified: payload.unified,
                liveMatchesMap: payload.liveMatchesMap || {},
                timChannelMap: payload.timChannelMap || {}
            }));
        } catch (e) {}
    }

    function buildTimChannelMap(channels) {
        var map = {};
        if (!Array.isArray(channels)) return map;
        channels.forEach(function (c) {
            if (!c || !c.url || !Array.isArray(c.streams)) return;
            c.streams.forEach(function (st, idx) {
                if (st && st.url) {
                    if (idx === 0) map[c.url] = st.url;
                    map[c.url + '|' + idx] = st.url;
                }
            });
        });
        return map;
    }

    function fetchTimChannelMap(signal) {
        if (cachedTimChannelMap && Object.keys(cachedTimChannelMap).length > 0) {
            return Promise.resolve(cachedTimChannelMap);
        }
        if (cachedTimChannelPromise) return cachedTimChannelPromise;
        cachedTimChannelPromise = fetchJsonWithTimeout('data/events/trendy.json?_=' + Date.now(), 1500, null, signal)
            .then(function (d) {
                if (d && d.site_base && !/pijirege\.st|trendy48\.online/i.test(d.site_base)) {
                    activeTrendBase = String(d.site_base).replace(/\/+$/, '');
                }
                return {};
            });
        return cachedTimChannelPromise;
    }

    function resolveChannelBySlug(slug, timMap) {
        if (!slug) return '';
        var cleanSlug = slug.toLowerCase().trim();
        var timKey = SLUG_TO_TIM_CHANNEL[cleanSlug] || cleanSlug;
        if (timMap && timMap[timKey]) return timMap[timKey];
        return activeTrendBase + '/live-tv?ch=' + cleanSlug;
    }

    function refreshChannelUrl(url, timMap, streamKey) {
        var kLower = (streamKey || '').toLowerCase().trim();
        var timKey = STREAMKEY_TO_TIM_CHANNEL[kLower];
        if (timKey && timMap && timMap[timKey]) return timMap[timKey];
        if (!url) return url;
        var m = url.match(/(?:rigiy\.st\/live-tv\?ch=|pijirege\.st\/live-tv\?ch=|trend48\.st\/live-tv\?ch=|trend8\.st\/live-tv\?ch=|trendy48\.site\/embed\/)([a-z0-9\-_]+)/i);
        if (m && m[1]) {
            var resolved = resolveChannelBySlug(m[1], timMap);
            if (resolved) return resolved;
        }
        if (/shoewiki\.click|prodigyliquise\.ddns\.net/i.test(url)) {
            var fallbackSlug = Object.keys(STATIC_CHANNEL_FALLBACKS).find(function (k) {
                return STATIC_CHANNEL_FALLBACKS[k] === url;
            });
            if (fallbackSlug) return activeTrendBase + '/live-tv?ch=' + fallbackSlug;
        }
        return rewriteTrendHost(url, activeTrendBase);
    }

    function normalizeAscii(str) {
        var s = String(str || '').toLowerCase();
        if (typeof s.normalize === 'function') {
            s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        }
        return s;
    }

    function cleanTeam(name) {
        if (!name) return '';
        var s = normalizeAscii(name).replace(/[-_]+/g, ' ').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
        if (teamAliases[s]) return teamAliases[s];
        s = s.replace(/^(fc|afc|cf|sc|rc|vfb|ss|as|cs|rcd|cd)\s+/i, '');
        s = s.replace(/\s+(fc|cf|sc|club|athletic|\d{2})$/i, '').trim();
        s = s.replace(/qatar\s+airways\s+/ig, '').trim();
        if (teamAliases[s]) return teamAliases[s];
        var compact = s.replace(/\s+/g, '');
        if (teamAliases[compact]) return teamAliases[compact];
        for (var k in teamAliases) {
            if (k.length < 4) continue;
            var kClean = k.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim();
            if (s === kClean || (s.length >= 5 && (s.indexOf(kClean) !== -1 || kClean.indexOf(s) !== -1))) {
                return teamAliases[k];
            }
        }
        return compact;
    }

    function fetchPpvStreams(basePrefix, signal) {
        return fetchJsonWithTimeout('https://api.ppv.ms/api/streams', 4200, null, signal)
            .then(function (data) {
                if (data && Array.isArray(data.streams) && data.streams.length > 0) return data;
                return fetchJsonWithTimeout('https://api.ppv.st/api/streams', 3500, null, signal);
            })
            .then(function (data) {
                if (data && Array.isArray(data.streams) && data.streams.length > 0) return data;
                return fetchJsonWithTimeout(basePrefix + 'data/events/ppv.json?_=' + Date.now(), 2000, { streams: [] }, signal);
            });
    }

    function mapPpvCategory(catName, itemName, itemTag) {
        var c = String(catName || '').toLowerCase().trim();
        if (c === '24/7 streams') {
            var txt = String((itemName || '') + ' ' + (itemTag || '')).toLowerCase();
            if (/nfl|nba|nhl|mlb|willow|cricket|tennis|golf|ufc|wwe|f1|football|soccer|footy|rugby/.test(txt)) {
                if (/cricket|willow/.test(txt)) return 'cricket';
                if (/nfl|american football/.test(txt)) return 'american-football';
                if (/nba|basketball/.test(txt)) return 'basketball';
                if (/nhl|hockey/.test(txt)) return 'hockey';
                if (/tennis/.test(txt)) return 'tennis';
                if (/golf/.test(txt)) return 'golf';
                if (/rugby|footy/.test(txt)) return 'rugby';
                return 'other';
            }
            return null;
        }
        if (/american\s*football|\bnfl\b|\bncaaf\b/.test(c)) return 'american-football';
        if (/australian\s*football|\bafl\b/.test(c)) return 'afl';
        if (/basketball|\bnba\b|\bncaab\b/.test(c)) return 'basketball';
        if (/cricket/.test(c)) return 'cricket';
        if (/darts/.test(c)) return 'darts';
        if (/ice\s*hockey|hockey|\bnhl\b/.test(c)) return 'hockey';
        if (/rugby/.test(c)) return 'rugby';
        if (/tennis/.test(c)) return 'tennis';
        if (/wrestling|wwe|aew|boxing|mma|ufc|fight/.test(c)) return 'fights';
        if (/formula|motor|\bf1\b/.test(c)) return 'f1';
        if (/golf/.test(c)) return 'golf';
        if (/baseball|\bmlb\b/.test(c)) return 'baseball';
        if (/football|soccer/.test(c)) return 'football';
        return 'other';
    }

    function extractTeams(title) {
        if (!title) return { t1: '', t2: '' };
        var cleaned = String(title).replace(/^race\s*:\s*/i, '');
        var parts = cleaned.split(/\s+vs\.?\s+|\s+v\.?\s+|\s+-\s+|\s+@\s+|\s+at\s+/i);
        if (parts.length >= 2) {
            return { t1: cleanTeam(parts[0]), t2: cleanTeam(parts[1]) };
        }
        return { t1: cleanTeam(cleaned), t2: '' };
    }

    function canonicalChannelEntity(s) {
        return String(s || '').replace(/(?:livechannel|channel|hd|tv)$/i, '');
    }

    function isSameMatch(tA, tB, startMsA, startMsB) {
        if (!tA || !tB || !tA.t1 || !tB.t1) return false;
        if (!tA.t2 && !tB.t2) {
            var eA = canonicalChannelEntity(tA.t1);
            var eB = canonicalChannelEntity(tB.t1);
            if (eA && eB && eA === eB) return true;
        }
        if (tA.t1 === tB.t1 && tA.t2 === tB.t2) return true;
        if (tA.t1 === tB.t2 && tA.t2 === tB.t1) return true;
        if (tA.t1.length >= 4 && tB.t1.length >= 4 && tA.t2.length >= 4 && tB.t2.length >= 4) {
            var m1 = tA.t1.indexOf(tB.t1) !== -1 || tB.t1.indexOf(tA.t1) !== -1;
            var m2 = tA.t2.indexOf(tB.t2) !== -1 || tB.t2.indexOf(tA.t2) !== -1;
            if (m1 && m2) return true;
            var swap1 = tA.t1.indexOf(tB.t2) !== -1 || tB.t2.indexOf(tA.t1) !== -1;
            var swap2 = tA.t2.indexOf(tB.t1) !== -1 || tB.t1.indexOf(tA.t2) !== -1;
            if (swap1 && swap2) return true;
        }
        // Motorsports / F1 event match by shared venue/GP name + matching session start time (within 15m)
        if (startMsA > 0 && startMsB > 0 && Math.abs(startMsA - startMsB) <= 15 * 60 * 1000) {
            if (tA.t1.length >= 5 && tB.t1.length >= 5 && (tA.t1.indexOf(tB.t1) !== -1 || tB.t1.indexOf(tA.t1) !== -1)) {
                return true;
            }
        }
        return false;
    }

    function parseEstTime(str) {
        if (!str) return 0;
        var match = String(str).match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?/);
        if (!match) return new Date(str).getTime() || 0;
        var y = match[1], m = match[2], d = match[3], h = match[4], min = match[5], s = match[6] || '00';
        return new Date(y + '-' + m + '-' + d + 'T' + h + ':' + min + ':' + s + '-05:00').getTime();
    }

    function parseIstTime(str) {
        if (!str) return 0;
        var match = String(str).match(/^(\d{4})-(\d{2})-(\d{2})[\sT](\d{2}):(\d{2})(?::(\d{2}))?/);
        if (match) {
            return new Date(match[1] + '-' + match[2] + '-' + match[3] + 'T' + match[4] + ':' + match[5] + ':' + (match[6] || '00') + '+05:30').getTime();
        }
        return new Date(str).getTime() || 0;
    }

    function parseFutxTime(str) {
        if (!str) return 0;
        var s = String(str).trim();
        if (/(?:Z|[+-]\d{2}:?\d{2})$/i.test(s)) return new Date(s).getTime() || 0;
        return new Date(s + '+03:00').getTime() || 0;
    }

    function getMatchDurationMs(cat) {
        var c = (cat || 'football').toLowerCase();
        if (c === 'cricket') return 9 * 3600 * 1000;
        if (c === 'f1' || c === 'motor-sports' || c === 'motorsports' || c === 'fights' || c === 'american-football' || c === 'nfl') {
            return 4 * 3600 * 1000;
        }
        return 3.25 * 3600 * 1000;
    }

    function isMatchExpired(matchOrStart, endMs, isLiveExplicit, cat, now) {
        now = now || Date.now();
        var startMs = matchOrStart;
        if (typeof matchOrStart === 'object' && matchOrStart !== null) {
            if (matchOrStart.alwaysLive) return false;
            if (matchOrStart.status === 'ended') return true;
            startMs = matchOrStart.date || 0;
            endMs = matchOrStart.endDate || 0;
            isLiveExplicit = matchOrStart.isLiveExplicit === true;
            cat = matchOrStart.category;
        }
        if (endMs > 0) {
            return now > (endMs + 15 * 60 * 1000);
        }
        if (isLiveExplicit) {
            // Safety cap even for upstream-flagged live rows if stale for >14h
            if (startMs > 0 && now > startMs + Math.max(getMatchDurationMs(cat), 12 * 3600 * 1000)) {
                return true;
            }
            return false;
        }
        if (startMs > 0) {
            return now > (startMs + getMatchDurationMs(cat));
        }
        return false;
    }

    function mapTimGenre(genreId) {
        var map = {
            1: 'football',
            2: 'f1',
            3: 'fights',
            6: 'fights',
            7: 'basketball',
            8: 'american-football',
            9: 'baseball',
            10: 'tennis',
            11: 'hockey',
            12: 'darts',
            13: 'cricket',
            14: 'cycling',
            15: 'rugby',
            16: 'rugby'
        };
        return map[genreId] || 'football';
    }

    function getTrendyMasterServers(m, timMap) {
        var servers = [];
        var title = (m.title || '').toLowerCase();
        var cat = (m.category || 'football').toLowerCase();
        var eventSlug = m.id || '';

        var pUrl = rewriteTrendHost(m.watch_url, activeTrendBase) || (activeTrendBase + '/event/' + eventSlug);
        servers.push({
            index: 1,
            name: 'Server 1',
            detail: 'Trendy48 HD',
            type: 'iframe',
            url: pUrl,
            playerUrl: pUrl
        });

        var mirrorHost = (TREND_MIRRORS.find(function (h) { return h !== activeTrendBase; }) || 'https://trengdft.st');
        var webUrl = rewriteTrendHost(m.mirror_url, mirrorHost) || (mirrorHost + '/event/' + eventSlug);
        if (webUrl !== pUrl && mirrorHost.indexOf('trengdft') === -1) {
            servers.push({
                index: 2,
                name: 'Server 2',
                detail: 'Trendy48 Mirror',
                type: 'iframe',
                url: webUrl,
                playerUrl: webUrl
            });
        }

        function addMasterChannel(detail, chSlug) {
            var chUrl = resolveChannelBySlug(chSlug, timMap);
            servers.push({
                name: 'Server ' + (servers.length + 1),
                detail: detail,
                type: 'iframe',
                url: chUrl,
                playerUrl: chUrl
            });
        }

        if (cat === 'motor-sports' || cat === 'motorsports' || cat === 'f1' || /f1|formula|grand\s*prix/i.test(title)) {
            addMasterChannel('DAZN F1', 'daznf1-es');
            addMasterChannel('Sky Sports F1', 'skysportsf1-uk');
            addMasterChannel('Sky Sports F1 UHD', 'skysportsf1uhd-uk');
        } else if (cat === 'football') {
            if (/arsenal|chelsea|city|united|liverpool|tottenham|newcastle|aston|villa|bournemouth|forest|sunderland|leeds|fulham|brighton|wolves|everton|crystal|west ham|brentford|leicester|ipswich|premier league/i.test(title)) {
                addMasterChannel('Sky Sports Premier League', 'skysportspremierleague-uk');
                addMasterChannel('beIN Sports 1 MENA', 'beinsports1-sa');
                addMasterChannel('USA Network HD', 'usanetwork-usa');
                addMasterChannel('Premier Sports 1', 'nf1skh2l');
                addMasterChannel('SuperSport Premier League', 'ozdaxj35');
                addMasterChannel('DAZN 1 Portugal', 'dazn1-pt');
            } else if (/madrid|barcelona|atletico|sevilla|valencia|villarreal|betis|bilbao|sociedad|la liga|laliga/i.test(title)) {
                addMasterChannel('DAZN LaLiga', 'daznlaliga-es');
                addMasterChannel('beIN Sports 1 MENA', 'beinsports1-sa');
                addMasterChannel('Premier Sports 1', 'nf1skh2l');
                addMasterChannel('beIN Sports 3 MENA', 'beinsports3-sa');
            } else if (/milan|inter|juventus|roma|napoli|lazio|atalanta|fiorentina|serie a/i.test(title)) {
                addMasterChannel('DAZN 1 Italia', 'dazn1-it');
                addMasterChannel('TNT Sports 1 UK', 'tntsports1-uk');
                addMasterChannel('beIN Sports 2 MENA', 'beinsports2-sa');
            } else if (/psg|paris|monaco|lyon|marseille|lille|rennes|ligue 1|lorient/i.test(title)) {
                addMasterChannel('beIN Sports USA HD', '9shjacii');
                addMasterChannel('beIN Sports 1 France', 'beinsports1-fr');
                addMasterChannel('beIN Sports 1 MENA', 'beinsports1-sa');
            } else {
                addMasterChannel('beIN Sports 1 MENA', 'beinsports1-sa');
                addMasterChannel('beIN Sports 2 MENA', 'beinsports2-sa');
                addMasterChannel('SuperSport Premier League', 'ozdaxj35');
            }
        } else if (cat === 'american-football' || cat === 'ncaaf' || cat === 'nfl') {
            addMasterChannel('NFL Network', 'nflnetwork-usa');
            addMasterChannel('CBS Sports Network', 'cbssn-usa');
            addMasterChannel('ESPN USA', 'espn-usa');
        } else if (cat === 'basketball' || cat === 'ncaab' || cat === 'nba') {
            addMasterChannel('ESPN USA', 'espn-usa');
            addMasterChannel('NBA TV Live', 'nbatv-usa');
        } else if (cat === 'cricket') {
            addMasterChannel('Willow Cricket HD', 'willow-usa');
            addMasterChannel('Sky Sports Cricket', 'skysportscricket-uk');
            addMasterChannel('Fox Sports 501', 'fox-sports-501');
        }

        return servers.map(function (s, idx) {
            s.index = idx + 1;
            s.name = 'Server ' + (idx + 1);
            return s;
        });
    }

    function fetchUnifiedMatches(options) {
        options = options || {};
        var basePrefix = options.basePrefix || './';
        var shakaBase = basePrefix + 'shaka_player.html';
        var signal = options.signal || undefined;
        var futureHorizonMs = options.futureHorizonMs || (48 * 3600 * 1000);

        var pTrendy = fetchTrendyEvents(basePrefix, signal);
        var pAllInOne = fetchJsonWithTimeout('https://json-v10.pages.dev/Data/events/allinone.json?_=' + Date.now(), 3500, null, signal);
        var pMonir = fetchJsonWithTimeout('https://raw.githubusercontent.com/sm-monirulislam/Upcoming-and-Live-Sports-Data/main/Sports_data.json?_=' + Date.now(), 3500, null, signal);
        var pLocalFootball = fetchJsonWithTimeout(basePrefix + 'data/events/football.json?_=' + Date.now(), 2000, { events: [] }, signal);
        var pLocalCricket = fetchJsonWithTimeout(basePrefix + 'data/events/cricket.json?_=' + Date.now(), 2000, { events: [] }, signal);
        var pFutxFootball = fetchJsonWithTimeout('https://www.futbol-x.xyz/api/football.json', 4000, { streams: [] }, signal);
        var pFutxFights = fetchJsonWithTimeout('https://www.futbol-x.xyz/api/fights.json', 4000, { streams: [] }, signal);
        var pFutxBasket = fetchJsonWithTimeout('https://www.futbol-x.xyz/api/basketball.json', 4000, { streams: [] }, signal);
        var pFutxMotor = fetchJsonWithTimeout('https://www.futbol-x.xyz/api/motorsports.json', 4000, { streams: [] }, signal);
        var pPpv = fetchPpvStreams(basePrefix, signal);

        return Promise.all([
            pTrendy, pAllInOne, pMonir,
            pLocalFootball, pLocalCricket,
            pFutxFootball, pFutxFights, pFutxBasket, pFutxMotor,
            pPpv
        ]).then(function (results) {
            var now = Date.now();
            var tCombined = Array.isArray(results[0]) ? results[0] : [];
            var allInOne = results[1] || { events: [] };
            var monirData = results[2] || { matches: [] };
            var localFootball = results[3] || { events: [] };
            var localCricket = results[4] || { events: [] };
            var fFootball = results[5] || { streams: [] };
            var fFights = results[6] || { streams: [] };
            var fBasket = results[7] || { streams: [] };
            var fMotor = results[8] || { streams: [] };
            var ppvData = results[9] || { streams: [] };
            var timChannelMap = {};

            var liveMatchesMap = {};
            tCombined.forEach(function (m) {
                if (m && m.id && m.isLive) liveMatchesMap[m.id] = true;
            });

            var unified = [];

            // 1. Trend v2 / pijirege.st (live + upcoming up to 48h, skipping expired)
            tCombined.forEach(function (m) {
                if (!m || !m.title) return;
                var cat = (m.category || 'football').toLowerCase();
                if (cat === 'motor-sports' || cat === 'motorsports' || /formula\s*1|\bf1\b/i.test(m.id + ' ' + m.title)) {
                    cat = 'f1';
                }
                var isLiveExplicit = Boolean(m.isLive);
                var startMs = m.date || 0;
                if (!isLiveExplicit && startMs > now + futureHorizonMs) return;
                if (isMatchExpired(startMs, 0, isLiveExplicit, cat, now)) return;

                var teams = extractTeams(m.title);
                unified.push({
                    id: m.id,
                    title: m.title,
                    category: cat,
                    date: startMs,
                    endDate: startMs > 0 ? (startMs + getMatchDurationMs(cat)) : 0,
                    alwaysLive: startMs === 0,
                    isLiveExplicit: isLiveExplicit,
                    isLive: isLiveExplicit || (startMs > 0 && now >= startMs && now <= (startMs + getMatchDurationMs(cat))),
                    teams: teams,
                    sources: getTrendyMasterServers(m, timChannelMap)
                });
            });

            // 2. AllInOne & Monir & Local Events (Cricket & Football Nitro DASH / HLS — skips ended & expired)
            var monirNormalized = (Array.isArray(monirData.matches) ? monirData.matches : []).map(function (mm, idx) {
                var ei = mm.eventInfo || {};
                var c = (mm.Category || mm.category || 'football').toLowerCase();
                return {
                    id: 'monir-' + idx,
                    title: mm.event_name || (ei.teamA && ei.teamB ? (ei.teamA + ' vs ' + ei.teamB) : 'Live Match'),
                    status: mm.status,
                    cat: c,
                    event: { category: c, teamA: ei.teamA, teamB: ei.teamB, startTimeIST: ei.startTime },
                    streams: (mm.streams || []).map(function (s) {
                        return { title: s.channel_name, url: s.stream_url, key: (s.kid && s.key) ? (s.kid + ':' + s.key) : '' };
                    })
                };
            });
            var adilEvents = [].concat(
                Array.isArray(allInOne.events) ? allInOne.events : [],
                monirNormalized,
                localFootball.events || [],
                localCricket.events || []
            );
            adilEvents.forEach(function (ev) {
                var status = (ev.status || '').toLowerCase();
                if (status === 'ended' || status === 'finished' || status === 'completed') return;

                var cat = (ev.event && ev.event.category ? ev.event.category : (ev.cat === 'Cricket' ? 'cricket' : (ev.cat || 'football'))).toLowerCase();
                var startMs = (ev.event && ev.event.startTimeIST) ? parseIstTime(ev.event.startTimeIST) : 0;
                var endMs = (ev.event && ev.event.endTimeIST) ? parseIstTime(ev.event.endTimeIST) : 0;
                var isLive = status === 'live';

                if (isMatchExpired(startMs, endMs, isLive, cat, now)) return;

                var teamA = (ev.event && ev.event.teamA) || '';
                var teamB = (ev.event && ev.event.teamB) || '';
                var title = (teamA && teamB && teamA.toLowerCase() !== teamB.toLowerCase()) ? (teamA + ' vs ' + teamB) : (ev.title || (ev.event && ev.event.name) || 'Live Match');
                var teams = { t1: cleanTeam(teamA), t2: cleanTeam(teamB) };
                if (!teams.t1 && !teams.t2) {
                    var p = extractTeams(title);
                    teams.t1 = p.t1;
                    teams.t2 = p.t2;
                }

                var target = unified.find(function (m) { return isSameMatch(m.teams, teams, m.date, startMs); });

                if (!target) {
                    target = {
                        id: 'adil-' + (ev.id || ev.slug || Math.random().toString(36).substring(7)),
                        title: title,
                        category: cat,
                        date: startMs,
                        endDate: endMs || (startMs > 0 ? startMs + getMatchDurationMs(cat) : 0),
                        isLiveExplicit: isLive,
                        isLive: isLive,
                        teams: teams,
                        sources: []
                    };
                    unified.push(target);
                } else {
                    if (isLive) { target.isLive = true; target.isLiveExplicit = true; }
                    if (endMs && (!target.endDate || endMs > target.endDate)) target.endDate = endMs;
                }

                var adilStreams = [].concat(
                    Array.isArray(ev.dashStreams) ? ev.dashStreams : [],
                    Array.isArray(ev.streams) ? ev.streams : []
                );
                adilStreams.forEach(function (ds) {
                    var streamUrl = (ds && (ds.url || ds.link) || '').trim();
                    if (!streamUrl) return;
                    var streamKey = (ds.key || ds.api || '').trim();
                    var isDash = ds.type === 'dash' || ds.type === 'mpd' || streamUrl.indexOf('.mpd') !== -1;
                    var pUrl = shakaBase + '?mpd=' + encodeURIComponent(streamUrl) + (isDash && streamKey ? '&key=' + encodeURIComponent(streamKey) : '');

                    var alreadyExists = target.sources.some(function (s) { return s.url === streamUrl; });
                    if (alreadyExists) return;

                    target.sources.push({
                        index: target.sources.length + 1,
                        name: 'Server ' + (target.sources.length + 1),
                        detail: ds.title ? ds.title : (isDash ? 'Direct UHD (DASH)' : 'Direct HD (HLS)'),
                        type: isDash ? 'dash' : 'hls',
                        url: streamUrl,
                        key: streamKey,
                        playerUrl: pUrl
                    });
                });
            });

            // 4. Futbol-X (Football, Fights, Basketball, Motorsports — UTC+03:00 aware expiry)
            var fxCats = [
                { cat: 'football', data: fFootball },
                { cat: 'fights', data: fFights },
                { cat: 'basketball', data: fBasket },
                { cat: 'f1', data: fMotor }
            ];

            fxCats.forEach(function (c) {
                var rawItems = (c.data && c.data.streams) || [];
                rawItems.forEach(function (item) {
                    var streams = (item.streams && Array.isArray(item.streams) && typeof item.streams[0] === 'object' && item.streams[0].name)
                        ? item.streams
                        : [item];

                    streams.forEach(function (s) {
                        if (!s.name) return;
                        var cat = (s.tag && /f1/i.test(s.tag)) ? 'f1' : (c.cat || s.tag || 'football').toLowerCase();
                        var startTime = s.starts_at ? parseFutxTime(s.starts_at) : 0;
                        var endTime = s.ends_at ? parseFutxTime(s.ends_at) : (startTime > 0 ? startTime + getMatchDurationMs(cat) : 0);
                        var alwaysLive = s.always_live === 1;

                        if (!alwaysLive && isMatchExpired(startTime, endTime, false, cat, now)) return;

                        var teams = extractTeams(s.name);
                        var target = unified.find(function (m) { return isSameMatch(m.teams, teams, m.date, startTime); });
                        var isLive = alwaysLive || (startTime > 0 && now >= startTime && now <= endTime);

                        if (!target) {
                            target = {
                                id: 'futx-' + (s.uri_name || Math.random().toString(36).substring(7)),
                                title: s.name,
                                category: cat,
                                date: startTime,
                                endDate: endTime,
                                alwaysLive: alwaysLive,
                                isLiveExplicit: false,
                                isLive: isLive,
                                poster: s.poster,
                                teams: teams,
                                sources: []
                            };
                            unified.push(target);
                        } else {
                            if (isLive) target.isLive = true;
                            if (endTime && (!target.endDate || endTime > target.endDate)) target.endDate = endTime;
                        }

                        var livePage = s.uri_name ? ('https://www.futbol-x.xyz/live/' + encodeURIComponent(s.uri_name)) : '';
                        var hasValidStream = false;
                        if (Array.isArray(s.streams)) {
                            s.streams.forEach(function (st) {
                                if (!st || !st.url || !st.url.trim()) return;
                                hasValidStream = true;
                                var cleanUrl = st.url.trim();
                                var isDash = /\.mpd(?:$|[?#])/i.test(cleanUrl);
                                var isHls = /\.m3u8(?:$|[?#])/i.test(cleanUrl);
                                var isTs = /\.ts(?:$|[?#])/i.test(cleanUrl);
                                var srcType = isDash ? 'dash' : (isHls ? 'hls' : (isTs ? 'video' : 'iframe'));
                                target.sources.push({
                                    index: target.sources.length + 1,
                                    name: 'Server ' + (target.sources.length + 1),
                                    detail: st.title ? ('Futbol-X ' + st.title) : 'Futbol-X HD',
                                    type: srcType,
                                    isFutx: true,
                                    livePage: livePage,
                                    url: cleanUrl,
                                    playerUrl: (srcType === 'iframe') ? cleanUrl : (shakaBase + '?mpd=' + encodeURIComponent(cleanUrl))
                                });
                            });
                        }
                        if (!hasValidStream && livePage) {
                            target.sources.push({
                                index: target.sources.length + 1,
                                name: 'Server ' + (target.sources.length + 1),
                                detail: 'Futbol-X Live',
                                type: 'iframe',
                                isFutx: true,
                                livePage: livePage,
                                url: livePage,
                                playerUrl: livePage
                            });
                        }
                    });
                });
            });

            // 4b. PPV.ms Multi-Sport Streams (strictly appended after existing servers so existing Server N positions never shift)
            var ppvCategories = (ppvData && Array.isArray(ppvData.streams)) ? ppvData.streams : [];
            ppvCategories.forEach(function (catGroup) {
                var catRaw = catGroup && catGroup.category ? catGroup.category : '';
                var items = (catGroup && Array.isArray(catGroup.streams)) ? catGroup.streams : [];
                items.forEach(function (item) {
                    if (!item || !item.name) return;
                    var mappedCat = mapPpvCategory(catRaw, item.name, item.tag);
                    if (!mappedCat) return;

                    var alwaysLive = item.always_live === 1 || catGroup.always_live === true || String(item.tag || '').toLowerCase().indexOf('24/7') !== -1;
                    var startTime = (!alwaysLive && item.starts_at && Number(item.starts_at) > 0) ? (Number(item.starts_at) * 1000) : 0;
                    var endTime = (!alwaysLive && item.ends_at && Number(item.ends_at) > 0)
                        ? (Number(item.ends_at) * 1000)
                        : (startTime > 0 ? startTime + getMatchDurationMs(mappedCat) : 0);

                    if (!alwaysLive && isMatchExpired(startTime, endTime, false, mappedCat, now)) return;
                    if (!alwaysLive && startTime > now + futureHorizonMs) return;

                    var teams = extractTeams(item.name);
                    var target = unified.find(function (m) {
                        if (alwaysLive && !m.alwaysLive && m.date > 0) return false;
                        return isSameMatch(m.teams, teams, m.date, startTime);
                    });
                    var isLive = alwaysLive || (startTime > 0 && now >= startTime && now <= endTime);

                    if (!target) {
                        target = {
                            id: 'ppv-' + (item.id || String(item.uri_name || '').replace(/[^a-z0-9]+/gi, '-') || Math.random().toString(36).substring(7)),
                            title: item.name,
                            category: mappedCat,
                            date: startTime,
                            endDate: endTime,
                            alwaysLive: alwaysLive,
                            isLiveExplicit: false,
                            isLive: isLive,
                            poster: item.poster || '',
                            teams: teams,
                            sources: []
                        };
                        unified.push(target);
                    } else {
                        if (isLive) target.isLive = true;
                        if (endTime && (!target.endDate || endTime > target.endDate)) target.endDate = endTime;
                    }

                    var rawStreams = [];
                    if (item.iframe) {
                        rawStreams.push({
                            iframe: item.iframe,
                            label: item.source_tag || item.tag || 'PPV HD'
                        });
                    }
                    if (Array.isArray(item.substreams)) {
                        item.substreams.forEach(function (sub) {
                            if (sub && sub.iframe) {
                                rawStreams.push({
                                    iframe: sub.iframe,
                                    label: sub.source_tag || sub.tag || 'PPV Mirror'
                                });
                            }
                        });
                    }

                    // Order newly discovered PPV substreams HD-first before appending after existing match servers
                    rawStreams.sort(function (a, b) {
                        var isSdA = /^sd\s*\|/i.test(a.label || '') || /_540p|_480p|_360p/i.test(a.iframe || '');
                        var isSdB = /^sd\s*\|/i.test(b.label || '') || /_540p|_480p|_360p/i.test(b.iframe || '');
                        return (isSdA ? 1 : 0) - (isSdB ? 1 : 0);
                    });

                    rawStreams.forEach(function (ps) {
                        var cleanUrl = String(ps.iframe || '').trim();
                        if (!cleanUrl) return;
                        var normUrl = cleanUrl.replace(/\/+$/, '').toLowerCase();
                        var alreadyExists = target.sources.some(function (s) {
                            return String(s.url || '').replace(/\/+$/, '').toLowerCase() === normUrl;
                        });
                        if (alreadyExists) return;
                        var cleanLabel = String(ps.label || 'HD').replace(/\s+/g, ' ').trim();
                        target.sources.push({
                            index: target.sources.length + 1,
                            name: 'Server ' + (target.sources.length + 1),
                            detail: 'PPV · ' + cleanLabel,
                            type: 'iframe',
                            isPpv: true,
                            url: cleanUrl,
                            playerUrl: cleanUrl
                        });
                    });
                });
            });

            // 5. Drop expired, preserve sticky server slots (so upcoming/newly-added servers never displace existing Server N), and number sequentially
            var serverOrderStore = readServerOrderStore();
            unified = unified.filter(function (m) {
                if (!m || !Array.isArray(m.sources) || m.sources.length === 0) return false;
                if (isMatchExpired(m, 0, false, m.category, now)) return false;
                applyStickyServerOrder(m, serverOrderStore, now);
                m.sources.forEach(function (s, idx) {
                    s.index = idx + 1;
                    s.name = 'Server ' + (idx + 1);
                });
                return true;
            });
            writeServerOrderStore(serverOrderStore);

            var resultPayload = {
                unified: unified,
                liveMatchesMap: liveMatchesMap,
                timChannelMap: timChannelMap
            };
            writeCachedUnifiedMatches(resultPayload);
            return resultPayload;
        });
    }

    function deliverSourceForStandalone(src, titleName, timMap, cb) {
        if (!src) {
            cb(null);
            return;
        }
        if (src.isFutx) {
            resolveFutxStreamUrl(src.url, src.livePage).then(function (resolved) {
                if (!resolved) {
                    cb(null);
                } else if (resolved.type === 'dash') {
                    cb({ type: 'iframe', name: titleName, url: 'shaka_player.html?mpd=' + encodeURIComponent(resolved.url) });
                } else {
                    cb({ type: resolved.type, name: titleName, url: resolved.url });
                }
            });
            return;
        }
        if (src.type === 'dash' || (src.url && src.url.indexOf('.mpd') !== -1)) {
            cb({
                type: 'iframe',
                name: titleName,
                url: 'shaka_player.html?mpd=' + encodeURIComponent(src.url) + (src.key ? '&key=' + encodeURIComponent(src.key) : '')
            });
        } else if (src.type === 'video' || (src.type === 'hls' && src.url && src.url.indexOf('.m3u8') !== -1)) {
            cb({ type: 'video', name: titleName, url: src.url });
        } else {
            cb({ type: 'iframe', name: titleName, url: refreshChannelUrl(src.url, timMap) });
        }
    }

    function findUnifiedMatch(unified, streamKey) {
        var rawKey = (streamKey || '').toLowerCase().trim();
        var query = rawKey.replace(/[^a-z0-9]/g, '');
        if (!query || !Array.isArray(unified)) return null;

        for (var i = 0; i < unified.length; i++) {
            var um = unified[i];
            var uIdClean = (um.id || '').toLowerCase().replace(/[^a-z0-9]/g, '');
            var uTitleClean = (um.title || '').toLowerCase().replace(/[^a-z0-9]/g, '');

            if (uIdClean === query || uTitleClean === query ||
                (query.length >= 4 && (uIdClean.indexOf(query) !== -1 || uTitleClean.indexOf(query) !== -1)) ||
                (query.length > 5 && uIdClean.length > 3 && query.indexOf(uIdClean) !== -1)) {
                return um;
            }
        }

        var qTeams = extractTeams(rawKey.replace(/[-_]+/g, ' '));
        return unified.find(function (m) {
            if (!m.teams || !m.teams.t1 || !qTeams.t1) return false;
            if (!qTeams.t2) return (m.teams.t1 === qTeams.t1 || m.teams.t2 === qTeams.t1);
            return isSameMatch(m.teams, qTeams, 0, m.date);
        }) || null;
    }

    function resolveUnifiedMatch(streamKey, serParam, channelsDict, cb) {
        function handleResolvedData(data, allowDirectRetry) {
            var unified = (data && data.unified) || [];
            var timMap = (data && data.timChannelMap) || {};
            var matched = findUnifiedMatch(unified, streamKey);

            if (matched && matched.sources && matched.sources.length > 0) {
                var sIndex = parseInt(serParam || '1', 10);
                var src = matched.sources[sIndex - 1];
                if (!src) {
                    var fallbackCh = channelsDict && (channelsDict[streamKey + sIndex] || channelsDict[streamKey]);
                    if (fallbackCh) {
                        cb({
                            type: fallbackCh.type,
                            name: fallbackCh.name,
                            url: refreshChannelUrl(fallbackCh.url, timMap, streamKey)
                        });
                        return;
                    }
                    src = matched.sources[0];
                }
                var titleName = matched.title + (serParam ? ' (Server ' + serParam + (src.detail ? ' · ' + src.detail : '') + ')' : '');
                deliverSourceForStandalone(src, titleName, timMap, cb);
                return;
            }

            if (allowDirectRetry && /^m-/i.test(streamKey || '')) {
                var directSources = getTrendyMasterServers({ id: streamKey, title: streamKey, category: 'football' }, timMap);
                var dIdx = parseInt(serParam || '1', 10);
                var dSrc = directSources[dIdx - 1] || directSources[0];
                var dTitle = streamKey + (serParam ? ' (Server ' + serParam + (dSrc && dSrc.detail ? ' · ' + dSrc.detail : '') + ')' : '');
                deliverSourceForStandalone(dSrc, dTitle, timMap, cb);
                return;
            }

            cb(null);
        }

        // 1. Instant path: use recently fetched match catalog (still generates fresh Futx tokens on open)
        var cached = readCachedUnifiedMatches(UNIFIED_CACHE_TTL_MS);
        if (cached && findUnifiedMatch(cached.unified, streamKey)) {
            handleResolvedData(cached, false);
            return;
        }

        // 2. Network path: each endpoint uses an independent timeout so a hung upstream never aborts working feeds
        fetchUnifiedMatches({ basePrefix: './', futureHorizonMs: 72 * 3600 * 1000 })
            .then(function (data) { handleResolvedData(data, true); })
            .catch(function () { handleResolvedData({ unified: [], timChannelMap: {} }, true); });
    }

    /**
     * Resolves a Futbol-X stream URL across any host by fetching a fresh Flussonic token when needed.
     */
    function resolveFutxStreamUrl(streamUrl, livePage) {
        var cleanUrl = streamUrl ? String(streamUrl).trim() : '';
        if (!cleanUrl) {
            return Promise.resolve(livePage ? { type: 'iframe', url: livePage } : null);
        }
        if (/\.mpd(?:$|[?#])/i.test(cleanUrl)) {
            return Promise.resolve({ type: 'dash', url: cleanUrl });
        }
        if (/\.ts(?:$|[?#])/i.test(cleanUrl)) {
            return Promise.resolve({ type: 'video', url: cleanUrl });
        }
        if (!/\.m3u8(?:$|[?#])/i.test(cleanUrl)) {
            return Promise.resolve({ type: 'iframe', url: cleanUrl });
        }
        if (cleanUrl.indexOf('token=') !== -1) {
            return Promise.resolve({ type: 'video', url: cleanUrl });
        }
        try {
            var fu = new URL(cleanUrl);
            var ftokUrl = 'https://www.futbol-x.xyz/api/token.js?path=' + encodeURIComponent(fu.pathname) + '&sourceHost=' + encodeURIComponent(fu.hostname) + '&expires=900';
            return fetch(ftokUrl, { cache: 'no-store' }).then(function (r) {
                if (!r.ok) throw new Error('Token HTTP ' + r.status);
                return r.json();
            }).then(function (ftData) {
                if (ftData && ftData.success) {
                    if (ftData.tokenRequired === false) {
                        return { type: 'video', url: cleanUrl };
                    }
                    if (ftData.url) {
                        return { type: 'video', url: ftData.url };
                    }
                } else if (ftData && ftData.url) {
                    return { type: 'video', url: ftData.url };
                }
                return livePage ? { type: 'iframe', url: livePage } : { type: 'video', url: cleanUrl };
            }).catch(function () {
                return livePage ? { type: 'iframe', url: livePage } : { type: 'video', url: cleanUrl };
            });
        } catch (e) {
            return Promise.resolve(livePage ? { type: 'iframe', url: livePage } : { type: 'video', url: cleanUrl });
        }
    }

    global.UnifiedStreams = {
        cleanTeam: cleanTeam,
        extractTeams: extractTeams,
        isSameMatch: isSameMatch,
        parseEstTime: parseEstTime,
        parseIstTime: parseIstTime,
        parseFutxTime: parseFutxTime,
        getMatchDurationMs: getMatchDurationMs,
        isMatchExpired: isMatchExpired,
        mapTimGenre: mapTimGenre,
        getActiveTrendBase: function () { return activeTrendBase; },
        resolveChannelBySlug: resolveChannelBySlug,
        refreshChannelUrl: refreshChannelUrl,
        fetchTimChannelMap: fetchTimChannelMap,
        getTrendyMasterServers: getTrendyMasterServers,
        readCachedUnifiedMatches: readCachedUnifiedMatches,
        fetchUnifiedMatches: fetchUnifiedMatches,
        resolveFutxStreamUrl: resolveFutxStreamUrl,
        resolveUnifiedMatch: resolveUnifiedMatch
    };
})(typeof window !== 'undefined' ? window : globalThis);

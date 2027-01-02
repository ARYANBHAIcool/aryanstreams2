const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

const SPORTS_SOURCES = [
    'https://sportlink-playlist.pages.dev/zio.m3u',
    'https://allrounder2-0.pages.dev/api/sports.json',
    'https://allrounder3-0.pages.dev/api/sports.json'
];

const WILLOW_SOURCES = [
    'https://raw.githubusercontent.com/srhady/willow-event/refs/heads/main/live_sports.json',
    'https://raw.githubusercontent.com/srhady/willow-event/refs/heads/main/primevideo_sports.json',
    'https://json-v10.pages.dev/Data/events/allinone.json',
    'https://raw.githubusercontent.com/sm-monirulislam/Upcoming-and-Live-Sports-Data/main/Sports_data.json'
];

const SONY_M3U8_SOURCES = [
    'https://raw.githubusercontent.com/sportlive18/Sonyliv-Playlist-Autoupdate/main/sonyliv.json',
    'https://raw.githubusercontent.com/sportlive18/Sonyliv-Playlist-Autoupdate/main/sonyliv.m3u',
    'https://raw.githubusercontent.com/sayanpal514-hue/SONYLIV-AUTO-UPDATED-PLAYLIST/main/sonyliv.json',
    'https://raw.githubusercontent.com/sayanpal514-hue/SONYLIV-AUTO-UPDATED-PLAYLIST/main/sonyliv.m3u',
    'https://raw.githubusercontent.com/sportlive18/Sonyliv-Playlist-Autoupdate/main/sony.m3u'
];

const SONY_DISHMT_CHANNELS = [
    { id: 'ten1-hd', name: 'Sony Sports 1 HD', base: 'https://dishmt.slivcdn.com/hls/live/2011747/TEN1HD/master.m3u8' },
    { id: 'ten1',    name: 'Sony Sports 1',    base: 'https://dishmt.slivcdn.com/hls/live/2011739/TEN1SD/master.m3u8' },
    { id: 'ten2-hd', name: 'Sony Sports 2 HD', base: 'https://dishmt.slivcdn.com/hls/live/2020434/TEN2HD/master.m3u8' },
    { id: 'ten2',    name: 'Sony Sports 2',    base: 'https://dishmt.slivcdn.com/hls/live/2020590/TEN2SD/master.m3u8' },
    { id: 'ten3-hd', name: 'Sony Sports 3 Hindi HD', base: 'https://dishmt.slivcdn.com/hls/live/2020591/TEN3HD/master.m3u8' },
    { id: 'ten3',    name: 'Sony Sports 3 Hindi', base: 'https://dishmt.slivcdn.com/hls/live/2020592/TEN3SD/master.m3u8' },
    { id: 'ten4-hd', name: 'Sony Sports 4 HD', base: 'https://dishmt.slivcdn.com/hls/live/2020589/ten4hd/master.m3u8' },
    { id: 'ten4',    name: 'Sony Sports 4 Telugu', base: 'https://dishmt.slivcdn.com/hls/live/2020589/ten4hd/master.m3u8' },
    { id: 'ten4-tamil', name: 'Sony Sports 4 Tamil', base: 'https://dishmt.slivcdn.com/hls/live/2020437/ten4sd/master.m3u8' },
    { id: 'ten5-hd', name: 'Sony Sports 5 HD', base: 'https://dishmt.slivcdn.com/hls/live/2020593/SONYSIXHD/master.m3u8' },
    { id: 'ten5',    name: 'Sony Sports 5', base: 'https://dishmt.slivcdn.com/hls/live/2020594/SONYSIXSD/master.m3u8' },
    { id: 'set-hd',  name: 'Sony Entertainment Television HD', base: 'https://dishmt.slivcdn.com/hls/live/2011671/SETHD/master.m3u8' },
    { id: 'set',     name: 'Sony Entertainment Television', base: 'https://dishmt.slivcdn.com/hls/live/2011671/SETHD/master.m3u8' },
    { id: 'sab-hd',  name: 'Sony SAB HD', base: 'https://dishmt.slivcdn.com/hls/live/2011749/SABHD/master.m3u8' },
    { id: 'sab',     name: 'Sony SAB', base: 'https://dishmt.slivcdn.com/hls/live/2011749/SABHD/master.m3u8' },
    { id: 'max-hd',  name: 'Sony MAX HD', base: 'https://dishmt.slivcdn.com/hls/live/2011670/SonyMaxhd/master.m3u8' },
    { id: 'max',     name: 'Sony MAX', base: 'https://dishmt.slivcdn.com/hls/live/2011745/SonyMaxSD/master.m3u8' },
    { id: 'max2',    name: 'Sony MAX 2', base: 'https://dishmt.slivcdn.com/hls/live/2011908/MAX2/master.m3u8' },
    { id: 'pix-hd',  name: 'Sony PIX HD', base: 'https://dishmt.slivcdn.com/hls/live/2011748/PIXHD/master.m3u8' },
    { id: 'earth-hd',name: 'Sony BBC Earth HD', base: 'https://dishmt.slivcdn.com/hls/live/2011907/SonyBBCEarthHD/master.m3u8' },
    { id: 'pal',     name: 'Sony PAL', base: 'https://dishmt.slivcdn.com/hls/live/2011741/SonyPalSD/master.m3u8' },
    { id: 'wah',     name: 'Sony WAH', base: 'https://dishmt.slivcdn.com/hls/live/2011906/SonyWah/master.m3u8' },
    { id: 'yay',     name: 'Sony YAY !!', base: 'https://dishmt.slivcdn.com/hls/live/2011746/SonyYaySD/master.m3u8' },
    { id: 'marathi', name: 'Sony Marathi !!', base: 'https://dishmt.slivcdn.com/hls/live/2011740/SonyMarathi/master.m3u8' },
    { id: 'aath',    name: 'Sony AATH', base: 'https://dishmt.slivcdn.com/hls/live/2011641/SonyAathSD/master.m3u8' }
];

const JIO_MAP = {
    // Star Sports
    '1106': ['E1HD', 'star1', 'star1hd', 'star1enghd', 'ss1', '1106'],
    '1108': ['H1HD', 'star1hindihd', 'ss1h', '1108'],
    '1109': ['E2HD', 'star2', 'star2hd', 'star2enghd', 'ss2', '1109'],
    '1984': ['H2HD', 'star2hindihd', 'ss2h', '1984'],
    '1142': ['E1SD', 'star1eng', '1142'],
    '362':  ['H1SD', 'star1hindi', '362'],
    '1141': ['E2SD', 'star2eng', '1141'],
    '1985': ['H2SD', 'star2hindi', '1985'],
    '1389': ['SS3', 'ss3', '1389'],
    '460':  ['ST1HD', 'SE1HD', 'select1', 'ssselect1', '460', 'starselect1'],
    '1123': ['ST1SD', 'SE1', '1123'],
    '461':  ['ST2HD', 'SE2HD', 'select2', 'ssselect2', '461', 'starselect2'],
    '1114': ['ST2SD', 'SE2', '1114'],
    '3277': ['T1HD', 'TL1HD', 'tl1hd', 'star1tamil', 'ss1tam', '3277'],
    '1124': ['T1SD', 'TL1SD', 'tl1sd', '1124'],
    '3278': ['TE1HD', 'star1telugu', 'ss1tel', '3278', 'TU1HD', 'tu1hd'],
    '1651': ['TE1SD', '1651', 'TU1SD', 'tu1sd'],
    '1650': ['KA1SD', 'star1kannada', 'ss1kan', '1650'],
    '1122': ['KA2SD', 'star2kannada', 'ss2kan', '1122'],
    '3273': ['S2HD', 'TL2HD', 'tl2hd', 'star2tamil', 'ss2tam', '3273'],
    '3274': ['TE2HD', 'star2telugu', 'ss2tel', '3274', 'TU2HD', 'tu2hd'],
    '2852': ['TE2SD', '2852', 'TU2SD', 'tu2sd'],

    // Sony Sports
    '162':  ['162', 'STEN1', 'ten1hd', 'ten1', 'sony1', 'sony_ten1_hd', 's6hd'],
    '891':  ['891', 'STEN2', 'ten2hd', 'ten2', 'sony2', 'sony_ten2_hd', 's2hd'],
    '892':  ['892', 'STEN3', 'ten3hd', 'ten3', 'sony3', 'sony_ten3_hd', 's3hindihd'],
    '3397': ['3514', '3397', 'STENT', 'ten4hd', 'ten4', 'sony4', 's4tamil'],
    '3514': ['3514', '3397', 'STENT', 'ten4hd', 'ten4', 'sony4', 's4tamil'],
    '3398': ['1773', '3398', 'STENTU', 'ten4telugu', 's4telugu'],
    '1773': ['1773', '3398', 'STENTU', 'ten4telugu', 's4telugu'],
    '3399': ['155', '3399', 'STEN5', 'ten5hd', 'ten5', 'sony5', 'sony_ten5_hd', 's5hd'],
    '155':  ['155', '3399', 'STEN5', 'ten5hd', 'ten5', 'sony5', 'sony_ten5_hd', 's5hd'],

    // DD Sports & Others
    '204':  ['204', 'dds', 'ddsports']
};

const DYNAMIC_COOKIE_MAP = {
    'ss1': 'ss1', 'e1hd': 'ss1', '1106': 'ss1', 'star1': 'ss1', 'star1hd': 'ss1', 'star1enghd': 'ss1',
    'ss2': 'ss2', 'e2hd': 'ss2', '1109': 'ss2', 'star2': 'ss2', 'star2hd': 'ss2', 'star2enghd': 'ss2',
    'ss1h': 'ss1h', 'h1hd': 'ss1h', '1108': 'ss1h', 'star1hindihd': 'ss1h',
    'ss2h': 'ss2h', 'h2hd': 'ss2h', '1984': 'ss2h', 'star2hindihd': 'ss2h',
    'ss1tam': 'ss1tam', 's2hd': 'ss1tam', 't1hd': 'ss1tam', '3277': 'ss1tam',
    'ss2tam': 'ss2tam', '3273': 'ss2tam',
    'ss1tel': 'ss1tel', 'te1hd': 'ss1tel', 'te2hd': 'ss1tel', '3278': 'ss1tel',
    'ss2tel': 'ss2tel', '3274': 'ss2tel',
    'ss1kan': 'ss1kan', 'ka1sd': 'ss1kan', '1650': 'ss1kan',
    'ss2kan': 'ss2kan', 'ka2sd': 'ss2kan', '1122': 'ss2kan'
};

const KNOWN_KEYS = {
    // Star Sports
    'h1hd': { kid: '11073b8f426e5092a2effada3bfaf721', key: '5d1c59a8052956bd056810f260161e5f' },
    'ss1h': { kid: '11073b8f426e5092a2effada3bfaf721', key: '5d1c59a8052956bd056810f260161e5f' },
    'star1hindihd': { kid: '11073b8f426e5092a2effada3bfaf721', key: '5d1c59a8052956bd056810f260161e5f' },
    '1108': { kid: '11073b8f426e5092a2effada3bfaf721', key: '5d1c59a8052956bd056810f260161e5f' },

    'h1sd': { kid: '30039b6e2c545c01aa84e649875c4977', key: '7aa610c68000fe9ed97851d40a52abff' },
    'star1hindi': { kid: '30039b6e2c545c01aa84e649875c4977', key: '7aa610c68000fe9ed97851d40a52abff' },
    '362': { kid: '30039b6e2c545c01aa84e649875c4977', key: '7aa610c68000fe9ed97851d40a52abff' },

    'e1hd': { kid: '06dd6287c4b956419d15d6c8e513aeed', key: 'a82d6b850b5c281c0054fc6d55e1c6ba' },
    'ss1': { kid: '06dd6287c4b956419d15d6c8e513aeed', key: 'a82d6b850b5c281c0054fc6d55e1c6ba' },
    'star1': { kid: '06dd6287c4b956419d15d6c8e513aeed', key: 'a82d6b850b5c281c0054fc6d55e1c6ba' },
    'star1hd': { kid: '06dd6287c4b956419d15d6c8e513aeed', key: 'a82d6b850b5c281c0054fc6d55e1c6ba' },
    'star1enghd': { kid: '06dd6287c4b956419d15d6c8e513aeed', key: 'a82d6b850b5c281c0054fc6d55e1c6ba' },
    '1106': { kid: '06dd6287c4b956419d15d6c8e513aeed', key: 'a82d6b850b5c281c0054fc6d55e1c6ba' },

    'e1sd': { kid: 'a415207154a154e59d6259f6c436937c', key: '56c3bac0e95368220dd75b6312a4458c' },
    'star1eng': { kid: 'a415207154a154e59d6259f6c436937c', key: '56c3bac0e95368220dd75b6312a4458c' },
    '1142': { kid: 'a415207154a154e59d6259f6c436937c', key: '56c3bac0e95368220dd75b6312a4458c' },

    'e2hd': { kid: 'b99144f27b865d6ba1007fead82b2783', key: 'b2f10f09a771327b9bc69484d78e4595' },
    'ss2': { kid: 'b99144f27b865d6ba1007fead82b2783', key: 'b2f10f09a771327b9bc69484d78e4595' },
    'star2': { kid: 'b99144f27b865d6ba1007fead82b2783', key: 'b2f10f09a771327b9bc69484d78e4595' },
    'star2hd': { kid: 'b99144f27b865d6ba1007fead82b2783', key: 'b2f10f09a771327b9bc69484d78e4595' },
    'star2enghd': { kid: 'b99144f27b865d6ba1007fead82b2783', key: 'b2f10f09a771327b9bc69484d78e4595' },
    '1109': { kid: 'b99144f27b865d6ba1007fead82b2783', key: 'b2f10f09a771327b9bc69484d78e4595' },

    'e2sd': { kid: 'd49703e538a2545fa2d8d57f34a4d0ba', key: '9ef07c1b359ee137db0493cebd6acdf0' },
    'star2eng': { kid: 'd49703e538a2545fa2d8d57f34a4d0ba', key: '9ef07c1b359ee137db0493cebd6acdf0' },
    '1141': { kid: 'd49703e538a2545fa2d8d57f34a4d0ba', key: '9ef07c1b359ee137db0493cebd6acdf0' },

    'h2hd': { kid: '8e48435ba038548299ee73fef998535d', key: 'b89d18e54ad2b5576c27c3259db19a3e' },
    'ss2h': { kid: '8e48435ba038548299ee73fef998535d', key: 'b89d18e54ad2b5576c27c3259db19a3e' },
    'star2hindihd': { kid: '8e48435ba038548299ee73fef998535d', key: 'b89d18e54ad2b5576c27c3259db19a3e' },
    '1984': { kid: '8e48435ba038548299ee73fef998535d', key: 'b89d18e54ad2b5576c27c3259db19a3e' },

    'h2sd': { kid: 'f9af22f6d76f5f5d98a35eed7fc35292', key: 'b979fbf840b5c984733d28aaf683762e' },
    'star2hindi': { kid: 'f9af22f6d76f5f5d98a35eed7fc35292', key: 'b979fbf840b5c984733d28aaf683762e' },
    '1985': { kid: 'f9af22f6d76f5f5d98a35eed7fc35292', key: 'b979fbf840b5c984733d28aaf683762e' },

    'ss3': { kid: 'e4e8647eaf0659ac85f61765a5abcdc1', key: 'd749c9b27505beb0e1a8b6c30ca65de6' },
    '1389': { kid: 'e4e8647eaf0659ac85f61765a5abcdc1', key: 'd749c9b27505beb0e1a8b6c30ca65de6' },
    'star3': { kid: 'e4e8647eaf0659ac85f61765a5abcdc1', key: 'd749c9b27505beb0e1a8b6c30ca65de6' },

    'se1hd': { kid: 'cc04426ac28359a7b620934ddbbecb7c', key: '0074c460557b1f21a60fa0aada550e3a' },
    'select1': { kid: 'cc04426ac28359a7b620934ddbbecb7c', key: '0074c460557b1f21a60fa0aada550e3a' },
    'select_1': { kid: 'cc04426ac28359a7b620934ddbbecb7c', key: '0074c460557b1f21a60fa0aada550e3a' },
    'ssselect1': { kid: 'cc04426ac28359a7b620934ddbbecb7c', key: '0074c460557b1f21a60fa0aada550e3a' },
    'starselect1': { kid: 'cc04426ac28359a7b620934ddbbecb7c', key: '0074c460557b1f21a60fa0aada550e3a' },
    '460': { kid: 'cc04426ac28359a7b620934ddbbecb7c', key: '0074c460557b1f21a60fa0aada550e3a' },

    'se1': { kid: 'df07fac4675a597f92cbe2edbffb7c23', key: '0d6b8e6559306e043bf26c7c8ffce7ae' },
    '1123': { kid: 'df07fac4675a597f92cbe2edbffb7c23', key: '0d6b8e6559306e043bf26c7c8ffce7ae' },

    'se2hd': { kid: '2c443dffefb256a5b7a1364cc4af3529', key: '1d78f35200eb5977a95de669788cf128' },
    'select2': { kid: '2c443dffefb256a5b7a1364cc4af3529', key: '1d78f35200eb5977a95de669788cf128' },
    'select_2': { kid: '2c443dffefb256a5b7a1364cc4af3529', key: '1d78f35200eb5977a95de669788cf128' },
    'ssselect2': { kid: '2c443dffefb256a5b7a1364cc4af3529', key: '1d78f35200eb5977a95de669788cf128' },
    'starselect2': { kid: '2c443dffefb256a5b7a1364cc4af3529', key: '1d78f35200eb5977a95de669788cf128' },
    '461': { kid: '2c443dffefb256a5b7a1364cc4af3529', key: '1d78f35200eb5977a95de669788cf128' },

    'se2': { kid: '2b307daa57a75698acfac3e85d4ff8c5', key: 'd3c17909d061caa2e0a9c75e195ae3d4' },
    '1114': { kid: '2b307daa57a75698acfac3e85d4ff8c5', key: 'd3c17909d061caa2e0a9c75e195ae3d4' },

    't1hd': { kid: '2272c0bc6b2e5cb090b1f55996e0026c', key: '943923934de1d5536ab01c67fca8b337' },
    'ss1tam': { kid: '2272c0bc6b2e5cb090b1f55996e0026c', key: '943923934de1d5536ab01c67fca8b337' },
    'star1tamil': { kid: '2272c0bc6b2e5cb090b1f55996e0026c', key: '943923934de1d5536ab01c67fca8b337' },
    '3277': { kid: '2272c0bc6b2e5cb090b1f55996e0026c', key: '943923934de1d5536ab01c67fca8b337' },

    't1sd': { kid: 'a05f788e6082561fad5565ab7457c995', key: '5756af02f8923b1e8767ff375bafb4aa' },
    '1124': { kid: 'a05f788e6082561fad5565ab7457c995', key: '5756af02f8923b1e8767ff375bafb4aa' },

    'te1hd': { kid: 'a56a509011675303900ead16165ba38f', key: 'c4c4c7aec0ff4a3fa0c6d8cb1ae56c30' },
    'ss1tel': { kid: 'a56a509011675303900ead16165ba38f', key: 'c4c4c7aec0ff4a3fa0c6d8cb1ae56c30' },
    'star1telugu': { kid: 'a56a509011675303900ead16165ba38f', key: 'c4c4c7aec0ff4a3fa0c6d8cb1ae56c30' },
    '3278': { kid: 'a56a509011675303900ead16165ba38f', key: 'c4c4c7aec0ff4a3fa0c6d8cb1ae56c30' },

    'te1sd': { kid: '8aa7da0842d65285b23e55619ab0f1c6', key: 'fe01e21ac81a19049d3ba82b5bd33dfa' },
    '1651': { kid: '8aa7da0842d65285b23e55619ab0f1c6', key: 'fe01e21ac81a19049d3ba82b5bd33dfa' },

    'ka1sd': { kid: 'bab01ce8ab695712a5fe390f1b4ffca2', key: '5685130a845e217080b84fc170b67f00' },
    'ss1kan': { kid: 'bab01ce8ab695712a5fe390f1b4ffca2', key: '5685130a845e217080b84fc170b67f00' },
    'star1kannada': { kid: 'bab01ce8ab695712a5fe390f1b4ffca2', key: '5685130a845e217080b84fc170b67f00' },
    '1650': { kid: 'bab01ce8ab695712a5fe390f1b4ffca2', key: '5685130a845e217080b84fc170b67f00' },

    's2hd': { kid: '92cfd893ab8551d59a773afce91fc790', key: '906e0d6c4accf6bdaad9a6167f8ae53a' },
    'ss2tam': { kid: '92cfd893ab8551d59a773afce91fc790', key: '906e0d6c4accf6bdaad9a6167f8ae53a' },
    'star2tamil': { kid: '92cfd893ab8551d59a773afce91fc790', key: '906e0d6c4accf6bdaad9a6167f8ae53a' },
    '3273': { kid: '92cfd893ab8551d59a773afce91fc790', key: '906e0d6c4accf6bdaad9a6167f8ae53a' },

    'te2hd': { kid: '01fc3874f21058dcbf8204f07616ce81', key: '8ba560fb1fcdfeaddfc254965e3a42f6' },
    'ss2tel': { kid: '01fc3874f21058dcbf8204f07616ce81', key: '8ba560fb1fcdfeaddfc254965e3a42f6' },
    'star2telugu': { kid: '01fc3874f21058dcbf8204f07616ce81', key: '8ba560fb1fcdfeaddfc254965e3a42f6' },
    '3274': { kid: '01fc3874f21058dcbf8204f07616ce81', key: '8ba560fb1fcdfeaddfc254965e3a42f6' },

    'ka2sd': { kid: '7af2add2968a56309519ac2680c18f25', key: 'f992a14e0def17ccdfe16f58c4ce56c5' },
    'ss2kan': { kid: '7af2add2968a56309519ac2680c18f25', key: 'f992a14e0def17ccdfe16f58c4ce56c5' },
    'star2kannada': { kid: '7af2add2968a56309519ac2680c18f25', key: 'f992a14e0def17ccdfe16f58c4ce56c5' },
    '1122': { kid: '7af2add2968a56309519ac2680c18f25', key: 'f992a14e0def17ccdfe16f58c4ce56c5' },

    // Sony Sports
    'sten1': { kid: '3394be91407c5fe99d784d2f2d6d4a12', key: '58665e1df41f9f22ed73c56384bb3f51' },
    '162': { kid: '3394be91407c5fe99d784d2f2d6d4a12', key: '58665e1df41f9f22ed73c56384bb3f51' },
    'ten1': { kid: '3394be91407c5fe99d784d2f2d6d4a12', key: '58665e1df41f9f22ed73c56384bb3f51' },
    'ten1hd': { kid: '3394be91407c5fe99d784d2f2d6d4a12', key: '58665e1df41f9f22ed73c56384bb3f51' },

    'sten2': { kid: '671ce7c8ccc95e0a95cba0d12831d12e', key: '175d284c9647b6feb379e7c1650a4f82' },
    '891': { kid: '671ce7c8ccc95e0a95cba0d12831d12e', key: '175d284c9647b6feb379e7c1650a4f82' },
    'ten2': { kid: '671ce7c8ccc95e0a95cba0d12831d12e', key: '175d284c9647b6feb379e7c1650a4f82' },
    'ten2hd': { kid: '671ce7c8ccc95e0a95cba0d12831d12e', key: '175d284c9647b6feb379e7c1650a4f82' },

    'sten3': { kid: '68318f7c97c55ba6ab8d0398a88fed3e', key: 'd312fb3325b4eb9462b4a0d2b6794adf' },
    '892': { kid: '68318f7c97c55ba6ab8d0398a88fed3e', key: 'd312fb3325b4eb9462b4a0d2b6794adf' },
    'ten3': { kid: '68318f7c97c55ba6ab8d0398a88fed3e', key: 'd312fb3325b4eb9462b4a0d2b6794adf' },
    'ten3hd': { kid: '68318f7c97c55ba6ab8d0398a88fed3e', key: 'd312fb3325b4eb9462b4a0d2b6794adf' },
    'sony3': { kid: '68318f7c97c55ba6ab8d0398a88fed3e', key: 'd312fb3325b4eb9462b4a0d2b6794adf' },

    'stent': { kid: '0df5f800775c5979ab8aeaff28ee674b', key: '47dd1b9c8d4049760059aab27bddf1cb' },
    '3514': { kid: '0df5f800775c5979ab8aeaff28ee674b', key: '47dd1b9c8d4049760059aab27bddf1cb' },
    '3397': { kid: '0df5f800775c5979ab8aeaff28ee674b', key: '47dd1b9c8d4049760059aab27bddf1cb' },
    'ten4': { kid: '0df5f800775c5979ab8aeaff28ee674b', key: '47dd1b9c8d4049760059aab27bddf1cb' },
    'ten4hd': { kid: '0df5f800775c5979ab8aeaff28ee674b', key: '47dd1b9c8d4049760059aab27bddf1cb' },
    's4tamil': { kid: '0df5f800775c5979ab8aeaff28ee674b', key: '47dd1b9c8d4049760059aab27bddf1cb' },

    'stentu': { kid: '494a8a050ecc5a22adab6dc304ead1b4', key: '9b3bbf2ccb71a876a2bbeb9cde00d7bf' },
    '1773': { kid: '494a8a050ecc5a22adab6dc304ead1b4', key: '9b3bbf2ccb71a876a2bbeb9cde00d7bf' },
    '3398': { kid: '494a8a050ecc5a22adab6dc304ead1b4', key: '9b3bbf2ccb71a876a2bbeb9cde00d7bf' },
    'ten4telugu': { kid: '494a8a050ecc5a22adab6dc304ead1b4', key: '9b3bbf2ccb71a876a2bbeb9cde00d7bf' },
    's4telugu': { kid: '494a8a050ecc5a22adab6dc304ead1b4', key: '9b3bbf2ccb71a876a2bbeb9cde00d7bf' },

    'sten5': { kid: 'd2d8709de11d5955b60c57d3c955733e', key: '7655200b24bf82808fb8addf2f02847b' },
    '155': { kid: 'd2d8709de11d5955b60c57d3c955733e', key: '7655200b24bf82808fb8addf2f02847b' },
    '3399': { kid: 'd2d8709de11d5955b60c57d3c955733e', key: '7655200b24bf82808fb8addf2f02847b' },
    'ten5': { kid: 'd2d8709de11d5955b60c57d3c955733e', key: '7655200b24bf82808fb8addf2f02847b' },
    'ten5hd': { kid: 'd2d8709de11d5955b60c57d3c955733e', key: '7655200b24bf82808fb8addf2f02847b' },
    's5hd': { kid: 'd2d8709de11d5955b60c57d3c955733e', key: '7655200b24bf82808fb8addf2f02847b' },

    // Premier Sports 1 & 2
    'sc_premier': { kid: '1444f4235529f183f0a5a486befe9cdb', key: 'e5e3fec67a1bb3472a2089c8a0a2557f' },
    'sc_premier1': { kid: '1444f4235529f183f0a5a486befe9cdb', key: 'e5e3fec67a1bb3472a2089c8a0a2557f' },
    'sc_premier_1': { kid: '1444f4235529f183f0a5a486befe9cdb', key: 'e5e3fec67a1bb3472a2089c8a0a2557f' },
    'sc_prem1': { kid: '1444f4235529f183f0a5a486befe9cdb', key: 'e5e3fec67a1bb3472a2089c8a0a2557f' },
    'prem1': { kid: '1444f4235529f183f0a5a486befe9cdb', key: 'e5e3fec67a1bb3472a2089c8a0a2557f' },
    'premier1': { kid: '1444f4235529f183f0a5a486befe9cdb', key: 'e5e3fec67a1bb3472a2089c8a0a2557f' },
    'premiersports1': { kid: '1444f4235529f183f0a5a486befe9cdb', key: 'e5e3fec67a1bb3472a2089c8a0a2557f' },
    'sc_premier2': { kid: '1a5df53609ebc9857898c490f4724918', key: '77f62980d582ec541280796acf8b2d19' },
    'sc_premier_2': { kid: '1a5df53609ebc9857898c490f4724918', key: '77f62980d582ec541280796acf8b2d19' },
    'sc_prem2': { kid: '1a5df53609ebc9857898c490f4724918', key: '77f62980d582ec541280796acf8b2d19' },
    'prem2': { kid: '1a5df53609ebc9857898c490f4724918', key: '77f62980d582ec541280796acf8b2d19' },
    'ps2': { kid: '1a5df53609ebc9857898c490f4724918', key: '77f62980d582ec541280796acf8b2d19' },
    'premier2': { kid: '1a5df53609ebc9857898c490f4724918', key: '77f62980d582ec541280796acf8b2d19' },
    'premiersports2': { kid: '1a5df53609ebc9857898c490f4724918', key: '77f62980d582ec541280796acf8b2d19' }
};

function isCookieValid(cookieStr, expireVal) {
    if (!cookieStr && !expireVal) return false;
    const nowSec = Math.floor(Date.now() / 1000);
    let expSec = 0;
    if (typeof expireVal === 'number' && expireVal > 0) {
        expSec = expireVal;
    } else if (cookieStr) {
        const m = cookieStr.match(/exp=(\d+)/);
        if (m) expSec = parseInt(m[1], 10);
    }
    if (expSec > 0) {
        return expSec > (nowSec + 60);
    }
    return Boolean(cookieStr && cookieStr.length > 20);
}

async function fetchDynamicCookie(workerKey) {
    try {
        const text = await fetchEndpoint('https://rough-snowflake-13bc.himanshuvalverde.workers.dev/?id=' + encodeURIComponent(workerKey));
        const data = JSON.parse(text);
        if (data && data.cookie) return data.cookie.trim();
    } catch(e) {}

    if (workerKey === 'ss1h') {
        try {
            const text = await fetchEndpoint('https://allrounder2-0.pages.dev/api/Hindi.json');
            const data = JSON.parse(text);
            if (data && data.cookie) return data.cookie.trim();
        } catch(e) {}
    }
    if (workerKey === 'ss1') {
        try {
            const text = await fetchEndpoint('https://allrounder2-0.pages.dev/api/sony-3.json');
            const data = JSON.parse(text);
            if (data && data.cookie) return data.cookie.trim();
        } catch(e) {}
    }

    return null;
}

function parseZioM3U(m3uContent) {
    const lines = m3uContent.split('\n');
    const channels = [];
    let currentInf = null;
    let headersLine = '';
    let licenseKeyLine = '';

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (line.startsWith('#EXTINF')) {
            currentInf = line;
            headersLine = '';
            licenseKeyLine = '';
        } else if (line.includes('license_key=')) {
            licenseKeyLine = line;
        } else if (line.includes('Cookie=') || line.includes('#EXTHTTP:') || line.toLowerCase().includes('cookie')) {
            headersLine = line;
        } else if (line.startsWith('http') && currentInf) {
            const streamUrl = line;
            const idMatch = currentInf.match(/tvg-id="([^"]+)"/);
            const rawId = idMatch ? idMatch[1] : '';
            const nameParts = currentInf.split(',');
            const name = nameParts.length > 1 ? nameParts[1].trim() : '';
            const logoMatch = currentInf.match(/tvg-logo="([^"]+)"/);
            const logo = logoMatch ? logoMatch[1] : '';

            let cookie = '';
            let expire = 0;
            if (headersLine) {
                const cookieMatch = headersLine.match(/Cookie=([^\r\n&]+)/i) || headersLine.match(/["']cookie["']\s*:\s*["']([^"']+)["']/i);
                if (cookieMatch) {
                    cookie = cookieMatch[1].trim();
                    const expMatch = cookie.match(/exp=(\d+)/);
                    if (expMatch) expire = parseInt(expMatch[1], 10);
                }
            }

            const keysList = [];
            let primaryKid = '';
            let primaryKey = '';
            if (licenseKeyLine) {
                const rawKeys = licenseKeyLine.replace('#KODIPROP:inputstream.adaptive.license_key=', '').trim();
                const pairs = rawKeys.split(',');
                pairs.forEach(pair => {
                    const [k, v] = pair.split(':');
                    if (k && v) {
                        keysList.push(`${k.trim().toLowerCase()}:${v.trim().toLowerCase()}`);
                        if (!primaryKid) {
                            primaryKid = k.trim().toLowerCase();
                            primaryKey = v.trim().toLowerCase();
                        }
                    }
                });
            }

            if (rawId && streamUrl) {
                const aliases = JIO_MAP[rawId] || [rawId];
                const primaryId = aliases[0];

                const channelObj = {
                    id: primaryId,
                    name: name,
                    channel_id: rawId,
                    aliases: aliases,
                    stream_url: streamUrl,
                    key_id: primaryKid,
                    key: primaryKey,
                    sonuxs: keysList,
                    cookie: cookie,
                    cookie_expire: expire,
                    logo: logo
                };
                channels.push(channelObj);

                aliases.forEach(alias => {
                    if (alias !== primaryId) {
                        channels.push({
                            ...channelObj,
                            id: alias
                        });
                    }
                });
            }
            currentInf = null;
        }
    }
    return channels;
}

function fetchEndpoint(url) {
    return new Promise((resolve, reject) => {
        const client = url.startsWith('https') ? https : http;
        const req = client.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' }, timeout: 15000 }, (res) => {
            if (res.statusCode < 200 || res.statusCode >= 300) {
                return reject(new Error(`Status ${res.statusCode}`));
            }
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => resolve(data));
        });
        req.on('error', reject);
        req.on('timeout', () => { req.destroy(); reject(new Error('Timeout')); });
    });
}

async function syncSports() {
    console.log('🔄 Syncing Sports & Sony/Star TV Channels from upstream...');
    for (const src of SPORTS_SOURCES) {
        try {
            console.log(`Fetching Sports from upstream: ${src}`);
            const text = await fetchEndpoint(src);
            let channels = [];
            if (src.endsWith('.m3u') || text.includes('#EXTM3U')) {
                channels = parseZioM3U(text);
            } else {
                const data = JSON.parse(text);
                channels = data.channels || data.data || (Array.isArray(data) ? data : []);
            }

            if (Array.isArray(channels) && channels.length > 0) {
                // Auto-refresh Star Sports live cookies if expired or expiring within 30 minutes
                const nowSec = Math.floor(Date.now() / 1000);
                const cookieCache = {};
                let refreshedCookiesCount = 0;
                // Sync fresh tokens from Allrounder & SonuJSON (Star Sports, Sony Ten 1-5, Select 1/2, etc.)
                const tokenFeeds = [
                    'https://allrounder2-0.pages.dev/api/sports.json',
                    'https://allrounder3-0.pages.dev/api/sports.json',
                    'https://sonujson-v7.pages.dev/Data/sports.json',
                    'https://sonujson-v5.pages.dev/Data/sports.json'
                ];
                for (const feedUrl of tokenFeeds) {
                    try {
                        console.log(`Fetching live sports tokens from ${feedUrl} ...`);
                        const feedRaw = await fetchEndpoint(feedUrl);
                        const feedParsed = JSON.parse(feedRaw);
                        const feedChannels = (feedParsed && (feedParsed.channels || feedParsed.data)) || (Array.isArray(feedParsed) ? feedParsed : []);
                        if (!Array.isArray(feedChannels) || feedChannels.length === 0) continue;

                        const tokenMap = new Map();
                        feedChannels.forEach(c => {
                            const lowId = String(c.id || '').toLowerCase();
                            if (lowId) tokenMap.set(lowId, c);
                            if (c.channel_id) tokenMap.set(String(c.channel_id).toLowerCase(), c);
                            if (lowId === 'st1hd') {
                                ['se1hd', 'select1', 'ssselect1', '460'].forEach(k => tokenMap.set(k, c));
                            } else if (lowId === 'st2hd') {
                                ['se2hd', 'select2', 'ssselect2', '461'].forEach(k => tokenMap.set(k, c));
                            } else if (lowId === 'tl1hd') {
                                ['t1hd', 'ss1tam', '3277'].forEach(k => tokenMap.set(k, c));
                            } else if (lowId === 'tl2hd') {
                                ['s2hd', 'ss2tam', '3273'].forEach(k => tokenMap.set(k, c));
                            } else if (lowId === 'tu1hd') {
                                ['te1hd', 'ss1tel', '3278'].forEach(k => tokenMap.set(k, c));
                            } else if (lowId === 'tu2hd') {
                                ['te2hd', 'ss2tel', '3274'].forEach(k => tokenMap.set(k, c));
                            }
                        });

                        for (const ch of channels) {
                            const aliases = ch.aliases || (ch.channel_id && JIO_MAP[ch.channel_id]) || [ch.id || '', ch.channel_id || ''];
                            let match = null;
                            for (const a of aliases) {
                                if (a && tokenMap.has(String(a).toLowerCase())) {
                                    match = tokenMap.get(String(a).toLowerCase());
                                    break;
                                }
                            }
                            if (match) {
                                let mExp = match.cookie_expire || 0;
                                if (!mExp && match.cookie) {
                                    const expM = String(match.cookie).match(/exp=(\d+)/);
                                    if (expM) mExp = parseInt(expM[1], 10);
                                }
                                const isFreshCookie = Boolean(match.cookie && mExp > (nowSec + 60));
                                if (isFreshCookie && (!ch.cookie_expire || mExp >= ch.cookie_expire)) {
                                    ch.cookie = String(match.cookie).trim();
                                    ch.cookie_expire = mExp;
                                    refreshedCookiesCount++;
                                }
                                if (match.stream_url) {
                                    ch.stream_url = match.stream_url.replace('.com//', '.com/');
                                }
                                if (Array.isArray(match.sonuxs) && match.sonuxs.length > 0) {
                                    ch.sonuxs = match.sonuxs;
                                } else if (Array.isArray(match.key) && match.key.length > 0) {
                                    ch.sonuxs = match.key.map(p => String(p).trim().toLowerCase());
                                    const firstPair = String(ch.sonuxs[0] || '').split(':');
                                    if (firstPair.length === 2) {
                                        ch.key_id = firstPair[0].trim();
                                        ch.key = firstPair[1].trim();
                                    }
                                } else if (match.key_id && match.key && !Array.isArray(match.key)) {
                                    ch.key_id = String(match.key_id).toLowerCase();
                                    ch.key = String(match.key).toLowerCase();
                                    ch.sonuxs = [`${ch.key_id}:${ch.key}`];
                                }
                                if (match.key_id) ch.key_id = String(match.key_id).toLowerCase();
                                if (match.key && !Array.isArray(match.key)) ch.key = String(match.key).toLowerCase();
                            }
                        }

                        // Ensure any missing canonical channels (e.g. SSK) from tokenFeeds are included
                        for (const fc of feedChannels) {
                            const fId = String(fc.id || '').toLowerCase();
                            if (!fId) continue;
                            const exists = channels.some(c => {
                                const cId = String(c.id || '').toLowerCase();
                                const cCh = String(c.channel_id || '').toLowerCase();
                                return cId === fId || cCh === fId || (Array.isArray(c.aliases) && c.aliases.some(a => String(a).toLowerCase() === fId));
                            });
                            if (!exists && fc.stream_url) {
                                let mExp = fc.cookie_expire || 0;
                                if (!mExp && fc.cookie) {
                                    const expM = String(fc.cookie).match(/exp=(\d+)/);
                                    if (expM) mExp = parseInt(expM[1], 10);
                                }
                                const sonuxs = Array.isArray(fc.sonuxs) ? fc.sonuxs : (Array.isArray(fc.key) ? fc.key.map(p => String(p).trim().toLowerCase()) : []);
                                const firstPair = String(sonuxs[0] || '').split(':');
                                channels.push({
                                    id: fc.id,
                                    channel_id: fc.channel_id || fc.id,
                                    name: fc.name || fc.id,
                                    logo: fc.logo || '',
                                    stream_url: fc.stream_url,
                                    cookie: fc.cookie || '',
                                    cookie_expire: mExp,
                                    key_id: fc.key_id || (firstPair[0] || ''),
                                    key: (!Array.isArray(fc.key) && fc.key) ? fc.key : (firstPair[1] || ''),
                                    sonuxs: sonuxs,
                                    aliases: [fc.id, fId]
                                });
                            }
                        }
                    } catch (e) {
                        console.log(`Note: live token merge skipped for ${feedUrl}:`, e.message);
                    }
                }

                // Sync fresh tokens from ctvlive (Sony Ten 1-5, Star 1 HD, Star 1 Hindi HD)
                try {
                    console.log('Fetching live tokens from https://ctvlive.pages.dev/n?id=T1HD ...');
                    const ctvRaw = await fetchEndpoint('https://ctvlive.pages.dev/n?id=T1HD');
                    const ctvMatch = ctvRaw.match(/const CHANNELS\s*=\s*(\{[\s\S]*?\});\s*(?:let|const|var|function)/);
                    if (ctvMatch) {
                        const ctvChannels = (new Function('return ' + ctvMatch[1]))();
                        const ctvMap = {
                            '162': 'T1HD', 'sten1': 'T1HD', 'ten1': 'T1HD', 'ten1hd': 'T1HD', 't1hd': 'T1HD',
                            '891': 'T2HD', 'sten2': 'T2HD', 'ten2': 'T2HD', 'ten2hd': 'T2HD', 't2hd': 'T2HD',
                            '892': 'T3HD', 'sten3': 'T3HD', 'ten3': 'T3HD', 'ten3hd': 'T3HD', 't3hd': 'T3HD',
                            '3514': 'T4TAMIL', '3397': 'T4TAMIL', 'stent': 'T4TAMIL', 'ten4': 'T4TAMIL', 'ten4hd': 'T4TAMIL', 's4tamil': 'T4TAMIL', 't4tamil': 'T4TAMIL',
                            '1773': 'T4TELUGU', '3398': 'T4TELUGU', 'stentu': 'T4TELUGU', 'ten4telugu': 'T4TELUGU', 's4telugu': 'T4TELUGU', 't4telugu': 'T4TELUGU',
                            '155': 'T5HD', '3399': 'T5HD', 'sten5': 'T5HD', 'ten5': 'T5HD', 'ten5hd': 'T5HD', 'sony5': 'T5HD', 't5hd': 'T5HD',
                            '1106': 'E1HD', 'e1hd': 'E1HD',
                            '1108': 'H1HD', 'h1hd': 'H1HD'
                        };
                        for (const ch of channels) {
                            const id = String(ch.id || ch.channel_id || '').toLowerCase();
                            const ctvKey = ctvMap[id];
                            if (ctvKey && ctvChannels[ctvKey]) {
                                const live = ctvChannels[ctvKey];
                                ch.cookie = live.cookie;
                                const expMatch = live.cookie.match(/exp=(\d+)/);
                                ch.cookie_expire = expMatch ? parseInt(expMatch[1], 10) : (nowSec + 21600);
                                ch.stream_url = live.streamUrl;
                                ch.sonuxs = live.keys;
                                if (live.keys && live.keys[0]) {
                                    const parts = live.keys[0].split(':');
                                    ch.key_id = parts[0];
                                    ch.key = parts[1];
                                }
                                refreshedCookiesCount++;
                            }
                        }
                    }
                } catch(e) {
                    console.log('Note: ctvlive live token merge skipped:', e.message);
                }


                for (const ch of channels) {
                    const id = String(ch.id || ch.channel_id || '').toLowerCase();
                    const workerKey = DYNAMIC_COOKIE_MAP[id];
                    if (workerKey) {
                        const isExpiring = !ch.cookie || !ch.cookie_expire || ch.cookie_expire < (nowSec + 1800);
                        if (isExpiring) {
                            if (cookieCache[workerKey] === undefined) {
                                console.log(`Refreshing live cookie for ${workerKey}...`);
                                const fresh = await fetchDynamicCookie(workerKey);
                                if (fresh) {
                                    const expMatch = fresh.match(/exp=(\d+)/);
                                    cookieCache[workerKey] = {
                                        cookie: fresh,
                                        expire: expMatch ? parseInt(expMatch[1], 10) : 0
                                    };
                                } else {
                                    cookieCache[workerKey] = null;
                                }
                            }
                            if (cookieCache[workerKey]) {
                                ch.cookie = cookieCache[workerKey].cookie;
                                ch.cookie_expire = cookieCache[workerKey].expire;
                                refreshedCookiesCount++;
                            }
                        }
                    }
                }
                if (refreshedCookiesCount > 0) {
                    console.log(`✅ Refreshed live cookies for ${refreshedCookiesCount} channel entries!`);
                }

                const dataDir = path.join(__dirname, '..', 'data');
                if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
                const filePath = path.join(dataDir, 'sports.json');
                const m3uPath = path.join(dataDir, 'sports.m3u');

                function getSportsSignature(chs) {
                    return chs.map(c => `${c.id || c.channel_id || ''}|${c.stream_url || ''}|${c.raw_url || ''}|${(c.sonuxs || []).join(',')}|${c.cookie || ''}`).sort().join('\n');
                }

                let hasChanged = true;
                if (fs.existsSync(filePath) && fs.existsSync(m3uPath)) {
                    try {
                        const oldData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
                        const oldSig = getSportsSignature(oldData.channels || []);
                        const newSig = getSportsSignature(channels);
                        const hoursSince = (Date.now() - fs.statSync(m3uPath).mtimeMs) / (1000 * 60 * 60);
                        if (oldSig === newSig && hoursSince < 6) {
                            hasChanged = false;
                        }
                    } catch (e) {
                        hasChanged = true;
                    }
                }

                if (!hasChanged) {
                    console.log('⚡ Sports & TV channels are unchanged. Keeping existing playlist (no dummy commit).');
                    return true;
                }

                const payload = {
                    last_updated: new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }) + ' IST',
                    source: src,
                    channels: channels
                };
                fs.writeFileSync(filePath, JSON.stringify(payload, null, 2), 'utf8');
                console.log(`✅ Saved ${channels.length} channels from upstream to ${filePath}`);

                // Also write clean sports.m3u playlist for IPTV and external players
                let m3uOut = '#EXTM3U x-tvg-url="https://www.tsepg.cf/epg.xml.gz"\n';
                m3uOut += '# Written and Directed by ✨ A R Y A N ✨\n';
                m3uOut += '# Join us on Telegram: https://t.me/aryanstreams\n';
                m3uOut += `#DATE:- ${payload.last_updated}\n\n`;

                const seenUrls = new Set();
                channels.forEach(ch => {
                    if (!ch.stream_url || seenUrls.has(ch.stream_url)) return;
                    seenUrls.add(ch.stream_url);

                    m3uOut += `#EXTINF:-1 tvg-id="${ch.channel_id || ch.id}" tvg-name="${ch.name}" tvg-logo="${ch.logo || ''}" group-title="Live Sports",${ch.name}\n`;
                    m3uOut += `#KODIPROP:inputstream=inputstream.adaptive\n`;
                    m3uOut += `#KODIPROP:inputstream.adaptive.manifest_type=mpd\n`;
                    if (ch.sonuxs && ch.sonuxs.length > 0) {
                        m3uOut += `#KODIPROP:inputstream.adaptive.license_type=clearkey\n`;
                        m3uOut += `#KODIPROP:inputstream.adaptive.license_key=${ch.sonuxs.join(',')}\n`;
                    }
                    if (ch.cookie) {
                        m3uOut += `#EXTHTTP:{"User-Agent": "Virat", "Referer": "https://www.jiotv.com/", "Origin": "https://www.jiotv.com/", "Cookie": "${ch.cookie}"}\n`;
                    }
                    m3uOut += `${ch.stream_url}\n\n`;
                });
                fs.writeFileSync(m3uPath, m3uOut, 'utf8');
                console.log(`✅ Saved sports.m3u playlist to ${m3uPath}`);

                return true;
            }
        } catch (err) {
            console.warn(`⚠️ Failed to fetch Sports from ${src}:`, err.message);
        }
    }
    return false;
}

const CRICKET_CHANNELS = {
    willow1: {
        name: 'Willow Cricket HD (Server 1)',
        url: 'https://shoewiki.click/spd8gpoh-6586'
    },
    willow2: {
        name: 'Willow Cricket 2 (Server 2)',
        url: 'https://shoewiki.click/14quawd5-8819'
    },
    willow_usa: {
        name: 'Willow USA (Trend48)',
        url: 'https://shoewiki.click/spd8gpoh-6586'
    },
    sky_cricket: {
        name: 'Sky Sports Cricket (UK)',
        url: 'https://shoewiki.click/qfx4038p-95'
    },
    fox_cricket: {
        name: 'Fox Sports 501 (Cricket)',
        url: 'https://shoewiki.click/imifneoj-1417'
    },
    supersport_cricket: {
        name: 'SuperSport Cricket (ZA)',
        url: 'https://shoewiki.click/77jkgpj2-8058'
    },
    asports: {
        name: 'A Sports HD (Pakistan)',
        url: 'https://rigiy.st/live-tv?ch=asports-pk'
    },
    tensports_pk: {
        name: 'Ten Sports PK',
        url: 'https://rigiy.st/live-tv?ch=tensports-pk'
    },
    sony_sports: {
        name: 'Sony Sports Ten 1 HD',
        url: 'https://shoewiki.click/toarnao3-525'
    },
    sony_sports_3: {
        name: 'Sony Sports Ten 3 HD',
        url: 'https://shoewiki.click/iit0e7qs-6560'
    },
    sony_sports_5: {
        name: 'Sony Sports Ten 5 HD',
        url: 'https://shoewiki.click/oay9sxar-3985'
    },
    ptv_sports: {
        name: 'PTV Sports HD',
        url: 'https://rigiy.st/live-tv?ch=ptvsports-pk'
    },
    star_sports1: {
        name: 'Star Sports 1 HD',
        url: 'https://rigiy.st/live-tv?ch=starsports1-in'
    }
};

const FOOTBALL_CHANNELS = {
    sky_pl: {
        name: 'Sky Sports Premier League (Server 1)',
        url: 'https://shoewiki.click/kzd3hrqz-4314'
    },
    sky_main: {
        name: 'Sky Sports Main Event (Server 2)',
        url: 'https://shoewiki.click/n58ajgfx-472'
    },
    tnt1: {
        name: 'TNT Sports 1 (Server 3)',
        url: 'https://shoewiki.click/e0lyrkhr-1002'
    },
    bein1fr: {
        name: 'beIN Sports 1 FR (Server 4)',
        url: 'https://shoewiki.click/gbw09ann-983'
    },
    movistar_laliga: {
        name: 'Movistar LaLiga (Server 5)',
        url: 'https://shoewiki.click/vowrwhdn-2491'
    }
};

const GENERIC_CHANNELS = {
    srv1: { name: 'Sky Sports Main Event (Server 1)', url: 'https://shoewiki.click/n58ajgfx-472' },
    srv2: { name: 'TNT Sports 1 (Server 2)', url: 'https://shoewiki.click/e0lyrkhr-1002' },
    srv3: { name: 'Willow Cricket HD (Server 3)', url: 'https://shoewiki.click/spd8gpoh-6586' },
    srv4: { name: 'beIN Sports 1 FR (Server 4)', url: 'https://shoewiki.click/gbw09ann-983' },
    srv5: { name: 'Sony Sports Ten 1 HD (Server 5)', url: 'https://shoewiki.click/toarnao3-525' }
};

function isWillow1Linear(u) {
    if (!u) return false;
    if (u.includes('c3BkOGdwb2gtNjU4Ng') || u.includes('spd8gpoh-6586')) return true;
    try {
        if (u.includes('id=')) {
            const b64 = u.split('id=')[1].split('&')[0];
            const dec = Buffer.from(b64, 'base64').toString('utf8');
            return dec.includes('spd8gpoh-6586');
        }
    } catch(e) {}
    return false;
}

function normalizeWillowMatch(m) {
    const alpha = m.stream_url_alpha || {};
    const bravo = m.stream_url_bravo || {};
    const rawCnp = m.CnpTV || {};

    const fastly1 = rawCnp.fastly_server1 || alpha['Fistly Server'] || alpha['Fastly Server'] || '';
    const amazon1 = rawCnp.amazon_server1 || alpha['Amazon Server'] || '';
    const akamai1 = rawCnp.akamai_server1 || alpha['Akamai Server'] || '';
    const cf1 = rawCnp.cloudfront_server1 || alpha['Cloudfront Server 1'] || alpha['CloudFront Server 1'] || alpha['Cloudfront Server'] || '';

    const fastly2 = rawCnp.fastly_server2 || bravo['Fistly Server'] || bravo['Fastly Server'] || '';
    const amazon2 = rawCnp.amazon_server2 || bravo['Amazon Server'] || '';
    const akamai2 = rawCnp.akamai_server2 || bravo['Akamai Server'] || '';
    const cf2 = rawCnp.cloudfront_server2 || bravo['Cloudfront Server 1'] || bravo['CloudFront Server 1'] || bravo['Cloudfront Server'] || '';

    const cnp = {
        fastly_server1: fastly1,
        amazon_server1: amazon1,
        akamai_server1: akamai1,
        cloudfront_server1: cf1,
        fastly_server2: fastly2,
        amazon_server2: amazon2,
        akamai_server2: akamai2,
        cloudfront_server2: cf2
    };

    let rawStreams = Array.isArray(m.streams) ? m.streams.map(st => {
        if (!st) return null;
        const u = st.url || st.link || st.stream_url || '';
        if (!u) return null;
        const k = st.drm_key || st.api || (st.kid && st.key ? `${st.kid}:${st.key}` : '');
        return {
            name: st.name || st.title || st.channel_name || 'Live Stream',
            url: u,
            type: st.type || (u.includes('.mpd') ? 'mpd' : (u.includes('.m3u8') ? 'm3u8' : '')),
            drm_key: k
        };
    }).filter(Boolean) : [];
    if (m.url && rawStreams.length === 0) rawStreams.push({ name: 'Live Stream', url: m.url });
    const cleanId = String(m.slug || m.id || m.match_id || m.event_name || m.title || '').replace(/^match-/, '');
    const title = m.event_name || m.name || m.title || m.synopsis || 'Live Cricket Event';
    const image = m.image || m.cover_image || m.poster || (m.event && m.event.logo) || (m.eventInfo && m.eventInfo.event_logo) || '';

    // Check specific matches to avoid false blanket linear channel assignment
    const isAusVsSa = /south africa.*australia|australia.*south africa/i.test(title);
    const isPakVsSl = /pakistan.*sri lanka|sri lanka.*pakistan/i.test(title);
    const isPakVsEng = /pakistan.*england|england.*pakistan/i.test(title);
    const isIndVsZim = /india.*zimbabwe|zimbabwe.*india/i.test(title);
    const isNzVsInd = /new zealand.*india|india.*new zealand/i.test(title);
    const isWbbl = /wbbl|womens big bash|big bash/i.test(title);
    const isCricket = isAusVsSa || isPakVsSl || isPakVsEng || isIndVsZim || isNzVsInd || isWbbl || /cricket|t20|odi|test/i.test(title);
    const isFootball = /vs.?|fc|united|city|everton|aston villa|arsenal|chelsea|liverpool|madrid|barcelona|premier league/i.test(title) && !isCricket;

    // Filter out PPV.ST and old adware / trend48 links
    rawStreams = rawStreams.filter(st => {
        if (!st || !st.url) return false;
        if (st.url.includes('ppv.st') || st.url.includes('bintv-sources') || st.url.includes('pages.dev') || st.url.includes('trend48')) return false;
        return true;
    });
    const firstKeyed = rawStreams.find(st => st.drm_key);
    const derivedKey = firstKeyed ? firstKeyed.drm_key : '';

    const hasCnp = Object.values(cnp).some(v => typeof v === 'string' && v.trim().length > 0 && !v.includes('pages.dev'));
    const isLive = hasCnp || rawStreams.length > 0;
    const status = isLive ? 'LIVE' : (m.status ? m.status.toUpperCase() : 'UPCOMING');

    const evInfo = m.event || m.eventInfo || {};
    let time = m.time || m.start_time || m.date || evInfo.startTimeIST || evInfo.startTime || (isLive ? 'LIVE NOW' : 'Upcoming');
    if (m.time && !m.time.toLowerCase().startsWith('live now') && m.time.toLowerCase() !== 'upcoming') {
        time = m.time;
    } else if (isAusVsSa && (!m.time || m.time === 'Upcoming')) {
        time = 'LIVE NOW • Test Series';
    } else if (isPakVsSl && (!m.time || m.time === 'Upcoming')) {
        time = 'LIVE NOW • ODI Tri-Series';
    } else if (isPakVsEng && (!m.time || m.time === 'Upcoming')) {
        time = 'LIVE NOW • ODI Tri-Series';
    } else if (isIndVsZim && (!m.time || m.time === 'Upcoming')) {
        time = 'LIVE NOW • Bilateral Series';
    } else if (isNzVsInd && (!m.time || m.time === 'Upcoming')) {
        time = 'LIVE NOW • Prime Video';
    }

    const sport = m.sport || m.category || m.Category || m.cat || evInfo.category || (isCricket ? 'Cricket' : (isFootball ? 'Football' : 'Sports'));
    const drmKey = m.drm_key || derivedKey || '';

    return {
        id: cleanId,
        match_id: cleanId,
        event_name: title,
        title: title,
        synopsis: m.synopsis || title,
        image: image,
        cover_image: image,
        status: status,
        time: time,
        sport: sport,
        drm_key: drmKey,
        streams: rawStreams,
        CnpTV: cnp,
        stream_url_alpha: alpha,
        stream_url_bravo: bravo
    };
}

async function syncWillow() {
    console.log('🔄 Syncing Willow & Cricbuzz Live Matches from multiple redundant upstreams...');
    const matchMap = new Map();
    let sourcesSucceeded = 0;

    for (const src of WILLOW_SOURCES) {
        try {
            console.log(`Fetching Willow from upstream: ${src}`);
            const text = await fetchEndpoint(src);
            const data = JSON.parse(text);
            let rawList = data.Matches || data.matches || data.events || (Array.isArray(data) ? data : []);
            if (Array.isArray(data.events)) {
                rawList = data.events.filter(e => {
                    const cat = String(e.cat || (e.event && e.event.category) || '').toLowerCase();
                    return cat === 'cricket' || /willow|cricket|t20|odi|test|bbl|ipl/i.test(JSON.stringify(e.streams || '') + ' ' + (e.title || ''));
                });
            }
            if (Array.isArray(data.matches)) {
                rawList = data.matches.filter(e => {
                    const cat = String(e.Category || e.category || '').toLowerCase();
                    return cat === 'cricket' || /willow|cricket|t20|odi|test|bbl|ipl/i.test(JSON.stringify(e.streams || '') + ' ' + (e.event_name || ''));
                });
            }
            if ((!rawList || rawList.length === 0) && data && (data['Live Events'] || data['Upcoming Events'])) {
                rawList = (data['Live Events'] || []).concat(data['Upcoming Events'] || []).filter(e => e.category === 'Cricket' || /cricket|test|odi|t20/i.test(e.name || ''));
            }
            if (Array.isArray(rawList) && rawList.length > 0) {
                sourcesSucceeded++;
                rawList.forEach(m => {
                    const norm = normalizeWillowMatch(m);
                    if (!norm.id) return;
                    if (!matchMap.has(norm.id)) {
                        matchMap.set(norm.id, norm);
                    } else {
                        const existing = matchMap.get(norm.id);
                        Object.keys(norm.CnpTV).forEach(k => {
                            if (!existing.CnpTV[k] && norm.CnpTV[k]) {
                                existing.CnpTV[k] = norm.CnpTV[k];
                            }
                        });
                        if (!existing.drm_key && norm.drm_key) existing.drm_key = norm.drm_key;
                        if (norm.streams && norm.streams.length > 0) {
                            norm.streams.forEach(st => {
                                if (isWillow1Linear(st.url) && !/south africa.*australia|australia.*south africa/i.test(existing.event_name)) return;
                                if (!existing.streams.some(es => es.url === st.url)) {
                                    existing.streams.push(st);
                                }
                            });
                        }
                        if (!/south africa.*australia|australia.*south africa/i.test(existing.event_name)) {
                            existing.streams = (existing.streams || []).filter(st => !isWillow1Linear(st.url));
                        }
                        if (!existing.image && norm.image) {
                            existing.image = norm.image;
                            existing.cover_image = norm.image;
                        }
                        if (norm.status === 'LIVE') existing.status = 'LIVE';
                        if (norm.time && norm.time !== 'Upcoming' && norm.time !== 'LIVE NOW' && (!existing.time || existing.time === 'Upcoming' || existing.time === 'LIVE NOW')) {
                            existing.time = norm.time;
                        }
                    }
                });
            }
        } catch (err) {
            console.warn(`⚠️ Upstream ${src} temporarily unavailable:`, err.message);
        }
    }

    const matches = Array.from(matchMap.values());
    if (matches.length > 0) {
        const dataDir = path.join(__dirname, '..', 'data');
        if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
        const filePath = path.join(dataDir, 'willow.json');

        function getWillowSignature(ms) {
            return ms.map(m => `${m.id || m.match_id || ''}|${JSON.stringify(m.streams || [])}|${JSON.stringify(m.CnpTV || {})}|${m.drm_key || ''}`).sort().join('\n');
        }

        let hasChanged = true;
        if (fs.existsSync(filePath)) {
            try {
                const oldData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
                const oldSig = getWillowSignature(oldData.Matches || []);
                const newSig = getWillowSignature(matches);
                const hoursSince = (Date.now() - fs.statSync(filePath).mtimeMs) / (1000 * 60 * 60);
                if (oldSig === newSig && hoursSince < 6) {
                    hasChanged = false;
                }
            } catch (e) {
                hasChanged = true;
            }
        }

        if (!hasChanged) {
            console.log('⚡ Willow matches & stream links are unchanged. Keeping existing feed (no dummy commit).');
            return true;
        }

        const payload = {
            last_updated: new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }) + ' IST',
            sources_checked: WILLOW_SOURCES.length,
            sources_active: sourcesSucceeded,
            Matches: matches
        };
        fs.writeFileSync(filePath, JSON.stringify(payload, null, 2), 'utf8');
        console.log(`✅ Saved ${matches.length} unified matches from ${sourcesSucceeded} active sources to ${filePath}`);
        return true;
    }
    return false;
}

async function syncSonyM3U8() {
    console.log('🔄 Syncing Sony Liv Direct M3U8 Feeds (Universal iOS & PC)...');

    function extractLiveToken(str) {
        if (!str) return null;
        const m = String(str).match(/(hdnea=exp=(\d+)[^"'\s&<>]+)/i);
        if (m && m[2]) {
            const expSec = parseInt(m[2], 10);
            if ((Date.now() / 1000) < (expSec - 300)) {
                return m[1];
            }
        }
        return null;
    }

    for (const src of SONY_M3U8_SOURCES) {
        try {
            console.log(`Fetching Sony M3U8 from: ${src}`);
            const body = await fetchEndpoint(src);
            const liveToken = extractLiveToken(body);
            const channels = [];

            if (src.endsWith('.m3u')) {
                const lines = body.split('\n');
                for (let i = 0; i < lines.length; i++) {
                    if (lines[i].startsWith('#EXTINF:')) {
                        const idMatch = lines[i].match(/tvg-id="([^"]+)"/);
                        const nameMatch = lines[i].match(/tvg-name="([^"]+)"/);
                        const nameParts = lines[i].split(',');
                        const rawName = nameParts.length > 1 ? nameParts[1].trim() : (nameMatch ? nameMatch[1].trim() : '');
                        let streamUrl = '';
                        for (let j = i + 1; j < lines.length; j++) {
                            const trimmed = lines[j].trim();
                            if (trimmed && !trimmed.startsWith('#')) {
                                streamUrl = trimmed;
                                break;
                            }
                        }
                        if (!streamUrl) continue;

                        let id = idMatch ? idMatch[1].trim() : '';
                        const cName = ((nameMatch ? nameMatch[1] : '') + ' ' + rawName).toLowerCase();
                        if (!id) {
                            if (cName.includes('sports 1') || cName.includes('ten 1') || cName.includes('ten1')) id = cName.includes('hd') ? 'ten1-hd' : 'ten1';
                            else if (cName.includes('sports 2') || cName.includes('ten 2') || cName.includes('ten2')) id = cName.includes('hd') ? 'ten2-hd' : 'ten2';
                            else if (cName.includes('sports 3') || cName.includes('ten 3') || cName.includes('ten3')) id = cName.includes('hd') ? 'ten3-hd' : 'ten3';
                            else if (cName.includes('sports 4') || cName.includes('ten 4') || cName.includes('ten4')) {
                                if (cName.includes('telugu')) id = 'ten4';
                                else if (cName.includes('tamil')) id = 'ten4-tamil';
                                else id = 'ten4-hd';
                            }
                            else if (cName.includes('sports 5') || cName.includes('ten 5') || cName.includes('six')) id = cName.includes('hd') ? 'ten5-hd' : 'ten5';
                            else if (cName.includes('entertainment') || cName.includes('set')) id = cName.includes('hd') ? 'set-hd' : 'set';
                            else if (cName.includes('sab')) id = cName.includes('hd') ? 'sab-hd' : 'sab';
                            else if (cName.includes('max 2')) id = 'max2';
                            else if (cName.includes('max')) id = cName.includes('hd') ? 'max-hd' : 'max';
                            else if (cName.includes('pix')) id = cName.includes('hd') ? 'pix-hd' : 'pix';
                            else if (cName.includes('marathi')) id = 'marathi';
                            else if (cName.includes('pal')) id = 'pal';
                            else if (cName.includes('aath')) id = 'aath';
                            else if (cName.includes('yay')) id = 'yay';
                            else if (cName.includes('earth')) id = 'earth-hd';
                            else if (cName.includes('wah')) id = 'wah';
                        }

                        // Fix Ten 5 HD Akamai CDN failover path if needed
                        if (id === 'ten5-hd' && streamUrl.includes('2020593/TEN5HD/')) {
                            streamUrl = streamUrl.replace('2020593/TEN5HD/', '2020593/SONYSIXHD/');
                        }

                        // Refresh expired token with live token if available
                        if (liveToken && (!streamUrl.includes('hdnea=exp=') || extractLiveToken(streamUrl) === null)) {
                            streamUrl = streamUrl.split('?')[0] + '?' + liveToken;
                        }

                        if (id && streamUrl) {
                            channels.push({
                                id: id,
                                name: rawName || (nameMatch ? nameMatch[1] : id),
                                raw_url: streamUrl,
                                proxied_url: 'https://aryan-sony.pages.dev/api/proxy?url=' + encodeURIComponent(streamUrl),
                                backup_proxied_url: 'https://stream-through-spark.lovable.app/api/proxy?u=' + encodeURIComponent(streamUrl)
                            });
                        }
                    }
                }
            }

            // If no channels parsed from M3U or JSON source, synthesize using universal liveToken & base map
            if (channels.length === 0 && liveToken) {
                for (const def of SONY_DISHMT_CHANNELS) {
                    const fullUrl = def.base + '?' + liveToken;
                    channels.push({
                        id: def.id,
                        name: def.name,
                        raw_url: fullUrl,
                        proxied_url: 'https://aryan-sony.pages.dev/api/proxy?url=' + encodeURIComponent(fullUrl),
                        backup_proxied_url: 'https://stream-through-spark.lovable.app/api/proxy?u=' + encodeURIComponent(fullUrl)
                    });
                }
            }

            if (channels.length > 0) {
                const sample = channels[0];
                if (sample && extractLiveToken(sample.raw_url) === null && !liveToken) {
                    console.log(`⚠️ Tokens in ${src} are expired. Trying next source...`);
                    continue;
                }

                const dataDir = path.join(__dirname, '..', 'data');
                if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
                const filePath = path.join(dataDir, 'sony_m3u8.json');

                function getSonySignature(chs) {
                    return chs.map(c => `${c.id || ''}|${c.raw_url || ''}`).sort().join('\n');
                }

                let hasChanged = true;
                if (fs.existsSync(filePath)) {
                    try {
                        const oldData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
                        const oldSig = getSonySignature(oldData.channels || []);
                        const newSig = getSonySignature(channels);
                        const hoursSince = (Date.now() - fs.statSync(filePath).mtimeMs) / (1000 * 60 * 60);
                        if (oldSig === newSig && hoursSince < 6) {
                            hasChanged = false;
                        }
                    } catch (e) {
                        hasChanged = true;
                    }
                }

                if (!hasChanged) {
                    console.log('⚡ Sony M3U8 channels are unchanged. Keeping existing feed (no dummy commit).');
                    return true;
                }

                const payload = {
                    last_updated: new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }) + ' IST',
                    source: src,
                    channels: channels
                };
                fs.writeFileSync(filePath, JSON.stringify(payload, null, 2), 'utf8');
                console.log(`✅ Saved ${channels.length} Sony M3U8 channels to ${filePath}`);
                return true;
            }
        } catch (err) {
            console.warn(`⚠️ Failed to fetch Sony M3U8 from ${src}:`, err.message);
        }
    }
    return false;
}


async function syncEvents() {
    console.log('🔄 Syncing own live events (Football & Cricket)...');
    try {
        const fetchJson = async (url) => {
            try {
                const text = await fetchEndpoint(url);
                return JSON.parse(text);
            } catch (e) {
                return null;
            }
        };

        const [allinoneRes, monirRes, srhadyWillow] = await Promise.all([
            fetchJson('https://json-v10.pages.dev/Data/events/allinone.json'),
            fetchJson('https://raw.githubusercontent.com/sm-monirulislam/Upcoming-and-Live-Sports-Data/main/Sports_data.json'),
            fetchJson('https://raw.githubusercontent.com/srhady/willow-event/refs/heads/main/live_sports.json')
        ]);

        const isActiveEvent = (ev) => {
            if (!ev) return false;
            const st = String(ev.status || '').toLowerCase();
            if (st === 'ended' || st === 'finished' || st === 'completed') return false;
            const parseIst = (s) => {
                if (!s) return 0;
                const m = String(s).match(/^(\d{4})-(\d{2})-(\d{2})[\sT](\d{2}):(\d{2})(?::(\d{2}))?/);
                return m ? new Date(`${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6] || '00'}+05:30`).getTime() : (new Date(s).getTime() || 0);
            };
            const endMs = parseIst(ev.event && ev.event.endTimeIST);
            const startMs = parseIst(ev.event && ev.event.startTimeIST);
            const nowMs = Date.now();
            if (endMs > 0 && nowMs > endMs + 15 * 60 * 1000) return false;
            if (!endMs && st !== 'live' && startMs > 0) {
                const maxDur = ((ev.cat || '').toLowerCase().includes('cricket') || (ev.event && String(ev.event.category || '').toLowerCase() === 'cricket')) ? 9 * 3600 * 1000 : 3.5 * 3600 * 1000;
                if (nowMs > startMs + maxDur) return false;
            }
            return true;
        };

        const footballEvents = [];
        const cricketEvents = [];

        if (allinoneRes && Array.isArray(allinoneRes.events)) {
            allinoneRes.events.forEach(ev => {
                if (!isActiveEvent(ev)) return;
                const cat = String((ev.event && ev.event.category) || ev.cat || '').toLowerCase();
                const normEv = {
                    id: String(ev.id || ev.slug || ''),
                    title: ev.title || (ev.event && ev.event.name) || 'Live Event',
                    slug: ev.slug || '',
                    cat: ev.cat || 'Sports',
                    status: ev.status || 'live',
                    event: ev.event || { name: ev.title, category: cat },
                    dashStreams: (ev.streams || []).filter(s => s && s.link).map(s => ({
                        title: s.title || 'Stream',
                        type: (s.type === 'mpd' || s.link.includes('.mpd')) ? 'dash' : 'hls',
                        url: s.link,
                        key: s.api || ''
                    }))
                };
                if (cat === 'cricket') cricketEvents.push(normEv);
                else footballEvents.push(normEv);
            });
        }

        if (monirRes && Array.isArray(monirRes.matches)) {
            monirRes.matches.forEach((m, idx) => {
                if (!m || String(m.status || '').toUpperCase() === 'ENDED') return;
                const cat = String(m.Category || m.category || 'football').toLowerCase();
                const title = m.event_name || ((m.eventInfo && m.eventInfo.teamA && m.eventInfo.teamB) ? `${m.eventInfo.teamA} vs ${m.eventInfo.teamB}` : 'Live Match');
                const targetList = cat === 'cricket' ? cricketEvents : footballEvents;
                const keyNorm = title.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 12);
                if (targetList.some(e => e.title.toLowerCase().replace(/[^a-z0-9]/g, '').includes(keyNorm))) return;
                const ei = m.eventInfo || {};
                targetList.push({
                    id: `monir-${idx}`,
                    title,
                    slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                    cat: cat === 'cricket' ? 'Cricket' : 'Football',
                    status: String(m.status || 'live').toLowerCase(),
                    event: {
                        name: ei.eventName || title,
                        category: cat === 'cricket' ? 'Cricket' : 'Football',
                        teamA: ei.teamA || '',
                        teamB: ei.teamB || '',
                        startTimeIST: ei.startTime || ''
                    },
                    dashStreams: (m.streams || []).filter(s => s && s.stream_url).map(s => ({
                        title: s.channel_name || 'Stream',
                        type: (s.stream_url.includes('.mpd') || (s.kid && s.key)) ? 'dash' : 'hls',
                        url: s.stream_url,
                        key: (s.kid && s.key) ? `${s.kid}:${s.key}` : ''
                    }))
                });
            });
        }

        if (srhadyWillow && srhadyWillow.Matches && Array.isArray(srhadyWillow.Matches)) {
            srhadyWillow.Matches.forEach(m => {
                const exists = cricketEvents.some(ce => ce.title && ce.title.toLowerCase().includes((m.title || '').toLowerCase().slice(0, 10)));
                if (!exists && m.match_id) {
                    cricketEvents.push({
                        id: m.match_id,
                        title: m.title || 'Cricket Event',
                        slug: (m.title || '').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                        cat: 'Live Events',
                        status: 'live',
                        event: {
                            name: m.title,
                            category: 'Cricket',
                            teamA: m.team_1 || 'Team A',
                            teamB: m.team_2 || 'Team B',
                            startTimeIST: m.time_stamp || ''
                        },
                        dashStreams: (m.channels || []).map(ch => ({
                            title: ch.name || 'Stream',
                            type: ch.type || (ch.url && ch.url.includes('.mpd') ? 'dash' : 'hls'),
                            url: ch.url,
                            key: ch.key
                        }))
                    });
                }
            });
        }

        const eventsDir = path.join(__dirname, '..', 'data', 'events');
        if (!fs.existsSync(eventsDir)) fs.mkdirSync(eventsDir, { recursive: true });

        const nowIST = new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }) + ' IST';

        if (footballEvents.length > 0) {
            fs.writeFileSync(path.join(eventsDir, 'football.json'), JSON.stringify({
                last_updated: nowIST,
                source: "AryanStreams Official Feed",
                events: footballEvents
            }, null, 2), 'utf8');
            console.log(`✅ Saved ${footballEvents.length} football events to data/events/football.json`);
        }

        if (cricketEvents.length > 0) {
            fs.writeFileSync(path.join(eventsDir, 'cricket.json'), JSON.stringify({
                last_updated: nowIST,
                source: "AryanStreams Official Feed",
                events: cricketEvents
            }, null, 2), 'utf8');
            console.log(`✅ Saved ${cricketEvents.length} cricket events to data/events/cricket.json`);
        }

        if (footballEvents.length > 0 || cricketEvents.length > 0) {
            fs.writeFileSync(path.join(eventsDir, 'all.json'), JSON.stringify({
                last_updated: nowIST,
                source: "AryanStreams Official Feed",
                football_count: footballEvents.length,
                cricket_count: cricketEvents.length,
                events: [...footballEvents, ...cricketEvents]
            }, null, 2), 'utf8');
            console.log(`✅ Saved ${footballEvents.length + cricketEvents.length} total events to data/events/all.json`);
            return true;
        }
    } catch (e) {
        console.warn('⚠️ syncEvents error:', e.message);
    }
    return false;
}

async function syncVercelLive() {
    console.log("🔄 Syncing live streams from Vercel API...");
    try {
        const text = await new Promise((resolve, reject) => {
            const req = https.get("https://newwwwapiiiiii-self.vercel.app/main", {
                headers: {
                    "Referer": "https://grandprixgear.pages.dev/1?id=f1_atv",
                    "Origin": "https://grandprixgear.pages.dev",
                    "User-Agent": "Mozilla/5.0"
                }
            }, (res) => {
                if (res.statusCode !== 200) {
                    return reject(new Error("Status " + res.statusCode));
                }
                let data = "";
                res.on("data", chunk => data += chunk);
                res.on("end", () => resolve(data));
            });
            req.on("error", reject);
            req.setTimeout(8000, () => req.destroy(new Error("Timeout")));
        });

        const list = JSON.parse(text);
        if (Array.isArray(list) && list.length > 0) {
            const targetPath = path.join(__dirname, "..", "data", "live_streams.json");
            fs.writeFileSync(targetPath, JSON.stringify(list, null, 2), "utf8");
            console.log(`✅ Saved ${list.length} dynamic streams to data/live_streams.json`);
            return true;
        }
    } catch(err) {
        console.warn("⚠️ syncVercelLive error:", err.message);
    }
    return false;
}

async function syncTrendyChannels() {
    console.log("🔄 Syncing Trend v2 live & upcoming events (auto-discovering active mirror)...");
    let ok = false;
    const trendyPath = path.join(__dirname, '..', 'data', 'events', 'trendy.json');
    const candidateHosts = ['https://rigiy.st', 'https://trengdft.st', 'https://pijirege.st'];
    if (fs.existsSync(trendyPath)) {
        try {
            const prev = JSON.parse(fs.readFileSync(trendyPath, 'utf8'));
            if (prev && prev.site_base && !candidateHosts.includes(prev.site_base)) {
                candidateHosts.unshift(prev.site_base.replace(/\/+$/, ''));
            }
        } catch (e) {}
    }

    for (const candidate of candidateHosts) {
        try {
            const resp = await fetch(candidate + '/', { redirect: 'follow', signal: AbortSignal.timeout(6000) });
            if (!resp.ok) continue;
            const html = await resp.text();
            const m = html.match(/var\s+EVENTS\s*=\s*(\{[\s\S]*?\});\s*\n/);
            if (m) {
                const siteMatch = html.match(/var\s+SITE\s*=\s*['"]([^'"]+)['"]/i);
                let activeSiteBase = (siteMatch && siteMatch[1]) ? siteMatch[1].replace(/\/+$/, '') : '';
                if (!activeSiteBase) {
                    try { activeSiteBase = new URL(resp.url).origin; } catch (e) { activeSiteBase = candidate; }
                }
                // Verify activeSiteBase/live-tv actually responds 200; otherwise fall back to candidate origin
                try {
                    const testLive = await fetch(activeSiteBase + '/live-tv?ch=willow-usa', { signal: AbortSignal.timeout(4000) });
                    if (!testLive.ok) activeSiteBase = candidate;
                } catch (e) {
                    activeSiteBase = candidate;
                }

                const parsed = JSON.parse(m[1]);
                const byDate = (parsed && parsed.byDate) || {};
                const eventsList = [];
                const seen = new Set();
                Object.keys(byDate).sort().forEach(dk => {
                    const cats = byDate[dk] || {};
                    Object.keys(cats).forEach(cat => {
                        const list = cats[cat] || [];
                        list.forEach(item => {
                            if (!item || !item.pathPart || seen.has(item.pathPart)) return;
                            seen.add(item.pathPart);
                            eventsList.push({
                                id: item.pathPart,
                                title: item.t || '',
                                category: cat,
                                date: Number(item.start || 0),
                                tm: item.tm || '',
                                isLive: String(item.tm || '').toLowerCase() === 'live' || Number(item.start || 0) === 0,
                                watch_url: activeSiteBase + '/event/' + encodeURIComponent(item.pathPart)
                            });
                        });
                    });
                });
                if (eventsList.length > 0) {
                    const eventsDir = path.join(__dirname, '..', 'data', 'events');
                    if (!fs.existsSync(eventsDir)) fs.mkdirSync(eventsDir, { recursive: true });
                    fs.writeFileSync(trendyPath, JSON.stringify({
                        updated_at: new Date().toISOString(),
                        site_base: activeSiteBase,
                        total: eventsList.length,
                        events: eventsList
                    }, null, 2), 'utf8');
                    console.log(`✅ Saved ${eventsList.length} Trend v2 events (site_base=${activeSiteBase}) to data/events/trendy.json`);
                    ok = true;
                    break;
                }
            }
        } catch (e) {
            console.warn(`⚠️ syncTrendyChannels (${candidate}) error:`, e.message);
        }
    }

    try {
        const res = await fetch('https://trendy48.online/live-tv', { signal: AbortSignal.timeout(4000) });
        const text = await res.text();
        const regex = /data-slug=["']([^"']+)["']\s+data-name=["']([^"']+)["']/gi;
        let match;
        const channels = [];
        while ((match = regex.exec(text)) !== null) {
            channels.push({
                slug: match[1],
                name: match[2],
                url: 'https://rigiy.st/live-tv?ch=' + match[1],
                embed_url: 'https://rigiy.st/live-tv?ch=' + match[1]
            });
        }
        if (channels.length > 0) {
            const targetPath = path.join(__dirname, "..", "data", "trendy_channels.json");
            fs.writeFileSync(targetPath, JSON.stringify({
                updated_at: new Date().toISOString(),
                total: channels.length,
                channels: channels
            }, null, 2), "utf8");
            ok = true;
        }
    } catch (e) {}
    return ok;
}

async function syncDynamicChannels() {
    console.log('🔄 Syncing dynamic external channels & match streams (sportlink-json, cust-1zx, allinone, Sports_data)...');
    const fetchJson = async (url) => {
        try {
            const text = await fetchEndpoint(url);
            return JSON.parse(text);
        } catch (e) {
            return null;
        }
    };

    const [sl, cust, allinone, monir] = await Promise.all([
        fetchJson('https://sportlink-json.pages.dev/id.json'),
        fetchJson('https://cust-1zx.pages.dev/links.json'),
        fetchJson('https://json-v10.pages.dev/Data/events/allinone.json'),
        fetchJson('https://raw.githubusercontent.com/sm-monirulislam/Upcoming-and-Live-Sports-Data/main/Sports_data.json')
    ]);

    const channelsMap = {};
    const eventsMap = {};

    function setDynChannel(id, entry) {
        if (!id || !entry || !entry.url) return;
        if (entry.url.includes('lovable.app') || entry.url.includes('test-streams.mux.dev')) return;
        const k = String(id).trim().toLowerCase();
        if (!k) return;
        channelsMap[k] = entry;
    }

    function extractWrapperList(arr) {
        if (!Array.isArray(arr)) return;
        for (const item of arr) {
            if (!item || !item.id || !item.iframeSrc) continue;
            const u = String(item.iframeSrc);
            if (u.includes('drm?url=')) {
                const raw = u.split('drm?url=')[1];
                const mpd = raw.split('?')[0].split('|')[0].trim();
                const km = raw.match(/(?:drmLicense=|keys=)([0-9a-fA-F]{32}:[0-9a-fA-F]{32})/);
                if (mpd && km) {
                    const [kid, key] = km[1].toLowerCase().split(':');
                    setDynChannel(item.id, {
                        type: 'mpd',
                        name: item.name || item.id,
                        url: mpd,
                        kid,
                        key
                    });
                }
            } else if (/[?&]url=https?:\/\//i.test(u)) {
                try {
                    const rawUrl = decodeURIComponent(u.split(/[?&]url=/i)[1].split('|')[0]).trim();
                    if (rawUrl.includes('.m3u8')) {
                        setDynChannel(item.id, {
                            type: 'm3u8',
                            name: item.name || item.id,
                            url: rawUrl,
                            needsProxy: rawUrl.includes('sxcce.dpdns.org') || rawUrl.includes('slivcdn.com') || rawUrl.includes('fancode.com')
                        });
                    }
                } catch (e) {}
            }
        }
    }

    extractWrapperList(cust && cust.iframes);
    extractWrapperList(sl);

    function normalizeStreamId(title, idx) {
        return String(title || `stream_${idx}`).toLowerCase().replace(/[^a-z0-9]/g, '_') + '_' + idx;
    }

    if (allinone && Array.isArray(allinone.events)) {
        for (const ev of allinone.events) {
            if (!ev || String(ev.status || '').toLowerCase() === 'ended') continue;
            const evStreams = [];
            (ev.streams || []).forEach((s, idx) => {
                if (!s || !s.link) return;
                const sid = normalizeStreamId(s.title, idx);
                let kid = '', key = '';
                if (s.api && String(s.api).includes(':')) {
                    const parts = String(s.api).trim().toLowerCase().split(':');
                    kid = parts[0];
                    key = parts[1];
                }
                const entry = {
                    stream_id: sid,
                    title: s.title || `Stream ${idx + 1}`,
                    type: (s.type === 'mpd' || s.link.includes('.mpd')) ? 'mpd' : 'm3u8',
                    url: s.link,
                    kid,
                    key
                };
                evStreams.push(entry);
            });
            if (evStreams.length > 0) {
                const payload = { title: ev.title || 'Live Event', status: ev.status || 'live', streams: evStreams };
                if (ev.id !== undefined) eventsMap[String(ev.id).toLowerCase()] = payload;
                if (ev.slug) eventsMap[String(ev.slug).toLowerCase()] = payload;
                const compactSlug = String(ev.title || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
                if (compactSlug) eventsMap[compactSlug] = payload;
            }
        }
    }

    if (monir && Array.isArray(monir.matches)) {
        monir.matches.forEach((m, mIdx) => {
            if (!m || String(m.status || '').toUpperCase() === 'ENDED') return;
            const evStreams = (m.streams || []).filter(s => s && s.stream_url).map((s, idx) => ({
                stream_id: normalizeStreamId(s.channel_name, idx),
                title: s.channel_name || `Stream ${idx + 1}`,
                type: (s.stream_url.includes('.mpd') || (s.kid && s.key)) ? 'mpd' : 'm3u8',
                url: s.stream_url,
                kid: String(s.kid || '').toLowerCase(),
                key: String(s.key || '').toLowerCase()
            }));
            if (evStreams.length > 0) {
                const slug = String(m.event_name || `match_${mIdx}`).toLowerCase().replace(/[^a-z0-9]+/g, '');
                if (slug && !eventsMap[slug]) {
                    eventsMap[slug] = { title: m.event_name || 'Live Match', status: String(m.status || 'live').toLowerCase(), streams: evStreams };
                }
            }
        });
    }

    const chKeys = Object.keys(channelsMap);
    const evKeys = Object.keys(eventsMap);
    if (chKeys.length > 0 || evKeys.length > 0) {
        const dataDir = path.join(__dirname, '..', 'data');
        if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
        const outPath = path.join(dataDir, 'channels_dynamic.json');
        const payload = {
            last_updated: new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }) + ' IST',
            channel_count: chKeys.length,
            event_count: evKeys.length,
            channels: channelsMap,
            events: eventsMap
        };
        fs.writeFileSync(outPath, JSON.stringify(payload, null, 2), 'utf8');
        console.log(`✅ Saved ${chKeys.length} dynamic channels & ${evKeys.length} events to data/channels_dynamic.json`);
        return true;
    }
    return false;
}

async function syncPpvEvents() {
    console.log('🔄 Syncing PPV.ms multi-sport streams...');
    const endpoints = ['https://api.ppv.ms/api/streams', 'https://api.ppv.st/api/streams'];
    for (const url of endpoints) {
        try {
            const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(8000) });
            if (!res.ok) continue;
            const data = await res.json();
            if (data && Array.isArray(data.streams) && data.streams.length > 0) {
                const eventsDir = path.join(__dirname, '..', 'data', 'events');
                if (!fs.existsSync(eventsDir)) fs.mkdirSync(eventsDir, { recursive: true });
                const outPath = path.join(eventsDir, 'ppv.json');
                fs.writeFileSync(outPath, JSON.stringify({
                    updated_at: new Date().toISOString(),
                    source: url,
                    streams: data.streams
                }), 'utf8');
                const totalStreams = data.streams.reduce((acc, c) => acc + ((c.streams && c.streams.length) || 0), 0);
                console.log(`✅ Saved ${data.streams.length} PPV.ms categories (${totalStreams} streams) to data/events/ppv.json`);
                return true;
            }
        } catch (e) {
            console.warn(`⚠️ syncPpvEvents (${url}) error:`, e.message);
        }
    }
    return false;
}

async function main() {
    const vOk = await syncVercelLive();
    const sOk = await syncSports();
    const wOk = await syncWillow();
    const mOk = await syncSonyM3U8();
    const tOk = await syncTrendyChannels();
    const eOk = await syncEvents();
    const pOk = await syncPpvEvents();
    const dOk = await syncDynamicChannels();
    if (!sOk && !wOk && !mOk && !eOk && !tOk && !pOk && !dOk) {
        console.error('❌ Failed to sync any feeds');
        process.exit(1);
    }
    console.log('🎉 All live feeds (Sports, Willow, Sony M3U8, Trendy Master, PPV.ms, Dynamic Channels & Own Events) successfully synchronized!');
}

main();

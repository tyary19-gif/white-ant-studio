const builtin = [
  "images/16b027a0320ed6d922b4.webp",
  "images/ae7362f516597c52db0b.webp",
  "images/7442fb7d9a435885136c.webp",
  "images/c3125154fb8a1340b131.webp",
  "images/55b5365bc2973ea58f06.webp",
  "images/c54b7f6255ccaa177c80.webp",
  "images/c9b6b52f124937b2da0d.webp",
  "images/2f5d878455d4fc749ab3.webp",
];
const portraits = [
  "images/02f8ddecd966266d947e.webp",
  "images/f05269f64ac05c737ac7.webp",
  "images/775f7a55ecb7459de6e0.webp",
  "images/9f46fad28d6d4d7882db.webp",
  "images/1508470c5073d4d4359e.webp",
  "images/b3bdae6ac948cf5fa73d.webp",
  "images/86572e07cf8da18038e2.webp",
  "images/8f16d0cd6965aa67a384.webp",
];
const guildBG = "images/c6c597c2aeb1b663e9d0.webp";
const builtinBG = {
  "흰개미 소굴": "images/c887f922f18445dbfe73.webp",
  대장간: "images/85c17bb6c7699f3b114a.webp",
  정육점: "images/d387b9ba2ea3bf0e7bac.webp",
  "연금술 공방": "images/05dfced120fff8a81bb3.webp",
  고아원: "images/5623587149a808eca4a9.webp",
  선술집: "images/d965e20a6674ebc118c8.webp",
  중앙광장: "images/7d402ef8a73962cd8a2b.webp",
  법정: "images/8b01b7344ba23a440f0b.webp",
  "제크리의 숙소": "images/b5fe93d92b6e30d5ffee.webp",
};
const aliases = {
  해체소: "흰개미 소굴",
  숙소: "제크리의 숙소",
  광장: "중앙광장",
};
const $ = (id) => document.getElementById(id),
  emotions = [
    "기본",
    "인사",
    "호응",
    "감탄",
    "놀람",
    "화남",
    "슬픔",
    "감사",
    "체념",
    "하트",
    "각성",
  ],
  frames = [0, 0, 1, 3, 2, 5, 6, 8, 7];
let i = 0,
  p = 0,
  aff = 0,
  trust = 0,
  timer,
  sound;
const sample = [
  "제크리! 오늘은 조금 늦었네?",
  "요즘 해체 의뢰가 부쩍 늘긴 했지.",
  "그 커다란 와이번을 혼자 처리했다고?",
  "잠깐… 이 인식표는 어디서 발견한 거야?",
  "또 사망 기록을 멋대로 수정한 거야?",
  "이 사람, 어제까지만 해도 나한테 인사했는데.",
  "고마워. 네가 있어서 정말 다행이야.",
  "오늘은 여기까지만 하자. 조금 지쳤어.",
];
const characterAssets = {
  "에다|기본": {
    pic: "images/09aafc543805e3a3ede9.webp",
    portrait: "images/37d01f2cd52fbf950fef.webp",
  },
  "에다|인사": {
    pic: "images/8296408feb571354fcfd.webp",
    portrait: "images/e488b364b73ac5d28311.webp",
  },
  "에다|호응": {
    pic: "images/32af208b3193dbac1778.webp",
    portrait: "images/6bf8f8bd9c8c5993bc20.webp",
  },
  "에다|감탄": {
    pic: "images/b2de92b731c9455e827f.webp",
    portrait: "images/37f89a13a1d2745f3d73.webp",
  },
  "에다|놀람": {
    pic: "images/e99e752ee3184a520d1f.webp",
    portrait: "images/faf43b9d2228ac0938ed.webp",
  },
  "에다|화남": {
    pic: "images/d9f784208160bac5bde1.webp",
    portrait: "images/c1c43aa974fb436d79cc.webp",
  },
  "에다|슬픔": {
    pic: "images/0aff887c9a442077d9f1.webp",
    portrait: "images/f69e69973178208e15f7.webp",
  },
  "에다|감사": {
    pic: "images/ae56f95c87238c2355fa.webp",
    portrait: "images/bdb84ec7b54b9e081330.webp",
  },
  "에다|체념": {
    pic: "images/71050fad818f654a6409.webp",
    portrait: "images/e6bdf2ce3db217745bca.webp",
  },
  "에다|하트": {
    pic: "images/4507cfa219b5a6e795fb.webp",
    portrait: "images/ae004d92bcae465afb9c.webp",
  },
  "에다|각성": {
    pic: "images/2187bc497ccf0d2563ff.webp",
    portrait: "images/a04c9d884925b5c589d5.webp",
  },
  "베라|기본": {
    pic: "images/625f72a8ec5906c29b45.webp",
    portrait: "images/2c45cd30787b3b40da2e.webp",
  },
  "베라|인사": {
    pic: "images/7612eac601d501cc4343.webp",
    portrait: "images/0340c01f8a6fe2047d8d.webp",
  },
  "베라|호응": {
    pic: "images/701c14b8a9790cf9d4eb.webp",
    portrait: "images/40659941edc2c16d360b.webp",
  },
  "베라|감탄": {
    pic: "images/5e58fd2e553089653cc7.webp",
    portrait: "images/ac0e680233ee40cdff17.webp",
  },
  "베라|놀람": {
    pic: "images/8f960b928a89e4b1fb36.webp",
    portrait: "images/0be6fee9aa1ea7ed4abe.webp",
  },
  "베라|화남": {
    pic: "images/0d665a2d59b7d9fcaba8.webp",
    portrait: "images/4c463b90baf0f8d53c70.webp",
  },
  "베라|슬픔": {
    pic: "images/944e6195b481c16520d5.webp",
    portrait: "images/f52c68ef41a0f88efe3e.webp",
  },
  "베라|감사": {
    pic: "images/eed6a3c777e15f56f118.webp",
    portrait: "images/abbde694bb34699614a4.webp",
  },
  "베라|체념": {
    pic: "images/972d4e5e980e5543a4ac.webp",
    portrait: "images/a420ef28915622ab3768.webp",
  },
  "베라|하트": {
    pic: "images/c0c29248e8a49f41a208.webp",
    portrait: "images/ef5c836e03c6f009439e.webp",
  },
  "베라|각성": {
    pic: "images/f0b6a017afa73fd12608.webp",
    portrait: "images/c0e9b39761055a972666.webp",
  },
  "브리짓|기본": {
    pic: "images/550a92276070635585d4.webp",
    portrait: "images/35fc1873f3c505691b97.webp",
  },
  "브리짓|인사": {
    pic: "images/d8e215687d9c40288b04.webp",
    portrait: "images/9155281ec6de27b87ad1.webp",
  },
  "브리짓|호응": {
    pic: "images/0e0326cc607710d5b46e.webp",
    portrait: "images/fdaf23dec8d803cb9c24.webp",
  },
  "브리짓|감탄": {
    pic: "images/a21cd60235fed2cd72de.webp",
    portrait: "images/73c6e786d5e3ca4be40c.webp",
  },
  "브리짓|놀람": {
    pic: "images/159825d8ac0003fef745.webp",
    portrait: "images/0d701f2fc707b9132b38.webp",
  },
  "브리짓|화남": {
    pic: "images/6abb5a5f5a550a974465.webp",
    portrait: "images/a31c5a18f04985e0c17f.webp",
  },
  "브리짓|슬픔": {
    pic: "images/5ac5c16c834c6c1ba8e7.webp",
    portrait: "images/fb5142f3c7f649da9184.webp",
  },
  "브리짓|감사": {
    pic: "images/ce5a81718bc72a35cd64.webp",
    portrait: "images/55e0eab6fbea07dd164f.webp",
  },
  "브리짓|체념": {
    pic: "images/3154933bf83e9842e0f0.webp",
    portrait: "images/d0c02f1b1b0749d493dc.webp",
  },
  "브리짓|하트": {
    pic: "images/c17c1c461982a3d17b3a.webp",
    portrait: "images/85a43f5408da816efeeb.webp",
  },
  "브리짓|각성": {
    pic: "images/82af25c637917b766837.webp",
    portrait: "images/181b1d558f5e7e010ca7.webp",
  },
  "로제타|기본": {
    pic: "images/102adb10063d3579a8fb.webp",
    portrait: "images/73f3d4b4fbaec575cdc6.webp",
  },
  "로제타|인사": {
    pic: "images/a3dccdc7b49b317cbc55.webp",
    portrait: "images/1fbc4c23983d9384bb3e.webp",
  },
  "로제타|호응": {
    pic: "images/6eace0cd8dc5c3ab92ba.webp",
    portrait: "images/5f91f70d3d2aae14ca3b.webp",
  },
  "로제타|감탄": {
    pic: "images/d298077ac2df37905c24.webp",
    portrait: "images/fff8bbef0e522b7889a3.webp",
  },
  "로제타|놀람": {
    pic: "images/b6e10e614d727ea9a186.webp",
    portrait: "images/c9e25f0263b5143f7089.webp",
  },
  "로제타|화남": {
    pic: "images/c13e36633efce09df6f6.webp",
    portrait: "images/3a513d8eb95e2d908806.webp",
  },
  "로제타|슬픔": {
    pic: "images/20183b30190f3e26f0b4.webp",
    portrait: "images/9a875bc9193c1618225c.webp",
  },
  "로제타|감사": {
    pic: "images/bb655cad6a1899bc98c9.webp",
    portrait: "images/ac4e9574a6e3e428f0cf.webp",
  },
  "로제타|체념": {
    pic: "images/a7ec2f468367b61193b4.webp",
    portrait: "images/98884dc90f001a2242c7.webp",
  },
  "로제타|하트": {
    pic: "images/6b0ca4e243f170aaecff.webp",
    portrait: "images/012f28dde9b4577e14e0.webp",
  },
  "로제타|각성": {
    pic: "images/e8f68203f799de3c3120.webp",
    portrait: "images/2c00a065ebae99cebaef.webp",
  },
  "루나|기본": {
    pic: "images/73065056ef9b82dc5346.webp",
    portrait: "images/55ba753700512743fddf.webp",
  },
  "루나|인사": {
    pic: "images/3111488ac1f9024e64f3.webp",
    portrait: "images/e97d12851fb51379e242.webp",
  },
  "루나|호응": {
    pic: "images/44598ee1ac11b8efd2fe.webp",
    portrait: "images/e5fc93decb127c4bc042.webp",
  },
  "루나|감탄": {
    pic: "images/e45087cc61756e360c54.webp",
    portrait: "images/1f8d647fccedf82c9207.webp",
  },
  "루나|놀람": {
    pic: "images/6364e777757cbe8576b1.webp",
    portrait: "images/3692bff6448593510ba0.webp",
  },
  "루나|화남": {
    pic: "images/6407376ceb908446893c.webp",
    portrait: "images/08a380270cb4ed79bc08.webp",
  },
  "루나|슬픔": {
    pic: "images/ed3b475b8045b91342e1.webp",
    portrait: "images/181af01b9c838ff26167.webp",
  },
  "루나|감사": {
    pic: "images/0476f5378d8b2994448e.webp",
    portrait: "images/13be0ec7877e56c48090.webp",
  },
  "루나|체념": {
    pic: "images/0fdd07bdc15139644bad.webp",
    portrait: "images/51a5377157e355342fa9.webp",
  },
  "루나|하트": {
    pic: "images/3c21a8bebf60638225a8.webp",
    portrait: "images/5a50400b7f7f304acb75.webp",
  },
  "루나|각성": {
    pic: "images/a31558a900c2d2972ac1.webp",
    portrait: "images/27607079586cf23b90c6.webp",
  },
  "세실리아|기본": {
    pic: "images/9c73f141a6fc62f14ef3.webp",
    portrait: "images/a9735039d77a6a6f4518.webp",
  },
  "세실리아|인사": {
    pic: "images/a112c7e5666f59c0428c.webp",
    portrait: "images/3bdd5f8440ad0b2c32b3.webp",
  },
  "세실리아|호응": {
    pic: "images/a26d6608cd5040814811.webp",
    portrait: "images/5c098577b1a196d6420f.webp",
  },
  "세실리아|감탄": {
    pic: "images/6980e0641db7587245f8.webp",
    portrait: "images/a46843903bcafa0123b7.webp",
  },
  "세실리아|놀람": {
    pic: "images/63d7ff403856a624207f.webp",
    portrait: "images/fa09f9a2067be7cb28b5.webp",
  },
  "세실리아|화남": {
    pic: "images/0437f8ecdeb88965a3ed.webp",
    portrait: "images/731ae1466323c4ee28d1.webp",
  },
  "세실리아|슬픔": {
    pic: "images/eed0087211c708574315.webp",
    portrait: "images/a2ea59b2a8fe766bb78e.webp",
  },
  "세실리아|감사": {
    pic: "images/ed9d4a932d50baacf90d.webp",
    portrait: "images/8fdfa5418634a826b908.webp",
  },
  "세실리아|체념": {
    pic: "images/5257e73a9771445a6fac.webp",
    portrait: "images/c26c47e83e873c250ada.webp",
  },
  "세실리아|하트": {
    pic: "images/289625bfab941bfb885a.webp",
    portrait: "images/ae9fc55df2ae4ad01d76.webp",
  },
  "세실리아|각성": {
    pic: "images/ec355eaa45b1c39c4628.webp",
    portrait: "images/44228e832f0433e62c9c.webp",
  },
  "아이리스|기본": {
    pic: "images/f9bedd185258a0632240.webp",
    portrait: "images/06c46ae338f339cd1cd0.webp",
  },
  "아이리스|인사": {
    pic: "images/d0748e1cf1db0778e0c7.webp",
    portrait: "images/8ac4b81bdaa841276246.webp",
  },
  "아이리스|호응": {
    pic: "images/b9f101d55e06af6a6038.webp",
    portrait: "images/3064a644dd5cc63dbf5b.webp",
  },
  "아이리스|감탄": {
    pic: "images/02df3d1e589a5334fee7.webp",
    portrait: "images/ea0656dd2ef1adc7b1b2.webp",
  },
  "아이리스|놀람": {
    pic: "images/39daef4bed387df9ff85.webp",
    portrait: "images/d6577b252619e6bab445.webp",
  },
  "아이리스|화남": {
    pic: "images/2ac9cfd7f1381505bc33.webp",
    portrait: "images/8198d27dcd1572d1a4dd.webp",
  },
  "아이리스|슬픔": {
    pic: "images/b4642f839299515ff1b8.webp",
    portrait: "images/86afc0804a924181dba7.webp",
  },
  "아이리스|감사": {
    pic: "images/9cc7c86a570c0018cc3a.webp",
    portrait: "images/d8af930b058584d2eede.webp",
  },
  "아이리스|체념": {
    pic: "images/c04bf9646da726895833.webp",
    portrait: "images/3867ba25960fa066100b.webp",
  },
  "아이리스|하트": {
    pic: "images/6477a82cfd87a3fef724.webp",
    portrait: "images/774d7b0d32f740b85baa.webp",
  },
  "아이리스|각성": {
    pic: "images/754b5df1e54c638388ad.webp",
    portrait: "images/208ac819d56de74652b5.webp",
  },
  "제크리|기본": {
    pic: "images/zekri.png",
    portrait: "images/zekri.png",
  },
  "제크리|미소": {
    pic: "images/c65cc91876462be8144a.webp",
    portrait: "images/0aeb940ede00ce54b1bb.webp",
  },
  "제크리|짜증": {
    pic: "images/3bc550a65b48b5f6a164.webp",
    portrait: "images/a18b42ba8864a8be0d58.webp",
  },
  "제크리|피곤": {
    pic: "images/7c52dc39e2988e14d339.webp",
    portrait: "images/55d8cc6b5bfc3f00d17b.webp",
  },
  "제크리|집중": {
    pic: "images/7dd65a82f5798b5a6a8d.webp",
    portrait: "images/ab0282df818305537c5c.webp",
  },
  "제크리|진지": {
    pic: "images/1ed77ea329562cc0f961.webp",
    portrait: "images/2652eff414fe63a043da.webp",
  },
  "제크리|놀람": {
    pic: "images/c7abaa5cd7201124ee24.webp",
    portrait: "images/54d6079fe10d25888672.webp",
  },
  "제크리|당황": {
    pic: "images/9775d1f71b4ab3fc7af5.webp",
    portrait: "images/1530369e310d2a4bec38.webp",
  },
  "제크리|화남": {
    pic: "images/10ef1530e88f845b87aa.webp",
    portrait: "images/76b3c4388d90823d7266.webp",
  },
  "제크리|안도": {
    pic: "images/5bfaf0c23d08d5d887b4.webp",
    portrait: "images/3140713391969cdf643c.webp",
  },
  "제크리|냉소": {
    pic: "images/0ca9ee782aa94c72f759.webp",
    portrait: "images/c85e219aec93344b5866.webp",
  },
  "제크리|각성": {
    pic: "images/zekri-awake.png",
    portrait: "images/zekri-awake.png",
  },
};
const defaultVoices = {};
emotions.push(
  ...["미소", "짜증", "피곤", "집중", "진지", "당황", "안도", "냉소"],
);
let data = {
  version: 1,
  assets: JSON.parse(JSON.stringify(defaultVoices)),
  nodes: [
    {
      id: "L001",
      speaker: "나레이션",
      emotion: "기본",
      place: "오프닝",
      line: "[CG 01 · 토벌사] 인류는 위대한 종족이다.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L002",
      speaker: "제크리",
      emotion: "기본",
      place: "오프닝",
      line: "자신들을 잡아먹던 괴물마저 돈으로 바꾸는 데 성공했으니까.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L003",
      speaker: "제크리",
      emotion: "기본",
      place: "오프닝",
      line: "마수의 피로 기계를 돌리고, 뼈로 집을 짓고, 심장으로 밤을 밝힌다.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L004",
      speaker: "제크리",
      emotion: "기본",
      place: "오프닝",
      line: "참으로 눈부신 문명의 발전이다. 덕분에 밤에도 일할 수 있게 됐다. 빌어먹을.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L005",
      speaker: "나레이션",
      emotion: "기본",
      place: "오프닝",
      line: "[CG 03 · 셔터음] 마수를 죽이면 영웅이 된다.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L006",
      speaker: "제크리",
      emotion: "기본",
      place: "오프닝",
      line: "마수를 팔면 부자가 된다. 마수를 해체하면? 허리가 나간다.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L007",
      speaker: "제크리",
      emotion: "기본",
      place: "오프닝",
      line: "그마저도 일감이 없으면 영웅들이 싸질러 놓은 것을 치운다.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L008",
      speaker: "제크리",
      emotion: "기본",
      place: "오프닝",
      line: "사람들은 우리를 흰개미라 부른다. 나는 제크리. 오늘도 죽은 놈들 덕분에 살아간다.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L009",
      speaker: "시스템",
      emotion: "기본",
      place: "오프닝",
      line: "WHITE ANT — 영웅이 떠난 자리",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L010",
      speaker: "제크리",
      emotion: "기본",
      place: "제크리의 숙소",
      line: "……살아 있군. 유감스럽게도 출근해야겠어.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L011",
      speaker: "제크리",
      emotion: "기본",
      place: "제크리의 숙소",
      line: "오늘의 첫 번째 사체다.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L012",
      speaker: "시스템",
      emotion: "기본",
      place: "제크리의 숙소",
      line: "감식 대상 : 빵 사체",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L013",
      speaker: "시스템",
      emotion: "기본",
      place: "제크리의 숙소",
      line: "표면 · 수분 부족 / 냄새 · 부패 징후 없음 / 내부 · 심각한 사후 경직",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L014",
      speaker: "제크리",
      emotion: "기본",
      place: "제크리의 숙소",
      line: "상태가 처참하군.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L015",
      speaker: "시스템",
      emotion: "기본",
      place: "제크리의 숙소",
      line: "최종 감식 결과를 선택하십시오.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "식용 가능 | L016 | 0\n식용 불가 | L017 | 0\n둔기 | L018 | 0",
    },
    {
      id: "L016",
      speaker: "제크리",
      emotion: "기본",
      place: "제크리의 숙소",
      line: "이걸 먹고 살아남으면 인간의 위장도 연구할 가치가 있겠군.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
      jump: "L019",
    },
    {
      id: "L017",
      speaker: "제크리",
      emotion: "기본",
      place: "제크리의 숙소",
      line: "합리적인 판단이다. 하지만 내 지갑은 비합리적이지.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
      jump: "L019",
    },
    {
      id: "L018",
      speaker: "제크리",
      emotion: "기본",
      place: "제크리의 숙소",
      line: "토벌사에게 팔아볼까.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
      jump: "L019",
    },
    {
      id: "L019",
      speaker: "나레이션",
      emotion: "기본",
      place: "제크리의 숙소",
      line: "제크리가 빵을 물에 적신다.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L020",
      speaker: "시스템",
      emotion: "기본",
      place: "제크리의 숙소",
      line: "부산물 재활용 성공!",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L021",
      speaker: "제크리",
      emotion: "기본",
      place: "제크리의 숙소",
      line: "살렸다.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L022",
      speaker: "제크리",
      emotion: "기본",
      place: "제크리의 숙소",
      line: "[숙박비 고지서 확인] 아. 오늘은 무조건 살아 있어야겠군.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L023",
      speaker: "에다",
      emotion: "인사",
      place: "모험가 길드",
      line: "좋은 아침이에요, 제크리 씨.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L024",
      speaker: "제크리",
      emotion: "기본",
      place: "모험가 길드",
      line: "좋은 의뢰도 있습니까?",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L025",
      speaker: "에다",
      emotion: "호응",
      place: "모험가 길드",
      line: "그건 별개의 문제죠.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L026",
      speaker: "제크리",
      emotion: "기본",
      place: "모험가 길드",
      line: "그럼 나쁜 아침이군요.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L027",
      speaker: "에다",
      emotion: "기본",
      place: "모험가 길드",
      line: "오늘 해체 의뢰는 전부 마감됐어요.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L028",
      speaker: "제크리",
      emotion: "기본",
      place: "모험가 길드",
      line: "제가 늦었습니까?",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L029",
      speaker: "에다",
      emotion: "기본",
      place: "모험가 길드",
      line: "아뇨. 오늘은 마수가 별로 안 죽었거든요.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L030",
      speaker: "제크리",
      emotion: "기본",
      place: "모험가 길드",
      line: "세상이 평화로우니 제가 굶는군요.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L031",
      speaker: "에다",
      emotion: "기본",
      place: "모험가 길드",
      line: "대신 일용직 모집이 하나 있어요.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L032",
      speaker: "시스템",
      emotion: "기본",
      place: "모험가 길드",
      line: "중앙광장 현장 정리 / 12명 / 08~17시 / 80골드 / 식사 제공 / 당일 지급 / 연장 가능",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L033",
      speaker: "제크리",
      emotion: "기본",
      place: "모험가 길드",
      line: "연장 근무 수당은요?",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L034",
      speaker: "에다",
      emotion: "기본",
      place: "모험가 길드",
      line: "현장 상황에 따라 다르대요.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L035",
      speaker: "제크리",
      emotion: "기본",
      place: "모험가 길드",
      line: "안 준다는 말을 길게도 써놨군요.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L036",
      speaker: "에다",
      emotion: "기본",
      place: "모험가 길드",
      line: "지원하시겠어요?",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L037",
      speaker: "제크리",
      emotion: "기본",
      place: "모험가 길드",
      line: "저는 해체사입니다만.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L038",
      speaker: "에다",
      emotion: "호응",
      place: "모험가 길드",
      line: "식사도 제공하는데요.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L039",
      speaker: "제크리",
      emotion: "기본",
      place: "모험가 길드",
      line: "전문 청소부 제크리입니다.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L040",
      speaker: "나레이션",
      emotion: "기본",
      place: "중앙광장",
      line: "[CG · 마수 사체 앞 기념사진] 시민들의 환호와 카메라 셔터 소리.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L041",
      speaker: "사진기사",
      emotion: "기본",
      place: "중앙광장",
      line: "조금만 더 오른쪽으로! 검을 들어주세요! 좋습니다!",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L042",
      speaker: "토벌사",
      emotion: "기본",
      place: "중앙광장",
      line: "이번 토벌은 인류의 안전을 위한 것이었습니다!",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L043",
      speaker: "일용직 노동자",
      emotion: "기본",
      place: "중앙광장",
      line: "저 양반들은 사진 한 장 찍고 얼마를 받을까?",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L044",
      speaker: "제크리",
      emotion: "기본",
      place: "중앙광장",
      line: "우리가 저걸 치우고 받는 돈보다는 많겠죠.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L045",
      speaker: "일용직 노동자",
      emotion: "기본",
      place: "중앙광장",
      line: "빌어먹을.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L046",
      speaker: "제크리",
      emotion: "기본",
      place: "중앙광장",
      line: "동감입니다.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L047",
      speaker: "현장 감독",
      emotion: "기본",
      place: "중앙광장",
      line: "이름. 직종.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L048",
      speaker: "제크리",
      emotion: "기본",
      place: "중앙광장",
      line: "제크리. 해체사.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L049",
      speaker: "현장 감독",
      emotion: "기본",
      place: "중앙광장",
      line: "오늘은 청소부야.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L050",
      speaker: "제크리",
      emotion: "기본",
      place: "중앙광장",
      line: "예. 식사는 언제 줍니까?",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L051",
      speaker: "현장 감독",
      emotion: "기본",
      place: "중앙광장",
      line: "값나가는 부위는 전부 회수했다. 남은 건 폐기 처리해. 일찍 끝났다고 일찍 보내주는 건 아니니까 알아서 하고.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L052",
      speaker: "제크리",
      emotion: "기본",
      place: "중앙광장",
      line: "훌륭한 근무 환경이다. 열심히 일할 이유가 하나도 없다.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L053",
      speaker: "시스템",
      emotion: "기본",
      place: "중앙광장",
      line: "[현장 정리] 목재 · 일반 폐기물 / 오염된 천 · 소각 / 마수 혈액 · 전용 수거통 / 마수 조직 · 감식",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L054",
      speaker: "제크리",
      emotion: "기본",
      place: "중앙광장",
      line: "……잠깐. 이걸 두고 갔다고?",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L055",
      speaker: "시스템",
      emotion: "기본",
      place: "중앙광장",
      line: "[해체 튜토리얼] 관절 조사 → 손상 확인 → 도구 선택 → 힘줄 회수",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L056",
      speaker: "제크리",
      emotion: "기본",
      place: "중앙광장",
      line: "이 정도면 쓸 수 있겠어.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L057",
      speaker: "일용직 노동자",
      emotion: "기본",
      place: "중앙광장",
      line: "그게 뭔데?",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L058",
      speaker: "제크리",
      emotion: "기본",
      place: "중앙광장",
      line: "돈입니다.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L059",
      speaker: "일용직 노동자",
      emotion: "기본",
      place: "중앙광장",
      line: "내 눈에는 그냥 힘줄인데.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L060",
      speaker: "제크리",
      emotion: "기본",
      place: "중앙광장",
      line: "그래서 제가 해체사고 당신이 청소부인 겁니다.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L061",
      speaker: "일용직 노동자",
      emotion: "기본",
      place: "중앙광장",
      line: "너도 오늘 청소부잖아.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L062",
      speaker: "제크리",
      emotion: "기본",
      place: "중앙광장",
      line: "……뼈아픈 지적이군요.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L063",
      speaker: "나레이션",
      emotion: "기본",
      place: "중앙광장",
      line: "오후 3시. 노동자 한 명이 손을 다친다.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L064",
      speaker: "현장 감독",
      emotion: "기본",
      place: "중앙광장",
      line: "뭐 하는 거야? 작업량 밀리잖아.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L065",
      speaker: "일용직 노동자",
      emotion: "기본",
      place: "중앙광장",
      line: "죄송합니다. 손이 좀…….",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L066",
      speaker: "현장 감독",
      emotion: "기본",
      place: "중앙광장",
      line: "못 하겠으면 나가. 대신 오늘 일당은 없는 줄 알아.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L067",
      speaker: "제크리",
      emotion: "기본",
      place: "중앙광장",
      line: "상처에 마수 체액이 들어갔습니다. 치료부터 받아야겠는데요.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L068",
      speaker: "현장 감독",
      emotion: "기본",
      place: "중앙광장",
      line: "네가 의사야?",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L069",
      speaker: "제크리",
      emotion: "기본",
      place: "중앙광장",
      line: "아뇨. 마수 체액이 뭘 하는지는 좀 압니다.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L070",
      speaker: "현장 감독",
      emotion: "기본",
      place: "중앙광장",
      line: "쓸모없는 놈 하나 때문에 작업을 멈추라고?",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L071",
      speaker: "나레이션",
      emotion: "기본",
      place: "중앙광장",
      line: "[BGM 정지 · 제크리 표정 변화]",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L072",
      speaker: "제크리",
      emotion: "각성",
      place: "중앙광장",
      line: "방금 뭐라고 했습니까?",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L073",
      speaker: "현장 감독",
      emotion: "기본",
      place: "중앙광장",
      line: "뭐?",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L074",
      speaker: "제크리",
      emotion: "각성",
      place: "중앙광장",
      line: "작업을 못 한다고 했습니까. 쓸모가 없다고 했습니까.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L075",
      speaker: "제크리",
      emotion: "각성",
      place: "중앙광장",
      line: "둘은 다른 말인데.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L076",
      speaker: "현장 감독",
      emotion: "기본",
      place: "중앙광장",
      line: "네가 저놈 작업량까지 채워.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L077",
      speaker: "제크리",
      emotion: "기본",
      place: "중앙광장",
      line: "그러죠.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L078",
      speaker: "나레이션",
      emotion: "기본",
      place: "중앙광장",
      line: "부상당한 노동자를 치료소로 보낸다.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L079",
      speaker: "제크리",
      emotion: "기본",
      place: "중앙광장",
      line: "망했다. 퇴근이 늦어지겠군.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L080",
      speaker: "시스템",
      emotion: "기본",
      place: "중앙광장",
      line: "오후 7시 / 기본 일당 80골드 / 연장 수당 0골드 / 식사 제공 완료",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L081",
      speaker: "제크리",
      emotion: "기본",
      place: "중앙광장",
      line: "역시 문명은 위대해. 노동자의 시간까지 공짜로 만들어내는군.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L082",
      speaker: "일용직 노동자",
      emotion: "기본",
      place: "중앙광장",
      line: "아까는 고마웠어. 이거라도 받아.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L083",
      speaker: "나레이션",
      emotion: "기본",
      place: "중앙광장",
      line: "노동자가 빵을 건넨다.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L084",
      speaker: "제크리",
      emotion: "기본",
      place: "중앙광장",
      line: "…….",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L085",
      speaker: "일용직 노동자",
      emotion: "기본",
      place: "중앙광장",
      line: "왜?",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L086",
      speaker: "제크리",
      emotion: "기본",
      place: "중앙광장",
      line: "아뇨. 내일 아침에 조사할 게 생겨서요.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L087",
      speaker: "베라",
      emotion: "기본",
      place: "흰개미 소굴",
      line: "꼴이 말이 아니군.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L088",
      speaker: "제크리",
      emotion: "기본",
      place: "흰개미 소굴",
      line: "문명 발전에 기여하고 왔습니다.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L089",
      speaker: "베라",
      emotion: "기본",
      place: "흰개미 소굴",
      line: "청소했나?",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L090",
      speaker: "제크리",
      emotion: "기본",
      place: "흰개미 소굴",
      line: "……예.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L091",
      speaker: "나레이션",
      emotion: "기본",
      place: "흰개미 소굴",
      line: "제크리가 힘줄을 탁자 위에 올려놓는다.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L092",
      speaker: "베라",
      emotion: "기본",
      place: "흰개미 소굴",
      line: "상태가 좋은데.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L093",
      speaker: "제크리",
      emotion: "기본",
      place: "흰개미 소굴",
      line: "다들 버리려고 하더군요.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L094",
      speaker: "베라",
      emotion: "기본",
      place: "흰개미 소굴",
      line: "얼마나 받을 수 있겠어?",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L095",
      speaker: "제크리",
      emotion: "기본",
      place: "흰개미 소굴",
      line: "적어도 오늘 일당보다는 많이 받겠죠.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L096",
      speaker: "베라",
      emotion: "기본",
      place: "흰개미 소굴",
      line: "그럼 청소하러 간 보람은 있었군.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L097",
      speaker: "제크리",
      emotion: "기본",
      place: "흰개미 소굴",
      line: "내일도 청소하라고 하실 생각이면 없던 일로 하겠습니다.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L098",
      speaker: "베라",
      emotion: "기본",
      place: "흰개미 소굴",
      line: "마침 정식 해체 의뢰가 들어왔다.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L099",
      speaker: "제크리",
      emotion: "기본",
      place: "흰개미 소굴",
      line: "드디어 본업이군요.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L100",
      speaker: "베라",
      emotion: "기본",
      place: "흰개미 소굴",
      line: "슬라임이다.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L101",
      speaker: "제크리",
      emotion: "기본",
      place: "흰개미 소굴",
      line: "…….",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L102",
      speaker: "베라",
      emotion: "기본",
      place: "흰개미 소굴",
      line: "불만 있나?",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L103",
      speaker: "제크리",
      emotion: "기본",
      place: "흰개미 소굴",
      line: "오늘 작업복을 빨아야 하나 고민 중입니다.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L104",
      speaker: "베라",
      emotion: "기본",
      place: "흰개미 소굴",
      line: "빨지 마. 내일 또 더러워질 테니.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L105",
      speaker: "제크리",
      emotion: "기본",
      place: "흰개미 소굴",
      line: "합리적이군요.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L106",
      speaker: "나레이션",
      emotion: "기본",
      place: "빗속 거리",
      line: "오후 10시. 비가 내린다.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L107",
      speaker: "제크리",
      emotion: "기본",
      place: "빗속 거리",
      line: "일당 80골드. 연장 수당 없음. 허리 통증과 근육통은 무상 제공.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L108",
      speaker: "제크리",
      emotion: "기본",
      place: "빗속 거리",
      line: "참으로 알찬 하루였다.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L109",
      speaker: "나레이션",
      emotion: "기본",
      place: "제크리의 숙소",
      line: "젖은 작업복을 벗고 주머니에서 빵을 꺼낸다.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L110",
      speaker: "제크리",
      emotion: "기본",
      place: "제크리의 숙소",
      line: "이런 젠장. 내일 아침인데.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L111",
      speaker: "시스템",
      emotion: "기본",
      place: "제크리의 숙소",
      line: "감식 대상 : 빵 사체",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L112",
      speaker: "시스템",
      emotion: "기본",
      place: "제크리의 숙소",
      line: "사후 경직 : 해소",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L113",
      speaker: "시스템",
      emotion: "기본",
      place: "제크리의 숙소",
      line: "부산물 재활용 성공!",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L114",
      speaker: "제크리",
      emotion: "기본",
      place: "제크리의 숙소",
      line: "……어찌 됐든, 또 하나 살렸군.",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L115",
      speaker: "나레이션",
      emotion: "기본",
      place: "제크리의 숙소",
      line: "[빗소리 · 암전]",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
    {
      id: "L116",
      speaker: "시스템",
      emotion: "기본",
      place: "제크리의 숙소",
      line: "PROLOGUE — COMPLETE",
      en: "",
      aff: 0,
      trust: 0,
      opts: "",
    },
  ],
};
try {
  let d = JSON.parse(localStorage.getItem("whiteant-v040"));
  if (d?.nodes?.length) data = d;
} catch (e) {}
function save() {
  try {
    localStorage.setItem("whiteant-v040", JSON.stringify(data));
    $("status").textContent = "저장 " + new Date().toLocaleTimeString();
  } catch (e) {
    $("status").textContent = "저장 용량 초과 — JSON 백업 필요";
  }
}
function list() {
  $("list").replaceChildren();
  data.nodes.forEach((n, j) => {
    let b = document.createElement("button");
    b.textContent = n.id + " · " + n.speaker + " " + n.line;
    b.className = j === i ? "active" : "";
    b.onclick = () => edit(j);
    b.draggable = true;
    b.title = "드래그하여 대사 순서 변경";
    b.style.cursor = "grab";
    b.addEventListener("dragstart", e => {
      e.dataTransfer.setData("text/plain", n.id);
      e.dataTransfer.effectAllowed = "move";
      b.style.opacity = ".5";
    });
    b.addEventListener("dragend", () => { b.style.opacity = ""; b.style.borderTop = ""; b.style.borderBottom = ""; });
    b.addEventListener("dragover", e => {
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
      const after = e.clientY > b.getBoundingClientRect().top + b.offsetHeight / 2;
      b.style.borderTop = after ? "" : "2px solid #d7b77b";
      b.style.borderBottom = after ? "2px solid #d7b77b" : "";
    });
    b.addEventListener("dragleave", () => { b.style.borderTop = ""; b.style.borderBottom = ""; });
    b.addEventListener("drop", e => {
      e.preventDefault();
      b.style.borderTop = ""; b.style.borderBottom = "";
      const from = data.nodes.findIndex(x => x.id === e.dataTransfer.getData("text/plain"));
      if (from < 0 || from === j) return;
      const after = e.clientY > b.getBoundingClientRect().top + b.offsetHeight / 2;
      const scroll = $("list").scrollTop;
      const [node] = data.nodes.splice(from, 1);
      const to = j + Number(after) - Number(from < j);
      data.nodes.splice(to, 0, node);
      edit(to); save(); $("list").scrollTop = scroll;
    });
    $("list").append(b);
  });
}
function places() {
  return [
    ...new Set([
      "모험가 길드",
      ...Object.keys(builtinBG),
      ...(data.places || []),
      ...data.nodes.map((n) => n.place).filter(Boolean),
    ]),
  ];
}
function refreshPlaces() {
  let el = $("place");
  el.replaceChildren();
  for (let name of places()) {
    let o = document.createElement("option");
    o.value = o.textContent = name;
    el.append(o);
  }
}
function addPlace() {
  let name = prompt("신규 장소 이름");
  if (!name || !name.trim()) return;
  name = name.trim();
  data.places = [...new Set([...(data.places || []), name])];
  data.nodes[i].place = name;
  edit(i);
  save();
}
function refreshSpeakers() {
  let el = $("speaker");
  el.replaceChildren();
  for (let name of new Set([
    "에다",
    "베라",
    "브리짓",
    "로제타",
    "루나",
    "세실리아",
    "아이리스",
    "제크리",
    "나레이션",
    ...(data.speakers || []),
    ...data.nodes.map((n) => n.speaker).filter(Boolean),
  ])) {
    let o = document.createElement("option");
    o.value = o.textContent = name;
    el.append(o);
  }
}
function speakerButtons() {
  let box = $("speakerButtons");
  box.replaceChildren();
  for (let o of $("speaker").options) {
    let b = document.createElement("button");
    b.type = "button";
    b.textContent = o.value;
    b.className = o.value === $("speaker").value ? "active" : "";
    b.onclick = () => {
      $("speaker").value = o.value;
      $("speaker").oninput();
    };
    box.append(b);
  }
}
function addSpeaker() {
  let name = prompt("신규 화자 이름")?.trim();
  if (!name) return;
  data.speakers = [...new Set([...(data.speakers || []), name])];
  data.nodes[i].speaker = name;
  edit(i);
  save();
}
function edit(j) {
  i = j;
  let n = data.nodes[i];
  refreshPlaces();
  refreshSpeakers();
  for (let k of ["speaker", "emotion", "place", "line", "en", "aff", "opts"])
    $(k).value = n[k] ?? "";
  speakerButtons();
  $("nodeid").textContent = "대사 ID: " + n.id;
  list();
  show(i);
}
function newNode(previous = data.nodes[i]) {
  return {
    id: "L" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
    speaker: previous?.speaker || "에다",
    emotion: "기본",
    place: previous?.place || "모험가 길드",
    line: "",
    en: "",
    aff: 0,
    trust: 0,
    opts: "",
  };
}
function add() {
  data.nodes.splice(i + 1, 0, newNode());
  edit(i + 1);
  save();
}
function del() {
  if (data.nodes.length === 1) return;
  data.nodes.splice(i, 1);
  edit(Math.min(i, data.nodes.length - 1));
  save();
}
function move(d) {
  let j = i + d;
  if (j < 0 || j >= data.nodes.length) return;
  [data.nodes[i], data.nodes[j]] = [data.nodes[j], data.nodes[i]];
  edit(j);
  save();
}
function bulkAdd() {
  for (let s of $("bulk").value.split("\n")) {
    let m = s.match(/^\s*(.+?)(?:\s*\[(.*?)\])?\s*[:：]\s*(.+)$/);
    if (m) {
      let n = newNode(data.nodes[data.nodes.length - 1]);
      n.speaker = m[1].trim();
      n.emotion = emotions.includes(m[2]) ? m[2] : "기본";
      n.line = m[3];
      data.nodes.push(n);
    }
  }
  edit(data.nodes.length - 1);
  save();
}
let relations = {};
function changeRelation(name, delta) {
  if (!["제크리", "나레이션", "시스템"].includes(name))
    relations[name] = Math.max(0, Math.min(5, (relations[name] || 0) + delta));
}
function renderHearts(name) {
  let el = $("rel"),
    v = Math.floor(relations[name] || 0);
  el.textContent = "♥".repeat(v) + "♡".repeat(5 - v);
  el.dataset.npc = String(!["제크리", "나레이션", "시스템"].includes(name));
  el.setAttribute("aria-label", name + " 친밀도 " + v + "/5");
}
function dialogueText(n) { return ($("lang").value === "en" ? n.en || n.line : n.line).replace(/^\s*\[CG[^\]]*\]\s*/i, ""); }
function show(j) {
  clearInterval(timer);
  p = Math.max(0, Math.min(j, data.nodes.length - 1));
  let n = data.nodes[p],
    a = {
      ...characterAssets[n.speaker + "|" + n.emotion],
      ...data.assets[n.speaker + "|" + n.emotion],
    };
  const idx = Math.max(0, emotions.indexOf(n.emotion) - 1);
  $("bg").src =
    data.backgrounds?.[n.place] || builtinBG[n.place] || builtinBG[aliases[n.place] || n.place] || "";
  $("bg").style.visibility = $("bg").getAttribute("src") ? "visible" : "hidden";
  $("art").src = a.pic || (/^에다/.test(n.speaker) ? builtin[idx] : "");
  $("art").style.visibility =
    /^에다/.test(n.speaker) || a.pic ? "visible" : "hidden";
  $("portrait").src =
    a.portrait || (/^에다/.test(n.speaker) ? portraits[idx] : "");
  $("portrait").style.visibility =
    a.portrait || /^에다/.test(n.speaker) ? "visible" : "hidden";
  document.querySelectorAll("#emotionstrip img").forEach((img) => {
    img.src = characterAssets[n.speaker + "|" + img.dataset.em]?.portrait || "";
  });
  $("loc").textContent = n.place;
  renderHearts(n.speaker);
  $("pname").textContent = n.speaker;
  $("ptext").textContent = "";
  const cue = n.line.match(/^\s*\[(CG[^\]]*)\]/i);
  $("cgLabel").hidden = !cue;
  $("cgLabel").textContent = cue ? cue[1] : "";
  let s = dialogueText(n),
    k = 0;
  timer = setInterval(() => {
    $("ptext").textContent = s.slice(0, ++k);
    if (k >= s.length) clearInterval(timer);
  }, 25);
  if (sound) sound.pause();
  if (a.audio || defaultVoices[n.speaker + "|" + n.emotion]?.audio) {
    let clips = defaultVoices[n.speaker + "|" + n.emotion]?.audio;
    let source = a.audio || clips;
    if (Array.isArray(source))
      source = source[Math.floor(Math.random() * source.length)];
    sound = new Audio(source);
    sound.play().catch(() => {});
  }
  $("choices").replaceChildren();
  for (let row of (n.opts || "").split("\n").filter(Boolean)) {
    let [label, target, delta] = row.split("|").map((x) => x.trim());
    let b = document.createElement("button");
    b.textContent = label;
    b.onclick = () => {
      let j = data.nodes.findIndex((x) => x.id === target);
      if (j < 0) {
        alert("이동할 대사 ID를 확인하세요");
        return;
      }
      apply();
      changeRelation(n.speaker, Number(delta) || 0);
      show(j);
    };
    $("choices").append(b);
  }
  $("stats").textContent = `${p + 1}/${data.nodes.length} · ${n.place}`;
}
function apply() {
  changeRelation(
    data.nodes[p].speaker,
    (Number(data.nodes[p].aff) || 0) + (Number(data.nodes[p].trust) || 0),
  );
}
function start() {
  aff = trust = 0;
  relations = {};
  show(0);
}
function next() {
  const n = data.nodes[p];
  const full = dialogueText(n);
  if ($("ptext").textContent !== full) {
    clearInterval(timer);
    $("ptext").textContent = full;
    return;
  }
  if (p >= data.nodes.length - 1) return;
  if (data.nodes[p].opts.trim()) return;
  apply();
  let target = data.nodes[p].jump;
  const destination = target ? data.nodes.findIndex((n) => n.id === target) : p + 1;
  if (destination >= 0) show(destination);
}
function exportData() {
  let a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
  );
  a.download = "white_ant_project.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
$("load").onchange = async (e) => {
  try {
    let d = JSON.parse(await e.target.files[0].text());
    if (
      !Array.isArray(d.nodes) ||
      !d.nodes.length ||
      d.nodes.some(
        (n) => typeof n.line !== "string" || typeof n.opts !== "string",
      )
    )
      throw Error();
    data = d;
    data.assets ||= {};
    edit(0);
    save();
  } catch (e) {
    alert("프로젝트 JSON 형식을 확인하세요");
  }
};
for (let em of emotions) {
  let o = document.createElement("option");
  o.textContent = em;
  $("emotion").append(o);
}
for (let k of ["speaker", "emotion", "place", "line", "en", "aff", "opts"])
  $(k).oninput = () => {
    data.nodes[i][k] = $(k).value;
    if (k === "speaker") speakerButtons();
    list();
    save();
    show(i);
  };
for (let k of ["pic", "audio"])
  $(k).onchange = (e) => {
    let f = e.target.files[0];
    if (!f) return;
    let n = data.nodes[i],
      key = n.speaker + "|" + n.emotion,
      r = new FileReader();
    r.onload = () => {
      (data.assets[key] ||= {})[k] = r.result;
      save();
      show(i);
    };
    r.readAsDataURL(f);
  };
for (let [id, key] of [
  ["portraitFile", "portrait"],
  ["bgFile", "background"],
])
  $(id).onchange = (e) => {
    let f = e.target.files[0];
    if (!f) return;
    let n = data.nodes[i],
      r = new FileReader();
    r.onload = () => {
      if (key === "background") (data.backgrounds ||= {})[n.place] = r.result;
      else
        (data.assets[n.speaker + "|" + n.emotion] ||= {}).portrait = r.result;
      save();
      show(i);
    };
    r.readAsDataURL(f);
  };
emotions.forEach((em, j) => {
  let b = document.createElement("button");
  b.className = "emotiontile";
  let img = document.createElement("img");
  img.dataset.em = em;
  img.src = characterAssets["에다|" + em]?.portrait || "";
  b.append(img, document.createTextNode(em));
  b.onclick = () => {
    $("emotion").value = em;
    $("emotion").oninput();
  };
  $("emotionstrip").append(b);
});
for (let name of ["모험가 길드", ...Object.keys(builtinBG)]) {
  let b = document.createElement("button"),
    img = document.createElement("img");
  img.src = builtinBG[name] || guildBG;
  img.style.cssText =
    "width:100%;display:block;aspect-ratio:16/9;object-fit:cover;margin-bottom:4px";
  b.append(img, document.createTextNode(name));
  b.onclick = () => {
    $("place").value = name;
    $("place").oninput();
  };
  $("bgGallery").append(b);
}
const overlay = $("testOverlay");
let collected = new Set(),
  credibility = 100,
  memories = new Set(),
  bgm = new Audio(),
  bgmURL = "",
  bgmEnabled = false;
bgm.loop = true;
bgm.volume = 0.45;
function panel(title, body) {
  overlay.hidden = false;
  overlay.innerHTML =
    '<button class="close" onclick="closeDemo()">닫기</button><h3>' +
    title +
    "</h3>" +
    body;
}
function closeDemo() {
  overlay.hidden = true;
  syncBgm();
}
function inv() {
  $("inventory").textContent =
    "부산물: " +
    ([...collected].join(" · ") || "없음") +
    " / 논증력 " +
    credibility;
}
function resetDemo() {
  collected.clear();
  memories.clear();
  credibility = 100;
  closeDemo();
  inv();
}
function collect(v) {
  collected.add(v);
  inv();
  demo(v === "슬라임 외막" || v === "마핵 성분" ? "corpse" : "case");
}
function demo(mode) {
  bgm.pause();
  if (mode === "corpse")
    panel(
      "사체 감식",
      "슬라임 사체의 구조를 조사하세요.<br><button onclick=\"collect('슬라임 외막')\">외막 감식</button><button onclick=\"collect('마핵 성분')\">마핵 감식</button><p>" +
        (collected.has("슬라임 외막")
          ? "외막이 성체치고 지나치게 얇다. "
          : "") +
        (collected.has("마핵 성분")
          ? "서로 다른 개체의 마핵 성분이 일치한다."
          : "") +
        "</p><button onclick=\"demo('case')\">사건 감식으로</button>",
    );
  if (mode === "case")
    panel(
      "사건 감식",
      "크로웰 상회의 거래 기록을 조사하세요.<br><button onclick=\"collect('거래 장부')\">장부 조사</button><button onclick=\"collect('재생 실험 기록')\">실험 기록 조사</button><p>" +
        (collected.has("거래 장부")
          ? "다른 토벌지에서 반입된 것으로 기재되어 있다. "
          : "") +
        (collected.has("재생 실험 기록")
          ? "활동이 억제된 슬라임이 다시 재생된 기록이 있다."
          : "") +
        "</p><button onclick=\"demo('trial')\">사건 해부 시작</button>",
    );
  if (mode === "trial")
    panel(
      "사건 해부 · 논증력 " + credibility,
      "빅터: 우리 상회의 슬라임은 모두 죽은 상태로 납품됐습니다.<p>반박할 부산물을 제시하세요.</p>" +
        ([...collected]
          .map(
            (x) =>
              '<button onclick="rebut(this.textContent)">' + x + "</button>",
          )
          .join("") || "먼저 감식에서 부산물을 회수하세요.") +
        "<br><button onclick=\"demo('case')\">감식으로 돌아가기</button>",
    );
  if (mode === "process")
    panel(
      "부산물 가공",
      "로제타: 이제 그만두는 게 맞겠지. 아버지처럼 실패하기 전에.<p>그녀의 기억에서 세 가지 가치를 찾아내세요.</p>" +
        [
          "첫 거래에서 더 얹어준 수고비",
          "불량품 판매를 거절한 날",
          "아버지의 오래된 장부",
          "크로웰의 인수 제안",
        ]
          .map(
            (x, i) =>
              "<button " +
              (memories.has(i) ? "disabled" : "") +
              ' onclick="memory(' +
              i +
              ')">' +
              x +
              "</button>",
          )
          .join("") +
        "<p>" +
        [...memories].map((i) => ["배려", "정직", "신념"][i]).join(" + ") +
        "</p>",
    );
}
function rebut(x) {
  if (x === "재생 실험 기록") {
    panel(
      "사건 해부",
      '<img src="' +
        characterAssets["제크리|각성"].pic +
        '">제크리: 죽은 게 아니라 잠들어 있었군.<p>결정적 부산물 제시 성공</p><button onclick="demo(\'process\')">부산물 가공</button>',
    );
    return;
  }
  credibility = Math.max(
    0,
    credibility -
      (credibility > 75
        ? 10
        : credibility > 50
          ? 15
          : credibility > 25
            ? 20
            : 25),
  );
  inv();
  if (!credibility) {
    panel(
      "논증 실패",
      "<button onclick=\"credibility=100;inv();demo('trial')\">현재 논증 재시도</button>",
    );
  } else demo("trial");
}
function memory(i) {
  if (i === 3) {
    $("testOverlay").insertAdjacentHTML(
      "beforeend",
      "<p>그건 그녀의 신념을 보여주는 기억이 아니다. 다시 선택하세요.</p>",
    );
    return;
  }
  memories.add(i);
  if (memories.size === 3) {
    panel(
      "가치 회수 완료",
      '<img src="' +
        (characterAssets["로제타|각성"]?.pic || "") +
        '"><p>배려 + 정직 + 신념</p><h2>양심 · CONSCIENCE</h2>로제타: 물건값은 깎아도 사람값은 깎는 게 아니야.',
    );
  } else demo("process");
}
function syncBgm() {
  if (
    bgmEnabled &&
    bgmURL &&
    data.nodes[p]?.place === "흰개미 소굴" &&
    overlay.hidden
  )
    bgm.play().catch(() => {});
  else bgm.pause();
}
function toggleBgm() {
  bgmEnabled = !bgmEnabled;
  if (!bgmURL) {
    bgmEnabled = false;
    $("bgmStatus").textContent = "먼저 MP3 파일을 등록하세요.";
    return;
  }
  syncBgm();
  $("bgmStatus").textContent = bgmEnabled
    ? "일상 장소에서 자동 반복 재생"
    : "정지";
}
$("bgmFile").onchange = (e) => {
  if (!e.target.files[0]) return;
  if (bgmURL) URL.revokeObjectURL(bgmURL);
  bgmURL = URL.createObjectURL(e.target.files[0]);
  bgm.src = bgmURL;
  bgmEnabled = true;
  syncBgm();
  $("bgmStatus").textContent = "임시 음원 등록 완료 · 현재 세션만 유지";
};
const openingCG = new Map();
const oldShow = show;
show = function (j) {
  oldShow(j);
  if (i !== p) {
    i = p;
    const n = data.nodes[p];
    refreshPlaces(); refreshSpeakers();
    for (const k of ["speaker","emotion","place","line","en","aff","opts"]) $(k).value = n[k] ?? "";
    speakerButtons(); $("nodeid").textContent = "대사 ID: " + n.id;
    list(); $("list").children[p]?.scrollIntoView({block:"nearest"});
  }
  if (
    data.nodes[p].speaker === "제크리" &&
    !characterAssets["제크리|" + data.nodes[p].emotion] && !data.assets["제크리|" + data.nodes[p].emotion]
  ) {
    $("art").src = characterAssets["제크리|기본"].pic;
    $("art").style.visibility = "visible";
    $("portrait").src = characterAssets["제크리|기본"].portrait;
    $("portrait").style.visibility = "visible";
  }
  const lineId = data.nodes[p].id;
  const file = /^L00[12]$/.test(lineId) ? "cg01.webp" :
    /^L00[34]$/.test(lineId) ? "cg02.webp" :
    /^(L00[5-7]|L040)$/.test(lineId) ? "cg03.webp" : "";
  if (file && openingCG.has(file)) {
    $("bg").src = openingCG.get(file);
    $("bg").style.visibility = "visible";
    $("art").style.visibility = "hidden";
    $("portrait").style.visibility = "hidden";
    $("cgLabel").hidden = true;
  }
  syncBgm();
};
inv();

$("art").addEventListener("pointerdown", (e) => {
  if (e.pointerType === "touch") {
    $("art").closest(".scene").classList.add("touchRelation");
    setTimeout(
      () => $("art").closest(".scene").classList.remove("touchRelation"),
      1800,
    );
  }
});
edit(0);

// V0.4.5 dialogue controls
 window.addEventListener("keydown", (e) => {
  if (e.repeat || e.ctrlKey || e.altKey || e.metaKey) return;
  const scene = document.querySelector(".scene");
  const expanded = scene.classList.contains("expanded");
  if (!expanded && e.target instanceof Element && e.target.closest("input,textarea,select,[contenteditable]")) return;
  if (e.code === "KeyH" || ["h","H","ㅗ"].includes(e.key) || e.keyCode === 72) {
    e.preventDefault();
    const dialog = scene.querySelector(".dialog");
    const hidden = dialog.style.display !== "none";
    dialog.style.display = hidden ? "none" : "";
    $("portrait").style.opacity = hidden ? "0" : "1";
    $("cgLabel").style.display = hidden ? "none" : "";
  } else if (e.key === "Escape") {
    scene.classList.remove("expanded");
  } else if (e.code === "Space" || e.key === " " || e.keyCode === 32 || (expanded && e.key === "Enter")) {
    if (!overlay.hidden) return;
    e.preventDefault(); next();
  }
}, true);
$("ptext").addEventListener("click", () => next());

// Release editor focus when entering preview, including fullscreen.
document.querySelector(".scene").addEventListener("pointerdown", () => { if (document.activeElement instanceof HTMLElement) document.activeElement.blur(); });
document.querySelectorAll("button").forEach(b => { if ((b.textContent || "").trim() === "전체화면") b.addEventListener("click", () => { if (document.activeElement instanceof HTMLElement) document.activeElement.blur(); }); });

(() => {
  const panel = document.createElement("div");
  panel.innerHTML = `
    <p class="small">공용 업로드를 켜면 선택한 캐릭터·초상화·배경이 모든 방문자에게 공개됩니다. 같은 대상의 공용 이미지는 교체됩니다. 음성은 기기에만 저장됩니다. JSON 백업에는 기기에 등록한 파일만 포함됩니다. 기존 기기 이미지가 공용 이미지보다 우선합니다.</p>
    <input type="password" autocomplete="off" placeholder="관리자 키" aria-label="관리자 키">
    <button type="button">공용 업로드 켜기</button>
    <p class="small" role="status">공용 이미지 불러오는 중…</p>`;
  $("pic").closest("details").querySelector("summary").after(panel);
  const input=panel.querySelector("input"), toggle=panel.querySelector("button"), msg=panel.lastElementChild;
  const fields={pic:"pic",portraitFile:"portrait",bgFile:"background"};
  let token="";
  const cgInput=document.createElement("input");
  cgInput.type="file";
  cgInput.multiple=true;
  cgInput.accept=".webp";
  cgInput.id="openingCGFiles";
  const label=document.createElement("label");
  label.textContent="프롤로그 공용 CG · cg01.webp, cg02.webp, cg03.webp (여러 장 선택 가능)";
  label.append(cgInput);
  panel.append(label);
  cgInput.onchange=async()=>{
    const files=Array.from(cgInput.files);
    cgInput.value="";
    if(!token || !files.length) return;
    busy(true);
    let count=0;
    try {
      for(const file of files){
        if(!/^cg0[123]\.webp$/i.test(file.name)||file.size>4000000)
          throw Error("파일명과 각 파일의 4MB 제한을 확인하세요.");
        (await createImageBitmap(file)).close();
      }
      for(const file of files){
        msg.textContent=file.name+" 업로드 중…";
        const r=await send("key="+encodeURIComponent("background:"+file.name.toLowerCase()),token,file);
        apply(await r.json());
        count++;
      }
      msg.textContent="프롤로그 CG "+count+"장 공용 저장 완료";
    } catch(err){msg.textContent=count+"장 저장 후 중단 · "+err.message}
    finally {busy(false);show(p)}
  };
  function busy(value){
    cgInput.disabled=value||!token;
    toggle.disabled=value;
    for(const id of Object.keys(fields)) $(id).disabled=value;
  }
  function apply([key,url]){
    const pos=key.indexOf(":"), kind=key.slice(0,pos), name=key.slice(pos+1);
    if(kind==="background"){
      if (/^cg0[123]\.webp$/.test(name)) {
        openingCG.set(name,url);
        return;
      }
      builtinBG[name]=url;
      for(const button of $("bgGallery").children)
        if(button.textContent===name) button.querySelector("img").src=url;
    } else {
      const fallback=name.startsWith("제크리|")?characterAssets["제크리|기본"]:{};
      (characterAssets[name] ||= {...fallback})[kind]=url;
    }
  }
  async function send(query,key,body){
    const r=await fetch("/api/images?"+query,{method:"POST",headers:{Authorization:"Bearer "+key,"Content-Type":"application/octet-stream"},body});
    if(!r.ok) throw Error(r.status===401?"관리자 키를 확인하세요.":"서버 저장 실패 ("+r.status+")");
    return r;
  }
  busy(true);
  fetch("/api/images",{cache:"no-store"}).then(r=>{
    if(!r.ok) throw Error();
    return r.json();
  }).then(items=>{
    items.forEach(apply);
    if(items.length) show(p);
    msg.textContent="공용 이미지 "+items.length+"개 · 현재 기기에만 저장";
  }).catch(()=>msg.textContent="공용 이미지 로드 실패 · 기기에만 저장").finally(()=>busy(false));
  toggle.onclick=async()=>{
    busy(true);
    try {
      if(token) token="";
      else {
        const key=input.value.trim();
        if(!key) throw Error("관리자 키를 입력하세요.");
        await send("check=1",key);
        token=key;
        input.value="";
      }
      input.hidden=!!token;
      toggle.textContent=token?"공용 업로드 끄기":"공용 업로드 켜기";
      msg.textContent=token?"공용 업로드 켜짐 · 파일 선택 시 즉시 공개":"현재 기기에만 저장";
    } catch(e){msg.textContent=e.message+" · 기기에만 저장"}
    finally {busy(false)}
  };
  for(const [id,kind] of Object.entries(fields)){
    $(id).addEventListener("change",async e=>{
      if(!token) return;
      e.stopImmediatePropagation();
      const file=e.target.files[0];
      e.target.value="";
      if(!file) return;
      const n=data.nodes[i], project=data;
      const name=kind==="background"?n.place:n.speaker+"|"+n.emotion;
      busy(true);
      msg.textContent=name+" 업로드 중…";
      try {
        if(!name || name==="|") throw Error("대상을 먼저 선택하세요.");
        if(file.size>30000000) throw Error("30MB 이하 이미지를 선택하세요.");
        const img=await createImageBitmap(file);
        const canvas=document.createElement("canvas");
        const scale=Math.min(1,2560/Math.max(img.width,img.height));
        canvas.width=Math.max(1,Math.round(img.width*scale));
        canvas.height=Math.max(1,Math.round(img.height*scale));
        canvas.getContext("2d").drawImage(img,0,0,canvas.width,canvas.height);
        img.close();
        const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/webp",.92));
        if(blob?.type!=="image/webp" || blob.size>4000000) throw Error("WebP 변환 실패 또는 4MB 초과");
        const r=await send("key="+encodeURIComponent(kind+":"+name),token,blob);
        apply(await r.json());
        if(kind==="background") delete project.backgrounds?.[name];
        else delete project.assets[name]?.[kind];
        save();
        show(p);
        msg.textContent=name+" 공용 저장 완료 · 다른 기기는 새로고침하세요.";
      } catch(err){msg.textContent="업로드 실패 · "+err.message}
      finally {busy(false)}
    },true);
  }
})();

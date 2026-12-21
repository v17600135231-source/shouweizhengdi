(() => {
  var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
    get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
  }) : x)(function(x) {
    if (typeof require !== "undefined") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x + '" is not supported');
  });

  // mini/specialists.js
  var specialists = [
    ["\u4FA6\u5BDF\u5175", 6, 75, 9, 0.4, 126, "\u5168\u519B\u5C04\u7A0B\u63D0\u9AD8 6%", { sight: 6 }],
    ["\u533B\u7597\u5175", 6, 90, 0, 0, 0, "\u6BCF\u79D2\u6062\u590D\u4E00\u540D\u6B65\u5175\u7684\u9632\u62A4\u503C", { medic: 14 }],
    ["\u5DE5\u5175", 6, 95, 0, 0, 0, "\u6BCF\u79D2\u62A2\u4FEE\u53D7\u635F\u6700\u91CD\u7684\u5916\u56F4\u8BBE\u65BD", { repair: 12 }],
    ["\u8FEB\u51FB\u70AE\u5175", 9, 150, 84, 2.8, 182, "\u8FDC\u7A0B\u8303\u56F4\u8F70\u51FB\uFF0C\u8FD1\u8EAB 48 \u5185\u65E0\u6CD5\u5F00\u706B", { blast: true, minRange: 48 }],
    ["\u7A81\u51FB\u5175", 8, 85, 17, 0.18, 77, "\u77ED\u7A0B\u8FDE\u5C04\uFF0C\u884C\u519B\u66F4\u5FEB", { pace: 1.25 }],
    ["\u901A\u4FE1\u5175", 6, 100, 8, 0.5, 102, "\u4E3B\u5854\u4E0E\u9632\u5FA1\u8BBE\u65BD\u5C04\u901F\u63D0\u9AD8 10%", { towerSpeed: 10 }],
    ["\u69B4\u5F39\u5175", 9, 120, 47, 1.35, 113, "\u69B4\u5F39\u8303\u56F4\u538B\u5236\u8F7B\u6B65\u5175", { blast: true, splash: 148 }],
    ["\u7CBE\u786E\u5C04\u624B", 7, 115, 49, 1.24, 125, "\u4F18\u5148\u5C04\u51FB\u5730\u9762\u6B65\u5175", { antiPersonnel: true }],
    ["\u5F39\u836F\u5175", 6, 95, 0, 0, 0, "\u6B65\u5175\u5C04\u901F\u63D0\u9AD8 12%\uFF0C\u540C\u7C7B\u4E0D\u53E0\u52A0", { reload: 12 }],
    ["\u53CD\u5766\u514B\u5175", 9, 145, 112, 2.5, 138, "\u4F18\u5148\u6253\u51FB\u88C5\u7532\uFF0C\u79FB\u52A8\u65F6\u505C\u706B", { armor: true, stationary: true }],
    ["\u8B66\u536B\u5175", 10, 110, 18, 0.44, 85, "\u9AD8\u9632\u62A4\uFF0C\u5206\u62C5\u9644\u8FD1\u8BBE\u65BD\u53D7\u5230\u7684\u4F24\u5BB3", { guard: 280 }],
    ["\u53CD\u65E0\u4EBA\u673A\u5175", 15, 130, 30, 0.72, 166, "\u5E72\u6270\u654C\u519B\u822A\u7A7A\u5355\u4F4D\uFF0C\u964D\u4F4E\u98DE\u884C\u901F\u5EA6", { target: "\u7A7A\u4E2D", jamAir: 15 }],
    ["\u65E0\u4EBA\u673A\u64CD\u63A7\u5458", 6, 125, 11, 0.55, 120, "\u8FDC\u7A0B\u89C2\u5BDF\uFF0C\u5168\u519B\u5C04\u7A0B\u63D0\u9AD8 10%", { sight: 10 }],
    ["\u6551\u62A4\u5175", 6, 115, 0, 0, 0, "\u6BCF\u79D2\u4F18\u5148\u6062\u590D\u9632\u62A4\u8017\u5C3D\u7684\u6B65\u5175", { medic: 23 }],
    ["\u7EF4\u4FEE\u5175", 6, 110, 0, 0, 0, "\u6BCF\u79D2\u6062\u590D\u4E00\u8F86\u5730\u9762\u8F7D\u5177\u7684\u9632\u62A4\u503C", { mechanic: 26 }],
    ["\u70DF\u5E55\u5175", 9, 125, 12, 1.4, 110, "\u63A9\u62A4\u57FA\u5730\uFF0C\u5EFA\u7B51\u51CF\u4F24 12%\uFF0C\u5C04\u7A0B\u964D\u4F4E 4%", { cover: 12, fog: 4 }],
    ["\u7A7A\u964D\u5175", 6, 120, 20, 0.34, 98, "\u51FA\u95E8\u540E\u5FEB\u901F\u524D\u8FDB\uFF0C\u673A\u52A8\u589E\u63F4", { pace: 1.45 }],
    ["\u7535\u5B50\u6218\u5175", 6, 140, 8, 0.58, 120, "\u5E72\u6270\u654C\u519B\u706B\u63A7\uFF0C\u5EF6\u957F\u653B\u51FB\u95F4\u9694 12%", { delay: 12 }],
    ["\u524D\u6CBF\u89C2\u5BDF\u7EC4", 7, 90, 13, 0.92, 147, "\u9A7B\u505C\u65F6\u6269\u5927\u8303\u56F4\u6B66\u5668\u5C04\u7A0B 18%", { observer: 18, stationary: true }],
    ["\u6218\u5730\u6D88\u9632\u7EC4", 10, 75, 0, 0, 0, "\u62A2\u4FEE\u8010\u4E45\u4E0D\u8DB3\u4E00\u534A\u7684\u5916\u56F4\u8BBE\u65BD", { emergency: 22 }],
    ["\u673A\u964D\u6B65\u5175", 6, 115, 21, 0.36, 111, "\u5FEB\u901F\u8F6C\u573A\uFF0C\u9A7B\u505C\u540E\u70B9\u5C04", { pace: 1.5, stationary: true }],
    ["\u4E24\u6816\u4FA6\u5BDF\u7EC4", 6, 100, 11, 0.35, 110, "\u673A\u52A8\u4FA6\u5BDF\uFF0C\u5168\u519B\u5C04\u7A0B\u63D0\u9AD8 8%", { pace: 1.3, sight: 8 }],
    ["\u8F66\u8F86\u5F15\u5BFC\u7EC4", 6, 80, 7, 0.6, 97, "\u5730\u9762\u8F66\u8F86\u5C04\u901F\u63D0\u9AD8 15%", { convoy: 15 }],
    ["\u641C\u6551\u7EC4", 6, 85, 0, 0, 0, "\u6BCF\u79D2\u6062\u590D\u4E3B\u57FA\u5730\u8010\u4E45", { rescue: 9 }],
    ["\u4FE1\u53F7\u4FDD\u969C\u7EC4", 6, 95, 9, 0.56, 99, "\u4E3B\u5854\u4E0E\u9632\u5FA1\u8BBE\u65BD\u5C04\u901F\u63D0\u9AD8 14%", { towerSpeed: 14 }],
    ["\u5C71\u5730\u6B65\u5175", 7, 105, 56, 1.5, 158, "\u8FDC\u8DDD\u5C04\u51FB\uFF0C\u884C\u519B\u8F83\u6162", { pace: 0.9 }]
  ].map(([name, k, cost, damage, period, range, info, traits], i) => ({
    name,
    icon: k + 5,
    group: 2,
    specialist: true,
    cost,
    damage,
    period,
    range,
    info,
    factory: "\u5175\u5DE5\u5382",
    zone: i >= 18 ? 1 : 1 + Math.floor(i / 6),
    population: i >= 18 ? 2 : 1,
    target: "\u5730\u9762",
    ...traits
  }));
  var supportKeys = ["sight", "towerSpeed", "reload", "jamAir", "cover", "fog", "delay", "observer", "convoy"];
  function supportState() {
    return Object.fromEntries(supportKeys.map((key) => [key, 0]));
  }
  function supportTick(b, tick) {
    const fx = b.support;
    for (const key of supportKeys) fx[key] = 0;
    for (const u of b.units) {
      const w = u.item;
      if (u.deploying || !w.specialist || w.stationary && u.moving) continue;
      for (const key of supportKeys) if (w[key]) fx[key] = Math.max(fx[key], w[key] * (key === "fog" ? 1 : u.strength));
      if (!tick) continue;
      if (w.medic || w.mechanic) {
        let pick;
        for (const v of b.units) {
          if (!v.guardMax || v.deploying || v.guard >= v.guardMax || v.item.group === 2 !== !!w.medic) continue;
          if (!pick || v.guard / v.guardMax < pick.guard / pick.guardMax) pick = v;
        }
        if (pick) pick.guard = Math.min(pick.guardMax, pick.guard + Math.round((w.medic || w.mechanic) * u.strength));
      }
      if (w.repair || w.emergency) {
        let pick;
        for (const t of b.targets) if (t.site != null && t.hp > 0 && t.hp < t.max * (w.emergency ? 0.5 : 1) && (!pick || t.hp / t.max < pick.hp / pick.max)) pick = t;
        if (pick) pick.hp = Math.min(pick.max, pick.hp + Math.round((w.repair || w.emergency) * u.strength));
      }
    }
  }
  function guardHit(b, target, damage) {
    let pick, best = Infinity;
    for (const u of b.units || []) {
      if (!u.guard || u.deploying) continue;
      const d = (u.x - target.x) ** 2 + ((u.y - target.y) * 17 / 15) ** 2;
      if (d > 85 ** 2) continue;
      const score = d - (u.item.guard ? 85 ** 2 : 0);
      if (score < best) {
        best = score;
        pick = u;
      }
    }
    if (!pick) return damage;
    const share = Math.min(pick.guard, Math.round(damage * (pick.item.guard ? 0.38 : 0.16)));
    pick.guard -= share;
    return damage - share;
  }

  // mini/buildings/core/core.json
  var core_default = {
    id: "core",
    name: "\u4E3B\u57FA\u5730",
    transitionMs: 1480,
    formByTier: [0, 0, 1, 1, 2],
    hp: 3200,
    income: 2,
    power: 4,
    recovery: 500,
    damage: 20,
    period: 0.26666666666666666,
    sounds: {
      select: "radio",
      upgrade: "transform",
      destroy: "collapse"
    },
    mounts: [
      [
        195,
        95
      ],
      [
        195,
        95
      ],
      [
        190,
        85
      ],
      [
        189,
        79
      ],
      [
        209,
        49
      ]
    ],
    arsenal: [
      {
        name: "\u673A\u67AA",
        cost: 0,
        range: 620,
        damage: 23,
        period: 0.19,
        speed: 2400,
        sound: "rifle"
      },
      {
        name: "\u91CD\u673A\u67AA",
        cost: 260,
        range: 720,
        damage: 38,
        period: 0.16,
        speed: 2700,
        info: "\u7A7F\u7532\u91CD\u5F39",
        sound: "rifle"
      },
      {
        name: "\u81EA\u52A8\u69B4\u5F39",
        cost: 420,
        range: 800,
        damage: 118,
        period: 0.49,
        speed: 960,
        arc: 145,
        splash: 122,
        info: "\u66F2\u5C04\u8303\u56F4\u538B\u5236",
        sound: "cannon"
      },
      {
        name: "\u53CC\u8054\u673A\u70AE",
        cost: 640,
        range: 1020,
        damage: 125,
        period: 0.215,
        speed: 2500,
        splash: 95,
        info: "\u53CC\u7BA1\u7206\u7834\u5F39",
        sound: "cannon"
      },
      {
        name: "\u5BFC\u5F39\u70AE\u5854",
        cost: 950,
        range: 1150,
        damage: 505,
        period: 0.73,
        speed: 1500,
        splash: 165,
        info: "\u8FDC\u7A0B\u5236\u5BFC\u6253\u51FB",
        sound: "rocket"
      }
    ]
  };

  // mini/audio/sounds.js
  var cues = {
    tap: [0.14, 55, 2],
    select: [0.19, 90, 2],
    deny: [0.23, 170, 2],
    coin: [0.19, 170, 2],
    transform: [0.42, 180, 3],
    upgrade: [0.32, 200, 3],
    tech: [0.22, 150, 2],
    victory: [0.42, 900, 4],
    defeat: [0.4, 900, 4],
    wave: [0.32, 600, 3],
    alert: [0.27, 1500, 3],
    build: [0.34, 160, 2],
    repair: [0.28, 180, 2],
    move: [0.24, 140, 2],
    deploy: [0.26, 150, 2],
    radio: [0.17, 140, 2],
    radar: [0.16, 180, 2],
    order: [0.23, 130, 2],
    engine: [0.28, 400, 2],
    takeoff: [0.24, 750, 2],
    power: [0.22, 220, 2],
    rifle: [0.126, 106, 0],
    sniper: [0.18, 295, 0],
    cannon: [0.24, 245, 0],
    blast: [0.26, 330, 1],
    collapse: [0.32, 460, 2],
    rocket: [0.19, 310, 0]
  };
  var knownCue = (name) => typeof name === "string" && Object.prototype.hasOwnProperty.call(cues, name);
  function weaponCue(g) {
    var _a, _b, _c, _d;
    if (g.tier != null) return (_b = (_a = core_default.arsenal[g.tier]) == null ? void 0 : _a.sound) != null ? _b : "rifle";
    const k = (_c = g.k) != null ? _c : g.army != null ? g.item.icon - 5 : null;
    if (k === 7) return "sniper";
    if (k === 9 || k === 15) return "rocket";
    if (k === 12 || ((_d = g.item) == null ? void 0 : _d.blast)) return "cannon";
    return "rifle";
  }

  // mini/buildings/mine/mine.json
  var mine_default = {
    id: "mine",
    name: "\u77FF\u573A",
    cost: 120,
    hp: 1200,
    power: 0,
    limit: 3,
    unlock: {
      clearZone: 0
    },
    model: "mine",
    info: "\u81EA\u52A8\u4EA7\u91D1\uFF0C\u6700\u9AD8\u6BCF\u79D2 34 \u91D1",
    effects: {
      income: 5
    },
    slot: 0,
    sounds: {
      select: "coin",
      build: "coin",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeRates: [
      9,
      15,
      23,
      34
    ],
    upgradeCosts: [
      180,
      270,
      400,
      550
    ]
  };

  // mini/buildings/barracks/barracks.json
  var barracks_default = {
    id: "barracks",
    name: "\u5175\u5DE5\u5382",
    cost: 160,
    hp: 1450,
    power: 0,
    limit: 2,
    unlock: {
      clearZone: 0
    },
    model: "barracks",
    info: "\u8BAD\u7EC3\u6B65\u5175\uFF0C\u9996\u5173\u9996\u6B21\u8D60 10 \u540D\u6B65\u67AA\u5175",
    effects: {},
    slot: 1,
    sounds: {
      select: "radio",
      build: "radio",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    initialSquad: 10,
    upgradeCosts: [
      96,
      144,
      192,
      256
    ],
    upgradeHp: [
      1668,
      1885,
      2102,
      2320
    ]
  };

  // mini/buildings/factory/factory.json
  var factory_default = {
    id: "factory",
    name: "\u6218\u8F66\u5DE5\u5382",
    cost: 220,
    hp: 1800,
    power: 0,
    limit: 2,
    unlock: {
      clearZone: 0
    },
    model: "factory",
    info: "\u751F\u4EA7\u5409\u666E\u3001\u6218\u8F66\u53CA\u88C5\u7532\u5355\u4F4D",
    effects: {},
    slot: 2,
    sounds: {
      select: "select",
      build: "engine",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      132,
      198,
      264,
      352
    ],
    upgradeHp: [
      2070,
      2340,
      2610,
      2880
    ]
  };

  // mini/buildings/airport/airport.json
  var airport_default = {
    id: "airport",
    name: "\u673A\u573A",
    cost: 260,
    hp: 1400,
    power: 0,
    limit: 2,
    unlock: {
      clearZone: 0
    },
    model: "airport",
    info: "\u90E8\u7F72\u98DE\u673A\uFF0C\u79BB\u5730\u540E\u81EA\u52A8\u5DE1\u67E5",
    effects: {},
    slot: 3,
    sounds: {
      select: "select",
      build: "takeoff",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      156,
      234,
      312,
      416
    ],
    upgradeHp: [
      1610,
      1820,
      2030,
      2240
    ]
  };

  // mini/buildings/lab/lab.json
  var lab_default = {
    id: "lab",
    name: "\u79D1\u6280\u5B9E\u9A8C\u5BA4",
    cost: 240,
    hp: 1100,
    power: -2,
    limit: 1,
    unlock: {
      clearZone: 1
    },
    model: "lab",
    info: "\u5141\u8BB8\u672A\u6765\u88C5\u5907\u4E0E\u8BBE\u65BD\u6295\u5165\u6218\u573A",
    effects: {},
    slot: 4,
    sounds: {
      select: "tech",
      build: "tech",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      144,
      216,
      288,
      384
    ],
    upgradeHp: [
      1265,
      1430,
      1595,
      1760
    ]
  };

  // mini/buildings/training/training.json
  var training_default = {
    id: "training",
    name: "\u8BAD\u7EC3\u4E2D\u5FC3",
    cost: 210,
    hp: 1200,
    power: 0,
    limit: 1,
    unlock: {
      clearZone: 2
    },
    model: "training",
    info: "\u89E3\u9501\u8FDB\u9636\u58EB\u5175\uFF0C\u6B65\u5175\u4F24\u5BB3\u63D0\u5347 12%",
    effects: {
      infantry: 12
    },
    neighbor: "barracks",
    slot: 5,
    sounds: {
      select: "radio",
      build: "radio",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      126,
      189,
      252,
      336
    ],
    upgradeHp: [
      1380,
      1560,
      1740,
      1920
    ]
  };

  // mini/buildings/radar/radar.json
  var radar_default = {
    id: "radar",
    name: "\u96F7\u8FBE\u7AD9",
    cost: 150,
    hp: 920,
    power: 0,
    limit: 2,
    unlock: {
      clearZone: 3
    },
    model: "radar",
    info: "\u5168\u519B\u4E0E\u9632\u5FA1\u5C04\u7A0B\u63D0\u5347 20%",
    effects: {
      range: 20
    },
    slot: 6,
    sounds: {
      select: "radar",
      build: "radar",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      90,
      135,
      180,
      240
    ],
    upgradeHp: [
      1058,
      1196,
      1334,
      1472
    ]
  };

  // mini/buildings/hive/hive.json
  var hive_default = {
    id: "hive",
    name: "\u65E0\u4EBA\u673A\u5DE2",
    cost: 260,
    hp: 1100,
    power: 0,
    limit: 2,
    unlock: {
      clearZone: 4
    },
    model: "hive",
    info: "\u653E\u98DE\u65E0\u4EBA\u96C6\u7FA4\uFF0C\u7A7A\u519B\u5C04\u901F\u63D0\u5347 8%",
    effects: {
      flightRate: 8
    },
    slot: 7,
    sounds: {
      select: "select",
      build: "takeoff",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      156,
      234,
      312,
      416
    ],
    upgradeHp: [
      1265,
      1430,
      1595,
      1760
    ]
  };

  // mini/buildings/repair/repair.json
  var repair_default = {
    id: "repair",
    name: "\u7EF4\u4FEE\u7AD9",
    cost: 180,
    hp: 1050,
    power: 0,
    limit: 2,
    unlock: {
      clearZone: 1
    },
    model: "repair",
    info: "\u6BCF\u79D2\u4FEE\u590D\u6700\u8106\u5F31\u7684\u76F8\u90BB\u5EFA\u7B51 6 \u70B9",
    effects: {
      repair: 6
    },
    slot: 8,
    sounds: {
      select: "repair",
      build: "repair",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      108,
      162,
      216,
      288
    ],
    upgradeHp: [
      1208,
      1365,
      1522,
      1680
    ]
  };

  // mini/buildings/generator/generator.json
  var generator_default = {
    id: "generator",
    name: "\u53D1\u7535\u7AD9",
    cost: 140,
    hp: 1050,
    power: 6,
    limit: 3,
    unlock: {
      clearZone: 1
    },
    model: "generator",
    info: "\u6301\u7EED\u4E3A\u57FA\u5730\u63D0\u4F9B 6 \u70B9\u7535\u529B",
    effects: {},
    slot: 9,
    sounds: {
      select: "power",
      build: "power",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      84,
      126,
      168,
      224
    ],
    upgradeHp: [
      1208,
      1365,
      1522,
      1680
    ]
  };

  // mini/buildings/battery/battery.json
  var battery_default = {
    id: "battery",
    name: "\u84C4\u80FD\u7AD9",
    cost: 170,
    hp: 950,
    power: 0,
    limit: 2,
    unlock: {
      clearZone: 2
    },
    model: "battery",
    info: "\u4E3B\u5854\u5C04\u901F\u63D0\u5347 12%",
    effects: {
      coreRate: 12
    },
    slot: 10,
    sounds: {
      select: "power",
      build: "power",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      102,
      153,
      204,
      272
    ],
    upgradeHp: [
      1092,
      1235,
      1378,
      1520
    ]
  };

  // mini/buildings/supply/supply.json
  var supply_default = {
    id: "supply",
    name: "\u8865\u7ED9\u4ED3",
    cost: 130,
    hp: 1150,
    power: 0,
    limit: 2,
    unlock: {
      clearZone: 1
    },
    model: "supply",
    info: "\u76F8\u90BB\u5175\u5DE5\u5382\u6216\u8F66\u5382\u4F7F\u5BF9\u5E94\u90E8\u961F\u5C04\u901F\u63D0\u5347 15%",
    effects: {
      supply: 15
    },
    slot: 11,
    sounds: {
      select: "select",
      build: "build",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      78,
      117,
      156,
      208
    ],
    upgradeHp: [
      1322,
      1495,
      1668,
      1840
    ]
  };

  // mini/buildings/recycler/recycler.json
  var recycler_default = {
    id: "recycler",
    name: "\u56DE\u6536\u7AD9",
    cost: 160,
    hp: 1e3,
    power: 0,
    limit: 1,
    unlock: {
      clearZone: 2
    },
    model: "recycler",
    info: "\u8FC7\u5173\u56DE\u6536\u51FB\u6740\u8D4F\u91D1\u7684 15%\uFF0C\u4E0A\u9650 120 \u91D1",
    effects: {
      salvage: 15
    },
    slot: 12,
    sounds: {
      select: "coin",
      build: "coin",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      96,
      144,
      192,
      256
    ],
    upgradeHp: [
      1150,
      1300,
      1450,
      1600
    ]
  };

  // mini/buildings/hospital/hospital.json
  var hospital_default = {
    id: "hospital",
    name: "\u6218\u5730\u533B\u9662",
    cost: 180,
    hp: 1100,
    power: 0,
    limit: 2,
    unlock: {
      clearZone: 1
    },
    model: "hospital",
    info: "\u6BCF\u79D2\u6062\u590D\u4E3B\u57FA\u5730 4 \u70B9\u8010\u4E45",
    effects: {
      heal: 4
    },
    slot: 13,
    sounds: {
      select: "repair",
      build: "repair",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      108,
      162,
      216,
      288
    ],
    upgradeHp: [
      1265,
      1430,
      1595,
      1760
    ]
  };

  // mini/buildings/reserve/reserve.json
  var reserve_default = {
    id: "reserve",
    name: "\u9884\u5907\u5F79\u8425\u5730",
    cost: 160,
    hp: 1100,
    power: 0,
    limit: 1,
    unlock: {
      clearZone: 1
    },
    model: "reserve",
    info: "\u6B65\u5175\u90E8\u7F72\u8D39\u51CF\u514D 10%",
    effects: {
      infantryDiscount: 10
    },
    requires: "barracks",
    slot: 14,
    sounds: {
      select: "radio",
      build: "radio",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      96,
      144,
      192,
      256
    ],
    upgradeHp: [
      1265,
      1430,
      1595,
      1760
    ]
  };

  // mini/buildings/garageMod/garageMod.json
  var garageMod_default = {
    id: "garageMod",
    name: "\u8F66\u8F86\u6539\u88C5\u5382",
    cost: 250,
    hp: 1450,
    power: 0,
    limit: 1,
    unlock: {
      clearZone: 2
    },
    model: "garageMod",
    info: "\u5730\u9762\u8F7D\u5177\u4F24\u5BB3\u63D0\u5347 15%",
    effects: {
      vehicle: 15
    },
    neighbor: "factory",
    slot: 15,
    sounds: {
      select: "select",
      build: "engine",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      150,
      225,
      300,
      400
    ],
    upgradeHp: [
      1668,
      1885,
      2102,
      2320
    ]
  };

  // mini/buildings/garage/garage.json
  var garage_default = {
    id: "garage",
    name: "\u524D\u7EBF\u8F66\u5E93",
    cost: 190,
    hp: 1350,
    power: 0,
    limit: 2,
    unlock: {
      clearZone: 1
    },
    model: "garage",
    info: "\u5730\u9762\u8F7D\u5177\u90E8\u7F72\u8D39\u51CF\u514D 10%",
    effects: {
      vehicleDiscount: 10
    },
    requires: "factory",
    slot: 16,
    sounds: {
      select: "select",
      build: "engine",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      114,
      171,
      228,
      304
    ],
    upgradeHp: [
      1552,
      1755,
      1958,
      2160
    ]
  };

  // mini/buildings/helipad/helipad.json
  var helipad_default = {
    id: "helipad",
    name: "\u76F4\u5347\u673A\u576A",
    cost: 210,
    hp: 1050,
    power: 0,
    limit: 2,
    unlock: {
      clearZone: 2
    },
    model: "helipad",
    info: "\u76F4\u5347\u673A\u5C04\u901F\u63D0\u5347 20%",
    effects: {
      rotor: 20
    },
    requires: "airport",
    slot: 17,
    sounds: {
      select: "select",
      build: "takeoff",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      126,
      189,
      252,
      336
    ],
    upgradeHp: [
      1208,
      1365,
      1522,
      1680
    ]
  };

  // mini/buildings/hangar/hangar.json
  var hangar_default = {
    id: "hangar",
    name: "\u822A\u7A7A\u7EF4\u4FEE\u5E93",
    cost: 230,
    hp: 1250,
    power: 0,
    limit: 2,
    unlock: {
      clearZone: 2
    },
    model: "hangar",
    info: "\u822A\u7A7A\u5355\u4F4D\u90E8\u7F72\u8D39\u51CF\u514D 15%",
    effects: {
      airDiscount: 15
    },
    neighbor: "airport",
    slot: 18,
    sounds: {
      select: "select",
      build: "takeoff",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      138,
      207,
      276,
      368
    ],
    upgradeHp: [
      1438,
      1625,
      1812,
      2e3
    ]
  };

  // mini/buildings/dispatch/dispatch.json
  var dispatch_default = {
    id: "dispatch",
    name: "\u7269\u8D44\u8C03\u5EA6\u7AD9",
    cost: 170,
    hp: 980,
    power: 0,
    limit: 1,
    unlock: {
      clearZone: 2
    },
    model: "dispatch",
    info: "\u5730\u9762\u90E8\u961F\u884C\u519B\u901F\u5EA6\u63D0\u5347 20%",
    effects: {
      march: 20
    },
    slot: 19,
    sounds: {
      select: "select",
      build: "engine",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      102,
      153,
      204,
      272
    ],
    upgradeHp: [
      1127,
      1274,
      1421,
      1568
    ]
  };

  // mini/buildings/fire/fire.json
  var fire_default = {
    id: "fire",
    name: "\u6D88\u9632\u7AD9",
    cost: 150,
    hp: 1100,
    power: 0,
    limit: 2,
    unlock: {
      clearZone: 1
    },
    model: "fire",
    info: "\u6BCF 25 \u79D2\u62A2\u4FEE\u53D7\u635F\u90BB\u5C45 150 \u70B9",
    effects: {
      rescue: 150
    },
    slot: 20,
    sounds: {
      select: "repair",
      build: "repair",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      90,
      135,
      180,
      240
    ],
    upgradeHp: [
      1265,
      1430,
      1595,
      1760
    ]
  };

  // mini/buildings/weather/weather.json
  var weather_default = {
    id: "weather",
    name: "\u6C14\u8C61\u7AD9",
    cost: 140,
    hp: 850,
    power: 0,
    limit: 1,
    unlock: {
      clearZone: 2
    },
    model: "weather",
    info: "\u7A7A\u4E2D\u5355\u4F4D\u5C04\u7A0B\u63D0\u5347 15%",
    effects: {
      flightRange: 15
    },
    slot: 21,
    sounds: {
      select: "radar",
      build: "radar",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      84,
      126,
      168,
      224
    ],
    upgradeHp: [
      978,
      1105,
      1232,
      1360
    ]
  };

  // mini/buildings/comms/comms.json
  var comms_default = {
    id: "comms",
    name: "\u901A\u4FE1\u4E2D\u5FC3",
    cost: 220,
    hp: 1150,
    power: 0,
    limit: 1,
    unlock: {
      clearZone: 3
    },
    model: "comms",
    info: "\u5730\u9762\u90E8\u961F\u5C04\u7A0B\u63D0\u5347 10%",
    effects: {
      groundRange: 10
    },
    slot: 22,
    sounds: {
      select: "radio",
      build: "radio",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      132,
      198,
      264,
      352
    ],
    upgradeHp: [
      1322,
      1495,
      1668,
      1840
    ]
  };

  // mini/buildings/relay/relay.json
  var relay_default = {
    id: "relay",
    name: "\u4FE1\u53F7\u4E2D\u7EE7\u7AD9",
    cost: 150,
    hp: 850,
    power: 0,
    limit: 2,
    unlock: {
      clearZone: 3
    },
    model: "relay",
    info: "\u4E0E\u96F7\u8FBE\u7AD9\u534F\u540C\uFF0C\u9632\u5FA1\u5854\u5C04\u7A0B\u518D\u52A0 15%",
    effects: {
      towerRange: 15
    },
    neighbor: "radar",
    slot: 23,
    sounds: {
      select: "radar",
      build: "radar",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      90,
      135,
      180,
      240
    ],
    upgradeHp: [
      978,
      1105,
      1232,
      1360
    ]
  };

  // mini/buildings/intel/intel.json
  var intel_default = {
    id: "intel",
    name: "\u60C5\u62A5\u5206\u6790\u5BA4",
    cost: 240,
    hp: 960,
    power: -2,
    limit: 1,
    unlock: {
      clearZone: 3
    },
    model: "intel",
    info: "\u5168\u519B\u9488\u5BF9\u88C5\u7532\u4E0E\u8F66\u8F86\u589E\u4F24 20%",
    effects: {
      antiArmor: 20
    },
    slot: 24,
    sounds: {
      select: "radar",
      build: "radar",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      144,
      216,
      288,
      384
    ],
    upgradeHp: [
      1104,
      1248,
      1392,
      1536
    ]
  };

  // mini/buildings/backup/backup.json
  var backup_default = {
    id: "backup",
    name: "\u5907\u7528\u673A\u623F",
    cost: 180,
    hp: 1050,
    power: 0,
    limit: 1,
    unlock: {
      clearZone: 3
    },
    model: "backup",
    info: "\u672C\u5173\u9996\u6B21\u7F3A\u7535\uFF0C\u4E34\u65F6\u4F9B\u7535 4 \u70B9 20 \u79D2",
    effects: {
      backup: 4
    },
    slot: 25,
    sounds: {
      select: "power",
      build: "power",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      108,
      162,
      216,
      288
    ],
    upgradeHp: [
      1208,
      1365,
      1522,
      1680
    ]
  };

  // mini/buildings/substation/substation.json
  var substation_default = {
    id: "substation",
    name: "\u53D8\u7535\u7AD9",
    cost: 190,
    hp: 1150,
    power: 0,
    limit: 2,
    unlock: {
      clearZone: 3
    },
    model: "substation",
    info: "\u76F8\u90BB\u4E24\u5EA7\u8FD0\u884C\u8D1F\u8F7D\u5408\u8BA1\u8282\u7535 1 \u70B9",
    effects: {
      pair: 1
    },
    slot: 26,
    sounds: {
      select: "power",
      build: "power",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      114,
      171,
      228,
      304
    ],
    upgradeHp: [
      1322,
      1495,
      1668,
      1840
    ]
  };

  // mini/buildings/bridge/bridge.json
  var bridge_default = {
    id: "bridge",
    name: "\u6865\u6881\u63A7\u5236\u5BA4",
    cost: 200,
    hp: 1250,
    power: 0,
    limit: 1,
    unlock: {
      clearZone: 4
    },
    model: "bridge",
    info: "\u963B\u6EDE\u5730\u9762\u654C\u519B\uFF0C\u79FB\u901F\u964D\u4F4E 15%",
    effects: {
      slowGround: 15
    },
    zones: [
      2,
      3,
      4,
      5,
      8,
      11,
      12
    ],
    slot: 27,
    sounds: {
      select: "select",
      build: "build",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      120,
      180,
      240,
      320
    ],
    upgradeHp: [
      1438,
      1625,
      1812,
      2e3
    ]
  };

  // mini/buildings/pump/pump.json
  var pump_default = {
    id: "pump",
    name: "\u6392\u6C34\u6CF5\u7AD9",
    cost: 160,
    hp: 1200,
    power: -1,
    limit: 2,
    unlock: {
      clearZone: 4
    },
    model: "pump",
    info: "\u52A0\u56FA\u57FA\u5730\uFF0C\u5EFA\u7B51\u53D7\u4F24\u964D\u4F4E 10%",
    effects: {
      shield: 10
    },
    zones: [
      4,
      8,
      11,
      12
    ],
    slot: 28,
    sounds: {
      select: "repair",
      build: "repair",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      96,
      144,
      192,
      256
    ],
    upgradeHp: [
      1380,
      1560,
      1740,
      1920
    ]
  };

  // mini/buildings/port/port.json
  var port_default = {
    id: "port",
    name: "\u6E2F\u53E3\u8C03\u5EA6\u53F0",
    cost: 210,
    hp: 1300,
    power: 0,
    limit: 2,
    unlock: {
      clearZone: 4
    },
    model: "port",
    info: "\u5730\u9762\u8F7D\u5177\u5C04\u901F\u63D0\u5347 15%",
    effects: {
      vehicleRate: 15
    },
    requires: "factory",
    zones: [
      4,
      8,
      11,
      12
    ],
    slot: 29,
    sounds: {
      select: "select",
      build: "engine",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      126,
      189,
      252,
      336
    ],
    upgradeHp: [
      1495,
      1690,
      1885,
      2080
    ]
  };

  // mini/buildings/fusion/fusion.json
  var fusion_default = {
    id: "fusion",
    name: "\u805A\u53D8\u7535\u7AD9",
    cost: 360,
    hp: 1650,
    power: 10,
    limit: 2,
    unlock: {
      blueprint: "lab",
      level: 3
    },
    model: "fusion",
    info: "\u72EC\u7ACB\u4F9B\u7535 10 \u70B9\uFF0C\u5B9E\u9A8C\u5BA4\u5931\u6548\u4ECD\u5DE5\u4F5C",
    effects: {},
    slot: 30,
    sounds: {
      select: "tech",
      build: "tech",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      216,
      324,
      432,
      576
    ],
    upgradeHp: [
      1898,
      2145,
      2392,
      2640
    ]
  };

  // mini/buildings/nano/nano.json
  var nano_default = {
    id: "nano",
    name: "\u7EB3\u7C73\u4FEE\u590D\u5382",
    cost: 290,
    hp: 1100,
    power: -2,
    limit: 1,
    unlock: {
      blueprint: "training",
      level: 3
    },
    model: "nano",
    info: "\u6BCF\u6CE2\u4FEE\u590D\u4E00\u5EA7\u534A\u8840\u90BB\u5C45 25% \u8010\u4E45",
    effects: {
      nano: 25
    },
    slot: 31,
    sounds: {
      select: "repair",
      build: "repair",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      174,
      261,
      348,
      464
    ],
    upgradeHp: [
      1265,
      1430,
      1595,
      1760
    ]
  };

  // mini/buildings/swarm/swarm.json
  var swarm_default = {
    id: "swarm",
    name: "\u8702\u7FA4\u63A7\u5236\u7AD9",
    cost: 280,
    hp: 1050,
    power: -2,
    limit: 1,
    unlock: {
      blueprint: "hive",
      level: 3
    },
    model: "swarm",
    info: "\u673A\u5DE2\u5355\u4F4D\u5C04\u901F\u63D0\u5347 30%",
    effects: {
      swarm: 30
    },
    requires: "hive",
    slot: 32,
    sounds: {
      select: "tech",
      build: "tech",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      168,
      252,
      336,
      448
    ],
    upgradeHp: [
      1208,
      1365,
      1522,
      1680
    ]
  };

  // mini/buildings/warp/warp.json
  var warp_default = {
    id: "warp",
    name: "\u6298\u8DC3\u4E2D\u7EE7\u7AD9",
    cost: 380,
    hp: 1150,
    power: -3,
    limit: 1,
    unlock: {
      blueprint: "factory",
      level: 4
    },
    model: "warp",
    info: "\u5730\u9762\u90E8\u961F\u884C\u519B\u901F\u5EA6\u63D0\u5347 40%",
    effects: {
      march: 40
    },
    slot: 33,
    sounds: {
      select: "tech",
      build: "tech",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      228,
      342,
      456,
      608
    ],
    upgradeHp: [
      1322,
      1495,
      1668,
      1840
    ]
  };

  // mini/buildings/skydeck/skydeck.json
  var skydeck_default = {
    id: "skydeck",
    name: "\u822A\u7A7A\u6D6E\u53F0",
    cost: 350,
    hp: 1300,
    power: -2,
    limit: 1,
    unlock: {
      blueprint: "airport",
      level: 4
    },
    model: "skydeck",
    info: "\u822A\u7A7A\u5355\u4F4D\u4F24\u5BB3\u63D0\u5347 18%",
    effects: {
      flight: 18
    },
    requires: "airport",
    slot: 34,
    sounds: {
      select: "select",
      build: "takeoff",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      210,
      315,
      420,
      560
    ],
    upgradeHp: [
      1495,
      1690,
      1885,
      2080
    ]
  };

  // mini/buildings/compute/compute.json
  var compute_default = {
    id: "compute",
    name: "\u8D85\u7B97\u4E2D\u5FC3",
    cost: 460,
    hp: 1e3,
    power: -4,
    limit: 1,
    unlock: {
      blueprint: "lab",
      level: 5
    },
    model: "compute",
    info: "\u9884\u5224\u706B\u529B\uFF0C\u6240\u6709\u9632\u5FA1\u5854\u5C04\u901F\u63D0\u5347 25%",
    effects: {
      towerRate: 25
    },
    slot: 35,
    sounds: {
      select: "tech",
      build: "tech",
      move: "move",
      repair: "repair",
      destroy: "collapse",
      upgrade: "transform"
    },
    upgradeCosts: [
      276,
      414,
      552,
      736
    ],
    upgradeHp: [
      1150,
      1300,
      1450,
      1600
    ]
  };

  // mini/buildings/configs.js
  var buildings = [mine_default, barracks_default, factory_default, airport_default, lab_default, training_default, radar_default, hive_default, repair_default, generator_default, battery_default, supply_default, recycler_default, hospital_default, reserve_default, garageMod_default, garage_default, helipad_default, hangar_default, dispatch_default, fire_default, weather_default, comms_default, relay_default, intel_default, backup_default, substation_default, bridge_default, pump_default, port_default, fusion_default, nano_default, swarm_default, warp_default, skydeck_default, compute_default];

  // mini/facilities/operations.json
  var operations_default = { version: 1, buildings: [] };

  // mini/facilities/catalog.js
  var models = buildings.map((d) => d.model);
  var effects = new Set("income repair range flightRate coreRate supply salvage heal infantry infantryDiscount vehicle vehicleDiscount rotor airDiscount march rescue flightRange groundRange towerRange antiArmor backup pair slowGround shield nano swarm vehicleRate flight towerRate".split(" "));
  var blueprints = new Set("lab training barracks radar hive airport factory".split(" "));
  var fields = new Set("id name cost hp power limit unlock model info effects neighbor requires zones sounds slot".split(" "));
  var integer = (v, min, max) => Number.isInteger(v) && v >= min && v <= max;
  var object = (v) => v && typeof v === "object" && !Array.isArray(v);
  function compileFacilities(pack = operations_default) {
    if (!object(pack) || Object.keys(pack).some((k) => !["version", "buildings", "revision"].includes(k)) || (pack == null ? void 0 : pack.version) !== 1 || !Array.isArray(pack.buildings) || pack.buildings.length > 128) throw Error("\u5EFA\u7B51\u914D\u7F6E\u7248\u672C\u6216\u6761\u6570\u9519\u8BEF");
    if (pack.revision !== void 0 && !integer(pack.revision, 1, 2147483647)) throw Error("\u5EFA\u7B51\u914D\u7F6E revision \u65E0\u6548");
    const ids = /* @__PURE__ */ new Map(), names = /* @__PURE__ */ new Map();
    for (const entry of [...buildings, ...pack.buildings]) {
      let check = function(ok, key) {
        if (!ok) throw Error("\u5EFA\u7B51 " + id + " \u914D\u7F6E\u9519\u8BEF \xB7 " + key);
      };
      if (!object(entry)) throw Error("\u5EFA\u7B51\u6761\u76EE\u65E0\u6548");
      const { id, name, model, info, unlock: u, effects: fx, zones: zones2 } = entry;
      const extra = id === "mine" ? ["upgradeCosts", "upgradeRates"] : id === "barracks" ? ["initialSquad"] : [];
      if (id !== "mine" && ("upgradeCosts" in entry || "upgradeHp" in entry)) extra.push("upgradeCosts", "upgradeHp");
      for (const k of extra) check(k === "initialSquad" ? integer(entry[k], 1, 24) : Array.isArray(entry[k]) && entry[k].length === 4 && entry[k].every((n) => integer(n, 1, 99999)), k);
      if (extra.includes("upgradeHp")) check(entry.upgradeHp.every((hp, i) => hp > (i ? entry.upgradeHp[i - 1] : entry.hp)), "upgradeHp");
      check(Object.keys(entry).every((k) => fields.has(k) || extra.includes(k)), "\u672A\u77E5\u5B57\u6BB5");
      check(typeof id === "string" && /^[a-z][a-zA-Z0-9_]{0,47}$/.test(id) && !ids.has(id), "id");
      check(typeof name === "string" && name.trim() === name && name.length > 0 && name.length <= 8 && !names.has(name) && !(name in Object.prototype), "name");
      check(models.includes(model), "model");
      check(typeof info === "string" && info.length > 0 && info.length <= 40, "info");
      for (const [key, min, max] of [["cost", 1, 99999], ["hp", 1, 99999], ["power", -100, 100], ["limit", 1, 36]]) check(integer(entry[key], min, max), key);
      check(object(u) && (Object.keys(u).length === 1 && integer(u.clearZone, 0, 12) || Object.keys(u).length === 2 && blueprints.has(u.blueprint) && integer(u.level, 2, 5)), "unlock");
      check(zones2 === void 0 || Array.isArray(zones2) && zones2.length && zones2.every((z) => integer(z, 1, 12)), "zones");
      check(object(fx), "effects");
      const template = buildings[models.indexOf(model)];
      if ("sounds" in entry) {
        check(object(entry.sounds) && Object.entries(entry.sounds).every(([key, value]) => ["select", "build", "move", "repair", "destroy", "upgrade"].includes(key) && knownCue(value)), "sounds");
      }
      for (const [key, v] of Object.entries(fx)) {
        const max = key === "pair" ? 1 : ["repair", "rescue", "heal", "income"].includes(key) ? 1e3 : 80;
        check(effects.has(key) && integer(v, 1, max), key);
      }
      if (ids.size >= buildings.length) {
        check(!("slot" in entry), "slot");
        check(entry.power > 0 || Object.keys(fx).length > 0, "\u5EFA\u7B51\u6CA1\u6709\u53EF\u7528\u6548\u679C");
        check(!fx.income, "\u6301\u7EED\u91D1\u5E01\u53EA\u5141\u8BB8\u4E3B\u57FA\u5730\u548C\u77FF\u573A");
        check(!fx.backup || entry.power === 0, "\u5E94\u6025\u7535\u6E90\u4E0D\u80FD\u81EA\u4F9B\u7535");
      }
      const growth2 = entry.upgradeHp ? { upgradeHp: Object.freeze([...entry.upgradeHp]) } : {};
      if (entry.upgradeRates) growth2.upgradeRates = Object.freeze([...entry.upgradeRates]);
      if (entry.upgradeCosts) growth2.upgradeCosts = Object.freeze([...entry.upgradeCosts]);
      const data = Object.freeze({
        ...entry,
        ...growth2,
        sounds: Object.freeze({ ...template.sounds, ...entry.sounds }),
        unlock: Object.freeze({ ...u }),
        effects: Object.freeze({ ...fx }),
        zones: zones2 ? Object.freeze([...zones2]) : null,
        icon: models.indexOf(model) < 4 ? models.indexOf(model) + 1 : 30 + models.indexOf(model) - 4
      });
      ids.set(id, data);
      names.set(name, data);
    }
    for (const d of ids.values()) {
      for (const key of ["neighbor", "requires"]) if (key in d) {
        const dep = ids.get(d[key]);
        if (!dep || dep === d || dep.neighbor || dep.requires || dep.power < 0) throw Error(d.id + " \u65E0\u6548\u524D\u7F6E " + key);
      }
    }
    return { ids, names, pack: JSON.parse(JSON.stringify(pack)) };
  }
  var catalog = compileFacilities();
  var facility = (s) => {
    var _a;
    return (s == null ? void 0 : s.name) ? (_a = catalog.ids.get(s.id)) != null ? _a : catalog.names.get(s.name) : void 0;
  };
  function normalizeSites(r) {
    var _a, _b;
    for (const s of r.land) {
      if (!(s == null ? void 0 : s.name)) continue;
      const d = facility(s);
      if (d) {
        s.id = d.id;
        s.name = d.name;
        if (s.hp != null) s.hp = Math.min(s.hp, (_b = (_a = d.upgradeHp) == null ? void 0 : _a[s.level - 2]) != null ? _b : d.hp);
      }
    }
  }

  // battle/catalog.js
  var modern = [
    ["\u6B65\u67AA\u5175", 65, 110, 12, 284, 0.32],
    ["\u72D9\u51FB\u5175", 105, 82, 85, 490, 2.55],
    ["\u673A\u67AA\u5175", 115, 152, 9, 335, 0.112],
    ["\u706B\u7BAD\u5175", 130, 102, 70, 367, 2.65],
    ["\u9632\u7206\u5175", 100, 305, 15, 160, 0.58],
    ["\u6B66\u88C5\u5409\u666E", 165, 305, 14, 325, 0.145],
    ["\u5766\u514B", 250, 715, 115, 406, 2.95],
    ["\u76F4\u5347\u673A", 280, 370, 18, 395, 0.2],
    ["\u88C5\u7532\u8F66", 210, 505, 26, 353, 0.32],
    ["\u9632\u7A7A\u5175", 125, 98, 81, 755, 2.25],
    ["\u6218\u6597\u673A", 320, 288, 38, 830, 0.19]
  ];
  var unitStats = (k) => modern[k - 6];
  var speeds = [78, 57, 56, 64, 51, 139, 47, 155, 103, 61, 485];
  var unitSpeed = (k) => speeds[k - 6];
  var air = (k) => k === 13 || k === 16;
  var vehicle = (k) => k >= 11 && k !== 15;

  // battle/hex.js
  function hexGrid(origin2, radius) {
    const vertices = /* @__PURE__ */ new Map(), edges = /* @__PURE__ */ new Map();
    const offsets = [[1, 1], [0, 2], [-1, 1], [-1, -1], [0, -2], [1, -1]];
    function add2(site) {
      const points = offsets.map(([dx, dy]) => {
        const x = 2 * site.q + site.r + dx, y = 3 * site.r + dy, key = x + "," + y;
        if (!vertices.has(key)) vertices.set(key, { id: vertices.size, xy: [origin2 + radius * Math.sqrt(3) * x / 2, radius * y / 2] });
        return vertices.get(key);
      });
      site.corners = points.map((p) => p.xy);
      points.forEach((a, i) => {
        const b = points[(i + 1) % 6];
        const key = Math.min(a.id, b.id) + ":" + Math.max(a.id, b.id);
        if (!edges.has(key)) edges.set(key, { a: a.xy, b: b.xy, sites: [] });
        edges.get(key).sites.push(site);
      });
    }
    return { add: add2, edges };
  }

  // battle/defense.js
  var plans = [
    { name: "\u4E3B\u57FA\u5730", hp: 3200, cost: 0 },
    { name: "\u77FF\u573A", hp: 1200, cost: 120, info: "\u6BCF\u79D2 +5 \u91D1 \xB7 \u53EF\u5347\u7EA7" },
    { name: "\u5175\u5DE5\u5382", hp: 1450, cost: 160, info: "\u8BAD\u7EC3\u73B0\u4EE3\u6B65\u5175" },
    { name: "\u6218\u8F66\u5DE5\u5382", hp: 1800, cost: 220, info: "\u751F\u4EA7\u5730\u9762\u8F7D\u5177" },
    { name: "\u673A\u573A", hp: 1400, cost: 260, info: "\u90E8\u7F72\u76F4\u5347\u673A\u4E0E\u6218\u673A" },
    { name: "\u54E8\u6212\u70AE", hp: 1060, cost: 190, info: "\u81EA\u52A8\u626B\u5C04\u5730\u9762" },
    { name: "\u9632\u7A7A\u70AE", hp: 980, cost: 230, info: "\u5BF9\u7A7A\u8303\u56F4\u7206\u7834" }
  ];
  var required = (k) => air(k) ? 4 : vehicle(k) ? 3 : 2;
  var directions = ["\u4E1C", "\u4E1C\u5357", "\u5357", "\u897F\u5357", "\u897F", "\u897F\u5317", "\u5317", "\u4E1C\u5317"];
  var waves = [
    [[0], [6, 6, 6, 10, 6, 6]],
    [[6, 2], [6, 6, 8, 6, 10, 6, 6, 8]],
    [[1, 5], [11, 11, 6, 6, 10, 10, 9, 9, 6, 6]],
    [[4, 7, 2], [14, 11, 13, 6, 6, 8, 9, 6, 6, 10, 8, 10]],
    [[0, 2, 4, 6], [12, 14, 11, 13, 6, 6, 6, 6, 9, 8, 9, 8, 10, 10, 10, 10]],
    [[1, 3, 5, 7], [16, 16, 13, 13, 14, 11, 14, 11, 9, 9, 9, 9, 6, 8, 6, 8]],
    [[0, 2, 4, 6], [12, 12, 12, 12, 14, 14, 13, 13, 9, 9, 8, 8, 6, 6, 6, 6, 10, 10, 10, 10]],
    [[0, 1, 2, 3, 4, 5, 6, 7], [12, 16, 12, 16, 12, 13, 12, 13, 14, 11, 14, 11, 14, 11, 14, 11, 9, 8, 9, 8, 9, 8, 9, 8]]
  ];
  var deckHeight = (ring, count) => 132 + (3 - ring) * (6 + 8 * Math.sqrt(count));
  function outpost(arena) {
    const x = arena.width / 2, radius = Math.min(176, arena.depth / 13);
    const distance = (q, r) => Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r));
    const sites = [], buildings2 = [], grid2 = hexGrid(x, radius);
    for (let q = -3; q <= 3; q++) for (let r = -3; r <= 3; r++) {
      const ring = distance(q, r);
      if (!ring || ring > 3) continue;
      const sx = x + radius * Math.sqrt(3) * (q + r / 2), sy = radius * 1.5 * r;
      sites.push({ q, r, ring, x: sx, y: sy, price: 40 * ring, owned: false });
    }
    sites.sort((a, b) => a.ring - b.ring);
    for (const s of sites) grid2.add(s);
    const edges = [...grid2.edges.values()];
    for (const s of sites) s.neighbors = sites.filter((v) => distance(v.q - s.q, v.r - s.r) === 1);
    const available = (s) => !s.owned && (s.ring === 1 || s.neighbors.some((v) => v.owned));
    function unlock(site, money2) {
      if (!sites.includes(site) || !available(site) || money2 < site.price) return false;
      site.owned = true;
      return true;
    }
    const core = { x, y: 0, t: 0, kind: 0, tier: 0, ring: 0, cd: 0, hp: plans[0].hp, max: plans[0].hp, lift: deckHeight(0, 0) };
    function elevate() {
      const count = buildings2.filter((b) => b.hp > 0).length;
      for (const b of [core, ...buildings2]) b.lift = deckHeight(b.ring, count);
    }
    function groundHeight(x2, y) {
      var _a, _b, _c;
      const onTile = (b) => {
        const dx = Math.abs(x2 - b.x), dy = Math.abs(y - b.y);
        return dx <= radius * Math.sqrt(3) / 2 && dy + dx / Math.sqrt(3) <= radius;
      };
      if (onTile(core)) return ((_a = core.deck) != null ? _a : core.lift) + 1.5;
      const site = sites.find((s) => s.owned && onTile(s));
      if (!site) return 0;
      return ((_b = site.unit) == null ? void 0 : _b.hp) > 0 ? ((_c = site.unit.deck) != null ? _c : site.unit.lift) + 1.5 : 3.5;
    }
    function place(kind, site, money2) {
      var _a;
      const plan = plans[kind];
      if (!kind || !plan || money2 < plan.cost || !sites.includes(site) || !site.owned || ((_a = site.unit) == null ? void 0 : _a.hp) > 0) return null;
      const building = { x: site.x, y: site.y, ring: site.ring, site, kind, t: 0, cd: 0, hp: plan.hp, max: plan.hp, level: 1, paid: plan.cost, credit: 0 };
      site.unit = building;
      buildings2.push(building);
      elevate();
      return building;
    }
    return { edges, core, radius, sites, buildings: buildings2, available, unlock, elevate, groundHeight, place, producer: (k) => buildings2.find((b) => b.kind === required(k) && b.hp > 0) };
  }

  // mini/library.js
  var tabs = ["\u5EFA\u7B51\u5E93", "\u9632\u5FA1\u5E93", "\u5175\u79CD\u5E93", "\u8F7D\u5177\u5E93"];
  var zones = "\u66AE\u8C37\u9698\u53E3 \u8D64\u6C99\u5E72\u6CB3 \u51B0\u6E56\u54E8\u7AD9 \u96E8\u6E2F\u7FA4\u5C9B \u94A2\u94C1\u57CE\u533A \u9ED1\u5CA9\u96A7\u9053 \u98CE\u66B4\u9AD8\u539F \u6EE8\u6D77\u6E7F\u5730 \u70BC\u94A2\u5382 \u76D0\u6E56\u8352\u539F \u96C6\u88C5\u7BB1\u6E2F \u8054\u5408\u57FA\u5730".split(" ");
  var lines = {
    \u5175\u5DE5\u5382: "\u8109\u51B2\u6B65\u5175 \u78C1\u8F68\u5C04\u624B \u76F8\u4F4D\u7A81\u51FB\u5175 \u91CD\u88C5\u5916\u9AA8\u9ABC\u5175",
    \u6218\u8F66\u5DE5\u5382: "\u60AC\u6D6E\u4FA6\u5BDF\u8F66 \u78C1\u8F68\u5766\u514B \u68F1\u955C\u6218\u8F66 \u5821\u5792\u673A\u7532",
    \u673A\u573A: "\u79BB\u5B50\u622A\u51FB\u673A \u9690\u5F62\u8F70\u70B8\u673A \u6298\u8DC3\u8FD0\u8F93\u673A \u7A7A\u4E2D\u6BCD\u8230",
    \u8BAD\u7EC3\u4E2D\u5FC3: "\u62A4\u76FE\u536B\u58EB \u7EB3\u7C73\u533B\u7597\u5175 \u91CD\u529B\u63A7\u5236\u5175 \u8702\u7FA4\u6307\u6325\u5B98",
    \u65E0\u4EBA\u673A\u5DE2: "\u7EF4\u4FEE\u8702\u7FA4 \u8BF1\u9975\u673A\u7FA4 \u62E6\u622A\u8702\u7FA4 \u653B\u57CE\u8702\u7FA4",
    \u96F7\u8FBE\u7AD9: "\u76F8\u63A7\u9635\u5854 \u5149\u675F\u62E6\u622A\u5854 \u7535\u5F27\u5854 \u8F68\u9053\u6807\u5B9A\u5854"
  };
  var lab = "\u79D1\u6280\u5B9E\u9A8C\u5BA4";
  var items = [];
  function add(group, name, icon2, cost, info, props = {}) {
    items.push({ group, name, icon: icon2, cost, info, ...props });
  }
  add(0, "\u4E3B\u57FA\u5730", 0, 0, "\u81EA\u52A8\u653B\u51FB\u6700\u8FD1\u7684\u654C\u519B", { damage: core_default.damage });
  function buildingItem(d) {
    var _a;
    const u = d.unlock;
    return {
      group: 0,
      name: d.name,
      icon: d.icon,
      cost: d.cost,
      info: d.info,
      facility: d,
      id: d.id,
      zone: u.clearZone,
      source: (_a = catalog.ids.get(u.blueprint)) == null ? void 0 : _a.name,
      level: u.level
    };
  }
  for (const d of catalog.ids.values()) items.push(buildingItem(d));
  add(1, "\u54E8\u6212\u70AE", 5, 190, plans[5].info, { damage: 28, target: "\u5730\u9762" });
  add(1, "\u9632\u7A7A\u70AE", 6, 230, plans[6].info, { damage: 70, target: "\u7A7A\u4E2D", blast: true });
  add(1, "\u91CD\u70AE\u5854", 8, 310, "\u8303\u56F4\u8F70\u51FB\u5730\u9762\u90E8\u961F", { damage: 112, blast: true, target: "\u5730\u9762" });
  add(1, "\u53CD\u88C5\u7532\u5854", 9, 290, "\u4F18\u5148\u653B\u51FB\u88C5\u7532\u76EE\u6807", { damage: 145, armor: true, target: "\u5730\u9762" });
  add(1, "\u9AD8\u5C04\u5BFC\u5F39\u5854", 10, 380, "\u8FDC\u7A0B\u9632\u7A7A\u7206\u7834", { damage: 176, target: "\u7A7A\u4E2D", blast: true });
  modern.forEach(([name, cost, hp, d, r, t], i) => {
    const k = i + 6;
    add(vehicle(k) ? 3 : 2, name, k + 5, cost, "\u7531" + plans[required(k)].name + "\u90E8\u7F72", {
      health: hp,
      guard: k === 10 ? hp : 0,
      factory: plans[required(k)].name,
      target: k === 15 ? "\u7A7A\u4E2D" : air(k) ? "\u5168\u57DF" : "\u5730\u9762",
      damage: d,
      period: t,
      range: Math.round(65 + r * 0.13),
      blast: [9, 12, 15].includes(k)
    });
  });
  items.push(...specialists);
  var squadCost = { \u5175\u5DE5\u5382: [2, 2, 3, 5], \u8BAD\u7EC3\u4E2D\u5FC3: [2, 2, 3, 4] };
  var specs = [
    [[11, 12, 13, 15], [110, 160, 210, 330]],
    [[16, 17, 19, 17], [170, 340, 390, 590]],
    [[21, 21, 18, 18], [290, 420, 370, 650]],
    [[15, 11, 14, 13], [135, 170, 230, 310]],
    [[18, 21, 21, 18], [120, 155, 220, 350]],
    [[6, 6, 9, 10], [210, 330, 380, 520]]
  ];
  Object.entries(lines).forEach(([source, names], i) => names.split(" ").forEach((name, j) => {
    var _a;
    const heal = ["\u7EF4\u4FEE\u8702\u7FA4", "\u7EB3\u7C73\u533B\u7597\u5175"].includes(name);
    const boost = ["\u76F8\u63A7\u9635\u5854", "\u8702\u7FA4\u6307\u6325\u5B98"].includes(name);
    const slow = ["\u91CD\u529B\u63A7\u5236\u5175", "\u8BF1\u9975\u673A\u7FA4"].includes(name);
    const group = [2, 3, 3, 2, 3, 1][i];
    add(
      group,
      name,
      specs[i][0][j],
      specs[i][1][j],
      heal ? "\u6BCF\u79D2\u4FEE\u590D\u57FA\u5730 14 \u70B9" : boost ? "\u5168\u519B\u4F24\u5BB3\u589E\u52A0 20% \xB7 \u4E0D\u53E0\u52A0" : slow ? "\u6765\u654C\u51CF\u901F 25% \xB7 \u4E0D\u53E0\u52A0" : j >= 2 ? "\u8303\u56F4\u6253\u51FB\u654C\u519B" : "\u81EA\u52A8\u62E6\u622A\u6765\u654C",
      {
        source,
        population: (_a = squadCost[source]) == null ? void 0 : _a[j],
        facilitySource: catalog.names.get(source).id,
        level: j + 2,
        factory: group === 1 ? null : source,
        heal,
        boost,
        slow,
        damage: heal || boost || slow ? 0 : Math.round(specs[i][1][j] * 0.42),
        blast: j >= 2
      }
    );
  }));
  var population = (r) => r.army.reduce((n, name) => {
    var _a;
    return n + (((_a = byName[name]) == null ? void 0 : _a.population) || 1);
  }, 0);
  var byName = Object.fromEntries(items.map((x) => [x.name, x]));
  if (Object.keys(byName).length !== items.length) throw Error("\u5EFA\u7B51\u540D\u79F0\u4E0E\u73B0\u6709\u56FE\u9274\u51B2\u7A81");
  function installBuildings(pack) {
    const next = compileFacilities(pack);
    const other = items.filter((t) => !t.facility);
    const buildings2 = Array.from(next.ids.values(), buildingItem);
    if (other.some((t) => next.names.has(t.name))) throw Error("\u5EFA\u7B51\u540D\u79F0\u4E0E\u73B0\u6709\u56FE\u9274\u51B2\u7A81");
    const all = [other[0], ...buildings2, ...other.slice(1)];
    Object.assign(catalog, next);
    items.splice(0, items.length, ...all);
    for (const k of Object.keys(byName)) delete byName[k];
    for (const t of all) byName[t.name] = t;
  }
  var fresh = () => ({ points: 0, cleared: 0, stars: {}, levels: {}, run: null });
  function rank(p, name) {
    const item = byName[name];
    if (p.sandbox) return name === lab || lines[name] ? 5 : 1;
    if (item.zone > p.cleared) return 0;
    if (item.source) return Number(rank(p, item.source) >= item.level);
    return p.levels[name] || 1;
  }
  function condition(p, item) {
    if (rank(p, item.name)) return "";
    return item.source ? item.source + "\u56FE\u7EB8 Lv." + item.level : "\u901A\u5173" + zones[item.zone - 1];
  }
  function upgrade(p, name, buy = false) {
    const lv = rank(p, name);
    if (!lv || lv === 5 || !(name === lab || lines[name])) return null;
    const cost = (name === lab ? [60, 140, 240, 360] : [40, 80, 140, 220])[lv - 1];
    const zone = [1, 3, 6, 9][lv - 1];
    const reason = name === lab ? p.cleared < zone ? "\u5148\u901A\u5173" + zones[zone - 1] : "" : rank(p, lab) <= lv ? "\u9700\u8981\u5B9E\u9A8C\u5BA4\u56FE\u7EB8 Lv." + (lv + 1) : "";
    const blocked = reason || (p.points < cost ? "\u7814\u7A76\u70B9\u4E0D\u8DB3" : "");
    if (buy && !blocked) {
      p.points -= cost;
      p.levels[name] = lv + 1;
    }
    const awards = items.filter((t) => t.source === name && t.level === lv + 1).map((t) => t.name);
    return { cost, blocked, reward: awards.join("\u3001") || "\u751F\u4EA7\u56FE\u7EB8\u4E0A\u9650 Lv." + (lv + 1) };
  }

  // battle/map.js
  var map = { width: 4800, depth: 2400 };
  var half = map.depth / 2;
  var mid = map.width / 2;

  // mini/board.js
  var board = outpost(map);
  var padRadius = board.radius * 0.17;
  var tiles = board.sites.map((s) => ({
    x: (s.x - board.core.x) * 0.17,
    y: s.y * 0.15,
    price: s.price,
    near: s.neighbors.map((n) => board.sites.indexOf(n))
  }));
  function launchHeight(r, index, k) {
    var _a, _b, _c;
    const height = deckHeight((_b = (_a = board.sites[index]) == null ? void 0 : _a.ring) != null ? _b : 0, r.land.filter((t) => t == null ? void 0 : t.name).length);
    const roof = index < 0 ? 245 : ((_c = r.land[index]) == null ? void 0 : _c.name) === "\u673A\u573A" ? 0 : 175;
    return (height + roof) / 0.85 + (k === 13 ? 60 : 32);
  }
  function swapSites(r, from, to) {
    var _a;
    const a = r.land[from], b = r.land[to];
    r.land[from] = b;
    r.land[to] = a;
    if (!r.flights) return;
    for (const f of Object.values(r.flights)) {
      const old = (_a = f.pad) != null ? _a : tiles.findIndex((t2) => t2.x === f.homeX && t2.y * 17 / 15 === f.homeZ);
      if (old !== from && old !== to) continue;
      f.pad = old === from ? to : from;
      const t = tiles[f.pad];
      f.homeX = t.x;
      f.homeZ = t.y * 17 / 15;
      if (f.age > 0) continue;
      f.x = t.x;
      f.y = t.y;
      f.alt = f.height = launchHeight(r, f.pad, f.kind);
      f.yaw = Math.atan2(f.gz - f.homeZ, f.gx - f.homeX);
    }
  }

  // mini/facilities/grid.js
  var defensePower = /* @__PURE__ */ new Map([["\u9AD8\u5C04\u5BFC\u5F39\u5854", 2], ["\u76F8\u63A7\u9635\u5854", 1], ["\u5149\u675F\u62E6\u622A\u5854", 2], ["\u7535\u5F27\u5854", 3], ["\u8F68\u9053\u6807\u5B9A\u5854", 4]]);
  function missing(def, defs, i) {
    if ((def == null ? void 0 : def.requires) && !defs.some((d) => (d == null ? void 0 : d.id) === def.requires)) return "\u9700\u5EFA" + catalog.ids.get(def.requires).name;
    if ((def == null ? void 0 : def.neighbor) && !tiles[i].near.some((j) => {
      var _a;
      return ((_a = defs[j]) == null ? void 0 : _a.id) === def.neighbor;
    })) return "\u9700\u90BB\u63A5" + catalog.ids.get(def.neighbor).name;
    return "";
  }
  function grid(land, extra = 0) {
    var _a, _b, _c;
    const defs = land.map(facility), offline = /* @__PURE__ */ new Map(), loads = [], pairs = /* @__PURE__ */ new Map();
    let supply = core_default.power + extra, used = 0;
    const fx = /* @__PURE__ */ Object.create(null), active = /* @__PURE__ */ new Set();
    for (let i = 0; i < land.length; i++) {
      const site = land[i], d = defs[i];
      if (!(site == null ? void 0 : site.name)) continue;
      const reason = missing(d, defs, i);
      if (reason) {
        offline.set(i, reason);
        continue;
      }
      const power = (_a = d == null ? void 0 : d.power) != null ? _a : -(defensePower.get(site.name) || 0);
      if (power < 0) loads.push({ i, cost: -power, priority: !d ? 0 : d.id === "lab" ? 1 : 2 });
      else supply += power;
    }
    for (let i = 0; i < defs.length; i++) if (((_b = defs[i]) == null ? void 0 : _b.effects.pair) && !offline.has(i)) {
      const near = loads.filter((l) => tiles[i].near.includes(l.i) && !pairs.has(l.i));
      if (near.length < 2) {
        offline.set(i, "\u9700\u76F8\u90BB\u4E24\u5EA7\u7528\u7535\u8BBE\u65BD");
        continue;
      }
      const [a, b] = near;
      pairs.set(a.i, b.i);
      pairs.set(b.i, a.i);
    }
    const powered = /* @__PURE__ */ new Set();
    let shortage = false;
    loads.sort((a, b) => a.priority - b.priority || a.i - b.i);
    for (const { i, cost } of loads) {
      const draw = cost - Number(powered.has(pairs.get(i)));
      if (used + draw > supply) {
        shortage = true;
        offline.set(i, "\u7F3A\u7535 " + (used + draw - supply));
        continue;
      }
      used += draw;
      powered.add(i);
    }
    for (let i = 0; i < defs.length; i++) {
      const d = defs[i];
      if (!d || offline.has(i)) continue;
      active.add(d.id);
      for (const key in d.effects) fx[key] = Math.max(fx[key] || 0, d.effects[key]);
      if (d.effects.supply) for (const j of tiles[i].near) {
        const id = (_c = defs[j]) == null ? void 0 : _c.id;
        if (id === "barracks" || id === "factory") fx[id] = Math.max(fx[id] || 0, d.effects.supply);
      }
    }
    return { supply, used, shortage, offline, fx, active, defs };
  }
  function placement(r, item, i) {
    const d = item.facility;
    if (!d && !defensePower.has(item.name)) return "";
    if (d) {
      if (d.zones && !d.zones.includes(r.zone + 1)) return "\u4E0D\u9002\u7528\u5F53\u524D\u6218\u533A";
      if (r.land.filter((t) => {
        var _a;
        return ((_a = facility(t)) == null ? void 0 : _a.id) === d.id;
      }).length >= d.limit) return "\u5EFA\u9020\u4E0A\u9650 " + d.limit;
    }
    const { after: g } = preview(r, item, i);
    if (g.offline.has(i)) return g.offline.get(i);
    if (item.source && !g.active.has("lab")) return "\u9700\u8FD0\u884C\u4E2D\u7684\u5B9E\u9A8C\u5BA4";
    return "";
  }
  function canSwap(r, a, b) {
    if (r.sandbox) return true;
    const next = r.land.slice();
    next[a] = r.land[b];
    next[b] = r.land[a];
    const g = grid(next);
    return !g.offline.has(b) && !g.offline.has(a);
  }
  var layouts = /* @__PURE__ */ new WeakMap();
  function layout(r) {
    let state = layouts.get(r);
    if (state && state.ids === catalog.ids && state.extra === (r.emergencyPower || 0) && r.land.every((s, i) => state.names[i] === (s == null ? void 0 : s.name))) return state;
    const extra = r.emergencyPower || 0;
    state = { ...grid(r.land, extra), ids: catalog.ids, extra, names: r.land.map((s) => s == null ? void 0 : s.name), previews: /* @__PURE__ */ new Map() };
    layouts.set(r, state);
    return state;
  }
  function preview(r, item, i) {
    const state = layout(r), key = i + "-" + item.name;
    if (!state.previews.has(key)) {
      const next = r.land.slice();
      next[i] = { id: item.id, name: item.name };
      const after = grid(next);
      const stopped = [];
      for (const j of after.offline.keys()) if (j !== i && !state.offline.has(j)) stopped.push(next[j].name);
      state.previews.set(key, { after, stopped });
    }
    return state.previews.get(key);
  }

  // battle/towers.js
  var { mounts, arsenal } = core_default;

  // mini/strategy.js
  var balance = (r) => r.sandbox ? Infinity : r.cash;
  function spend(r, amount) {
    if (!r.sandbox) r.cash -= amount;
  }
  var facilityMax = (name, level = 1) => {
    var _a, _b, _c, _d, _e, _f, _g;
    return name === core_default.name ? core_default.hp : (_g = (_f = (_d = (_b = (_a = catalog.names.get(name)) == null ? void 0 : _a.upgradeHp) == null ? void 0 : _b[level - 2]) != null ? _d : (_c = catalog.names.get(name)) == null ? void 0 : _c.hp) != null ? _f : (_e = plans.find((p) => p.name === name)) == null ? void 0 : _e.hp) != null ? _g : name.includes("\u5854") ? 1040 : 1250;
  };
  var movesLeft = (r) => {
    var _a;
    return r.inBattle ? 0 : (_a = r.moves) != null ? _a : r.stage > 0 ? 1 : 0;
  };
  function relocate(r, from, to) {
    var _a, _b;
    if (r.inBattle || movesLeft(r) <= 0 || from === to || !((_a = r.land[from]) == null ? void 0 : _a.name) || !r.land[to]) return false;
    const b = r.land[to];
    if (b.name && r.land.some((s) => s && !s.name) || !canSwap(r, from, to)) return false;
    r.moves = movesLeft(r) - 1;
    swapSites(r, from, to);
    (_b = r.history) != null ? _b : r.history = [];
    r.history.push([from, to]);
    return true;
  }
  function undoMove(r) {
    var _a;
    if (r.inBattle || !((_a = r.history) == null ? void 0 : _a.length)) return false;
    const [from, to] = r.history.pop();
    swapSites(r, from, to);
    r.moves = movesLeft(r) + 1;
    return true;
  }
  function upgradeCore(r) {
    var _a, _b;
    const next = arsenal[((_a = r.tier) != null ? _a : 0) + 1];
    if (!next || r.inBattle || balance(r) < next.cost) return false;
    spend(r, next.cost);
    r.tier = ((_b = r.tier) != null ? _b : 0) + 1;
    return true;
  }
  function coreWeapon(tier) {
    const w = arsenal[tier];
    return { ...w, range: Math.round(143 * w.range / arsenal[0].range), blast: !!w.splash };
  }
  var orders = {
    subsidy: ["\u8BBE\u5907\u8865\u8D34", "\u4E0B\u6B21\u77FF\u573A\u5347\u7EA7\u5C11\u4ED8 80 \u91D1"],
    funds: ["\u6218\u5907\u8865\u7ED9", "\u7ACB\u5373\u9886\u53D6 60 \u91D1"],
    mobility: ["\u5FEB\u901F\u8F6C\u573A", "\u672C\u6B21\u6574\u5907\u591A 2 \u6B21\u8FC1\u79FB"],
    jeep: ["\u8BD5\u7528\u5409\u666E", "\u4E0B\u5173\u514D\u8D39\u589E\u63F4\u4E00\u8F86\u5409\u666E"],
    smoke: ["\u4E34\u65F6\u70DF\u5E55", "\u9996\u6B21\u9047\u88AD\u540E 15 \u79D2\u51CF\u4F24 50%"],
    armor: ["\u5F3A\u5316\u5DE5\u4E8B", "\u4E0B\u5173\u6240\u6709\u5EFA\u7B51\u51CF\u4F24 20%"],
    salvo: ["\u706B\u529B\u652F\u63F4", "\u4E0B\u5173\u4E3B\u5854\u5C04\u901F\u63D0\u9AD8 25%"]
  };
  function prepareStage(r, completed = true) {
    var _a;
    r.moves = r.stage ? 1 : 0;
    r.history = [];
    r.directive = null;
    r.options = null;
    if (!completed || r.stage !== 2 && r.stage !== 4) return;
    const picked = (_a = r.decisions) == null ? void 0 : _a[r.stage];
    if (picked) return;
    r.options = ["subsidy", "mobility", r.stage === 2 ? "smoke" : "armor"];
    refreshOrders(r);
  }
  function refreshOrders(r) {
    if (!r.options) return;
    const mine = r.land.some((s) => (s == null ? void 0 : s.name) === "\u77FF\u573A" && s.level < 5);
    const movable = r.land.some((s) => s == null ? void 0 : s.name) && r.land.filter(Boolean).length > 1;
    if (!mine || r.discount) r.options[0] = "funds";
    if (!movable && r.options[1] === "mobility") r.options[1] = "jeep";
    if (r.options[1] === "jeep" && population(r) >= 24) r.options[1] = "salvo";
  }
  function chooseOrder(r, id) {
    var _a, _b, _c;
    if (r.inBattle || !((_a = r.options) == null ? void 0 : _a.includes(id)) || ((_b = r.decisions) == null ? void 0 : _b[r.stage])) return false;
    (_c = r.decisions) != null ? _c : r.decisions = {};
    r.decisions[r.stage] = id;
    r.directive = id;
    r.options = null;
    if (id === "mobility") r.moves += 2;
    if (id === "funds") r.cash += 60;
    if (id === "subsidy") r.discount = 80;
    return true;
  }

  // mini/infantry.js
  var fees = [0, 10, 16, 24, 34];
  var infantryLevel = (r, item) => {
    var _a;
    return item.group === 2 ? Math.max(1, Math.min(5, ((_a = r == null ? void 0 : r.training) == null ? void 0 : _a[item.name]) | 0)) : 1;
  };
  function trainingCost(r, item) {
    const level = infantryLevel(r, item);
    return item.group === 2 && level < 5 ? Math.ceil(item.cost * fees[level] / 10) : Infinity;
  }
  function train(r, item) {
    var _a;
    if ((item == null ? void 0 : item.group) !== 2 || byName[item.name] !== item || !rank(r, item.name)) return false;
    const fee = trainingCost(r, item);
    if (!Number.isFinite(fee) || balance(r) < fee) return false;
    spend(r, fee);
    (_a = r.training) != null ? _a : r.training = {};
    r.training[item.name] = infantryLevel(r, item) + 1;
    return true;
  }
  function trainingBonus(item) {
    if (item.heal) return "\u6CBB\u7597 +3/\u79D2";
    if (item.slow) return "\u51CF\u901F +4%";
    if (item.boost) return "\u589E\u4F24 +5%";
    return item.damage ? "\u4F24\u5BB3 +15% \xB7 \u5C04\u901F +6%" : "\u652F\u63F4 +15% \xB7 \u9632\u62A4 +12%";
  }
  var growth = Array.from({ length: 6 }, (_, level) => {
    const n = Math.max(0, level - 1);
    return {
      strength: 1 + n * 0.15,
      guard: 1 + n * 0.12,
      rate: 1 + n * 0.06,
      march: 1 + n * 0.05,
      reach: 1 + n * 0.025,
      heal: 14 + n * 3,
      slow: 25 + n * 4,
      boost: 20 + n * 5
    };
  });
  var protection = (item, level) => Math.round((item.guard || item.health || (item.group === 2 ? 110 : 450)) * growth[level].guard);
  function trainingInfo(t, level) {
    const s = growth[level];
    if (t.heal) return "\u6BCF\u79D2\u4FEE\u590D\u57FA\u5730 " + s.heal + " \u70B9";
    if (t.boost) return "\u5168\u519B\u4F24\u5BB3\u589E\u52A0 " + s.boost + "% \xB7 \u4E0D\u53E0\u52A0";
    if (t.slow) return "\u6765\u654C\u51CF\u901F " + s.slow + "% \xB7 \u4E0D\u53E0\u52A0";
    if (t.medic || t.mechanic || t.rescue || t.repair || t.emergency) {
      const amount = t.medic || t.mechanic || t.rescue || t.repair || t.emergency;
      return t.info + " \xB7 " + Math.round(amount * s.strength) + "/\u79D2";
    }
    return t.info.replace(/(\d+)%/, (m, n) => Number((n * s.strength).toFixed(1)) + "%");
  }

  // mini/audio/mixer.js
  function nativeVoice(api) {
    const node = api.createInnerAudioContext();
    let finish = null, last = "";
    const end = () => {
      finish == null ? void 0 : finish();
      finish = null;
    };
    node.onEnded(end);
    node.onError(end);
    return {
      stop() {
        finish = null;
        node.stop();
      },
      start(key, volume, done) {
        var _a;
        node.volume = volume;
        if (key !== last) {
          node.src = "sfx/" + key + ".mp3";
          last = key;
        } else (_a = node.seek) == null ? void 0 : _a.call(node, 0);
        finish = done;
        node.play();
      }
    };
  }
  function createMixer(api, enabled = true, now = Date.now) {
    const pool = [], last = /* @__PURE__ */ Object.create(null);
    let armed = false, hidden = false, lastFire = -Infinity;
    const available = !!(api.createAudioVoice || api.createInnerAudioContext);
    function resume() {
      var _a;
      if (hidden || !enabled || !available) return;
      try {
        (_a = api.unlockAudio) == null ? void 0 : _a.call(api);
        armed = true;
      } catch (e) {
      }
    }
    function stop() {
      for (const slot of pool) {
        slot.busy = false;
        try {
          slot.voice.stop();
        } catch (e) {
        }
      }
      for (const key in last) delete last[key];
      lastFire = -Infinity;
    }
    function play(key) {
      var _a, _b;
      if (!enabled || !armed || hidden || !knownCue(key)) return;
      const [gain, interval, priority] = cues[key], t = now();
      if (t - last[key] < interval || priority === 0 && t - lastFire < 75) return;
      let slot = pool.find((s) => !s.busy || t - s.time > 2400);
      try {
        if (!slot && pool.length < 6) {
          slot = { voice: (_b = (_a = api.createAudioVoice) == null ? void 0 : _a.call(api)) != null ? _b : nativeVoice(api), serial: 0 };
          pool.push(slot);
        }
        if (!slot) {
          for (const candidate of pool) if (candidate.priority < priority && (!slot || candidate.priority < slot.priority)) slot = candidate;
          if (!slot) return;
        }
        if (slot.busy) slot.voice.stop();
        const serial = ++slot.serial;
        slot.busy = true;
        slot.priority = priority;
        slot.time = t;
        last[key] = t;
        if (!priority) lastFire = t;
        slot.voice.start(key, gain, () => {
          if (serial === slot.serial) slot.busy = false;
        });
      } catch (e) {
        if (slot) slot.busy = false;
      }
    }
    return {
      play,
      resume,
      stop,
      toggle() {
        enabled = !enabled;
        if (enabled) {
          resume();
          play("select");
        } else stop();
        return enabled;
      },
      hide() {
        var _a;
        hidden = true;
        armed = false;
        stop();
        (_a = api.suspendAudio) == null ? void 0 : _a.call(api);
      },
      show() {
        hidden = false;
      },
      get enabled() {
        return enabled;
      }
    };
  }

  // mini/facilities/service.js
  function maintenance(r, i) {
    var _a, _b;
    const site = r.land[i], item = byName[site == null ? void 0 : site.name];
    if (!(item == null ? void 0 : item.cost) || item.group > 1 || r.inBattle) return null;
    const max = facilityMax(site.name, site.level), missing2 = max - ((_a = site.hp) != null ? _a : max);
    const fee = Math.max(0, Math.ceil(item.cost * missing2 * 2 / (max * 5)));
    const refund = r.sandbox ? 0 : Math.floor(((_b = site.paid) != null ? _b : 0) * 3 / 5);
    const occupied = Object.values(r.flights || {}).some((f) => f.pad === i);
    return { max, fee, refund, occupied };
  }
  function restoreSite(r, i) {
    const quote = maintenance(r, i);
    if (!(quote == null ? void 0 : quote.fee) || balance(r) < quote.fee) return false;
    spend(r, quote.fee);
    r.land[i].hp = quote.max;
    return true;
  }
  function removalImpact(r, i) {
    const before = layout(r), next = r.land.slice();
    next[i] = null;
    return [...grid(next).offline.keys()].filter((j) => !before.offline.has(j)).map((j) => next[j].name);
  }
  function dismantle(r, i, expected) {
    const quote = maintenance(r, i);
    if (!quote || quote.occupied || r.land[i] !== expected) return false;
    r.cash += quote.refund;
    r.land[i] = { name: "", level: 1 };
    r.history = [];
    refreshOrders(r);
    return true;
  }

  // mini/facilities/operations.js
  var buildingPackKey = "valley.buildings.v1";
  function useBuildingPack(api, run) {
    var _a, _b;
    try {
      const raw = (_b = run == null ? void 0 : run.buildingPack) != null ? _b : (_a = api.getStorageSync) == null ? void 0 : _a.call(api, buildingPackKey);
      installBuildings(typeof raw === "string" && raw ? JSON.parse(raw) : raw || void 0);
    } catch (error) {
      console.warn("\u5EFA\u7B51\u6269\u5C55\u5305\u65E0\u6548\uFF0C\u4F7F\u7528\u968F\u5305\u914D\u7F6E", error.message);
      installBuildings();
    }
    if (run) {
      run.buildingPack = catalog.pack;
      normalizeSites(run);
    }
  }

  // mini/command.js
  function insideLoop(points, x, y) {
    let inside = false;
    for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
      const a = points[i], b = points[j];
      if (a.y > y !== b.y > y && x < (b.x - a.x) * (y - a.y) / (b.y - a.y) + a.x) inside = !inside;
    }
    return inside;
  }
  var stride = 10;
  var width = 51;
  var center = 25;
  var X = (i) => (i % width - center) * stride;
  var Z = (i) => (Math.floor(i / width) - center) * stride;
  function routeGrid(targets, size) {
    const open = new Uint8Array(width * width), radius = padRadius + size;
    for (let i = 0; i < open.length; i++) {
      const x = X(i), z = Z(i);
      open[i] = 1;
      for (const t of targets) if (t.hp > 0 && (x - t.x) ** 2 + (z - t.y * 17 / 15) ** 2 < (radius + 1) ** 2) {
        open[i] = 0;
        break;
      }
    }
    function clear(x, z, u, v) {
      const dx = u - x, dz = v - z, d = dx * dx + dz * dz || 1;
      for (const t of targets) if (t.hp > 0) {
        const a = t.x - x, b = t.y * 17 / 15 - z, k = Math.max(0, Math.min(1, (a * dx + b * dz) / d));
        if ((a - k * dx) ** 2 + (b - k * dz) ** 2 < radius ** 2 - 1e-3) return false;
      }
      return true;
    }
    const parent = new Int16Array(open.length), q = new Int16Array(open.length);
    return (unit, goal, places) => {
      const x = unit.x, z = unit.y * 17 / 15;
      let start = -1, dist = Infinity;
      for (let i2 = 0; i2 < open.length; i2++) if (open[i2]) {
        const d = (X(i2) - x) ** 2 + (Z(i2) - z) ** 2;
        if (d < dist && d <= 900 && clear(x, z, X(i2), Z(i2))) {
          start = i2;
          dist = d;
        }
      }
      if (start < 0) return null;
      parent.fill(-1);
      parent[start] = start;
      q[0] = start;
      let tail = 1, end = -1, best = Infinity;
      for (let head = 0; head < tail; head++) {
        const i2 = q[head], u = X(i2), v = Z(i2);
        const score = (u - goal.x) ** 2 + (v - goal.y * 17 / 15) ** 2;
        if (score < best && !places.some((p) => (u - p.x) ** 2 + (v - p.y * 17 / 15) ** 2 < (size + p.size) ** 2)) {
          end = i2;
          best = score;
          if (!score) break;
        }
        for (const j of [i2 - 1, i2 + 1, i2 - width, i2 + width]) {
          if (open[j] && parent[j] < 0 && Math.abs(X(j) - u) <= stride) {
            parent[j] = i2;
            q[tail++] = j;
          }
        }
      }
      if (end < 0) return null;
      const route = [];
      let i = end;
      while (true) {
        route.push({ x: X(i), y: Z(i) * 15 / 17, size });
        if (i === start || clear(x, z, X(i), Z(i))) break;
        let j = parent[i];
        while (j !== start && clear(X(i), Z(i), X(parent[j]), Z(parent[j]))) j = parent[j];
        i = j;
      }
      return route;
    };
  }
  var reachOf = (w) => w.range || (w.target === "\u7A7A\u4E2D" ? 230 : 143);
  var canAttack = (w, e) => !!w.damage && (air(e.k) ? w.target !== "\u5730\u9762" : w.target !== "\u7A7A\u4E2D");
  function pursue(b, radar) {
    var _a;
    let groups;
    for (const u of b.units) {
      const e = u.focus;
      if (!e) continue;
      if (e.hp <= 0) {
        u.focus = null;
        u.route = null;
        continue;
      }
      if (u.flight) continue;
      if ((u.x - e.x) ** 2 + (u.y - e.y) ** 2 < (reachOf(u.item) * radar * (u.reach || 1)) ** 2) {
        u.route = null;
        continue;
      }
      if (b.time < u.reviewAt || ((_a = u.route) == null ? void 0 : _a.length) && (e.x - u.focusX) ** 2 + (e.y - u.focusY) ** 2 < 24 ** 2) continue;
      u.reviewAt = b.time + 0.5;
      groups != null ? groups : groups = /* @__PURE__ */ new Map();
      if (!groups.has(e)) groups.set(e, []);
      groups.get(e).push(u.army);
    }
    if (groups) for (const [e, ids] of groups) issue(b, ids, e, e);
  }
  function issue(b, ids, goal, focus = null) {
    var _a, _b, _c;
    if (!b || b.finishing || b.lost || b.won || !Number.isFinite(goal == null ? void 0 : goal.x) || !Number.isFinite(goal == null ? void 0 : goal.y)) return 0;
    if (focus && (!b.enemies.includes(focus) || focus.hp <= 0)) return 0;
    const selected = new Set(ids), plans2 = {}, places = [];
    if (focus) {
      for (const u of b.units) if (!canAttack(u.item, focus)) selected.delete(u.army);
    }
    for (const u of b.units) if (!u.flight && !selected.has(u.army)) places.push((_b = (_a = u.route) == null ? void 0 : _a[0]) != null ? _b : u);
    let total = 0;
    for (const u of b.units) {
      if (!selected.has(u.army) || u.deploying) continue;
      const k = u.item.icon - 5;
      if (u.flight) {
        u.focus = focus;
        if (!focus) {
          u.flight.gx = Math.max(-180, Math.min(180, goal.x));
          u.flight.gz = Math.max(-150, Math.min(150, goal.y * 17 / 15));
          u.flight.until = u.flight.age + 9;
          u.flight.engaged = false;
          u.manualUntil = u.flight.age + 8;
        } else u.manualUntil = 0;
      } else {
        if (focus && (u.x - goal.x) ** 2 + (u.y - goal.y) ** 2 < (reachOf(u.item) * (u.reach || 1)) ** 2) {
          u.focus = focus;
          u.route = null;
          u.reviewAt = 0;
          places.push(u);
          total++;
          continue;
        }
        const size = vehicle(k) ? 16 : 8;
        const routeFor = (_c = plans2[size]) != null ? _c : plans2[size] = routeGrid(b.targets, size);
        const route = routeFor(u, goal, places);
        if (!route) {
          places.push(u);
          continue;
        }
        if (focus) {
          u.focusX = goal.x;
          u.focusY = goal.y;
          u.reviewAt = b.time + 0.5;
        }
        u.route = route;
        places.push(route[0]);
        u.focus = focus;
      }
      total++;
    }
    return total;
  }
  function advance(u, dt) {
    var _a, _b, _c;
    u.moving = false;
    const p = (_a = u.route) == null ? void 0 : _a[u.route.length - 1];
    if (!p) return;
    const dx = p.x - u.x, dz = (p.y - u.y) * 17 / 15, d = Math.hypot(dx, dz);
    const heading = Math.atan2(dz, dx);
    const speed = vehicle(u.item.icon - 5) ? 35 : 23;
    const delta = heading - ((_b = u.yaw) != null ? _b : heading);
    u.yaw = ((_c = u.yaw) != null ? _c : heading) + Math.atan2(Math.sin(delta), Math.cos(delta)) * Math.min(1, dt * 11);
    const step2 = Math.min(d, speed * dt * (u.march || 1));
    if (step2 >= d) {
      u.x = p.x;
      u.y = p.y;
      u.route.pop();
    } else {
      u.x += dx * step2 / d;
      u.y += dz * step2 / d * 15 / 17;
    }
    u.moving = step2 > 0;
  }

  // mini/zoneMap.js
  var sea = "#102531";
  var mint = "#72e0cd";
  var gold = "#ffcd78";
  var white = "#e5eff2";
  var muted = "#8ca5b3";
  function hex(c, x, y, r, fill, edge, width2 = 1) {
    c.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i + 0.5) * Math.PI / 3;
      c[i ? "lineTo" : "moveTo"](x + r * Math.cos(a), y + r * Math.sin(a));
    }
    c.closePath();
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    c.strokeStyle = edge;
    c.lineWidth = width2;
    c.stroke();
  }
  function terrain(c, w) {
    c.save();
    c.beginPath();
    c.rect(0, 60, w, 285);
    c.clip();
    const bg = c.createLinearGradient(0, 60, w, 345);
    bg.addColorStop(0, "#183741");
    bg.addColorStop(0.55, sea);
    bg.addColorStop(1, "#1a323c");
    c.fillStyle = bg;
    c.fillRect(0, 60, w, 285);
    c.lineWidth = 1;
    c.strokeStyle = "#73a7b61a";
    c.beginPath();
    for (let i = 0; i < w; i += 32) {
      c.moveTo(i, 60);
      c.lineTo(i, 345);
    }
    for (let i = 60; i < 345; i += 32) {
      c.moveTo(0, i);
      c.lineTo(w, i);
    }
    c.stroke();
    c.strokeStyle = "#76aba91e";
    for (const [x, y, seed] of [[0.14, 285, 1], [0.54, 90, 4], [0.92, 300, 7]]) {
      c.beginPath();
      for (let level = 1; level < 13; level++) {
        for (let j = 0; j <= 96; j++) {
          const a = j * Math.PI / 48;
          const r = level * 16 * (1 + 0.14 * Math.sin(3 * a + seed) + 0.08 * Math.cos(7 * a + level * 0.25));
          c[j ? "lineTo" : "moveTo"](w * x + r * Math.cos(a), y + 0.64 * r * Math.sin(a));
        }
      }
      c.stroke();
    }
    c.restore();
  }
  function zoneMap(c, w, p, focus, text, hit, choose2, launch2) {
    var _a;
    terrain(c, w);
    const points = zones.map((_, i) => {
      const row = Math.floor(i / 4), col = row === 1 ? 3 - i % 4 : i % 4;
      return { x: w * (0.14 + 0.24 * col), y: 95 + row * 92 + [0, 7, -5, 1][col] };
    });
    const available = (i) => p.sandbox || i <= p.cleared;
    c.save();
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1], b = points[i], turn = a.x === b.x;
      const done = i <= p.cleared, tint = done ? mint : available(i) ? "#709eac" : "#456070";
      const side = a.x > w / 2 ? 1 : -1;
      c.beginPath();
      c.moveTo(a.x, a.y);
      if (turn) {
        const outer = a.x + side * w * 0.133;
        c.bezierCurveTo(outer, a.y, outer, b.y, b.x, b.y);
      } else {
        const mid2 = (a.x + b.x) / 2;
        c.bezierCurveTo(mid2, a.y, mid2, b.y, b.x, b.y);
      }
      c.strokeStyle = "#071a23";
      c.lineWidth = 6;
      c.stroke();
      c.strokeStyle = tint;
      c.lineWidth = 2;
      if (!available(i)) c.setLineDash([5, 5]);
      c.stroke();
      c.setLineDash([]);
      c.save();
      c.translate(turn ? a.x + side * w * 0.133 * 0.75 : (a.x + b.x) / 2, (a.y + b.y) / 2);
      c.rotate(turn ? Math.PI / 2 : b.x > a.x ? 0 : Math.PI);
      c.beginPath();
      c.moveTo(-4, -5);
      c.lineTo(2, 0);
      c.lineTo(-4, 5);
      c.lineWidth = 2.6;
      c.strokeStyle = available(i) ? "#aed1d5" : tint;
      c.stroke();
      c.restore();
    }
    points.forEach(({ x, y }, i) => {
      var _a2;
      const selected = focus === i, active = ((_a2 = p.run) == null ? void 0 : _a2.zone) === i, open = available(i);
      const tint = selected ? gold : active || i < p.cleared ? mint : open ? "#add2dc" : "#577280";
      if (selected) {
        c.save();
        c.shadowBlur = 14;
        c.shadowColor = "#ffb74080";
        hex(c, x, y, 26, "#c98a3438", gold, 1.4);
        c.restore();
      }
      hex(c, x, y, 20, selected ? "#f5bd62" : open ? "#204451" : "#142730", tint, 1.6);
      text(String(i + 1).padStart(2, "0"), x, y + 1, 15, selected ? "#3c2b19" : tint, "center", true);
      text(zones[i], x, y + 36, 15, selected ? gold : open ? white : muted, "center", true);
      if (active) text("\u25C0", x + 33, y + 1, 11, mint);
      if (!open) text("\u9501", x + 29, y, 10, muted);
      hit(x - 58, y - 29, 116, 78, () => choose2(i, open));
    });
    c.restore();
    const changing = p.run && p.run.zone !== focus;
    const stage = ((_a = p.run) == null ? void 0 : _a.zone) === focus ? p.run.stage : 0;
    const total = Array.from({ length: 5 }, (_, i) => p.stars[focus + "-" + i] || 0).reduce((a, b) => a + b, 0);
    text(zones[focus], 24, 368, 17, white, "left", true);
    text("\u2605 " + total + " / 15", 130, 368, 13, gold, "left");
    text(changing ? "\u5207\u6362\u6218\u533A\u4F1A\u91CD\u7F6E\u5F53\u524D\u5E03\u9632" : p.sandbox ? "\u70B9\u9009\u5C0F\u5173\u8FDB\u5165\u6D4B\u8BD5" : "\u9009\u62E9\u5F53\u524D\u5C0F\u5173\u8FDB\u5165\u6218\u533A", 24, 395, 13, changing ? gold : muted, "left");
    const step2 = (w - 260) / 5;
    c.save();
    c.beginPath();
    c.moveTo(211, 380);
    c.lineTo(220, 380);
    c.bezierCurveTo(238, 380, 222, 351, 244, 351);
    c.lineTo(240 + step2 * 4.5, 351);
    for (let j = 0; j < 5; j++) {
      const x = 240 + step2 * (j + 0.5);
      c.moveTo(x, 351);
      c.lineTo(x, 361);
    }
    c.lineWidth = 1.5;
    c.strokeStyle = "#507685";
    c.stroke();
    c.beginPath();
    c.arc(211, 380, 3, 0, Math.PI * 2);
    c.fillStyle = gold;
    c.fill();
    c.restore();
    for (let j = 0; j < 5; j++) {
      const x = 240 + step2 * (j + 0.5), enabled = p.sandbox || j === stage;
      const tint = j === stage ? gold : enabled ? mint : muted;
      hex(c, x, 381, 22, j === stage ? "#493b27" : enabled ? sea : "#152633", tint, 1.5);
      text(String(j + 1), x, 382, 16, tint, "center", true);
      const stars = p.stars[focus + "-" + j];
      if (stars) text("\u2605".repeat(stars), x, 410, 10, gold);
      if (enabled) hit(x - step2 / 2, 349, step2, 69, () => launch2(focus, j));
    }
  }

  // mini/testing.js
  var testMode = true;
  var normalKey = "valley.native.v1";
  var saveKey = testMode ? normalKey + ".test" : normalKey;
  function loadProfile(api, fresh2) {
    let p = fresh2();
    try {
      const raw = api.getStorageSync(saveKey) || testMode && api.getStorageSync(normalKey);
      const saved = JSON.parse(raw || "null");
      if ((saved == null ? void 0 : saved.stars) && saved.levels) p = saved;
    } catch (e) {
    }
    if (testMode) {
      p.sandbox = true;
      if (p.run) p.run.sandbox = true;
    }
    return p;
  }

  // mini/armorButton.js
  var armorColors = {
    attack: ["#9b5c44", "#4f2e22", "#2a1710"],
    build: ["#6b8c68", "#364a34", "#1c291b"],
    retreat: ["#8c5e64", "#483034", "#24181a"],
    steel: ["#7a848c", "#3c444b", "#1f2428"],
    confirm: ["#5c7791", "#2e3c4a", "#171e26"]
  };
  var symbols = {
    attack: [[-8, -7, -1, 0, -8, 7], [0, -7, 7, 0, 0, 7]],
    build: [[-8, 8, 2, -2], [-4, -7, 0, -8, 8, 0, 5, 3, -4, -6]],
    retreat: [[8, 0, -8, 0, -1, -7], [-8, 0, -1, 7]],
    steel: [[-7, -5, 7, -5], [-7, 0, 7, 0], [-7, 5, 7, 5]],
    confirm: [[-8, 0, -2, 6, 8, -6]],
    support: [[-9, 0, 9, 0], [0, -9, 0, 9]]
  };
  function shape(c, x, y, w, h, cut) {
    const r = 4;
    c.beginPath();
    c.moveTo(x + (cut ? 10 : r), y);
    c.arcTo(x + w, y, x + w, y + h, r);
    if (cut) {
      c.lineTo(x + w, y + h - 10);
      c.lineTo(x + w - 10, y + h);
    } else c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    if (cut) c.lineTo(x, y + 10);
    else c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }
  function scratches(c, w, h) {
    let seed = 79;
    const rng = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < Math.floor(w * h / 96); i++) {
      const x = rng() * w, y = rng() * h;
      c.strokeStyle = i % 3 ? "rgba(8,10,12,.16)" : "rgba(255,250,234,.14)";
      c.lineWidth = 0.4 + rng() * 0.65;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + 1 + rng() * (i % 6 ? 2 : 13), y - rng() * 2);
      c.stroke();
    }
  }
  function icon(c, key, x, y, color) {
    c.save();
    c.translate(x, y);
    c.strokeStyle = color;
    c.lineWidth = 2.6;
    c.lineJoin = "miter";
    c.lineCap = "square";
    if (key === "support") {
      c.beginPath();
      c.arc(0, 0, 6, 0, Math.PI * 2);
      c.stroke();
    }
    for (const line of symbols[key] || []) {
      c.beginPath();
      c.moveTo(line[0], line[1]);
      for (let i = 2; i < line.length; i += 2) c.lineTo(line[i], line[i + 1]);
      c.stroke();
    }
    c.restore();
  }
  function armorHit(b, x, y) {
    return !b.disabled && !(b.cooldown > 0) && x >= b.x && y >= b.y && x < b.x + b.w && y < b.y + b.h;
  }
  function drawArmorButton(c, b) {
    const { w, h, label, tone = "steel", cut = true, wear = true, border = true } = b;
    const [top, low, base] = armorColors[tone];
    const cd = Math.min(1, Math.max(0, b.cooldown || 0));
    const off = b.disabled || cd > 0, down = !off && (b.pressed || b.selected);
    c.save();
    c.translate(b.x + (down ? 1 : 0), b.y + (down ? 4 : 0));
    shape(c, down ? 0 : 2, down ? 1 : 5, w, h, cut);
    c.fillStyle = off ? "#222" : base;
    c.fill();
    shape(c, 0, 0, w, h, cut);
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, top);
    g.addColorStop(1, low);
    c.fillStyle = off ? "#444648" : g;
    c.fill();
    c.save();
    c.clip();
    if (down) {
      c.fillStyle = "rgba(5,9,11,.32)";
      c.fillRect(0, 0, w, h);
    }
    if (!off && wear) scratches(c, w, h);
    if (!off && !down) {
      c.fillStyle = "rgba(255,255,255,.18)";
      c.fillRect(13, 1, w * 0.55, 1.5);
      if (border) {
        c.lineWidth = 2;
        c.strokeStyle = "rgba(255,255,255,.2)";
        c.stroke();
      }
    }
    if (cd) {
      c.fillStyle = base;
      c.fillRect(0, 0, w * cd, h);
      c.fillStyle = top;
      c.fillRect(0, h - 3, w * (1 - cd), 3);
    }
    if (!off) {
      for (const [x, y] of [[8, h - 8], [w - 8, 8]]) {
        c.fillStyle = "#ffffff35";
        c.fillRect(x - 1, y, 3, 2);
        c.fillStyle = "#10141699";
        c.fillRect(x - 1, y - 1, 3, 2);
      }
    }
    if (b.mark || cd) {
      c.fillStyle = cd ? "#b79c68" : "#ecbe6b";
      c.beginPath();
      c.moveTo(w - 16, 0);
      c.lineTo(w, 0);
      c.lineTo(w, 16);
      c.fill();
    }
    const color = cd ? "#e6e4dc" : off ? "#888" : down ? "#e8e8e8" : "#fff";
    const symbol = b.icon === false ? null : b.icon || tone;
    const text = cd ? label + "  " + Math.ceil(cd * (b.seconds || 5)) + "s" : label;
    const size = Math.min(b.fontSize || 17, Math.floor(h * (label.length === 1 ? 0.59 : h < 30 ? 0.5 : h < 40 ? 0.43 : 0.39)));
    c.font = "900 " + size + 'px "PingFang SC","Microsoft YaHei",sans-serif';
    c.textBaseline = "middle";
    c.textAlign = "center";
    const width2 = c.measureText(text).width;
    const cx = (w + (symbol ? 29 : 0)) / 2, cy = h / 2 + 1;
    if (symbol) icon(c, symbol, cx - width2 / 2 - 20, cy - 1, color);
    if (!off) {
      c.lineWidth = 1.3;
      c.strokeStyle = "#101416ac";
      c.strokeText(text, cx, cy);
    }
    c.fillStyle = color;
    c.fillText(text, cx, cy);
    c.restore();
    c.restore();
  }

  // battle/performance.js
  function canvasRatio(width2, height, dpr) {
    return Math.min(dpr || 1, 3, Math.sqrt(235e4 / (width2 * height)));
  }

  // mini/transitions.js
  var removalAge = 1.9;
  function ease(t) {
    t = Math.max(0, Math.min(1, t));
    return t * t * (3 - 2 * t);
  }

  // mini/egress.js
  var origin = { x: 0, y: 0 };
  var point = (i) => i < 0 ? origin : tiles[i];
  var directions2 = Array.from({ length: 6 }, (_, i) => ({ x: Math.cos(i * Math.PI / 3), z: Math.sin(i * Math.PI / 3) }));
  var centers = [origin, ...tiles];
  var step = padRadius * Math.sqrt(3);
  var neighbors = centers.map((p) => directions2.map((d) => centers.findIndex((q) => Math.hypot(q.x - p.x - step * d.x, (q.y - p.y) * 17 / 15 - step * d.z) < 0.01)));
  function perimeter(r) {
    const solid = [true, ...r.land.map((t) => !!(t == null ? void 0 : t.name))];
    const outside = /* @__PURE__ */ new Set();
    for (let i = 1; i < solid.length; i++) if (!solid[i] && neighbors[i].includes(-1)) outside.add(i);
    for (const i of outside) for (const j of neighbors[i]) if (j > 0 && !solid[j]) outside.add(j);
    const faces = [];
    for (let i = 0; i < solid.length; i++) {
      if (!solid[i]) continue;
      let gate = -1, exposed = 0, best = -Infinity;
      const p = centers[i];
      neighbors[i].forEach((j, k) => {
        if (j >= 0 && solid[j]) return;
        exposed |= 1 << k;
        if (j >= 0 && !outside.has(j)) return;
        const d = directions2[k], score = p.x * d.x + p.y * d.z * 17 / 15;
        if (score > best) {
          best = score;
          gate = k;
        }
      });
      if (i === 0) gate = solid.includes(true, 1) ? -1 : 1;
      faces.push({ index: i - 1, gate, exposed });
    }
    return faces;
  }
  var queues = /* @__PURE__ */ new WeakMap();
  var departures = (r) => queues.get(r);
  function handoff(from, to) {
    const active = queues.get(from);
    if (!(active == null ? void 0 : active.presented)) return;
    queues.set(to, active);
    queues.delete(from);
  }
  var footprint = (r) => r.land.map((t) => (t == null ? void 0 : t.name) ? "1" : "0").join("");
  function replan(r) {
    const active = queues.get(r);
    if (!(active == null ? void 0 : active.size)) return;
    const changed = active.footprint !== footprint(r);
    const pending = [], moving = /* @__PURE__ */ new Map();
    for (const [i, q] of active) {
      const goal = r.formation[i], previous = q.route[0];
      if (!changed && (goal == null ? void 0 : goal.x) === previous.x && (goal == null ? void 0 : goal.y) === previous.y) continue;
      active.delete(i);
      if (!goal) continue;
      pending.push(i);
      if (q.age >= 0) moving.set(i, q);
    }
    if (pending.length) dispatch(r, 0, 0, pending, moving);
  }
  function dispatch(r, first, delay = 0, slots = null, moving = null) {
    var _a, _b, _c, _d;
    const sites = perimeter(r), targets = sites.map((s) => ({ ...point(s.index), hp: 1 }));
    const lanes = sites.filter((s) => s.gate >= 0), paths = {};
    const active = (_a = queues.get(r)) != null ? _a : /* @__PURE__ */ new Map();
    active.footprint = footprint(r);
    for (let n = first; n < ((_b = slots == null ? void 0 : slots.length) != null ? _b : r.army.length); n++) {
      const i = slots ? slots[n] : n;
      const goal = r.formation[i];
      if (!goal) continue;
      const { size } = goal;
      const path = (_c = paths[size]) != null ? _c : paths[size] = routeGrid(targets, size);
      const previous = moving == null ? void 0 : moving.get(i);
      if (previous) {
        const reroute = path(previous, goal, []);
        if (reroute) {
          reroute.unshift(goal);
          previous.route = reroute;
          active.set(i, previous);
          continue;
        }
      }
      let best = Infinity, pick;
      for (const { index: index2, gate: gate2 } of lanes) {
        const p2 = point(index2), d2 = directions2[gate2], radius = padRadius + size + 2;
        const x = p2.x + radius * d2.x, y = p2.y + radius * d2.z * 15 / 17;
        const score = Math.hypot(x - goal.x, (y - goal.y) * 17 / 15);
        if (score >= best || targets.some((t) => Math.hypot(t.x - x, (t.y - y) * 17 / 15) < radius - 1)) continue;
        pick = { index: index2, gate: gate2, x, y };
        best = score;
      }
      if (!pick) continue;
      const { index, gate } = pick, d = directions2[gate], p = point(index);
      const route = (_d = path(pick, goal, [])) != null ? _d : [];
      route.unshift(goal);
      route.push(pick);
      const start = step / 2 + 1;
      let wait = delay + 0.24;
      for (const q of active.values()) if (q.index === index) wait = Math.max(wait, (q.size + size + 2) / 51 - q.age);
      active.set(i, { index, gate, age: -wait, size, route, x: p.x + d.x * start, y: p.y + d.z * start * 15 / 17, yaw: gate * Math.PI / 3 });
    }
    if (active.size) queues.set(r, active);
  }
  function travel(r, dt, units) {
    const active = queues.get(r);
    if (!active) return false;
    if (!units) active.presented = true;
    for (const [i, q] of active) {
      const u = units == null ? void 0 : units[i];
      if ((u == null ? void 0 : u.route) || (u == null ? void 0 : u.focus)) {
        active.delete(i);
        if (u) u.deploying = false;
        continue;
      }
      q.age += dt;
      if (q.age < 0) continue;
      let distance = 51 * Math.min(dt, q.age);
      while (q.route.length && distance > 0) {
        const target = q.route.at(-1), dx = target.x - q.x, dz = (target.y - q.y) * 17 / 15;
        const length = Math.hypot(dx, dz);
        if (length > 1e-3) q.yaw = Math.atan2(dz, dx);
        if (distance >= length) {
          q.x = target.x;
          q.y = target.y;
          distance -= length;
          q.route.pop();
        } else {
          q.x += dx * distance / length;
          q.y += dz * distance / length * 15 / 17;
          break;
        }
      }
      if (u) {
        u.x = q.x;
        u.y = q.y;
        u.yaw = q.yaw;
      }
      if (!q.route.length) {
        active.delete(i);
        if (u) u.deploying = false;
      }
    }
    if (!active.size) queues.delete(r);
    return active.size > 0;
  }

  // mini/facilities/effects.js
  var multiplier = (n) => 1 + (n || 0) / 100;
  function production(site) {
    var _a, _b;
    const d = facility(site);
    if (!(d == null ? void 0 : d.effects.income)) return 0;
    return (_b = (_a = d.upgradeRates) == null ? void 0 : _a[site.level - 2]) != null ? _b : d.effects.income;
  }
  function unitPrice(item, fx) {
    if (item.group < 2) return item.cost;
    const k = item.icon - 5;
    const discount = item.group === 2 ? fx.infantryDiscount : air(k) ? fx.airDiscount : fx.vehicleDiscount;
    return Math.ceil(item.cost * (100 - (discount || 0)) / 100);
  }
  function equip(g, fx) {
    const k = g.item.icon - 5;
    const soldier = g.item.group === 2, flying = air(k) && !soldier;
    const rate = soldier ? fx.barracks : flying ? fx.flightRate : Math.max(fx.factory || 0, fx.vehicleRate || 0);
    g.rate = multiplier(rate) * multiplier(k === 13 ? fx.rotor : 0) * multiplier(g.item.facilitySource === "hive" ? fx.swarm : 0);
    g.strength = multiplier(soldier ? fx.infantry : flying ? fx.flight : fx.vehicle);
    g.march = multiplier(fx.march);
    g.reach = multiplier(flying ? fx.flightRange : fx.groundRange);
  }
  function repairNeighbor(b, source, tick) {
    const fx = source.item.facility.effects;
    if (!fx.repair && !fx.nano && !fx.rescue) return;
    const index = source.site;
    let target;
    for (const t of b.targets) {
      if (t.hp <= 0 || t.hp >= t.max || !(t.site == null ? tiles[index].price === 40 : tiles[index].near.includes(t.site))) continue;
      if (!target || t.hp * target.max < target.hp * t.max) target = t;
    }
    if (!target) return;
    let amount = tick ? fx.repair || 0 : 0;
    if (fx.rescue && b.time >= (source.rescueAt || 0)) {
      source.rescueAt = b.time + 25;
      amount = Math.max(amount, fx.rescue);
    }
    if (fx.nano && target.hp <= target.max * 0.5 && source.nanoWave !== b.wave) {
      source.nanoWave = b.wave;
      amount = Math.max(amount, Math.round(target.max * fx.nano / 100));
    }
    target.treatment = Math.max(target.treatment || 0, amount);
  }
  function refreshGrid(b) {
    var _a;
    let state = grid(b.r.land);
    if (!b.backupUntil && state.fx.backup && state.shortage) {
      b.backupUntil = b.time + 20;
    }
    if (b.time < b.backupUntil && state.fx.backup) state = grid(b.r.land, state.fx.backup);
    b.r.emergencyPower = b.time < b.backupUntil ? state.fx.backup || 0 : 0;
    b.network = state;
    b.gridRuins = b.ruins.length;
    b.backupOn = b.time < b.backupUntil && !!state.fx.backup;
    const { fx, offline } = state;
    b.healers = [];
    for (const g of b.targets) {
      g.sleeping = offline.has(g.site);
      g.strength = 1;
      g.rate = multiplier(g.site == null ? fx.coreRate : fx.towerRate);
      g.reach = multiplier(g.site == null ? 0 : fx.towerRange);
      const effects2 = (_a = g.item.facility) == null ? void 0 : _a.effects;
      if (!g.sleeping && g.hp > 0 && ((effects2 == null ? void 0 : effects2.repair) || (effects2 == null ? void 0 : effects2.rescue) || (effects2 == null ? void 0 : effects2.nano))) b.healers.push(g);
    }
    for (const u of b.units) {
      equip(u, fx);
      u.level = infantryLevel(b.r, u.item);
      const stats = growth[u.level];
      if (!u.flight) {
        const max = protection(u.item, u.level);
        u.guard = u.guardMax ? Math.min(max, Math.round(u.guard * max / u.guardMax)) : max;
        u.guardMax = max;
      }
      u.strength *= stats.strength;
      u.rate *= stats.rate;
      u.march *= stats.march * (u.item.pace || 1);
      u.reach *= stats.reach;
    }
    return state;
  }
  function tickFacilities(b, tick) {
    if (b.gridRuins !== b.ruins.length || b.backupOn && b.time >= b.backupUntil) refreshGrid(b);
    if (!b.healers.length) return;
    for (const source of b.healers) repairNeighbor(b, source, tick);
    for (const t of b.targets) if (t.treatment) {
      t.hp = Math.min(t.max, t.hp + t.treatment);
      t.treatment = 0;
      if (t.site == null) b.r.hp = t.hp;
    }
  }
  function damageBonus(fx, k) {
    return multiplier(vehicle(k) && !air(k) ? fx.antiArmor : 0);
  }

  // mini/nodePool.js
  var NodePool = class {
    constructor() {
      this.nodes = [];
      this.active = [];
    }
    begin() {
      this.active.length = 0;
    }
    take() {
      var _a, _b;
      const i = this.active.length;
      const node = (_b = (_a = this.nodes)[i]) != null ? _b : _a[i] = {};
      this.active.push(node);
      return node;
    }
    release(i) {
      const last = this.active.length - 1;
      const old = this.active[i];
      this.active[i] = this.nodes[i] = this.nodes[last];
      this.nodes[last] = old;
      this.active.pop();
    }
  };

  // mini/patrol.js
  var clamp = (v, limit) => Math.max(-limit, Math.min(limit, v));
  function launch(site, height, slot, delay, bearing) {
    const phase = bearing != null ? bearing : slot * 2.39996323;
    const f = {
      homeX: site.x,
      homeZ: site.y * 17 / 15,
      height,
      slot,
      age: -delay,
      phase,
      x: site.x,
      y: site.y,
      alt: height,
      bank: 0,
      pitch: 0,
      leg: 0
    };
    waypoint(f);
    f.yaw = Math.atan2(f.gz - f.homeZ, f.gx - f.homeX);
    return f;
  }
  function waypoint(f) {
    const n = f.leg++, seed = f.slot * 1.71 + n * 2.71;
    const a = f.phase + Math.floor(n / 2) * 2.13 + (n % 2 ? Math.PI : 0) + 0.48 * Math.sin(seed);
    const r = 128 + 39 * Math.cos(seed * 0.83);
    f.gx = r * Math.cos(a);
    f.gz = r * 0.73 * Math.sin(a);
    f.until = f.age + 6 + 1.4 * Math.sin(seed);
  }
  function intercept(f, enemies) {
    let best = Infinity, target = null;
    for (const e of enemies) {
      if (e.hp <= 0) continue;
      const dx = e.x - f.x, dz = (e.y - f.y) * 17 / 15;
      const score = dx * dx + dz * dz + e.assigned * 42e3 + e.d * 75;
      if (score < best) {
        best = score;
        target = e;
      }
    }
    if (target) target.assigned++;
    return target;
  }
  function patrol(f, k, dt, target = null, aircraft = null) {
    var _a;
    const jet = k === 16;
    if (f.leg == null) {
      (_a = f.phase) != null ? _a : f.phase = f.slot * 2.39996323;
      f.leg = 0;
      waypoint(f);
      delete f.speed;
    }
    while (dt > 0) {
      const step2 = Math.min(dt, 0.05);
      dt -= step2;
      f.age += step2;
      if (f.age <= 0) continue;
      const t = f.age, z = f.y * 17 / 15;
      const active = target && target.hp > 0;
      if (!active && (f.engaged || t >= f.until || (f.gx - f.x) ** 2 + (f.gz - z) ** 2 < 32 ** 2)) waypoint(f);
      f.engaged = !!active;
      let gx = f.gx, gz = f.gz;
      if (active) {
        const a = f.phase + f.slot * 0.11, offset = jet ? 27 + f.slot % 3 * 5 : 46 + f.slot % 4 * 7;
        gx = target.x + offset * Math.cos(a);
        gz = target.y * 17 / 15 + offset * Math.sin(a);
      }
      const dx = gx - f.x, dz = gz - z, d2 = dx * dx + dz * dz;
      if (active && jet && d2 < 22 ** 2 && !(f.passUntil > t)) f.passUntil = t + 0.68 + f.slot % 4 * 0.09;
      const passing = active && jet && f.passUntil > t;
      let heading = passing ? f.yaw : Math.atan2(dz, dx);
      if (aircraft && t > 1.4) {
        let steer = 0;
        const ax = Math.cos(f.yaw), az = Math.sin(f.yaw);
        for (const { flight: q } of aircraft) {
          if (q === f || q.age < 1 || Math.abs(q.alt - f.alt) > 100) continue;
          const x = q.x - f.x, y = (q.y - f.y) * 17 / 15;
          const d = x * x + y * y;
          if (d > 45 ** 2 || ax * x + az * y < 0) continue;
          steer += (ax * y - az * x > 0 ? -1 : 1) * (1 - d / 45 ** 2);
        }
        heading += clamp(steer, 1.2);
      }
      if (active && !jet && d2 < 9) heading = Math.atan2((target.y - f.y) * 17 / 15, target.x - f.x);
      if (f.x * f.x + z * z > 228 ** 2) heading = Math.atan2(-z, -f.x);
      const delta = heading - f.yaw;
      const turn = clamp(Math.atan2(Math.sin(delta), Math.cos(delta)) * 2.6, jet ? 1.55 : 1.9);
      const climb = ease(t / 1.15);
      const cruise = (jet ? 67 : 37) * (1 + 0.08 * Math.sin(t * 0.74 + f.phase) + f.slot % 5 * 0.024);
      const approach = active && !jet ? Math.min(1, Math.sqrt(d2) / 34) : 1;
      const speed = cruise * approach * ease((t - (jet ? 0 : 0.55)) / 1.2) * (1 - 0.2 * Math.abs(turn));
      f.yaw += turn * step2;
      f.x += Math.cos(f.yaw) * speed * step2;
      f.y = (z + Math.sin(f.yaw) * speed * step2) * 15 / 17;
      const altitude = Math.max(jet ? 425 : 290, (f.clearance || 0) + (jet ? 100 : 0)) + 20 * (f.slot % 5) + 23 * Math.sin(t * 0.92 + f.phase);
      f.alt = f.height + (altitude - f.height) * climb;
      f.bank += ((jet ? 0.45 : 0.13) * turn * climb - f.bank) * (1 - Math.exp(-4 * step2));
      f.pitch = (jet ? 0.27 : -0.09) * Math.sin(Math.PI * climb) + 0.045 * Math.cos(t * 0.92 + f.phase) * climb;
    }
    return f;
  }

  // mini/mount.js
  var enemyAltitude = (k) => air(k) ? k === 13 ? 490 : 610 : 0;
  var targetHeight = (k) => air(k) ? enemyAltitude(k) * 0.85 : 36;
  function trackCore(g, target, lift, dt) {
    var _a;
    const x = target.x / 0.17, z = target.y / 0.15;
    const yaw = Math.atan2(z, x);
    const [height, length] = mounts[(_a = g.tier) != null ? _a : 0];
    const pitch = Math.atan2(targetHeight(target.k) - lift - height, Math.hypot(x, z));
    const delta = yaw - (g.yaw || 0);
    const turn = Math.atan2(Math.sin(delta), Math.cos(delta));
    const rise = pitch - (g.pitch || 0);
    const limit = (v, s) => Math.max(-s * dt, Math.min(s * dt, v));
    g.yaw = (g.yaw || 0) + limit(turn, 6.5);
    g.pitch = (g.pitch || 0) + limit(rise, 4);
    if (Math.abs(turn) > 6.5 * dt || Math.abs(rise) > 4 * dt) return null;
    const reach = length * Math.cos(pitch);
    return [mid + reach * Math.cos(yaw), lift + height + length * Math.sin(pitch), reach * Math.sin(yaw)];
  }

  // mini/assault.js
  var aspect = 17 / 15;
  var gap = (a, b) => Math.hypot(a.x - b.x, (a.y - b.y) * aspect);
  var clearance = (k) => padRadius + (vehicle(k) ? 19 : 7);
  function prepareTargets(guns, r) {
    var _a, _b, _c;
    const targets = guns.filter((g) => g.army == null);
    for (const g of targets) {
      g.max = facilityMax(g.site == null ? "\u4E3B\u57FA\u5730" : g.item.name, (_a = r.land[g.site]) == null ? void 0 : _a.level);
      g.hp = g.site == null ? r.hp : (_c = (_b = r.land[g.site]) == null ? void 0 : _b.hp) != null ? _c : g.max;
    }
    return targets;
  }
  function choose(e, targets) {
    let best = Infinity, pick;
    const radius = clearance(e.k);
    for (const t of targets) {
      if (t.hp <= 0) continue;
      const dx = t.x - e.x, dy = (t.y - e.y) * aspect, d = Math.hypot(dx, dy);
      const priority = air(e.k) && t.item.target === "\u7A7A\u4E2D" ? 48 : (e.k === 9 || vehicle(e.k)) && t.item.group === 1 ? 35 : e.k === 11 && t.item.name === "\u77FF\u573A" ? 32 : t.item.name === "\u7EF4\u4FEE\u7AD9" ? 18 : 0;
      const score = d - priority - 25 * (1 - t.hp / t.max) - (e.target === t ? 14 : 0);
      if (score >= best) continue;
      let blocked = false;
      for (const other of targets) {
        if (other === t || other.hp <= 0) continue;
        const ox = other.x - e.x, oy = (other.y - e.y) * aspect;
        const along = (ox * dx + oy * dy) / d;
        if (along > 0 && along < d && Math.abs(ox * dy - oy * dx) < radius * d && ox * ox + oy * oy < d * d) {
          blocked = true;
          break;
        }
      }
      if (!blocked) {
        best = score;
        pick = t;
      }
    }
    return pick;
  }
  function assault(e, b, dt, slow) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m;
    const { targets, enemies, r, time } = b;
    e.cd = ((_a = e.cd) != null ? _a : 0.25) - dt;
    if (!e.target || e.target.hp <= 0 || time >= e.review) {
      e.target = choose(e, targets);
      e.review = time + 0.45 + e.phase % 1 * 0.18;
    }
    const t = e.target;
    if (!t) return;
    const dx = t.x - e.x, dy = (t.y - e.y) * aspect, d = Math.hypot(dx, dy);
    const radius = clearance(e.k), [, , , damage, reach, period] = unitStats(e.k);
    const range = Math.max(radius + 6, Math.min(107, reach * 0.17 + 14));
    let heading = Math.atan2(dy, dx);
    e.moving = d > range + 0.01;
    if (e.moving) {
      let side = 0;
      for (const q of enemies) {
        if (q === e || q.hp <= 0) continue;
        const x = q.x - e.x, y = (q.y - e.y) * aspect, space = vehicle(e.k) || vehicle(q.k) ? 25 : 14;
        if (x * x + y * y >= space * space || x * dx + y * dy <= 0) continue;
        side += x * dy - y * dx >= 0 ? 0.52 : -0.52;
      }
      const step2 = Math.min(d - range, dt * slow * Math.min(39, 12 + unitSpeed(e.k) * 0.12));
      const turn = Math.max(-0.65, Math.min(0.65, side));
      for (const offset of [turn, 0]) {
        const x = e.x + step2 * Math.cos(heading + offset), y = e.y + step2 * Math.sin(heading + offset) / aspect;
        if (targets.some((g) => g.hp > 0 && gap({ x, y }, g) < radius)) continue;
        e.x = x;
        e.y = y;
        heading += offset;
        break;
      }
      e.d = Math.hypot(e.x, e.y);
      e.phase += step2 * 0.45;
    } else {
      let turn = 0;
      for (const q of enemies) {
        if (q === e || q.hp <= 0) continue;
        const x = q.x - e.x, y = (q.y - e.y) * aspect, space = vehicle(e.k) || vehicle(q.k) ? 27 : 17;
        const dist = Math.hypot(x, y);
        if (dist >= space) continue;
        turn += (x * dy - y * dx >= 0 ? -1 : 1) * (space - dist);
      }
      if (Math.abs(turn) > 0.2) {
        const a = heading + Math.max(-12, Math.min(12, turn * 2)) * dt / d;
        const x = t.x - d * Math.cos(a), y = t.y - d * Math.sin(a) / aspect;
        if (!targets.some((g) => g.hp > 0 && gap({ x, y }, g) < radius)) {
          e.x = x;
          e.y = y;
          heading = a;
          e.d = Math.hypot(x, y);
        }
      }
    }
    if (!e.moving && e.cd <= 0) {
      e.cd = period * (1 + (((_b = b.support) == null ? void 0 : _b.delay) || 0) / 100);
      e.fired = (_c = b.visualTime) != null ? _c : time;
      b.fire(e, t, e.k === 9 || e.k === 12);
      if (r.directive === "smoke" && b.smokeUntil == null) b.smokeUntil = time + 15;
      const factor = time < b.smokeUntil ? 0.5 : r.directive === "armor" ? 0.8 : 1;
      const hit = Math.round(damage * factor * (1 - (((_d = b.network) == null ? void 0 : _d.fx.shield) || 0) / 100) * (1 - (((_e = b.support) == null ? void 0 : _e.cover) || 0) / 100));
      t.hp = Math.max(0, t.hp - guardHit(b, t, hit));
      if (t.site == null) {
        if (!t.hp) (_f = b.play) == null ? void 0 : _f.call(b, core_default.sounds.destroy);
        else if (r.hp > t.max * 0.25 && t.hp <= t.max * 0.25) (_g = b.play) == null ? void 0 : _g.call(b, "alert");
        r.hp = t.hp;
      } else if (!t.hp) {
        r.land[t.site] = { name: "", level: 1 };
        (_k = b.play) == null ? void 0 : _k.call(b, (_j = (_i = (_h = t.item) == null ? void 0 : _h.facility) == null ? void 0 : _i.sounds.destroy) != null ? _j : "collapse");
        b.ruins.push({ x: t.x, y: t.y, at: (_l = b.visualTime) != null ? _l : time });
      }
    }
    const old = (_m = e.yaw) != null ? _m : heading;
    const delta = Math.atan2(Math.sin(heading - old), Math.cos(heading - old));
    e.yaw = old + Math.max(-dt * 8, Math.min(dt * 8, delta));
  }

  // battle/season.json
  var season_default = {
    season: "\u66AE\u8C37\u6218\u5F79",
    seed: 2134,
    chapters: 24,
    waveCounts: [2, 2, 3, 3, 4],
    regions: ["\u66AE\u8C37\u524D\u7EBF", "\u8D64\u6C99\u76C6\u5730", "\u971C\u96EA\u9AD8\u539F", "\u7FE1\u7FE0\u6E7F\u5730", "\u7194\u5CA9\u88C2\u8C37", "\u6781\u591C\u96EA\u539F", "\u7425\u73C0\u4E18\u9675", "\u7D2B\u6676\u8352\u539F"],
    campaigns: ["\u5B88\u671B", "\u53CD\u51FB", "\u51B3\u6218"],
    overrides: {}
  };

  // battle/campaign.js
  var themes = [
    [15978399, 16770236, 12037040, 0, 0, 0, 4413498],
    [16766883, 16765589, 13076312, 31, 9, -14, 9728322],
    [14479103, 15333887, 12180214, 34, 64, 120, 8955831],
    [11460552, 13238248, 5805191, -55, -6, 12, 1730383],
    [16029552, 16752227, 11031107, -48, -70, -50, 5781559],
    [8887244, 10927103, 7439275, -43, 1, 95, 4675963],
    [16768662, 16769689, 13342832, 16, 9, -30, 11829552],
    [14401791, 15715839, 10848954, -15, -21, 67, 7624839]
  ];
  function chapter(id) {
    var _a, _b, _c, _d, _e, _f, _g;
    const override = (_a = season_default.overrides[id + 1]) != null ? _a : {};
    const theme = (_b = override.theme) != null ? _b : id % themes.length;
    const seed = (_c = override.seed) != null ? _c : season_default.seed + id * 7919;
    let state = seed;
    const rand = () => (state = state * 16807 % 2147483647) / 2147483647;
    const pick = (list) => list[Math.floor(rand() * list.length)];
    const attack = [], stages = [];
    const counts = (_d = override.waveCounts) != null ? _d : season_default.waveCounts;
    for (const [i, count] of counts.entries()) {
      const start = attack.length;
      for (let j = 0; j < count; j++) {
        const last = j === count - 1 && i === counts.length - 1;
        const difficulty = (i + j / count) / counts.length;
        const tier = last ? 7 : Math.min(6, Math.floor(difficulty * 7 + id * 0.04));
        const [axes, base] = waves[tier], shift = Math.floor(rand() * 8);
        const army = [...base];
        const extras = Math.min(9, Math.floor(id * 0.36 + rand() * 2));
        for (let n = 0; n < extras; n++) army.push(pick(base));
        if (id && i > 0) {
          const specialty = [10, 11, 12, 8, 9, 13, 14, 16][theme];
          army.push(specialty);
        }
        attack.push([axes.map((a) => (a + shift) % 8), army]);
      }
      stages.push({ start, end: attack.length, count });
    }
    return {
      id,
      seed,
      theme,
      palette: themes[theme],
      name: (_e = override.name) != null ? _e : season_default.regions[theme] + " \xB7 " + season_default.campaigns[Math.floor(id / 8) % season_default.campaigns.length],
      attack,
      stages,
      cash: (_f = override.cash) != null ? _f : 960 + Math.min(id, 12) * 30,
      health: (_g = override.health) != null ? _g : 1 + id * 0.044
    };
  }

  // mini/campaign.js
  function enter(p, zone) {
    if (!Number.isInteger(zone) || zone < 0 || zone >= zones.length || !p.sandbox && zone > p.cleared || p.run) return;
    p.run = { zone, stage: 0, hp: core_default.hp, cash: chapter(zone).cash, land: tiles.map(() => null), army: [], levels: { ...p.levels }, cleared: p.cleared };
    p.run.buildingPack = catalog.pack;
    if (p.sandbox) p.run.sandbox = true;
  }
  var visible = (r, i) => r.land[i] || tiles[i].price === 40 || tiles[i].near.some((n) => r.land[n]);
  function acquire(r, i) {
    if (r.inBattle || !tiles[i] || r.land[i] || !visible(r, i) || balance(r) < tiles[i].price) return false;
    spend(r, tiles[i].price);
    r.land[i] = { name: "", level: 1 };
    arrange(r);
    return true;
  }
  var has = (r, name) => r.land.some((s) => (s == null ? void 0 : s.name) === name);
  var quantities = [1, 3, 5, 10];
  var price = (r, item, count = 1) => count * unitPrice(item, item.group < 2 ? {} : layout(r).fx);
  function need(r, item, i, count = 1) {
    if (!item || byName[item.name] !== item) return "\u56FE\u9274\u5DF2\u5237\u65B0";
    if (!quantities.includes(count) || item.group < 2 && count !== 1) return "\u6570\u91CF\u65E0\u6548";
    if (r.inBattle && item.group < 2) return "\u6218\u6597\u4E2D\u7981\u6B62\u5EFA\u9020";
    if (!rank(r, item.name)) return "\u4E0B\u6B21\u8FDB\u5165\u6218\u533A\u751F\u6548";
    if (!r.sandbox && item.source && !layout(r).active.has("lab")) return "\u9700\u8FD0\u884C\u4E2D\u7684\u5B9E\u9A8C\u5BA4";
    if (!r.sandbox && item.factory && !has(r, item.factory)) return "\u9700\u5EFA" + item.factory;
    if (!r.sandbox && item.factory === "\u8BAD\u7EC3\u4E2D\u5FC3" && !r.land.some((s, j) => (s == null ? void 0 : s.name) === "\u8BAD\u7EC3\u4E2D\u5FC3" && tiles[j].near.some((n) => {
      var _a;
      return ((_a = r.land[n]) == null ? void 0 : _a.name) === "\u5175\u5DE5\u5382";
    }))) return "\u8BAD\u7EC3\u4E2D\u5FC3\u9700\u7D27\u90BB\u5175\u5DE5\u5382";
    if (item.group < 2 && (!r.land[i] || r.land[i].name)) return "\u8BF7\u9009\u62E9\u7A7A\u5730";
    if (item.group >= 2 && population(r) + count * (item.population || 1) + (r.directive === "jeep" && !r.inBattle ? 1 : 0) > 24) return "\u9A7B\u519B\u7A7A\u4F4D\u4E0D\u8DB3";
    if (!r.sandbox && item.group < 2) {
      const why = placement(r, item, i);
      if (why) return why;
    }
    if (balance(r) < price(r, item, count)) return "\u91D1\u5E01\u4E0D\u8DB3";
    return "";
  }
  function addBatch(r, item, count) {
    var _a;
    const first = r.army.length;
    const base = first * 2.39996323 + 0.31;
    for (let j = 0; j < count; j++) {
      r.army.push(item.name);
      if (count > 1) {
        (_a = r.bearings) != null ? _a : r.bearings = {};
        r.bearings[first + j] = base + j * 2 * Math.PI / count;
      }
    }
    arrange(r);
    if (!air(item.icon - 5)) dispatch(r, first);
  }
  function deploy(r, item, i, count = 1) {
    if (r.inBattle || !item.cost || need(r, item, i, count)) return false;
    spend(r, price(r, item, count));
    if (item.group < 2) {
      r.land[i].name = item.name;
      r.land[i].paid = r.sandbox ? 0 : item.cost;
      if (item.id) r.land[i].id = item.id;
      r.history = [];
      const first = r.army.length;
      if (item.name === "\u5175\u5DE5\u5382") initialSquad(r);
      arrange(r);
      if (first < r.army.length) dispatch(r, first, 0.55);
    } else addBatch(r, item, count);
    refreshOrders(r);
    return true;
  }
  function minePrice(r, i) {
    var _a;
    const site = r.land[i], mine = catalog.ids.get("mine");
    if ((site == null ? void 0 : site.name) !== mine.name) return Infinity;
    return Math.max(0, ((_a = mine.upgradeCosts[site.level - 1]) != null ? _a : Infinity) - (r.discount || 0));
  }
  function upgradePrice(r, i) {
    const s = r.land[i], d = catalog.names.get(s == null ? void 0 : s.name);
    if (!(d == null ? void 0 : d.upgradeCosts) || !Number.isInteger(s.level) || s.level < 1 || s.level >= 5) return Infinity;
    return d.id === "mine" ? minePrice(r, i) : d.upgradeCosts[s.level - 1];
  }
  function improve(r, i) {
    var _a, _b;
    const s = r.land[i], fee = upgradePrice(r, i);
    if (r.inBattle || !Number.isFinite(fee) || balance(r) < fee) return false;
    const d = catalog.names.get(s.name);
    if (d.upgradeHp && s.hp != null) s.hp += d.upgradeHp[s.level - 1] - ((_a = d.upgradeHp[s.level - 2]) != null ? _a : d.hp);
    spend(r, fee);
    s.paid = ((_b = s.paid) != null ? _b : 0) + (r.sandbox ? 0 : fee);
    s.level++;
    if (d.id === "mine") r.discount = 0;
    refreshOrders(r);
    return true;
  }
  var income = (r) => r.land.reduce((v, s) => v + production(s), core_default.income);
  function settle(p, b) {
    var _a, _b, _c;
    if (!b.won || b.lost || b.r.hp <= 0 || b.paid || !p.run || p.run.zone !== b.r.zone || p.run.stage !== b.r.stage) return;
    b.paid = true;
    delete b.r.inBattle;
    const r = b.r, key = r.zone + "-" + r.stage, stars = 1 + Number(r.hp >= core_default.hp * 0.7) + Number(r.hp >= core_default.hp * 0.9375);
    if (!p.stars[key]) p.points += 40;
    const best = p.stars[key] || 0;
    if (Number.isFinite(b.time) && stars >= best) {
      (_a = p.times) != null ? _a : p.times = {};
      p.times[key] = stars > best ? b.time : Math.min((_b = p.times[key]) != null ? _b : Infinity, b.time);
    }
    p.stars[key] = Math.max(best, stars);
    if (++r.stage === 5) {
      if (r.zone === p.cleared) {
        p.points += 120;
        p.cleared++;
      }
      p.run = null;
    } else {
      for (const g of b.targets || []) if (g.site != null && g.hp > 0) r.land[g.site].hp = g.hp;
      if (b.trial != null) {
        r.army.splice(b.trial, 1);
        for (const key2 of ["flights", "bearings"]) if (r[key2]) {
          for (let i = b.trial; i < r.army.length; i++) {
            if (r[key2][i + 1] != null) r[key2][i] = r[key2][i + 1];
            else delete r[key2][i];
          }
          delete r[key2][r.army.length];
        }
        for (const [slot, f] of Object.entries(r.flights || {})) f.slot = Number(slot);
        arrange(r);
      }
      (_c = departures(r)) == null ? void 0 : _c.clear();
      delete r.emergencyPower;
      prepareStage(r);
      r.cash += 120 + (b.salvage || 0);
      r.hp = Math.min(core_default.hp, r.hp + core_default.recovery);
      p.run = r;
    }
  }
  var forecasts = /* @__PURE__ */ new Map();
  function forecast(r) {
    if (!forecasts.has(r.zone)) {
      const data = chapter(r.zone);
      forecasts.set(r.zone, data.stages.map((s) => ({
        count: s.count,
        axes: data.attack[s.start][0].map((a) => directions[a]).join("\u3001")
      })));
    }
    return forecasts.get(r.zone)[r.stage];
  }
  var waveCount = (r) => forecast(r).count;
  var squadSize = barracks_default.initialSquad;
  function initialSquad(r) {
    if (!r || r.inBattle || r.stage !== 0 || r.squadIssued || !has(r, "\u5175\u5DE5\u5382")) return false;
    r.squadIssued = true;
    r.squadStart = r.army.length;
    const available = (r.directive === "jeep" ? 23 : 24) - population(r);
    for (let i = 0; i < Math.min(squadSize, available); i++) r.army.push("\u6B65\u67AA\u5175");
    return true;
  }
  function arrange(r) {
    var _a, _b, _c, _d, _e;
    const positions = [];
    const clearance2 = (deckHeight(0, r.land.filter((s) => s == null ? void 0 : s.name).length) + 265) / 0.85;
    let delay = 0;
    const pads = r.land.flatMap((tile, i) => tile ? [tiles[i]] : []);
    for (let i = 0; i < r.army.length; i++) {
      const item = byName[r.army[i]], k = item.icon - 5;
      if (air(k)) {
        (_a = r.flights) != null ? _a : r.flights = {};
        if (r.flights[i]) {
          r.flights[i].kind = k;
          delay = Math.max(delay, 0.32 - r.flights[i].age);
        } else {
          const index = r.land.findIndex((t) => (t == null ? void 0 : t.name) === item.factory);
          const f = launch((_b = tiles[index]) != null ? _b : { x: 0, y: 0 }, launchHeight(r, index, k), i, delay, (_c = r.bearings) == null ? void 0 : _c[i]);
          f.pad = index;
          f.kind = k;
          r.flights[i] = f;
          delay += 0.32;
        }
        const flight = r.flights[i];
        flight.clearance = clearance2;
        if (flight.age <= 0) flight.alt = flight.height = launchHeight(r, flight.pad, k);
        positions.push(null);
        continue;
      }
      const order = r.squadStart == null ? -1 : i - r.squadStart;
      const starter = order >= 0 && order < squadSize;
      const slot = starter ? order : i - (order >= squadSize ? squadSize : 0);
      const a = starter ? slot * Math.PI * 2 / squadSize : (_e = (_d = r.bearings) == null ? void 0 : _d[i]) != null ? _e : slot * 2.39996323 + 0.31;
      const size = vehicle(k) ? 16 : 8;
      let radius = starter ? padRadius * 3.2 : 110;
      const dx = Math.cos(a), dz = Math.sin(a);
      while (true) {
        const x = radius * dx, z = radius * dz;
        if (!pads.some((t) => (x - t.x) ** 2 + (z - t.y * 17 / 15) ** 2 < (padRadius + size) ** 2) && !positions.some((t) => t && (x - t.x) ** 2 + (z - t.y * 17 / 15) ** 2 < (size + t.size) ** 2)) {
          positions.push({ x, y: z * 15 / 17, size });
          break;
        }
        radius += 5;
      }
    }
    r.formation = positions;
    replan(r);
  }
  function post(r, i) {
    var _a, _b, _c, _d;
    if (!((_a = r.formation) == null ? void 0 : _a[i]) && !((_b = r.flights) == null ? void 0 : _b[i])) arrange(r);
    return (_d = (_c = r.flights) == null ? void 0 : _c[i]) != null ? _d : r.formation[i];
  }
  function credit(owner, dt, rate) {
    const seconds = (owner.credit || 0) + dt;
    const whole = Math.floor(seconds + 1e-8);
    owner.credit = Math.max(0, seconds - whole);
    return whole * rate;
  }
  function battle(run, play = null) {
    var _a, _b;
    if (!run || run.inBattle || ((_a = run.options) == null ? void 0 : _a.length)) return null;
    const r = JSON.parse(JSON.stringify(run)), data = chapter(r.zone);
    initialSquad(r);
    arrange(r);
    handoff(run, r);
    r.inBattle = true;
    r.history = [];
    const { start, end } = data.stages[r.stage];
    const weapon = r.tier ? coreWeapon(r.tier) : { ...byName["\u4E3B\u57FA\u5730"], period: core_default.period };
    if (r.directive === "salvo") weapon.period = (weapon.period || 0.25) / 1.25;
    const guns = [{ tier: (_b = r.tier) != null ? _b : 0, item: weapon, x: 0, y: 0, cd: 0 }];
    const trial = r.directive === "jeep" && population(r) < 24 ? r.army.length : null;
    if (trial != null) addBatch(r, byName["\u6B66\u88C5\u5409\u666E"], 1);
    r.land.forEach((s, i) => {
      if (s == null ? void 0 : s.name) guns.push({ item: byName[s.name], ...tiles[i], site: i, cd: 0 });
    });
    const targets = prepareTargets(guns, r);
    const units = [], aircraft = [];
    function arm(item, army) {
      var _a2, _b2, _c;
      const { x, y, size } = post(r, army);
      const unit = { item, army, x, y, size, cd: 0, deploying: (_b2 = (_a2 = departures(r)) == null ? void 0 : _a2.has(army)) != null ? _b2 : false };
      if ((_c = r.flights) == null ? void 0 : _c[army]) {
        unit.flight = r.flights[army];
        aircraft.push(unit);
      }
      units.push(unit);
      guns.push(unit);
    }
    r.army.forEach((name, i) => arm(byName[name], i));
    let wave = start, spawn = 0, delay = 0, elapsed = 0;
    const projectiles = new NodePool();
    const enemies = [], shots = projectiles.active, fallen = [];
    function fire(gun, target, blast, origin2) {
      var _a2;
      play == null ? void 0 : play(weaponCue(gun));
      const shot = projectiles.take();
      const hostile = gun.k != null;
      shot.enemy = hostile ? gun : null;
      shot.building = hostile ? target : null;
      shot.gun = hostile ? null : gun;
      shot.origin = origin2;
      shot.alt = (_a2 = gun.flight) == null ? void 0 : _a2.alt;
      shot.k = target.k;
      shot.x = gun.x;
      shot.y = gun.y;
      shot.u = target.x;
      shot.v = target.y;
      shot.life = 0.14;
      shot.blast = blast;
    }
    function reinforce(item, count = 1) {
      if (b.finishing || b.won || b.lost || item.group < 2 || need(r, item, null, count)) return false;
      spend(r, price(r, item, count));
      const first = r.army.length;
      addBatch(r, item, count);
      for (let i = first; i < r.army.length; i++) arm(item, i);
      refreshGrid(b);
      return true;
    }
    function trainClass(item) {
      if (b.finishing || b.won || b.lost || !train(r, item)) return false;
      refreshGrid(b);
      return true;
    }
    const b = { support: supportState(), trainClass, play, time: 0, waveTime: 0, visualTime: 0, intermission: 0, ready, trial, fire, reinforce, r, guns, units, enemies, shots, fallen, targets, ruins: [], count: end - start, wave: 1, step: step2 };
    refreshGrid(b);
    function ready() {
      if (!b.intermission || b.lost || b.won) return false;
      b.intermission = 0;
      play == null ? void 0 : play("wave");
      b.nextAxes = null;
      return true;
    }
    function moveAircraft(dt) {
      var _a2;
      if (!aircraft.length) return;
      for (const e of enemies) e.assigned = 0;
      for (const u of aircraft) {
        u.target = u.flight.age < 0 || u.flight.age < u.manualUntil ? null : ((_a2 = u.focus) == null ? void 0 : _a2.hp) > 0 ? u.focus : intercept(u.flight, enemies);
        const f = patrol(u.flight, u.item.icon - 5, dt, u.target, aircraft);
        u.x = f.x;
        u.y = f.y;
      }
    }
    function step2(dt) {
      var _a2, _b2, _c, _d;
      if (b.won || b.lost) return;
      for (let i = fallen.length - 1; i >= 0; i--) if ((fallen[i].age += dt) >= removalAge) fallen.splice(i, 1);
      for (let i = shots.length - 1; i >= 0; i--) if ((shots[i].life -= dt) <= 0) {
        if (shots[i].blast) play == null ? void 0 : play("blast");
        projectiles.release(i);
      }
      b.visualTime += dt;
      travel(r, dt, units);
      if (b.finishing || b.intermission) {
        for (const u of units) {
          if (u.focus) {
            u.focus = null;
            u.route = null;
          }
          if (!u.flight && !b.finishing) advance(u, dt);
        }
        moveAircraft(dt);
        if (b.intermission) {
          b.intermission = Math.max(0, b.intermission - dt);
          if (b.intermission < 1e-8) {
            play == null ? void 0 : play("wave");
            b.intermission = 0;
            b.nextAxes = null;
          }
          return;
        }
        if (!fallen.length) b.won = true;
        return;
      }
      const [axes, list] = data.attack[wave];
      const before = Math.floor(elapsed);
      elapsed += dt;
      b.time = elapsed;
      const tick = Math.floor(elapsed) > before;
      tickFacilities(b, tick);
      supportTick(b, tick);
      const fx = b.network.fx, team = b.support;
      let repair = fx.heal || 0, slow = 1, boost = 1, radar = 1 + ((fx.range || 0) + team.sight - team.fog) / 100;
      for (const g of guns) {
        if (g.deploying || g.sleeping || g.hp === 0 || ((_a2 = g.flight) == null ? void 0 : _a2.age) < 1) continue;
        const stats = growth[(_b2 = g.level) != null ? _b2 : 1];
        if (g.item.rescue) repair += Math.round(g.item.rescue * g.strength);
        if (g.item.heal) repair += stats.heal;
        if (g.item.boost) boost = Math.max(boost, 1 + stats.boost / 100);
        if (g.item.slow) slow = Math.min(slow, 1 - stats.slow / 100);
      }
      const paidTime = Math.min(dt, Math.max(0, 90 - b.waveTime));
      b.waveTime += dt;
      if (paidTime > 0) {
        r.cash += credit(r, paidTime, core_default.income);
        for (const g of targets) if (g.hp > 0 && !g.sleeping && ((_c = g.item.facility) == null ? void 0 : _c.effects.income)) {
          const mine = r.land[g.site];
          r.cash += credit(mine, paidTime, production(mine));
        }
      }
      if (tick) {
        targets[0].hp = r.hp = Math.min(core_default.hp, r.hp + repair);
      }
      delay -= dt;
      if (spawn < list.length && delay <= 0) {
        const k = list[spawn], a = (axes[spawn % axes.length] + (spawn % 3 - 1) * 0.25) * Math.PI / 4;
        const hp = unitStats(k)[2] * data.health;
        enemies.push({ phase: spawn * 1.8, k, hp, max: hp, a, d: 201, x: 201 * Math.cos(a), y: 201 * Math.sin(a) * 15 / 17 });
        delay = 0.58;
        spawn++;
      }
      pursue(b, radar);
      for (const u of units) if (!u.flight) advance(u, dt);
      moveAircraft(dt);
      for (const g of guns) {
        const w = g.item;
        if (!w.damage || w.stationary && g.moving || g.deploying || g.sleeping || g.hp === 0 || ((_d = g.flight) == null ? void 0 : _d.age) < 1) continue;
        g.cd -= dt;
        const core = g === guns[0];
        if (!core && g.cd > 0) continue;
        let target, best = Infinity;
        const reach = reachOf(w) * radar * g.reach * (w.blast ? 1 + team.observer / 100 : 1);
        for (const e of enemies) {
          if (e.hp <= 0 || !canAttack(w, e)) continue;
          const dist = (g.x - e.x) ** 2 + (g.y - e.y) ** 2;
          if (w.minRange && dist < w.minRange ** 2) continue;
          const score = e === (g.focus || g.target) ? -Infinity : e.d - (w.armor && vehicle(e.k) || w.antiPersonnel && !vehicle(e.k) ? 200 : 0);
          if (score < best && dist < reach * reach) {
            target = e;
            best = score;
          }
        }
        if (!target) continue;
        const origin2 = core ? trackCore(g, target, deckHeight(0, targets.length - 1 - b.ruins.length), dt) : null;
        if (g.cd > 0 || core && !origin2) continue;
        const speed = w.group === 2 ? team.reload : w.group < 2 || core ? team.towerSpeed : g.flight ? 0 : team.convoy;
        g.cd = (w.period || Math.max(0.25, w.damage / 75)) / (g.rate * (1 + speed / 100));
        if (!core && !g.flight) {
          g.aim = Math.atan2((target.y - g.y) / 0.15, (target.x - g.x) / 0.17);
          if (!g.moving) g.yaw = g.aim;
        }
        g.fired = b.visualTime;
        fire(g, target, w.blast, origin2);
        const damage = w.damage * boost * g.strength;
        target.hp -= damage * damageBonus(fx, target.k);
        if (w.blast) {
          for (const e of enemies) if (e !== target && canAttack(w, e) && Math.hypot(e.x - target.x, e.y - target.y) < (w.splash ? w.splash * 0.17 : 35)) e.hp -= damage * 0.6 * damageBonus(fx, e.k);
        }
      }
      for (let i = enemies.length - 1; i >= 0; i--) {
        const e = enemies[i];
        if (e.hp <= 0) {
          if (fx.salvage) {
            b.scrap = (b.scrap || 0) + 7 * fx.salvage;
            b.salvage = Math.min(120, Math.floor(b.scrap / 100));
          }
          r.cash += 7;
          fallen.push({ ...e, age: 0 });
          enemies.splice(i, 1);
        } else assault(e, b, dt, air(e.k) ? slow * (1 - team.jamAir / 100) : slow * (1 - (fx.slowGround || 0) / 100));
      }
      if (b.gridRuins !== b.ruins.length) {
        replan(r);
        refreshGrid(b);
      }
      if (!r.hp) b.lost = true;
      else if (!enemies.length && spawn === list.length) {
        if (wave === end - 1) b.finishing = true;
        else {
          play == null ? void 0 : play("alert");
          wave++;
          b.wave++;
          spawn = 0;
          delay = 0;
          b.waveTime = 0;
          b.intermission = 12;
          b.nextAxes = data.attack[wave][0].map((a) => directions[a]).join("\u3001");
        }
      }
    }
    return b;
  }

  // mini/game.js
  var money = (r) => r.sandbox ? "\u221E" : r.cash;
  var gold2 = "#ffcb68";
  var mint2 = "#75ebd3";
  var white2 = "#f6f4e7";
  var muted2 = "#a4bac8";
  var ink = "#0c1b25";
  function boot(api, frame, createScene) {
    var _a, _b, _c, _d, _e;
    const canvas = api.createCanvas(), c = canvas.getContext("2d");
    const H = 420;
    let w, h, dx, dy, W, scale, rotated, density;
    function resize() {
      var _a2, _b2, _c2, _d2, _e2;
      const env = ((_a2 = api.getWindowInfo) == null ? void 0 : _a2.call(api)) || api.getSystemInfoSync();
      const rawW = env.windowWidth || env.screenWidth, rawH = env.windowHeight || env.screenHeight;
      rotated = rawH > rawW;
      w = rotated ? rawH : rawW;
      h = rotated ? rawW : rawH;
      const safe = env.safeArea || {};
      const left = rotated ? safe.top || 0 : safe.left || 0;
      const right = w - (rotated ? (_b2 = safe.bottom) != null ? _b2 : w : (_c2 = safe.right) != null ? _c2 : w);
      const top = rotated ? rawW - ((_d2 = safe.right) != null ? _d2 : rawW) : safe.top || 0;
      const bottom = rotated ? safe.left || 0 : h - ((_e2 = safe.bottom) != null ? _e2 : h);
      const ratio = canvasRatio(rawW, rawH, env.pixelRatio);
      canvas.width = Math.round(rawW * ratio);
      canvas.height = Math.round(rawH * ratio);
      scale = Math.min((w - left - right) / 760, (h - top - bottom) / H);
      density = ratio * scale;
      W = Math.min(1060, (w - left - right) / scale);
      dx = left + (w - left - right - W * scale) / 2;
      dy = top + (h - top - bottom - H * scale) / 2;
      c.imageSmoothingQuality = "high";
      c.scale(ratio, ratio);
      if (rotated) {
        c.translate(rawW, 0);
        c.rotate(Math.PI / 2);
      }
      c.translate(dx, dy);
      c.scale(scale, scale);
    }
    resize();
    const p = loadProfile(api, fresh);
    const audio = createMixer(api, p.sound !== false);
    function switchSound() {
      p.sound = audio.toggle();
      save();
      invalidate();
    }
    useBuildingPack(api, p.run);
    (_a = p.batch) != null ? _a : p.batch = {};
    for (const tab of [2, 3]) if (!quantities.includes(p.batch[tab])) p.batch[tab] = 1;
    let page = "home", group = 0, index = 0, detail = null, select = -1, fight = null, paused = false, hidden = false;
    let generation = 0, hits = [], message = "", dirty = true, running = false, last = 0, alertTime = 0;
    function save() {
      try {
        api.setStorageSync(saveKey, JSON.stringify(p));
      } catch (e) {
        toast("\u5B58\u6863\u5199\u5165\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7A7A\u95F4");
      }
    }
    if (p.run) {
      const issued = initialSquad(p.run);
      arrange(p.run);
      if (issued) save();
    }
    function load(src) {
      var _a2;
      const img = api.createImage();
      const result = { img, ready: false };
      img.onload = () => {
        result.ready = true;
        invalidate();
      };
      img.src = ((_a2 = api.assets) == null ? void 0 : _a2[src]) || src;
      return result;
    }
    const atlas = load("atlas.png"), buildings2 = load("facilities.png"), front = load("front.png");
    function text(value, x, y, size = 14, color = white2, align = "center", bold = false) {
      c.fillStyle = color;
      c.textAlign = align;
      c.textBaseline = "middle";
      c.font = (bold ? "bold " : "") + size + "px sans-serif";
      c.fillText(String(value), x, y);
    }
    function rect(x, y, w2, h2, color, r = 10) {
      c.fillStyle = color;
      if (!r) {
        c.fillRect(x, y, w2, h2);
        return;
      }
      c.beginPath();
      c.moveTo(x + r, y);
      c.arcTo(x + w2, y, x + w2, y + h2, r);
      c.arcTo(x + w2, y + h2, x, y + h2, r);
      c.arcTo(x, y + h2, x, y, r);
      c.arcTo(x, y, x + w2, y, r);
      c.fill();
    }
    function grad(y, h2, a, b) {
      const g = c.createLinearGradient(0, y, 0, y + h2);
      g.addColorStop(0, a);
      g.addColorStop(1, b);
      return g;
    }
    function sprite(i, x, y, width2) {
      if (i >= 30) {
        const k = i - 30;
        if (buildings2.ready) c.drawImage(buildings2.img, k % 8 * 240, Math.floor(k / 8) * 176, 240, 176, x - width2 / 2, y - width2 * 0.367, width2, width2 * 0.734);
        return;
      }
      if (atlas.ready) c.drawImage(atlas.img, i % 5 * 400, Math.floor(i / 5) * 296, 400, 296, x - width2 / 2, y - width2 * 0.37, width2, width2 * 0.74);
    }
    function hit(x, y, w2, h2, action) {
      hits.push({ x, y, w: w2, h: h2, action });
    }
    const accents = ["#6ce6dc", "#ffbd73", "#a3d890", "#94bbff"];
    function panel(x, y, w2, h2, accent, shade) {
      rect(x, y + 3, w2, h2, "#06131d", 11);
      rect(x, y, w2, h2, grad(y, h2, accent + "aa", "#385267"), 11);
      rect(x + 1, y + 1, w2 - 2, h2 - 2, grad(y, h2, shade, "#112633"), 10);
      rect(x + 13, y, 26, 3, accent, 1);
    }
    function lock(x, y) {
      c.lineWidth = 1.8;
      c.strokeStyle = "#b0c3cc";
      c.beginPath();
      c.arc(x, y, 4, Math.PI, Math.PI * 2);
      c.stroke();
      rect(x - 6, y, 12, 9, "#b0c3cc", 2);
      rect(x - 1, y + 3, 2, 4, ink, 1);
    }
    let press = null;
    function button(label, x, y, w2, h2, fn, primary = false, size = 15, tone = "steel") {
      if (page === "field") {
        const square = label.length === 1;
        const selected = drawer != null && tabs[drawer.tab] === label;
        const bh = square ? 31 : Math.min(h2 - 10, primary ? 37 : 34);
        const bw = square ? bh : Math.min(w2 - 10, fn ? 196 : 246);
        const id = label + "@" + x;
        drawArmorButton(c, {
          label,
          tone,
          x: Math.round(x + (w2 - bw - 2) / 2),
          y: Math.round(y + (h2 - bh - 5) / 2),
          w: bw,
          h: bh,
          pressed: (press == null ? void 0 : press.id) === id && press.inside,
          selected,
          disabled: !fn,
          icon: bw >= 120 && !square && !!fn ? tone : false,
          fontSize: square ? 18 : Math.min(size, 14)
        });
        hits.push({ x, y, w: w2, h: h2, id, disabled: !fn, action: fn });
        return;
      }
      const height = Math.min(h2 - 5, primary ? 38 : 34), top = y + (h2 - height) / 2;
      const width2 = Math.min(w2 - 4, label === "\uFF0B" || label === "\xD7" ? height : w2 - 4), left = x + (w2 - width2) / 2;
      rect(left, top + 1, width2, height, primary ? "#aa6f2a" : "#0a1520", 7);
      rect(left, top, width2, height, primary ? "#ffdb82" : fn ? "#416074" : "#263e4b", 7);
      rect(left + 1, top + 1, width2 - 2, height - 2, primary ? grad(top, height, "#ffda80", "#f5ad46") : grad(top, height, fn ? "#243e50" : "#192f3c", "#162935"), 6);
      text(label, x + w2 / 2, y + h2 / 2, Math.min(size, label.length === 1 ? 19 : primary ? 15 : 14), fn ? primary ? ink : white2 : muted2, "center", true);
      if (fn) hit(x, y, w2, h2, fn);
    }
    function go(to) {
      var _a2;
      resetSelection();
      ordersOpen = to === "field" && !!((_a2 = p.run) == null ? void 0 : _a2.options);
      drawer = null;
      focus = null;
      if (to === "home" || to === "zones") select = -1;
      page = to;
      detail = null;
      index = 0;
      message = "";
      invalidate();
    }
    function toast(s) {
      message = s;
      alertTime = Date.now() + 1800;
      invalidate();
    }
    function title(label, back = () => go("home")) {
      button("\u2039 \u8FD4\u56DE", 14, 9, 90, 44, back);
      text(label, 125, 31, 20, white2, "left", true);
      text(p.points + " \u7814\u7A76\u70B9", W - 180, 31, 16, mint2, "right");
    }
    function home() {
      var _a2, _b2, _c2;
      const right = W * 0.56, bw = W - right - 22;
      rect(-dx / scale, -dy / scale, w / scale, h / scale, grad(-20, 385, "#29465d", "#ed995d"), 0);
      c.beginPath();
      c.arc(right * 0.61, 185, 114, 0, Math.PI * 2);
      c.fillStyle = "#ffdfa0";
      c.fill();
      for (let j = 0; j < 2; j++) {
        c.beginPath();
        c.moveTo(-dx / scale, 320);
        for (let n = 0; n <= 15; n++) c.lineTo(n * right / 14, 215 + 32 * j + 40 * Math.sin(n * 2 + j));
        c.lineTo(right, 370);
        c.lineTo(-dx / scale, 370);
        c.fillStyle = j ? "#384050" : "#945e58";
        c.fill();
      }
      rect(-dx / scale, 322, w / scale, h / scale, grad(322, 90, "#414048", ink), 0);
      const art = Math.min(right * 1.06, 545);
      if (front.ready) c.drawImage(front.img, (right - art) / 2, 351 - art * 0.563, art, art * 2 / 3);
      const shade = c.createLinearGradient(right - 70, 0, right + 8, 0);
      shade.addColorStop(0, "rgba(12,27,37,0)");
      shade.addColorStop(1, ink);
      rect(right - 70, -dy / scale, w / scale, h / scale, shade, 0);
      text("\u66AE\u8C37\u524D\u7EBF", 28, 48, 42, white2, "left", true);
      text("D U S K   V A L L E Y    /    T D", 30, 85, 12, gold2, "left", true);
      text("\u2605  " + Object.values(p.stars).reduce((n, v) => n + v, 0) + " / 180", 30, 390, 16, gold2, "left", true);
      text("\u7814\u7A76\u70B9   " + p.points, 160, 390, 16, mint2, "left", true);
      if (p.sandbox) text("\u6D4B\u8BD5\u6A21\u5F0F  \xB7  \u65E0\u9650\u91D1\u5E01", right - 10, 390, 14, gold2, "right", true);
      const z = (_b2 = (_a2 = p.run) == null ? void 0 : _a2.zone) != null ? _b2 : Math.min(p.cleared, 11);
      const total = items.filter((t) => rank(p, t.name)).length;
      const records = Object.keys(p.stars).length;
      text("\u6307\u6325\u4E2D\u5FC3", right, 32, 20, white2, "left", true);
      button(audio.enabled ? "\u97F3\u6548 \u5F00" : "\u97F3\u6548 \u5173", W - 126, 5, 104, 44, switchSound, false, 14);
      rect(right, 52, bw, 1, "#395361", 0);
      const blocks = [
        ["\u5173\u5361", zones[z] + "  \xB7  \u7B2C " + ((((_c2 = p.run) == null ? void 0 : _c2.stage) || 0) + 1) + " \u5173", gold2, "#78502e", 17, () => go("zones")],
        ["\u57FA\u5730", "\u56FE\u7EB8\u5165\u5E93   " + total + " / " + items.length, mint2, "#235c62", 0, () => {
          group = 0;
          go("library");
        }],
        ["\u6392\u884C\u699C", "\u672C\u673A\u901A\u5173   " + records + " / 60", "#97beff", "#374f77", null, () => go("rank")]
      ];
      blocks.forEach(([label, desc, col, tone, icon2, open], i) => {
        const y = [66, 195, 304][i], height = i === 0 ? 117 : 98;
        panel(right, y, bw, height, col, tone);
        const x = right + 21;
        text(label, x, y + 30, 23, white2, "left", true);
        text(desc, x, y + 59, 14, col, "left");
        if (icon2 != null) sprite(icon2, right + bw - 81, y + height * 0.52, 120);
        else trophy(right + bw - 78, y + 45);
        text("\u203A", right + bw - 22, y + height / 2, 30, col);
        if (!i) {
          hit(right, y, bw, 68, open);
          button(p.run ? "\u7EE7\u7EED\u6218\u5F79" : "\u8FDB\u5165\u6218\u533A", x, y + 70, 117, 40, () => {
            if (!p.run) {
              useBuildingPack(api);
              enter(p, z);
            }
            ;
            save();
            go("field");
          }, true, 16);
          hit(x + 117, y + 68, bw - 138, height - 68, open);
        } else {
          rect(x, y + 77, 104, 4, "#091a24", 2);
          const progress = i === 1 ? total / items.length : records / 60;
          if (progress) rect(x, y + 77, 104 * progress, 4, col, 2);
          hit(right, y, bw, height, open);
        }
      });
    }
    function trophy(x, y) {
      c.strokeStyle = "#dc943c";
      c.lineWidth = 5;
      for (const s of [-1, 1]) {
        c.beginPath();
        c.arc(x + s * 20, y - 7, 14, 0, Math.PI * 2);
        c.stroke();
      }
      rect(x - 4, y + 6, 8, 23, gold2, 3);
      rect(x - 18, y + 24, 36, 7, "#edab50", 3);
      c.beginPath();
      c.arc(x, y - 8, 23, 0, Math.PI);
      c.lineTo(x - 23, y - 22);
      c.lineTo(x + 23, y - 22);
      c.fillStyle = grad(y - 22, 38, "#ffed9d", "#e69034");
      c.fill();
      rect(x - 26, y - 25, 52, 5, "#fff0ab", 2);
      text("\u2605", x, y - 6, 22, "#9a5521");
    }
    function leaderboard() {
      title("\u6392\u884C\u699C  /  \u672C\u673A\u901A\u5173");
      const rows = Object.entries(p.stars).map(([id, stars]) => {
        var _a2;
        const [zone, stage] = id.split("-").map(Number);
        return { zone, stage, stars, seconds: (_a2 = p.times) == null ? void 0 : _a2[id] };
      }).sort((a, b) => {
        var _a2, _b2;
        return b.stars - a.stars || ((_a2 = a.seconds) != null ? _a2 : Infinity) - ((_b2 = b.seconds) != null ? _b2 : Infinity);
      });
      panel(16, 72, 220, 322, "#edbc6d", "#514839");
      trophy(126, 147);
      text("\u5DF2\u901A\u5173", 126, 215, 16, muted2);
      text(rows.length + " / 60", 126, 255, 32, white2, "center", true);
      text("\u661F\u7EA7\u4F18\u5148 \xB7 \u540C\u661F\u6309\u7528\u65F6", 126, 346, 14, gold2);
      const x = 256;
      ["\u540D\u6B21", "\u5173\u5361", "\u661F\u7EA7", "\u6700\u5FEB\u7528\u65F6"].forEach((n, i) => text(n, [x + 32, x + 114, W - 215, W - 84][i], 85, 14, muted2));
      if (!rows.length) text("\u901A\u5173\u540E\u5728\u8FD9\u91CC\u67E5\u770B\u6700\u4F73\u6210\u7EE9", x + (W - x) / 2, 216, 17, mint2);
      rows.slice(index * 5, index * 5 + 5).forEach((v, i) => {
        const y = 109 + 48 * i, n = index * 5 + i + 1;
        rect(x, y, W - x - 15, 43, "#19303f", 7);
        text(n, x + 32, y + 22, 17, n < 4 ? gold2 : white2);
        text(zones[v.zone] + " \xB7 " + (v.stage + 1), x + 114, y + 22, 15);
        text("\u2605".repeat(v.stars), W - 215, y + 22, 16, gold2);
        text(v.seconds == null ? "\u2014" : v.seconds.toFixed(1) + " \u79D2", W - 84, y + 22, 15, mint2);
      });
      if (rows.length > 5) {
        button("\u4E0A\u4E00\u9875", x, 356, 104, 46, index ? () => index-- : null);
        text(index + 1 + " / " + Math.ceil(rows.length / 5), (x + W) / 2, 379);
        button("\u4E0B\u4E00\u9875", W - 119, 356, 104, 46, (index + 1) * 5 < rows.length ? () => index++ : null);
      }
    }
    let focus = null;
    function zonesView() {
      var _a2, _b2;
      title("\u6218\u533A\u5730\u56FE");
      const zone = (_b2 = focus != null ? focus : (_a2 = p.run) == null ? void 0 : _a2.zone) != null ? _b2 : Math.min(p.cleared, zones.length - 1);
      function launch2(i, stage) {
        var _a3;
        if (((_a3 = p.run) == null ? void 0 : _a3.zone) !== i) {
          p.run = null;
          useBuildingPack(api);
          enter(p, i);
        }
        if (p.run.stage !== stage) {
          p.run.stage = stage;
          prepareStage(p.run, false);
        }
        if (initialSquad(p.run)) arrange(p.run);
        save();
        go("field");
      }
      zoneMap(c, W, p, zone, text, hit, (i, open) => {
        if (!open) return toast("\u8BF7\u5148\u901A\u5173\u4E0A\u4E00\u6218\u533A");
        focus = i;
      }, (i, j) => {
        if (!p.sandbox && p.run && p.run.zone !== i) {
          detail = i;
          return;
        }
        launch2(i, j);
      });
      if (detail !== null) {
        modal(410, 195);
        text("\u5207\u6362\u81F3" + zones[detail] + "\uFF1F", W / 2, 155, 20, gold2);
        text("\u5F53\u524D\u6218\u533A\u5E03\u9632\u5C06\u91CD\u7F6E\uFF0C\u7814\u7A76\u4E0E\u661F\u7EA7\u4FDD\u7559", W / 2, 196, 15);
        button("\u53D6\u6D88", W / 2 - 170, 235, 156, 49, () => detail = null);
        button("\u786E\u5B9A", W / 2 + 14, 235, 156, 49, () => launch2(detail, 0), true);
      }
    }
    function modal(width2, height) {
      hits = [];
      rect(-dx / scale, -dy / scale, w / scale, h / scale, "rgba(3,10,17,.79)", 0);
      rect((W - width2) / 2, (H - height) / 2, width2, height, "#1d3747", 16);
    }
    function badge(t, state, right, y) {
      var _a2;
      const level = t.group === 2 && (state.army || state.run) && rank(state, t.name) ? infantryLevel((_a2 = state.run) != null ? _a2 : state, t) : rank(state, t.name);
      if (!level) {
        lock(right - 16, y + 13);
        return;
      }
      const accent = accents[t.group];
      rect(right - 43, y + 5, 38, 17, "#0b2132", 5);
      text("Lv." + level, right - 24, y + 14, 11, accent, "center", true);
    }
    function list() {
      title("\u57FA\u5730\u6863\u6848");
      tabs.forEach((name, i) => button(name, 14, 68 + i * 75, 126, 65, () => {
        group = i;
        index = 0;
      }, i === group, 17));
      const pool = items.filter((t) => t.group === group);
      const col = (W - 162) / 5;
      pool.slice(index * 10, index * 10 + 10).forEach((t, i) => {
        const x = 155 + i % 5 * col, y = 68 + Math.floor(i / 5) * 150, locked = condition(p, t);
        const accent = locked ? "#758b98" : accents[group], mid2 = x + col / 2 - 4;
        panel(x, y, col - 8, 140, accent, locked ? "#253744" : ["#305767", "#604836", "#385847", "#344f73"][group]);
        for (let n = 1; n <= 4; n++) rect(x + 9, y + 16 * n, col - 26, 1, "#ffffff0a", 0);
        c.globalAlpha = locked ? 0.55 : 1;
        sprite(t.icon, mid2, y + 46, Math.min(119, col - 11));
        c.globalAlpha = 1;
        badge(t, p, x + col - 8, y);
        rect(x + 9, y + 85, col - 26, 1, accent + "55", 0);
        text(t.name, mid2, y + 102, 15, locked ? "#c0cfd6" : white2, "center", true);
        text(locked ? "\u672A\u89E3\u9501" : t.cost ? t.cost + " \u91D1" : "\u521D\u59CB\u8BBE\u65BD", mid2, y + 124, 13, locked ? muted2 : gold2);
        hit(x, y, col - 8, 140, () => {
          var _a2, _b2;
          audio.play((_b2 = (_a2 = t.facility) == null ? void 0 : _a2.sounds.select) != null ? _b2 : "select");
          detail = t;
        });
      });
      const pages = Math.ceil(pool.length / 10);
      text("\u70B9\u51FB\u67E5\u770B\u8BE6\u60C5", 78, 390, 14, muted2);
      if (pages > 1) {
        const mid2 = (W + 140) / 2;
        button("\u4E0A\u4E00\u9875", mid2 - 166, 367, 108, 45, index ? () => index-- : null);
        text(index + 1 + " / " + pages, mid2, 390);
        button("\u4E0B\u4E00\u9875", mid2 + 58, 367, 108, 45, index + 1 < pages ? () => index++ : null);
      }
      if (detail) archiveCard(detail);
    }
    function archiveCard(t) {
      const x = W / 2, locked = condition(p, t), next = upgrade(p, t.name), accent = accents[t.group];
      modal(680, 332);
      panel(x - 339, 45, 678, 329, accent, "#1f3e50");
      button("\xD7", x + 279, 56, 46, 42, () => detail = null);
      text(tabs[t.group] + "   /   " + (t.source ? "\u672A\u6765\u79D1\u6280" : "\u73B0\u4EE3\u88C5\u5907"), x - 313, 77, 15, accent, "left", true);
      panel(x - 315, 104, 260, 244, accent, ["#32636d", "#634a3b", "#355542", "#314d77"][t.group]);
      for (let n = 1; n < 10; n++) {
        rect(x - 309 + n * 24, 114, 1, 217, "#ffffff0b", 0);
        rect(x - 304, 110 + n * 23, 238, 1, "#ffffff0b", 0);
      }
      sprite(t.icon, x - 185, 211, 253);
      rect(x - 295, 307, 220, 29, "#0a1b28", 6);
      text(locked ? "\u5C1A\u672A\u89E3\u9501" : t.group === 2 && p.run ? "\u5F53\u524D\u6218\u533A    Lv." + infantryLevel(p.run, t) : "\u56FE\u7EB8\u7B49\u7EA7    Lv." + rank(p, t.name), x - 185, 322, 14, locked ? muted2 : accent);
      const left = x - 29;
      text(t.name, left, 87, 26, white2, "left", true);
      const level = infantryLevel(p.run, t);
      const info = t.group === 2 ? trainingInfo(t, level) : t.info;
      text(info, left, 124, Math.min(15, 337 / info.length), muted2, "left");
      const stats = [["\u90E8\u7F72\u8D39\u7528", t.cost ? t.cost + " \u91D1" : "\u521D\u59CB"]];
      if (t.id === "mine") stats.push(["\u521D\u59CB\u4EA7\u91D1", t.facility.effects.income + " / \u79D2"], ["\u6EE1\u7EA7\u4EA7\u91D1", t.facility.upgradeRates[3] + " / \u79D2"]);
      else if (t.facility) stats.push(["\u5EFA\u7B51\u8010\u4E45", t.facility.hp], ["\u5EFA\u9020\u4E0A\u9650", t.facility.limit + " \u5EA7"]);
      else if (t.group === 2) stats.push(["\u57FA\u7840\u9632\u62A4\u503C", protection(t, level)], t.damage ? ["\u57FA\u7840\u5355\u6B21\u4F24\u5BB3", Number((t.damage * growth[level].strength).toFixed(2))] : ["\u5B9A\u4F4D", "\u652F\u63F4"]);
      else if (t.damage) stats.push(["\u5355\u6B21\u4F24\u5BB3", t.damage], ["\u4F5C\u7528\u76EE\u6807", t.target || "\u5168\u57DF"]);
      else if (t.group === 0) stats.push(["\u5360\u7528\u5730\u5757", "1 \u683C"], ["\u56FE\u7EB8\u7B49\u7EA7", locked ? "\u672A\u5F00\u653E" : "Lv." + rank(p, t.name)]);
      else stats.push(["\u6218\u573A\u5B9A\u4F4D", "\u652F\u63F4"], ["\u56FE\u7EB8\u8981\u6C42", "Lv." + (t.level || 1)]);
      stats.forEach(([k, v], i) => {
        const a = left + i * 116;
        rect(a, 151, 109, 68, "#0e2231", 8);
        text(k, a + 54, 169, 13, muted2);
        text(v, a + 54, 198, 18, i === 0 ? gold2 : white2, "center", true);
      });
      if (t.facility) {
        const d = t.facility;
        const bound = d.neighbor ? "\u90BB\u63A5" + catalog.ids.get(d.neighbor).name : d.requires ? "\u9700\u8981" + catalog.ids.get(d.requires).name : d.zones ? "\u9650\u5B9A\u6218\u533A" : "\u81EA\u7531\u9009\u5740";
        text((d.power > 0 ? "\u4F9B\u7535 +" + d.power : d.power ? "\u7528\u7535 " + -d.power : "\u65E0\u9700\u4F9B\u7535") + "   \xB7   " + bound + (t.source ? "   \xB7   \u9700\u79D1\u6280\u5B9E\u9A8C\u5BA4" : ""), left, 244, 14, muted2, "left");
      } else text(t.source ? t.source + "\u56FE\u7EB8 Lv." + t.level + "  \xB7  \u6218\u533A\u9700\u79D1\u6280\u5B9E\u9A8C\u5BA4" : t.factory ? "\u751F\u4EA7\u8BBE\u65BD  /  " + t.factory : tabs[t.group] + "   \xB7   " + (t.group === 0 ? "\u57FA\u5730\u8BBE\u65BD" : "\u9635\u5730\u9632\u5FA1"), left, 244, 14, muted2, "left");
      text(locked ? "\u89E3\u9501\u6761\u4EF6  \xB7  " + locked : next ? "\u5347\u7EA7\u89E3\u9501  \xB7  " + next.reward : t.group === 2 ? "\u5360\u7528 " + (t.population || 1) + " \u4EBA\u53E3  \xB7  \u6218\u533A\u5185\u6574\u5175\u79CD\u5347\u7EA7\u81F3 Lv.5" : "\u5DF2\u6536\u5165\u57FA\u5730\u6863\u6848", left, 274, 15, accent, "left", true);
      button(next ? "\u5347\u7EA7\u56FE\u7EB8   \xB7   " + next.cost + " \u7814\u7A76\u70B9" : "\u8FD4\u56DE\u56FE\u9274", left, 296, 340, 52, () => {
        if (!next) {
          detail = null;
          return;
        }
        if (next.blocked) return toast(next.blocked);
        upgrade(p, t.name, true);
        audio.play("tech");
        save();
        toast("\u5DF2\u89E3\u9501 " + next.reward);
      }, true, 16);
    }
    let view, animating = false, drawer = null;
    function openDrawer(tab) {
      drawer = { tab, start: Date.now() };
      index = 0;
      detail = null;
    }
    function tray(r) {
      const progress = Math.min(1, (Date.now() - drawer.start) / 245);
      const compact = drawer.tab >= 2;
      const height = compact ? 152 : 199;
      const y = H - height * (1 - Math.pow(1 - progress, 3));
      if (progress < 1) animating = true;
      hits = [];
      rect(0, 0, W, H, "rgba(4,14,22," + 0.36 * progress + ")", 0);
      hit(0, 0, W, y, () => drawer = null);
      rect(0, y, W, height + 16, grad(y, height, "#213e50", "#091924"), 15);
      rect(W / 2 - 23, y + 6, 46, 4, "#7396a6", 2);
      const tabId = drawer.tab;
      const start = tabId < 2 ? 0 : 2;
      const count = start ? (press == null ? void 0 : press.id) === "quantity" ? quantities[press.step] : p.batch[tabId] : 1;
      const row = y + (compact ? 6 : 12);
      for (let i = 0; i < 2; i++) {
        const tab = start + i;
        button(tabs[tab], 16 + i * 108, row, 99, 42, () => {
          drawer.tab = tab;
          index = 0;
          drawer.notice = null;
          drawer.choice = null;
        }, drawer.tab === tab, 14, drawer.tab === tab ? "build" : "steel");
      }
      const pool = items.filter((t) => t.cost && t.group === drawer.tab && rank(r, t.name));
      const pages = Math.max(1, Math.ceil(pool.length / 6));
      const notice = Date.now() < drawer.until ? drawer.notice : null;
      if (notice) animating = true;
      if (start) {
        const narrow = W < 840;
        const left = W - 324;
        const choice = drawer.choice;
        const summary = notice || ((choice == null ? void 0 : choice.group) === 2 ? price(r, choice, count) + " \u91D1 \xB7 " + count * (choice.population || 1) + " \u4EBA\u53E3 / \u4F59\u989D " : narrow ? "" : fight ? "\u6218\u65F6\u589E\u63F4  /  " : "\u90E8\u961F\u90E8\u7F72  /  ") + money(r) + " \u91D1";
        text(summary, (228 + left) / 2, row + 22, Math.min(narrow ? 13 : 15, (left - 235) / summary.length), notice ? drawer.color : gold2);
        const id = "quantity", drag = (press == null ? void 0 : press.id) === id ? press : null;
        const offset = (drag == null ? void 0 : drag.offset) || 0;
        drawArmorButton(c, { x: left + 1, y: row + 2, w: 92, h: 32, label: "", tone: "confirm", icon: false, cut: false });
        text("\u2039", left + 14, row + 19, 22, count === 1 ? muted2 : white2);
        text("\xD7" + count, left + 47 + offset, row + 19, 16, mint2, "center", true);
        text("\u203A", left + 80, row + 19, 22, count === 10 ? muted2 : white2);
        hits.push({ id, x: left, y: row, w: 96, h: 42, tabId });
      } else {
        const t = drawer.choice;
        let label = "\u5730\u5757 " + (select + 1) + "   /   " + money(r) + " \u91D1";
        if (t == null ? void 0 : t.facility) {
          const { after, stopped } = preview(r, t, select);
          label = after.offline.get(select) || (stopped.length ? "\u5C06\u505C\u8FD0 " + stopped.join("\u3001") : t.info);
        }
        const content = notice || label;
        text(content, (W + 10) / 2, row + 22, Math.min(15, (W - 458) / content.length), notice ? drawer.color : gold2);
      }
      button("\u2039", W - 215, row, 45, 42, index ? () => {
        index--;
        drawer.choice = null;
        drawer.notice = null;
      } : null, false, 23);
      text(index + 1 + " / " + pages, W - 140, row + 21);
      button("\u203A", W - 111, row, 45, 42, index + 1 < pages ? () => {
        index++;
        drawer.choice = null;
        drawer.notice = null;
      } : null, false, 23);
      button("\xD7", W - 57, row, 44, 42, () => drawer = null, false, 22);
      const col = (W - 22) / Math.min(6, Math.max(1, pool.length));
      pool.slice(index * 6, index * 6 + 6).forEach((t, i) => {
        const a = 15 + col * i, b = y + (compact ? 51 : 65), m = a + (col - 8) / 2, why = need(r, t, select, count);
        const width2 = col - 8, h2 = compact ? 93 : 122, chosen = drawer.choice === t;
        const price2 = (count > 1 ? "\xD7" + count + "  \xB7  " : "") + price(r, t, count) + " \u91D1";
        panel(a, b, width2, h2, chosen ? gold2 : why ? "#829aa6" : accents[t.group], chosen ? "#486045" : why ? "#293b49" : "#2b5366");
        if (chosen) {
          const bottom = b + h2, training = t.group === 2;
          if (training) {
            const fee = trainingCost(r, t), max = !Number.isFinite(fee);
            const id2 = "train:" + t.name;
            drawArmorButton(c, {
              id: id2,
              x: a + 1,
              y: b + 25,
              w: width2 - 4,
              h: 28,
              tone: "confirm",
              icon: false,
              fontSize: 13,
              label: max ? "\u5175\u79CD\u6EE1\u7EA7" : "\u5175\u79CD\u5347\u7EA7  " + fee + "\u91D1",
              disabled: max || balance(r) < fee,
              pressed: (press == null ? void 0 : press.id) === id2 && press.inside
            });
            hits.push({ id: id2, x: a, y: b + 24, w: width2, h: 32, disabled: max, action: () => {
              if (!(fight ? fight.trainClass(t) : train(r, t))) return notifyOrder("\u91D1\u5E01\u4E0D\u8DB3\u6216\u5F53\u524D\u65E0\u6CD5\u5347\u7EA7", false);
              if (!fight) save();
              audio.play("upgrade");
              notifyOrder(t.name + " Lv." + infantryLevel(r, t) + "  " + trainingBonus(t), true);
            } });
          }
          text(t.name, training ? m - 9 : m, b + (training ? 13 : compact ? 30 : 44), training ? Math.min(14, (width2 - 63) / t.name.length) : compact ? 14 : 16, white2, "center", true);
          if (!training) text(price2, m, bottom - 46, 13, why ? "#ff998d" : gold2);
          const label = compact ? "\u786E\u8BA4\u90E8\u7F72" : "\u786E\u8BA4\u5EFA\u9020";
          const id = "confirm:" + t.name;
          const x = a + 7, y2 = bottom - 36;
          drawArmorButton(c, {
            x,
            y: y2,
            w: width2 - 16,
            h: 27,
            label,
            tone: "build",
            fontSize: 13,
            icon: false,
            disabled: !!why,
            pressed: (press == null ? void 0 : press.id) === id && press.inside
          });
          hits.push({ id, x: a, y: bottom - 40, w: width2, h: 40, action: () => confirmOrder(r, t, count) });
          hit(a, b, width2, training ? 24 : h2 - 40, () => drawer.choice = null);
          text("\xD7", a + 15, b + 14, 17, white2);
        } else {
          sprite(t.icon, m, b + (compact ? 29 : 39), compact ? 75 : 95);
          text(t.name, m, b + (compact ? 61 : 82), compact ? 14 : 15, white2, "center", true);
          text(price2, m, b + (compact ? 80 : 105), compact ? 13 : 14, why ? "#ff998d" : gold2);
          if (why) lock(a + 15, b + 13);
          hits.push({ id: "choose:" + t.name, x: a, y: b, w: width2, h: h2, action: () => {
            var _a2, _b2;
            if (why && t.group !== 2) return notifyOrder(why, false);
            audio.play((_b2 = (_a2 = t.facility) == null ? void 0 : _a2.sounds.select) != null ? _b2 : "select");
            drawer.notice = null;
            drawer.choice = t;
          } });
        }
        badge(t, r, a + width2, b);
      });
    }
    function notifyOrder(value, ok) {
      if (!ok) audio.play("deny");
      drawer.notice = value;
      drawer.color = ok ? mint2 : "#ff998d";
      drawer.until = Date.now() + 1300;
    }
    function confirmOrder(r, t, count) {
      var _a2, _b2;
      const error = need(r, t, select, count);
      if (error) return notifyOrder(error, false);
      const previous = r.army.length;
      const ok = fight ? fight.reinforce(t, count) : deploy(r, t, select, count);
      if (!ok) return notifyOrder("\u5F53\u524D\u65E0\u6CD5\u90E8\u7F72", false);
      audio.play((_b2 = (_a2 = t.facility) == null ? void 0 : _a2.sounds.build) != null ? _b2 : t.group < 2 ? "build" : t.group === 2 ? "deploy" : air(t.icon - 5) ? "takeoff" : "engine");
      if (!fight) save();
      drawer.choice = null;
      if (t.group >= 2) return notifyOrder(t.name + " +" + count, true);
      if (r.army.length > previous) toast("\u5175\u5DE5\u5382\u5EFA\u6210  \xB7  " + (r.army.length - previous) + " \u540D\u6B65\u67AA\u5175\u51FA\u52A8");
      drawer = null;
      select = -1;
    }
    function overlayText(value, x, y, size, color = white2, align = "center") {
      c.save();
      c.font = "bold " + size + "px sans-serif";
      c.textAlign = align;
      c.textBaseline = "middle";
      c.lineJoin = "round";
      c.lineWidth = 2.1;
      c.strokeStyle = "rgba(12,24,31,.8)";
      c.shadowColor = "rgba(0,0,0,.6)";
      c.shadowBlur = 3;
      c.shadowOffsetY = 1;
      c.strokeText(String(value), x, y);
      c.shadowBlur = 0;
      c.shadowOffsetY = 0;
      c.fillStyle = color;
      c.fillText(String(value), x, y);
      c.restore();
    }
    function toolIcon(kind, x, y, action) {
      c.save();
      c.translate(x, y);
      c.scale(0.71, 0.71);
      c.lineJoin = "round";
      c.lineCap = "round";
      c.beginPath();
      if (kind === 0 || kind === 1) {
        if (kind === 1) c.scale(-1, 1);
        c.arc(0, 0, 10, Math.PI * 1.5, Math.PI * 0.93);
        c.moveTo(6, -16);
        c.lineTo(0, -10);
        c.lineTo(6, -4);
      } else if (kind === 4) {
        c.arc(0, 0, 9, 0, Math.PI * 2);
        for (let j = 0; j < 4; j++) {
          c.moveTo(0, -14);
          c.lineTo(0, -6);
          c.rotate(Math.PI / 2);
        }
        c.moveTo(-1, 0);
        c.lineTo(1, 0);
      } else {
        c.moveTo(-10, 0);
        c.lineTo(10, 0);
        if (kind === 2) {
          c.moveTo(0, -10);
          c.lineTo(0, 10);
        }
      }
      c.lineWidth = 4.8;
      c.strokeStyle = "rgba(10,24,34,.78)";
      c.stroke();
      c.lineWidth = 2.1;
      c.strokeStyle = white2;
      c.stroke();
      c.restore();
      hit(x - 24, y - 22, 48, 44, action);
    }
    function orderIcon(kind, x, y, action, cost) {
      const unlock = kind === "unlock", w2 = unlock ? 78 : 43;
      const left = x - w2 / 2;
      const down = (press == null ? void 0 : press.id) === kind && press.inside;
      drawArmorButton(c, {
        x: left,
        y: y - 19,
        w: w2,
        h: 33,
        label: "",
        icon: false,
        tone: unlock ? "build" : "confirm",
        pressed: down,
        disabled: !action
      });
      c.save();
      c.translate(x + (down ? 1 : 0) - (unlock ? 19 : 0), y + (down ? 4 : 0) - 2);
      c.lineWidth = 2.1;
      c.lineCap = "round";
      c.lineJoin = "round";
      c.fillStyle = c.strokeStyle = action ? "#f8f3df" : "#aaa";
      if (unlock) {
        c.beginPath();
        c.arc(0, -4, 5, Math.PI, Math.PI * 2);
        c.stroke();
        rect(-7, -2, 14, 11, c.fillStyle, 2);
        rect(-1, 1, 2, 5, "#263325", 1);
        text(cost, 32, 1, 14, action ? gold2 : muted2, "center", true);
      } else {
        c.beginPath();
        c.arc(0, 1, 9, Math.PI, Math.PI * 2);
        c.fill();
        rect(-11, 0, 22, 3, c.fillStyle, 1);
        c.beginPath();
        c.moveTo(-7, 4);
        c.lineTo(-6, 7);
        c.lineTo(0, 10);
        c.lineTo(6, 7);
        c.lineTo(7, 4);
        c.stroke();
        rect(-1, -9, 2, 7, "#30485b", 1);
      }
      c.restore();
      hits.push({ id: kind, x: left - 3, y: y - 22, w: w2 + 6, h: 44, disabled: !action, action });
    }
    let moving = -1, moveTo = -1, ordersOpen = false, removing = null;
    function resetSelection() {
      moving = -1;
      moveTo = -1;
      select = -1;
      removing = null;
    }
    function directives(r) {
      modal(692, 256);
      text("\u6218\u533A\u519B\u4EE4   /   \u4E09\u9009\u4E00", W / 2, 116, 21, gold2, "center", true);
      text("\u7B2C " + (r.stage + 1) + " \u5173\u6574\u5907   \xB7   \u9009\u62E9\u540E\u672C\u6B21\u4E0D\u53EF\u66F4\u6362", W / 2, 146, 13, muted2);
      const tags = ["\u7ECF\u6D4E", r.options[1] === "salvo" ? "\u706B\u529B" : "\u673A\u52A8", "\u9632\u5FA1"];
      r.options.forEach((key, i) => {
        const a = W / 2 - 324 + i * 220, x = a + 104, [name, info] = orders[key];
        const tint = [gold2, mint2, "#94bbff"][i];
        panel(a, 169, 208, 149, tint, "#29495b");
        text(tags[i], x, 190, 13, tint);
        text(name, x, 218, 19, white2, "center", true);
        text(info, x, 244, 13, white2);
        button("\u9009\u62E9\u519B\u4EE4", x - 64, 261, 128, 45, () => {
          if (chooseOrder(r, key)) {
            audio.play("radio");
            ordersOpen = false;
            save();
            toast(name + "  \xB7  " + info);
          }
        }, true, 14, "build");
      });
      button("\xD7", W / 2 + 284, 91, 48, 44, () => ordersOpen = false);
    }
    function ring(x, y, r, color) {
      c.beginPath();
      c.arc(x, y, r, 0, Math.PI * 2);
      c.strokeStyle = color;
      c.lineWidth = 2;
      c.stroke();
    }
    function combatInput() {
      var _a2, _b2, _c2, _d2;
      const selected = (_a2 = fight.selected) != null ? _a2 : fight.selected = [];
      if (!drawer && fight.units.length) {
        const path = (press == null ? void 0 : press.id) === "command" ? press.path : null;
        const marked = (_b2 = fight.marked) != null ? _b2 : fight.marked = /* @__PURE__ */ new Set();
        marked.clear();
        for (const u of fight.units) {
          if (((_c2 = u.focus) == null ? void 0 : _c2.hp) > 0) {
            if (marked.has(u.focus)) continue;
            marked.add(u.focus);
            const [a, b] = view.screen(u.focus);
            ring(a, b, 14, "#ff906d");
          } else if ((_d2 = u.route) == null ? void 0 : _d2.length) {
            const [x, y] = view.screen(u.route[0]);
            ring(x, y, 4, mint2);
          }
        }
        for (const id of selected) {
          const unit = fight.units[id];
          const [x, y] = view.screen(unit);
          ring(x, y, 11, mint2);
        }
        if ((path == null ? void 0 : path.length) > 1) {
          c.beginPath();
          for (const p2 of path) c.lineTo(p2.x, p2.y);
          c.fillStyle = "#56fadc21";
          c.fill();
          c.strokeStyle = mint2;
          c.lineWidth = 2;
          c.stroke();
        }
        if (selected.length) {
          overlayText("\u5DF2\u9009 " + selected.length + "  \xB7  \u70B9\u5730\u79FB\u52A8 / \u70B9\u654C\u96C6\u706B", W / 2 - 30, H - 34, 14, mint2);
          button("\u53D6\u6D88\u9009\u62E9", W - 205, H - 57, 110, 44, () => fight.selected = [], false, 14);
        } else if (!message) overlayText("\u5708\u9009\u90E8\u961F  \xB7  \u70B9\u5730\u79FB\u52A8  \xB7  \u70B9\u654C\u96C6\u706B", W / 2, H - 34, 14, mint2);
        hits.push({ id: "command", x: 0, y: 0, w: W, h: H });
      }
    }
    function finishCommand(path, x, y) {
      if (!fight || paused || drawer || fight.finishing) return;
      if (path.length > 3) {
        fight.selected = fight.units.filter((u) => {
          var _a2;
          return !u.deploying && !(((_a2 = u.flight) == null ? void 0 : _a2.age) < 0) && insideLoop(path, ...view.screen(u));
        }).map((u) => u.army);
        if (!fight.selected.length) toast("\u672A\u5708\u9009\u5230\u90E8\u961F");
        return;
      }
      function nearest(list2) {
        var _a2;
        let best = 22, found;
        for (const u of list2) {
          if (u.deploying || ((_a2 = u.flight) == null ? void 0 : _a2.age) < 0) continue;
          const [a, b] = view.screen(u);
          const d = Math.hypot(a - x, b - y);
          if (d < best) {
            best = d;
            found = u;
          }
        }
        return found;
      }
      const selected = fight.selected;
      if (!selected.length) {
        const unit = nearest(fight.units);
        if (unit) fight.selected = [unit.army];
        return;
      }
      const enemy = nearest(fight.enemies);
      const n = issue(fight, selected, enemy || view.destination(x, y), enemy);
      if (n) {
        audio.play("order");
        fight.selected = [];
        toast(n + " \u4E2A\u5355\u4F4D  \xB7  " + (enemy ? "\u96C6\u4E2D\u706B\u529B" : "\u524D\u5F80\u6307\u5B9A\u533A\u57DF"));
      } else toast("\u5F53\u524D\u90E8\u961F\u65E0\u6CD5\u6267\u884C\u6B64\u547D\u4EE4");
    }
    function prepareControls(r) {
      var _a2, _b2, _c2, _d2;
      const network = layout(r);
      if (r.options && ordersOpen) {
        directives(r);
        return;
      }
      if (moving < 0) {
        if (r.options) button("\u9009\u62E9\u519B\u4EE4", W - 146, H - 57, 132, 46, () => {
          resetSelection();
          ordersOpen = true;
        }, true, 15, "attack");
        else button("\u5F00\u59CB\u7B2C " + (r.stage + 1) + " \u5173", W - 146, H - 57, 132, 46, () => {
          resetSelection();
          save();
          fight = battle(r, audio.play);
          audio.play("wave");
          paused = false;
          last = Date.now();
        }, true, 15, "attack");
        orderIcon("garrison", W - 180, H - 34, () => {
          resetSelection();
          openDrawer(2);
        });
        if (drawer) {
          tray(r);
          return;
        }
      }
      overlayText("\u9996\u6CE2\u6765\u88AD  \xB7  " + forecast(r).axes, W / 2, 70, 14, gold2);
      if (r.directive) overlayText(orders[r.directive][0], 23, 75, 14, mint2, "left");
      if (((_a2 = r.history) == null ? void 0 : _a2.length) && moving < 0) button("\u64A4\u56DE\u8FC1\u79FB", 15, 91, 110, 43, () => {
        if (undoMove(r)) {
          audio.play("move");
          resetSelection();
          save();
        }
      }, false, 14);
      if (moving >= 0) {
        const [sx, sy] = view.anchor(moving);
        const item = byName[r.land[moving].name];
        if (item.damage) {
          const radius = reachOf(item) * (1 + (network.fx.range || 0) / 100) * (1 + (network.fx.towerRange || 0) / 100);
          view.coverage(c, moving, radius, gold2);
          if (moveTo >= 0) view.coverage(c, moveTo, radius, mint2);
        }
        ring(sx, sy, 24, gold2);
        if (moveTo >= 0) {
          const [x, y] = view.anchor(moveTo);
          ring(x, y, 25, mint2);
          c.beginPath();
          c.moveTo(sx, sy);
          c.lineTo(x, y);
          c.lineWidth = 2;
          c.strokeStyle = mint2;
          c.stroke();
          button(r.land[moveTo].name ? "\u786E\u8BA4\u4EA4\u6362" : "\u786E\u8BA4\u8FC1\u79FB", W / 2 - 125, H - 58, 138, 46, () => {
            var _a3, _b3;
            if (relocate(r, moving, moveTo)) {
              audio.play((_b3 = (_a3 = item.facility) == null ? void 0 : _a3.sounds.move) != null ? _b3 : "move");
              resetSelection();
              save();
              toast("\u8FC1\u79FB\u5B8C\u6210\uFF0C\u5269\u4F59 " + movesLeft(r) + " \u6B21");
            }
          }, true, 14, "build");
        } else if (!message) overlayText(r.land.some((t) => t && !t.name) ? "\u70B9\u9009\u5DF2\u89E3\u9501\u7A7A\u5730" : "\u70B9\u9009\u8981\u4EA4\u6362\u7684\u5EFA\u7B51", W / 2 - 65, H - 35, 14, mint2);
        button("\u53D6\u6D88", W / 2 + 20, H - 58, 84, 46, resetSelection, false, 14);
      } else if (select === -2) {
        const tier = (_b2 = r.tier) != null ? _b2 : 0, next = arsenal[tier + 1];
        panel(15, 142, 184, 131, gold2, "#3a4952");
        text("\u4E3B\u57FA\u5730  Lv." + (tier + 1), 107, 165, 16, gold2, "center", true);
        text(arsenal[tier].name + (next ? " \u2192 " + next.name : ""), 107, 193, 13, white2);
        button(next ? "\u5347\u7EA7  " + next.cost + " \u91D1" : "\u5DF2\u6EE1\u7EA7", 25, 213, 164, 46, next && balance(r) >= next.cost ? () => {
          if (upgradeCore(r)) {
            audio.play(core_default.sounds.upgrade);
            save();
            toast("\u4E3B\u5854\u5DF2\u88C5\u5907 " + next.name);
          }
        } : null, true, 14, "build");
      } else if (select >= 0) {
        const site = r.land[select], [x, y] = view.anchor(select);
        if (!site) {
          const price2 = tiles[select].price;
          orderIcon("unlock", Math.max(63, Math.min(W - 134, x)), Math.max(125, Math.min(H - 129, y)) - 41, balance(r) < price2 ? null : () => {
            if (acquire(r, select)) {
              audio.play("coin");
              resetSelection();
              save();
            }
          }, price2);
        } else if (site.name) {
          const fee = upgradePrice(r, select), canUpgrade = Number.isFinite(fee);
          const max = facilityMax(site.name, site.level);
          ring(x, y, 23, mint2);
          const reason = network.offline.get(select);
          const d = byName[site.name].facility;
          const quote = maintenance(r, select);
          const yRow = canUpgrade ? 287 : 244;
          panel(15, 137, 176, yRow - 80, reason ? gold2 : mint2, "#274b57");
          text(site.name + "  Lv." + site.level, 103, 156, 15, white2, "center", true);
          text("\u8010\u4E45  " + ((_c2 = site.hp) != null ? _c2 : max) + " / " + max, 103, 174, 12, mint2);
          text(reason || (!d ? "\u9632\u5FA1\u5728\u7EBF" : d.power > 0 ? "\u4F9B\u7535 +" + d.power : d.power < 0 ? "\u8FD0\u884C\u4E2D \xB7 \u8017\u7535 " + -d.power : "\u8FD0\u884C\u4E2D"), 103, 191, 12, reason ? gold2 : mint2);
          if (removing === site) {
            const affected = removalImpact(r, select);
            text(affected.length ? "\u505C\u8FD0 " + affected.length + " \u5EA7 \xB7 \u8FD4 " + quote.refund + " \u91D1" : "\u62C6\u9664\u8FD4\u8FD8 " + quote.refund + " \u91D1", 103, 222, 13, gold2);
            button("\u53D6\u6D88", 20, yRow, 75, 44, () => removing = null, false, 13);
            button("\u786E\u8BA4\u62C6\u9664", 95, yRow, 90, 44, () => {
              var _a3;
              if (dismantle(r, select, site)) {
                audio.play((_a3 = d == null ? void 0 : d.sounds.destroy) != null ? _a3 : "collapse");
                resetSelection();
                save();
                toast("\u5DF2\u62C6\u9664\uFF0C\u571F\u5730\u4FDD\u7559");
              }
            }, true, 13, "retreat");
          } else {
            button("\u8FC1\u79FB  \xD7" + movesLeft(r), 21, 200, 164, 44, movesLeft(r) ? () => {
              moving = select;
              moveTo = -1;
            } : null, true, 14, "confirm");
            if (canUpgrade) {
              const bonus = d.upgradeHp ? "\u8010\u4E45+" + (d.upgradeHp[site.level - 1] - max) : "\u4EA7\u91D1+" + (d.upgradeRates[site.level - 1] - ((_d2 = d.upgradeRates[site.level - 2]) != null ? _d2 : d.effects.income));
              button("\u5347\u7EA7 " + bonus + "  " + fee + "\u91D1", 21, 244, 164, 43, balance(r) < fee ? null : () => {
                var _a3;
                if (improve(r, select)) {
                  audio.play((_a3 = d == null ? void 0 : d.sounds.upgrade) != null ? _a3 : "upgrade");
                  save();
                }
              }, true, 12, "build");
            }
            button(quote.fee ? "\u4FEE " + quote.fee + " \u91D1" : "\u6EE1\u8010\u4E45", 20, yRow, 92, 44, quote.fee && balance(r) >= quote.fee ? () => {
              var _a3;
              if (restoreSite(r, select)) {
                audio.play((_a3 = d == null ? void 0 : d.sounds.repair) != null ? _a3 : "repair");
                save();
              }
            } : null, false, 12, "build");
            button("\u62C6\u9664", 112, yRow, 74, 44, () => {
              if (quote.occupied) return toast("\u4ECD\u6709\u98DE\u673A\u4F7F\u7528\u8FD9\u5EA7\u8BBE\u65BD");
              removing = site;
            }, false, 13, "retreat");
          }
        }
      } else if (!message) overlayText("\u70B9\u4E3B\u5854\u5347\u7EA7  \xB7  \u70B9\u5730\u5757\u5EFA\u9020", W / 2, H - 33, 14, mint2);
      hit(0, 0, W, H, (u, v) => {
        var _a3, _b3, _c3;
        const i = view.pick(u, v);
        if (moving >= 0) {
          if (i === moving) {
            resetSelection();
            return;
          }
          if (!r.land[i] || r.land[i].name && r.land.some((s) => s && !s.name)) {
            toast("\u8BF7\u70B9\u9009\u5DF2\u89E3\u9501\u7684\u7A7A\u5730");
            return;
          }
          if (!canSwap(r, moving, i)) {
            toast("\u76EE\u6807\u4F4D\u7F6E\u4E0D\u6EE1\u8DB3\u4F9B\u7535\u6216\u90BB\u63A5\u6761\u4EF6");
            return;
          }
          moveTo = i;
          return;
        }
        removing = null;
        select = i === -2 ? -2 : i >= 0 && visible(r, i) ? i : -1;
        if (select === -2) audio.play(core_default.sounds.select);
        else if ((_a3 = r.land[select]) == null ? void 0 : _a3.name) audio.play((_c3 = (_b3 = catalog.names.get(r.land[select].name)) == null ? void 0 : _b3.sounds.select) != null ? _c3 : "select");
        if (r.land[select] && !r.land[select].name) openDrawer(0);
      });
    }
    function pauseBattle() {
      paused = !paused;
      if (paused) audio.stop();
      last = Date.now();
    }
    function field() {
      var _a2;
      const r = (fight == null ? void 0 : fight.r) || p.run;
      try {
        view != null ? view : view = createScene(api, byName);
        animating = view.draw(c, W, H, r, fight, select, density);
      } catch (error) {
        console.error(error);
        animating = false;
        fight = null;
        text("\u4E09\u7EF4\u6218\u573A\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5 WebGL 2 \u652F\u6301", W / 2, H / 2, 17, gold2);
        button("\u8FD4\u56DE\u4E3B\u9875", W / 2 - 75, H / 2 + 40, 150, 46, () => {
          paused = false;
          go("home");
        });
        return;
      }
      const energy = (_a2 = fight == null ? void 0 : fight.network) != null ? _a2 : layout(r);
      if (energy.used || energy.supply !== 4 || energy.offline.size) {
        const n = energy.offline.size;
        overlayText("\u7535\u529B " + energy.used + " / " + energy.supply + (n ? "   \u505C\u8FD0 " + n : ""), W - 18, 28, 13, n ? gold2 : mint2, "right");
        for (const i of energy.offline.keys()) {
          const [x, y] = view.anchor(i);
          overlayText("\u2161", x, y - 17, 15, gold2);
        }
      }
      const waiting = !!(fight == null ? void 0 : fight.intermission);
      const remaining = waiting ? Math.ceil(fight.intermission) : Math.max(0, 90 - Math.floor((fight == null ? void 0 : fight.waveTime) || 0));
      const timer = String(Math.floor(remaining / 60)).padStart(2, "0") + ":" + String(remaining % 60).padStart(2, "0");
      if (fight == null ? void 0 : fight.finishing) overlayText("\u80DC\u5229", 47, 28, 15, mint2);
      else {
        overlayText(fight ? paused ? "\u7EE7\u7EED" : "\u6682\u505C" : "\u2039 \u4E3B\u9875", 47, 28, 15);
        hit(8, 6, 82, 52, () => fight ? pauseBattle() : go("home"));
      }
      const length = Math.min(W - 238, 620);
      const stats = [[waiting ? "\u5173\u5361 \xB7 \u6CE2\u95F4\u4F11\u6574" : fight ? "\u5173\u5361 \xB7 \u6218\u6597\u4E2D" : "\u5173\u5361 \xB7 \u6574\u5907\u4E2D", zones[r.zone] + " \xB7 " + (r.stage + 1)], ["\u91D1\u5E01", r.sandbox ? "\u221E" : r.cash + "  +" + (remaining && !waiting ? income(r) : 0) + "/\u79D2"], ["\u6CE2\u6B21", ((fight == null ? void 0 : fight.wave) || 0) + " / " + ((fight == null ? void 0 : fight.count) || waveCount(r))], [waiting ? "\u4E0B\u6CE2\u5012\u8BA1\u65F6" : "\u4EA7\u91D1\u5012\u8BA1\u65F6", timer]];
      stats.forEach(([label, value], i) => {
        const x = 101 + length * [0, 0.31, 0.6, 0.78][i];
        overlayText(label, x, 17, 11, "#f0f4f3", "left");
        overlayText(value, x, 35, 15, [white2, "#ffdc79", white2, mint2][i], "left");
      });
      for (let i = 0; i < 5; i++) {
        toolIcon(i, W - 31, 116 + i * 44, () => i === 4 ? view.reset() : i < 2 ? view.rotate(i ? Math.PI / 4 : -Math.PI / 4) : view.zoom(i === 2 ? -800 : 800));
      }
      overlayText("\u57FA\u5730  " + r.hp + " / " + core_default.hp, 20, H - 37, 13, white2, "left");
      overlayText("\u9A7B\u519B " + population(r) + "/24", 219, H - 37, 13, mint2, "right");
      rect(20, H - 22, 199, 4, "#273540", 2);
      rect(20, H - 22, 199 * r.hp / core_default.hp, 4, mint2, 2);
      if (fight) {
        if (fight.smokeUntil > fight.time) overlayText("\u70DF\u5E55\u51CF\u4F24  " + Math.ceil(fight.smokeUntil - fight.time) + " \u79D2", 24, 77, 14, mint2, "left");
        if (fight.finishing) {
          drawer = null;
          detail = null;
          return;
        }
        if (!paused) {
          orderIcon("garrison", W - 45, H - 36, () => openDrawer(2));
          if (drawer) tray(r);
          else {
            if (waiting) {
              overlayText("\u4E0B\u6CE2\u6765\u88AD  \xB7  " + fight.nextAxes, W / 2, 71, 14, gold2);
              button("\u63D0\u524D\u8FCE\u6218", W - 150, 51, 128, 43, () => fight.ready(), true, 14, "attack");
            }
            combatInput();
          }
        }
        if (paused) {
          modal(416, 182);
          text("\u6218\u6597\u6682\u505C", W / 2 - 68, 158, 22, gold2, "center", true);
          button(audio.enabled ? "\u97F3\u6548 \u5F00" : "\u97F3\u6548 \u5173", W / 2 + 48, 136, 130, 46, switchSound);
          button("\u7EE7\u7EED\u6218\u6597", W / 2 - 185, 218, 172, 53, pauseBattle, true, 15, "confirm");
          button("\u9000\u51FA\u5E76\u91CD\u65B0\u6574\u5907", W / 2 + 12, 218, 172, 53, () => {
            fight = null;
            paused = false;
            go("field");
          }, false, 15, "retreat");
        }
        return;
      }
      prepareControls(r);
    }
    function draw() {
      hits = [];
      rect(-dx / scale, -dy / scale, w / scale, h / scale, ink, 0);
      if (page === "home") home();
      else if (page === "rank") leaderboard();
      else if (page === "zones") zonesView();
      else if (page === "field") field();
      else list();
      if (message && !drawer && moveTo < 0 && !ordersOpen && Date.now() < alertTime) {
        const y = moving >= 0 ? 107 : H - 33;
        rect(W / 2 - 169, y - 22, 338, 43, "#071520");
        text(message, W / 2, y, 14, gold2);
      } else message = "";
    }
    function tick() {
      running = false;
      if (hidden) return;
      const now = Date.now();
      if (fight && !paused) {
        let dt = Math.min(0.12, (now - last) / 1e3);
        last = now;
        while (dt > 0) {
          fight.step(Math.min(dt, 0.04));
          dt -= 0.04;
        }
        if (fight.won || fight.lost) {
          const win = fight.won, points = p.points;
          audio.stop();
          audio.play(win ? "victory" : "defeat");
          if (win) {
            settle(p, fight);
            if (!p.run) useBuildingPack(api);
            save();
          }
          fight = null;
          select = -1;
          go(p.run ? "field" : "home");
          const result = p.run ? "\u7B2C " + p.run.stage + " \u5173\u5DF2\u901A\u8FC7\uFF0C\u73B0\u53EF\u5EFA\u9020" : "\u6218\u533A\u901A\u5173";
          toast(win ? result + "  \xB7  \u7814\u7A76\u70B9 +" + (p.points - points) : "\u9632\u5B88\u5931\u8D25\uFF0C\u5DF2\u6062\u590D\u6218\u524D\u5E03\u9632");
        }
      }
      if (dirty || fight || message) {
        dirty = false;
        draw();
      }
      if (fight && !paused || message || page === "field" && animating) invalidate();
    }
    function invalidate() {
      dirty = true;
      if (!running && !hidden) {
        running = true;
        const token = generation;
        frame(() => {
          if (token === generation) tick();
        });
      }
    }
    function point2(t) {
      return [((rotated ? t.clientY : t.clientX) - dx) / scale, ((rotated ? h - t.clientX : t.clientY) - dy) / scale];
    }
    function cancelPress() {
      if (press) {
        press = null;
        invalidate();
      }
    }
    (_b = api.onWindowResize) == null ? void 0 : _b.call(api, () => {
      press = null;
      resize();
      hits = [];
      invalidate();
    });
    api.onTouchStart((e) => {
      const t = e.touches[0];
      if (press || !t || hidden || dirty && !fight && !message && !animating) return;
      const [x, y] = point2(t);
      const btn = hits.find((a) => x >= a.x && x < a.x + a.w && y >= a.y && y < a.y + a.h);
      audio.resume();
      if (!btn) return;
      if (btn.disabled) {
        audio.play("deny");
        return;
      }
      if (btn.id !== "command" && btn.action !== switchSound) audio.play("tap");
      if (btn.id && api.onTouchEnd) {
        press = { ...btn, pointer: t.identifier, inside: true };
        if (btn.id === "command") press.path = [{ x, y }];
        if (btn.id === "quantity") {
          press.start = x;
          press.step = press.initial = quantities.indexOf(p.batch[btn.tabId]);
        }
      } else {
        btn.action(x, y);
        hits = [];
      }
      invalidate();
    });
    function tracked(e) {
      if (!press) return;
      return Array.from(e.changedTouches || e.touches || []).find((t) => t.identifier === press.pointer);
    }
    function slide(t) {
      const dx2 = point2(t)[0] - press.start;
      const step2 = Math.round(dx2 / 32);
      press.step = Math.max(0, Math.min(quantities.length - 1, press.initial + step2));
      press.offset = Math.max(-7, Math.min(7, (dx2 - step2 * 32) * 0.45));
      if (Math.abs(dx2) > 6) press.dragged = true;
      if (drawer) drawer.notice = null;
    }
    (_c = api.onTouchMove) == null ? void 0 : _c.call(api, (e) => {
      const t = tracked(e);
      if (!t) return;
      if (press.id === "command") {
        const [x, y] = point2(t), path = press.path, prev = path[path.length - 1];
        if (Math.hypot(prev.x - x, prev.y - y) > 4 && path.length < 256) path.push({ x, y });
        invalidate();
        return;
      }
      if (press.id === "quantity") {
        slide(t);
        invalidate();
        return;
      }
      const inside = armorHit(press, ...point2(t));
      if (press.inside !== inside) {
        press.inside = inside;
        invalidate();
      }
    });
    (_d = api.onTouchEnd) == null ? void 0 : _d.call(api, (e) => {
      const t = tracked(e);
      if (!t) return;
      const btn = hits.find((a) => a.id === press.id);
      if (press.id === "command") {
        if (btn) finishCommand(press.path, ...point2(t));
        press = null;
      } else if (press.id === "quantity") {
        if (btn && (drawer == null ? void 0 : drawer.tab) === press.tabId) {
          slide(t);
          if (!press.dragged && armorHit(btn, ...point2(t))) {
            const x = point2(t)[0] - btn.x;
            if (x < 28 && press.step > 0) press.step--;
            if (x > 68 && press.step < quantities.length - 1) press.step++;
          }
          if (press.initial !== press.step) drawer.choice = null;
          p.batch[press.tabId] = quantities[press.step];
          save();
        }
        press = null;
      } else {
        press = null;
        if (btn && armorHit(btn, ...point2(t))) {
          btn.action();
          hits = [];
        }
      }
      invalidate();
    });
    (_e = api.onTouchCancel) == null ? void 0 : _e.call(api, cancelPress);
    api.onHide(() => {
      audio.hide();
      hidden = true;
      press = null;
      if (fight) {
        paused = !fight.finishing;
        drawer = null;
        detail = null;
      }
      save();
    });
    api.onShow(() => {
      var _a2;
      (_a2 = view == null ? void 0 : view.invalidate) == null ? void 0 : _a2.call(view);
      audio.show();
      hidden = false;
      generation++;
      last = Date.now();
      running = false;
      invalidate();
    });
    invalidate();
  }

  // <stdin>
  boot(tt, (cb) => requestAnimationFrame(cb), (...args) => __require("./scene.js").scene(...args));
})();

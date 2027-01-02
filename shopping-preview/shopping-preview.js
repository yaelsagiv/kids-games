(() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var require_stdin = __commonJS({
    "<stdin>"(exports, module) {
      const shopLetters = {
        "א": [43, "M1 1H13L28 21Q33 17 31 1H42Q44 23 34 28L43 45H31L15 23Q10 27 12 45H1Q-1 21 9 16Z"],
        "ב": [42, "M2 1H21Q37 1 37 18V36H42V45H1V36H26V18Q26 10 19 10H2Z"],
        "ג": [31, "M7 1H17Q25 1 25 11L30 45H19L17 34Q12 44 1 45V34Q17 31 14 15Q14 10 10 10H7Z"],
        "ד": [41, "M1 1H40V10H35V45H24V10H1Z"],
        "ה": [43, "M1 1H23Q42 1 42 19V45H31V19Q31 10 22 10H1ZM2 22H13V45H2Z"],
        "ו": [15, "M1 1Q14 -2 14 10V45H3V14Q3 9 1 9Z"],
        "ז": [28, "M1 1H27V10H19Q14 20 22 45H10Q3 24 8 10H1Z"],
        "ח": [42, "M1 1H23Q41 1 41 19V45H30V19Q30 10 21 10H12V45H1Z"],
        "ט": [44, "M1 1H12V25Q12 36 22 36Q32 36 32 22Q32 5 19 12V2Q43 -6 43 21Q43 46 21 46Q1 46 1 26Z"],
        "י": [15, "M1 1Q14 -2 14 10V21H3V13Q3 9 1 9Z"],
        "כ": [37, "M1 1H15Q36 1 36 23T15 45H1V35H14Q25 35 25 23T14 11H1Z"],
        "ך": [37, "M1 1H19Q36 1 36 19V59H25V19Q25 10 17 10H1Z"],
        "ל": [37, "M1 -11H12V1H28Q40 1 35 17L19 45L9 41L24 14Q26 10 21 10H1Z"],
        "מ": [46, "M0 2Q11 -3 13 9Q17 0 28 0Q45 0 45 23Q45 45 29 45H20V36H26Q34 36 34 23Q34 10 26 10Q19 10 17 22L12 45H1L7 18Z"],
        "ם": [43, "M1 1H24Q42 1 42 18V45H1ZM12 10V36H31V19Q31 10 22 10Z"],
        "נ": [28, "M7 1H15Q26 1 26 14V45H1V36H15V16Q15 10 10 10H7Z"],
        "ן": [15, "M1 1Q14 -2 14 10V59H3V14Q3 9 1 9Z"],
        "ס": [43, "M1 1H23Q42 1 42 22Q42 46 21 46Q1 46 1 24ZM12 10V24Q12 36 21 36Q31 36 31 22Q31 10 22 10Z"],
        "ע": [42, "M1 1H13L20 33Q30 31 30 1H41Q41 37 24 41L1 46V36L9 35Z"],
        "פ": [44, "M2 35Q32 42 32 22Q32 10 20 9Q11 9 12 17Q12 21 19 20V27Q1 31 1 15Q1 -1 20 0Q43 0 43 22Q43 51 2 45Z"],
        "ף": [43, "M19 27Q1 31 1 15Q1 0 20 0Q42 0 42 22V59H31V22Q31 9 20 9Q12 9 12 16Q12 21 19 20Z"],
        "צ": [41, "M1 1H13L24 20Q31 17 29 1H40Q42 20 30 27L39 38V45H1V36H24Z"],
        "ץ": [41, "M1 1H13L24 20Q31 17 29 1H40Q42 20 30 27L35 34V59H24V36Z"],
        "ק": [42, "M1 1H29Q52 1 30 42L20 38Q35 10 26 10H1ZM1 21H12V59H1Z"],
        "ר": [37, "M1 1H17Q36 1 36 19V45H25V19Q25 10 16 10H1Z"],
        "ש": [52, "M1 1H11V21Q21 21 21 11V1H31V12Q31 28 12 29Q13 37 25 37Q41 37 41 20V1H51V21Q51 46 25 46Q1 46 1 23Z"],
        "ת": [47, "M2 1H27Q46 1 46 19V45H35V19Q35 10 26 10H18V34Q18 48 1 45V36Q7 37 7 31V10H2Z"],
        "?": [31, "M1 5Q6 0 16 0Q30 0 30 12Q30 19 23 23Q18 26 18 30H9Q9 21 15 17Q24 9 15 9Q10 9 5 13ZM9 36H19V45H9Z"],
        "!": [14, "M1 1H13L11 30H3ZM2 36H12V45H2Z"],
        " ": [14, ""]
      };
      function shopText(text, arch = false) {
        const shapes = Array.from(text, (ch) => shopLetters[ch]);
        if (shapes.some((g) => !g)) return text;
        const width = shapes.reduce((v, [w]) => v + w + 7, 3);
        let x = 3;
        const paths = shapes.reverse().map(([w, d]) => {
          const u = (x + w / 2) / width - 0.5;
          const rise = arch ? width * 0.17 * (u * u - 0.071) : 0;
          const tilt = arch ? Math.atan(0.34 * u) * 180 / Math.PI : 0;
          const path = d ? '<path transform="translate(' + x + " " + rise + ") rotate(" + tilt + " " + w / 2 + ' 23)" d="' + d + '"/>' : "";
          x += w + 7;
          return path;
        }).join("");
        return '<svg class="shopText" role="img" aria-label="' + text + '" viewBox="0 -15 ' + x + ' 77" width="' + x + '" height="77" fill="currentColor" fill-rule="evenodd" stroke="currentColor" stroke-width="3.35" stroke-linejoin="round">' + paths + "</svg>";
      }
      function woodTitle(text) {
        const track = '<svg class="track" viewBox="0 0 60 60" aria-hidden="true"><path fill="currentColor" d="M29 54C18 52 1 31 5 25Q9 18 24 33C21 21 21 4 28 4Q37 3 36 32C42 23 52 12 56 19Q60 28 41 49Q36 55 29 54"/></svg>';
        return track + shopText(text, true) + track;
      }
      const speechShape = '<svg class="cloud" viewBox="0 0 420 232" preserveAspectRatio="none" aria-hidden="true"><defs><radialGradient id="paper" cx=".42" cy=".38" r=".74"><stop stop-color="#fffef9"/><stop offset=".76" stop-color="#fff8ee"/><stop offset="1" stop-color="#f7e7ce"/></radialGradient></defs><path fill="url(#paper)" stroke="#80432a" stroke-width="2.6" d="M300 198C258 209 211 211 162 208C65 202 7 168 7 108C7 41 82 7 195 6C309 3 387 36 389 103Q391 148 348 178Q351 204 407 224Q337 225 300 198Z"/></svg>';
      const engravings = {
        milk: [
          "M1 12L17 2L24 10V22H1ZM1 12L24 10M6 16h1M16 15h1M12 19h1M14 7h1",
          "M7 1H19V5H7ZM8 5V9Q4 11 4 15V23H22V15Q22 11 18 9V5M5 14H21"
        ],
        fruit: [
          "M1 16Q16 19 21 3L20 0L23 -1L24 3C27 23 5 28 1 16ZM6 19Q17 21 22 9",
          "M13 7C-2 -2 -3 25 9 23Q12 21 15 23C26 25 30 0 13 7ZM13 8L10 0M13 5Q15 -2 23 0Q20 6 13 5M6 11L5 14"
        ],
        veg: [
          "M2 16Q6 10 17 3C24 -1 28 7 22 12Q15 20 6 22Q-1 22 2 16ZM6 17Q13 14 20 7M11 10L12 10M15 15L16 15",
          "M8 6C-3 7 -1 23 12 23C27 23 27 6 17 6ZM12 6L14 0M12 6L5 3L8 7L5 10L12 8L18 11L17 7L21 4Z"
        ],
        bread: [
          "M2 15C3 7 17 -3 23 5Q30 14 12 22Q0 26 2 15ZM7 9Q11 9 13 14M12 5Q16 5 18 10M3 14Q7 14 8 18",
          "M13 10C10 -5 0 5 1 16Q2 23 11 20M11 16C13 3 23 0 24 15C25 26 9 26 11 16Z"
        ]
      };
      function departmentSign(id, title) {
        const [left, right] = engravings[id];
        const board = "M119 10Q200 -5 281 10Q290 11 288 21L285 36Q284 45 273 43Q200 31 127 43Q116 45 115 35L112 20Q110 12 119 10Z";
        const label = shopText(title, true).replace('class="shopText"', 'class="woodLabel"').replace(/width="\d+" height="77"/, 'x="154" y="4" width="92" height="29"');
        return `<svg class="sign sign-${id}" viewBox="0 0 400 225" aria-label="${title}" role="img">
 <defs>
 <linearGradient id="timber" x2="0" y2="1"><stop stop-color="#f8ac62"/><stop offset=".24" stop-color="#ed9149"/><stop offset=".63" stop-color="#ffca79"/><stop offset="1" stop-color="#da7732"/></linearGradient>
 <linearGradient id="shine"><stop stop-color="#a2420d" stop-opacity=".3"/><stop offset=".48" stop-color="#fff4c3" stop-opacity=".32"/><stop offset="1" stop-color="#ad491c" stop-opacity=".32"/></linearGradient>
 <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".048 .83" numOctaves="3"/></filter>
 <clipPath id="edge"><path d="${board}"/></clipPath>
 </defs>
 <path d="${board}" transform="translate(0 2)" fill="#8b350e" stroke="#652707"/>
 <path d="${board}" fill="url(#timber)" stroke="#b6531b" stroke-width="1.2"/>
 <g clip-path="url(#edge)">
 <path d="${board}" fill="url(#shine)"/>
 <path d="${board}" fill="none" stroke="#ffdd97" stroke-width="2"/>
 <path d="${board}" filter="url(#grain)" opacity=".21"/>
 <path d="M114 18Q196 2 288 17M112 34Q149 26 176 30T288 32M120 23Q153 17 166 19M231 12Q250 12 285 21" stroke="#ab4810" opacity=".15" fill="none" stroke-width=".6"/>
 </g>
 ${[133, 268].map((x) => `<g transform="translate(${x} 0)"><circle cy="10" r="3.1" fill="#672604"/><path d="M0 -2V10" stroke="#713516" stroke-width="4" stroke-linecap="round"/><path d="M-.7 0V9" stroke="#d08a47" stroke-width="1.1"/></g>`).join("")}
 <g fill="#ffcd79" fill-opacity=".48" stroke="#80350e" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round">
 <path transform="translate(121 16) rotate(-9) scale(.95)" d="${left}"/>
 <path transform="translate(254 12) rotate(9) scale(.95)" d="${right}"/>
 </g>${label}</svg>`;
      }
      const departments = { fruit: [2, 3], veg: [4, 0], milk: [5, 1, 6], bread: [7, 8] };
      const types = ["cucumber", "yogurt", "apple", "banana", "tomato", "milk", "cheese", "bread", "eggs"];
      const labels = ["מלפפון", "יוגורט", "תפוח", "בננה", "עגבנייה", "חלב", "גבינה", "לחם", "ביצים"];
      const prices = [1, 2, 2, 1, 1, 3, 3, 2, 1];
      const limit = 10;
      const kind = (id) => id % 10;
      const priceOf = (state, line) => prices[state.order[line]];
      const totalOf = (state) => state.order.reduce((sum, id) => sum + prices[id], 0);
      const signature = (items) => items.slice().sort().join(",");
      const recordedOrder = (state) => signature(state.order) === "0,1";
      const pick = (items) => items[Math.floor(Math.random() * items.length)];
      function start(paid = 7, order = [0, 1]) {
        return {
          paid,
          order,
          customers: [0, 1, 2],
          phase: "hello",
          basket: [],
          scan: [],
          answer: "",
          coins: Array(paid).fill("mat"),
          wallet: 60,
          stock: types.map(() => 10),
          served: 0,
          daySales: [],
          receipts: [],
          shortages: [],
          dayMissed: 0,
          unavailable: [],
          managed: false,
          restock: types.map(() => 0),
          reserved: types.map(() => []),
          soldToday: types.map(() => 0),
          hint: false,
          slots: true,
          history: []
        };
      }
      const customersPerDay = 3;
      const customerNames = ["triceratops", "stegosaurus", "fox", "porcupine", "giraffe", "turtle"];
      function drawCustomers() {
        const pool = customerNames.map((_, index) => index);
        const selected = [];
        while (selected.length < customersPerDay) {
          const index = Math.floor(Math.random() * pool.length);
          selected.push(pool.splice(index, 1)[0]);
        }
        return selected;
      }
      function validCustomers(ids) {
        return Array.isArray(ids) && ids.length === customersPerDay && new Set(ids).size === customersPerDay && ids.every((id) => Number.isInteger(id) && id >= 0 && id < customerNames.length);
      }
      const shelfSize = 5;
      const departmentFor = (id) => Object.keys(departments).find((room) => departments[room].includes(id));
      const planRoom = (room) => "plan-" + room;
      const receiveRoom = (room) => "receive-" + room;
      const isPlan = (phase) => phase.startsWith("plan-");
      const isReceiving = (phase) => phase.startsWith("receive-");
      const pendingItems = (state) => types.map((_, id) => id).filter((id) => state.restock[id] > 0);
      const pageSize = 3;
      const crateCapacity = 3;
      function deliveryCrates(state) {
        const received = types.map(() => 0);
        let priorCount = 0;
        while (state.cargoSlots && state.cargoSlots[priorCount] === -1) {
          received[state.cargo[priorCount]]++;
          priorCount++;
        }
        const items = pendingItems(state);
        const slots = [null, null];
        let page = 0;
        let waiting = [];
        function fillCrates() {
          const ids = items.slice(page * pageSize, (page + 1) * pageSize);
          for (const id of ids) {
            for (let count2 = state.restock[id] - received[id]; count2 > 0; count2 -= crateCapacity) {
              waiting.push({ id, count: Math.min(crateCapacity, count2) });
            }
          }
          slots[0] = waiting.shift() || null;
          slots[1] = waiting.shift() || null;
        }
        while ((page + 1) * pageSize < items.length && items.slice(page * pageSize, (page + 1) * pageSize).every((id) => received[id] === state.restock[id])) page++;
        fillCrates();
        for (const [index, id] of (state.cargo || []).entries()) {
          if (index < priorCount) continue;
          const slot = state.cargoSlots && state.cargoSlots[index];
          const crate = slots[slot];
          if (!crate || crate.id !== id) break;
          received[id]++;
          if (--crate.count === 0) slots[slot] = waiting.shift() || null;
          if (!slots[0] && !slots[1] && (page + 1) * pageSize < items.length) {
            page++;
            fillCrates();
          }
        }
        return { received, page, slots, crates: slots.map((crate) => crate ? crate.id : void 0) };
      }
      function takeCargo(state, id, slot) {
        if (state.phase !== "delivery" || !Number.isInteger(id)) return 0;
        const { slots, crates } = deliveryCrates(state);
        if (slot === void 0) slot = crates.indexOf(id);
        const crate = slots[slot];
        if (!crate || crate.id !== id) return 0;
        if (!state.cargo) state.cargo = [];
        if (!state.cargoSlots) state.cargoSlots = [];
        state.cargo.push(id);
        state.cargoSlots.push(slot);
        return 1;
      }
      function newDay(previous) {
        if (!previous) previous = __spreadProps(__spreadValues({}, start(0, [])), { customers: drawCustomers() });
        const day = nextRound(__spreadProps(__spreadValues({}, previous), { managed: true }));
        day.phase = "opening";
        return day;
      }
      function missingItems(state) {
        return state.stock.map((have, id) => ({ id, have, missing: limit - have })).filter((item) => item.missing > 0);
      }
      function adjustRestock(state, id, step, slot) {
        if (!isPlan(state.phase) || state.phase !== planRoom(departmentFor(id)) || !Number.isInteger(id) || id < 0 || id >= types.length || ![1, -1].includes(step)) return false;
        const amount = state.restock[id] + step;
        if (amount < 0 || amount > limit - state.stock[id]) return false;
        const slots = state.reserved[id];
        if (slot === void 0) slot = step === 1 ? state.stock[id] + amount - 1 : slots[slots.length - 1];
        if (!Number.isInteger(slot) || slot < state.stock[id] || slot >= limit || slots.includes(slot) !== (step === -1)) return false;
        if (step === 1) slots.push(slot);
        else slots.splice(slots.indexOf(slot), 1);
        state.restock[id] = amount;
        return true;
      }
      function allocateOrder(round, requested) {
        const available = round.stock.slice();
        round.requested = requested.slice();
        round.order = [];
        round.unavailable = [];
        for (const id of requested) {
          if (available[id] > 0) {
            available[id]--;
            round.order.push(id);
          } else round.unavailable.push(id);
        }
        return round;
      }
      function missedValue(state) {
        return state.unavailable.reduce((sum, id) => sum + prices[id], 0);
      }
      function receiveNext(state) {
        const id = pendingItems(state)[0];
        if (id === void 0) return newDay(state);
        state.phase = receiveRoom(departmentFor(id));
        return state;
      }
      function receiveUnit(state, id) {
        if (!isReceiving(state.phase) || state.phase !== receiveRoom(departmentFor(id)) || !state.restock[id] || state.stock[id] >= limit) return false;
        state.stock[id]++;
        state.restock[id]--;
        state.reserved[id] = Array.from({ length: state.restock[id] }, (_, i) => state.stock[id] + i);
        return true;
      }
      function chooseProduct(state, id) {
        if (!Number.isInteger(id) || !types[id] || state.stock[id] >= limit) return;
        state.focus = id;
        state.phase = planRoom(departmentFor(id));
        state.hint = false;
      }
      function advanceDay(state, action, id) {
        const phase = state.phase;
        if (phase === "opening" && action === "open") state.phase = "hello";
        if (phase === "bye" && action === "reset") {
          if (state.daySales.length < customersPerDay) return nextRound(state);
          state.phase = "summary";
        }
        if (phase === "summary" && action === "plan") state.phase = "supplies";
        if (phase === "supplies" || isPlan(phase)) {
          if (action === "selectProduct") chooseProduct(state, id);
          if (action === "departments") state.phase = "supplies";
          if (action === "reviewOrder") state.phase = pendingItems(state).length ? "dispatch" : "evening";
        }
        if (phase === "dispatch" && action === "editOrder") state.phase = "supplies";
        if (phase === "dispatch" && action === "send") state.phase = "evening";
        if (phase === "evening" && action === "closeShop") state.phase = "closed";
        if (phase === "closed" && action === "newDay") {
          if (!pendingItems(state).length) return newDay(state);
          state.phase = "delivery";
          state.cargo = [];
          state.cargoSlots = [];
        }
        if (phase === "delivery" && action === "unload" && state.cargo && state.cargo.length === state.restock.reduce((sum, n) => sum + n, 0)) {
          delete state.cargo;
          delete state.cargoSlots;
          return receiveNext(state);
        }
        if (isReceiving(phase) && action === "received" && !departments[phase.slice(8)].some((i) => state.restock[i])) return receiveNext(state);
        if (phase !== state.phase) state.hint = false;
        return state;
      }
      function dayIncome(state) {
        return state.daySales.reduce((sum, sale) => sum + sale, 0);
      }
      function restore(state) {
        if (!state || typeof state !== "object") return newDay();
        const phase = typeof state.phase === "string" ? state.phase : "";
        const dayPhase = ["opening", "arrival", "delivery", "summary", "supplies", "dispatch", "evening", "closed", "paused"].includes(phase) || (isPlan(phase) || isReceiving(phase)) && Object.prototype.hasOwnProperty.call(departments, phase.split("-")[1]);
        const validPhase = dayPhase || ["hello", "map", "scan", "total", "pay", "quiz", "give", "receipt", "bye"].includes(phase) || Object.prototype.hasOwnProperty.call(departments, phase);
        const validOrder = !state.order || Array.isArray(state.order) && state.order.length <= 3 && (state.order.length > 0 || dayPhase || ["hello", "bye"].includes(phase)) && state.order.every((id) => Number.isInteger(id) && id >= 0 && id < types.length);
        if (!validPhase || !validOrder || !Array.isArray(state.basket) || !Array.isArray(state.coins)) {
          const fresh = newDay();
          if (Number.isInteger(state.wallet) && state.wallet >= 0) fresh.wallet = state.wallet;
          if (Number.isInteger(state.served) && state.served >= 0) fresh.served = state.served;
          return fresh;
        }
        if (!Array.isArray(state.scan)) state.scan = [];
        if (!state.order) state.order = [0, 1];
        if (!state.slots) state.basket = state.basket.map((id, i) => id + i * 10);
        state.slots = true;
        const validSales = Array.isArray(state.daySales) && state.daySales.length <= customersPerDay && state.daySales.every((value) => Number.isInteger(value) && value >= 0 && value <= limit);
        if (!validSales) state.daySales = state.phase === "bye" ? [totalOf(state)] : [];
        if (!validCustomers(state.customers)) state.customers = [0, 1, 2];
        state.history = Array.isArray(state.history) ? state.history : [];
        const stock = state.stock || [];
        state.stock = types.map((_, i) => Number.isInteger(stock[i]) ? Math.min(limit, Math.max(0, stock[i])) : 10);
        state.managed = state.managed === true;
        state.restock = types.map((_, id) => {
          const amount = state.restock && state.restock[id];
          return Number.isInteger(amount) ? Math.max(0, Math.min(limit - state.stock[id], amount)) : 0;
        });
        if (!Number.isInteger(state.dayMissed) || state.dayMissed < 0) state.dayMissed = 0;
        const isProduct = (id) => Number.isInteger(id) && id >= 0 && id < types.length;
        if (!Array.isArray(state.unavailable) || !state.unavailable.every(isProduct)) state.unavailable = [];
        if (!Array.isArray(state.requested) || !state.requested.every(isProduct) || state.requested.length > 3 || signature(state.requested) !== signature(state.order.concat(state.unavailable))) {
          state.requested = state.order.concat(state.unavailable);
        }
        if (!Array.isArray(state.soldToday) || state.soldToday.length !== types.length || !state.soldToday.every((n) => Number.isInteger(n) && n >= 0 && n <= 9)) {
          state.soldToday = types.map(() => 0);
          if (state.phase === "summary" || state.phase === "bye") for (const id of state.order) state.soldToday[id]++;
        }
        const receipts = Array.isArray(state.receipts) ? state.receipts : [];
        state.receipts = state.daySales.map((total, i) => {
          const lines2 = receipts[i];
          return Array.isArray(lines2) && lines2.length <= 3 && lines2.every(isProduct) && totalOf({ order: lines2 }) === total ? lines2 : null;
        });
        state.shortages = Array.isArray(state.shortages) ? Array.from(new Set(state.shortages.filter(isProduct))) : [];
        if (!state.shortages.length && state.dayMissed && state.phase !== "hello") state.shortages = Array.from(new Set(state.unavailable));
        const cargo = state.shipment;
        if (cargo && isProduct(cargo.id) && Array.isArray(cargo.remaining) && ["opening", "delivery"].includes(phase)) {
          state.restock[cargo.id] = Math.min(limit - state.stock[cargo.id], cargo.remaining.length);
          if (state.restock[cargo.id]) state.phase = phase === "delivery" ? "delivery" : "arrival";
        }
        delete state.shipment;
        const reserved = state.reserved || [];
        state.reserved = types.map((_, id) => {
          const slots = reserved[id];
          if (Array.isArray(slots) && slots.length === state.restock[id] && new Set(slots).size === slots.length && slots.every((n) => Number.isInteger(n) && n >= state.stock[id] && n < limit)) return slots;
          return Array.from({ length: state.restock[id] }, (_2, i) => state.stock[id] + i);
        });
        if (isPlan(state.phase) && (!isProduct(state.focus) || state.phase !== planRoom(departmentFor(state.focus)) || state.stock[state.focus] === limit)) state.phase = "supplies";
        if (state.phase === "dispatch" && !pendingItems(state).length) state.phase = "evening";
        if (state.phase === "paused") state.phase = "closed";
        if (state.phase === "arrival") state.phase = "delivery";
        if (state.phase === "delivery") {
          const saved = Array.isArray(state.cargo) ? state.cargo : [];
          const slots = state.cargoSlots;
          state.cargo = [];
          state.cargoSlots = [];
          const counts = types.map(() => 0);
          for (const [index, id] of saved.entries()) {
            if (!isProduct(id) || counts[id] >= state.restock[id]) continue;
            if (!slots || slots[index] === -1) {
              state.cargo.push(id);
              state.cargoSlots.push(-1);
            } else if (!takeCargo(state, id, slots[index])) break;
            counts[id]++;
          }
        }
        if (state.phase === "delivery" && !pendingItems(state).length) state.phase = "opening";
        if (isReceiving(state.phase) && !departments[state.phase.slice(8)].some((id) => state.restock[id])) return receiveNext(state);
        if (!state.order.length && !state.unavailable.length && state.phase !== "bye") {
          state.order = [0, 1];
          state.requested = state.order.slice();
        }
        if (state.phase === "pay") {
          state.coins = state.coins.map((v) => v === "tray" ? "mat" : v);
          if (count(state, "drawer") > totalOf(state)) state.coins.fill("mat");
          if (count(state, "drawer") === totalOf(state)) state.phase = "quiz";
        }
        return state;
      }
      function nextRound(previous) {
        const stock = previous.stock.slice();
        const last = previous.requested || previous.order;
        const history = last.length ? [signature(last), ...previous.history].slice(0, 6) : [];
        function available() {
          const orders2 = [];
          function extend(items, first, sum) {
            if (items.length >= 2 && signature(items) !== history[0]) orders2.push(items);
            if (items.length === 3) return;
            for (let id = first; id < types.length; id++) {
              if (sum + prices[id] > limit || !previous.managed && items.filter((x) => x === id).length >= stock[id]) continue;
              extend(items.concat(id), id, sum + prices[id]);
            }
          }
          extend([], 0, 0);
          return orders2;
        }
        let orders = available();
        if (!orders.length) {
          stock.fill(10);
          orders = available();
        }
        const fresh = orders.filter((items) => !history.includes(signature(items)));
        if (fresh.length) orders = fresh;
        const order = pick(orders);
        const round = Object.assign(start(0, order), { stock, history, wallet: previous.wallet, served: previous.served, managed: previous.managed });
        if (round.managed) allocateOrder(round, order);
        const total = totalOf(round);
        const payments = [];
        for (let paid2 = total; paid2 <= limit; paid2++) if (paid2 !== previous.paid || total === limit) payments.push(paid2);
        const paid = !total || previous.served % 5 === 3 ? total : pick(payments);
        const continuing = previous.daySales.length < customersPerDay;
        round.customers = continuing && validCustomers(previous.customers) ? previous.customers.slice() : drawCustomers();
        round.paid = paid;
        round.coins = Array(paid).fill("mat");
        if (continuing) {
          round.daySales = previous.daySales.slice();
          round.receipts = previous.receipts.slice();
          round.shortages = previous.shortages.slice();
          round.dayMissed = previous.dayMissed || 0;
          round.soldToday = previous.soldToday.slice();
        }
        return round;
      }
      function shoppingProgress(s2) {
        return Array.from(new Set(s2.order), (id) => ({
          id,
          product: types[id],
          name: labels[id],
          want: s2.order.filter((x) => x === id).length,
          have: s2.basket.filter((slot) => kind(slot) === id).length
        }));
      }
      function extraItem(s2, index) {
        const id = kind(s2.basket[index]);
        return s2.basket.slice(0, index + 1).filter((slot) => kind(slot) === id).length > s2.order.filter((x) => x === id).length;
      }
      function ready(s2) {
        return s2.basket.length === s2.order.length && shoppingProgress(s2).every((item) => item.have === item.want);
      }
      function count(s2, place) {
        return s2.coins.filter((x) => x === place).length;
      }
      function choices(s2) {
        const answer = s2.paid - totalOf(s2);
        const first = Math.max(0, Math.min(answer - 1, limit - 2));
        return [first, first + 1, first + 2];
      }
      const correctTotal = (s2) => s2.answer === String(totalOf(s2));
      function change(s2, action, n, target) {
        const p = s2.phase, shopping = p === "map" || !!departments[p];
        const total = totalOf(s2);
        if (p === "hello" && !s2.order.length && action === "noSale") s2.phase = "bye";
        if ((p === "hello" && s2.order.length || shopping) && action === "map") s2.phase = "map";
        if (p === "map" && Object.prototype.hasOwnProperty.call(departments, action)) s2.phase = action;
        if (action === "add" && departments[p] && Number.isInteger(n) && n >= 0 && departments[p].includes(kind(n)) && Math.floor(n / 10) < s2.stock[kind(n)] && !s2.basket.includes(n) && s2.basket.length < 6) {
          s2.basket.push(n);
          s2.review = false;
        }
        if (shopping && action === "remove" && s2.basket.includes(n)) {
          s2.basket.splice(s2.basket.indexOf(n), 1);
          s2.review = false;
        }
        if (shopping && action === "checkout") {
          if (ready(s2)) s2.phase = "scan";
          else {
            s2.review = true;
            s2.help = true;
            s2.hint = false;
            if (s2.basket.some((_, i) => extraItem(s2, i))) return "בוא נבדוק את הסל.";
            return "בוא נבדוק את הרשימה.";
          }
        }
        if (action === "scan" && p === "scan" && Number.isInteger(n) && n >= 0 && n < s2.order.length && !s2.scan.includes(n)) {
          s2.scan.push(n);
          if (s2.scan.length === s2.order.length) s2.phase = "total";
        }
        if (action === "hint") {
          s2.hint = true;
          s2.help = false;
        }
        if (p === "total") {
          if (action === "key" && Number.isInteger(n) && n >= 0 && n <= 9) s2.answer = s2.answer === "1" && n === 0 ? "10" : String(n);
          if (action === "erase") s2.answer = "";
          if (action === "ok") {
            if (!correctTotal(s2)) {
              s2.answer = "";
              s2.help = true;
              return "בוא נספור יחד!";
            }
            s2.phase = "pay";
          }
        }
        if ((p === "pay" || p === "give") && action === "coin" && s2.coins[n] === "mat") {
          const goal = p === "pay" ? "drawer" : "tray";
          if (target !== goal) {
            s2.help = true;
            return goal === "drawer" ? "קודם לקופה." : "העודף למגש.";
          }
          s2.coins[n] = goal;
          if (p === "pay" && count(s2, "drawer") === total) s2.phase = "quiz";
          if (p === "give" && !count(s2, "mat")) s2.phase = "receipt";
        }
        if (p === "quiz" && action === "choose") {
          if (n !== count(s2, "mat")) {
            s2.help = true;
            return "בוא נספור שוב.";
          }
          s2.phase = n === 0 ? "receipt" : "give";
        }
        if (p === "receipt" && action === "deliver") s2.phase = "bye";
        if (p !== s2.phase) {
          s2.hint = false;
          s2.help = false;
          if (s2.phase === "bye") {
            s2.wallet += total;
            s2.daySales.push(total);
            s2.receipts.push(s2.order.slice());
            s2.shortages = Array.from(new Set(s2.shortages.concat(s2.unavailable)));
            s2.dayMissed += missedValue(s2);
            for (const id of s2.order) {
              s2.stock[id]--;
              s2.soldToday[id]++;
            }
            s2.served++;
          }
        }
      }
      if (typeof module !== "undefined") module.exports = { customerNames, drawCustomers, deliveryCrates, takeCargo, allocateOrder, missingItems, adjustRestock, missedValue, departmentFor, planRoom, receiveRoom, receiveUnit, pendingItems, shelfSize, newDay, advanceDay, dayIncome, customersPerDay, start, restore, nextRound, change, ready, count, shoppingProgress, choices, priceOf, totalOf, types, prices, departments, limit };
      const scenery = { supplies: "day-map.png", delivery: "facade.png", opening: "opening.jpg", summary: "sunset.jpg", dispatch: "facade.png", evening: "facade.png", closed: "facade.png", arrival: "facade.png", hello: "shop.webp", map: "map.png", fruit: "fruit.png", bread: "bread.png", veg: "veg.png", milk: "3.png", scan: "0.png", total: "0.png", pay: "1.png", quiz: "1.png", give: "1.png", receipt: "1.png", bye: "4.png" };
      for (const room of Object.keys(departments)) {
        scenery[planRoom(room)] = room === "milk" ? "order-board.jpg" : scenery[room];
        scenery[receiveRoom(room)] = scenery[room];
      }
      const nextRooms = { supplies: ["dispatch"], dispatch: ["evening"], evening: ["closed"], closed: ["delivery", "opening"], arrival: ["delivery"], opening: ["hello"], summary: ["supplies"], hello: ["map"], map: ["veg", "milk", "fruit", "bread", "scan"], veg: ["map", "scan"], milk: ["map", "scan"], bread: ["map", "scan"], fruit: ["map", "scan"], scan: ["pay"], pay: ["bye"], bye: ["hello"] };
      const legacyLayout = typeof CSS !== "undefined" && !CSS.supports("width", "1cqw");
      function assetPath(file) {
        if (legacyLayout && /^(opening|summary|delivery)\.jpg$/.test(file)) return "../supermarket-game/assets/legacy/" + file;
        if (legacyLayout && /^(map|bread|fruit|veg|[0134])\.png$/.test(file)) return "../supermarket-game/assets/legacy/" + file.replace(".png", ".jpg");
        if (legacyLayout && file === "shop.webp") return "../supermarket-game/assets/legacy/shop.jpg";
        if (legacyLayout && file.endsWith(".webp")) return "../supermarket-game/assets/legacy/" + file.replace(".webp", ".png");
        return "../supermarket-game/assets/" + file;
      }
      const activeMotion = /* @__PURE__ */ new WeakMap();
      let motionNumber = 0;
      function canMove(element) {
        return !!element && !matchMedia("(prefers-reduced-motion: reduce)").matches && (typeof element.animate === "function" || typeof document !== "undefined" && !!document.head);
      }
      function finishMotion(element) {
        const finish = activeMotion.get(element);
        if (finish) finish();
      }
      function playMotion(element, frames, options) {
        finishMotion(element);
        if (!canMove(element)) return Promise.resolve();
        if (element.animate && !legacyLayout) {
          const animation = element.animate(frames, options);
          if (animation.finished) {
            const finish = () => animation.finish();
            activeMotion.set(element, finish);
            return animation.finished.catch(() => {
            }).then(() => {
              if (activeMotion.get(element) === finish) activeMotion.delete(element);
            });
          }
          animation.cancel();
        }
        const name = "gameMotion" + ++motionNumber;
        const sheet = document.createElement("style");
        const rules = frames.map((frame, index) => {
          const pct = 100 * (frame.offset === void 0 ? index / (frames.length - 1) : frame.offset);
          const properties = Object.keys(frame).filter((key2) => key2 !== "offset").map((key2) => {
            const prop = key2 === "easing" ? "animation-timing-function" : key2;
            return prop + ":" + frame[key2];
          });
          return pct + "%{" + properties.join(";") + "}";
        });
        sheet.textContent = "@keyframes " + name + "{" + rules.join("") + "}";
        document.head.appendChild(sheet);
        return new Promise((resolve) => {
          const previous = element.style.animation;
          const finish = (event) => {
            if (event && event.animationName !== name) return;
            clearTimeout(timeout);
            element.removeEventListener("animationend", finish);
            if (options.fill === "forwards") {
              const last = frames[frames.length - 1];
              for (const key2 of Object.keys(last)) if (key2 !== "offset" && key2 !== "easing") element.style[key2] = last[key2];
            }
            element.style.animation = previous;
            sheet.remove();
            activeMotion.delete(element);
            resolve();
          };
          const delay = options.delay || 0;
          const timeout = setTimeout(finish, options.duration + delay + 120);
          activeMotion.set(element, finish);
          element.addEventListener("animationend", finish);
          element.style.animation = name + " " + options.duration + "ms " + (options.easing || "ease") + " " + delay + "ms both";
        });
      }
      const roomFrames = /* @__PURE__ */ new Map();
      let activePictures = /* @__PURE__ */ new Map();
      const toolbarPath = legacyLayout ? "../supermarket-game/assets/legacy/toolbar.jpg" : "../supermarket-game/assets/toolbar.png";
      function loadPicture(url, image = new Image(), decode = true) {
        return new Promise((resolve, reject) => {
          let decoding = false, finished = false, fallback;
          function finish(error) {
            if (finished) return;
            finished = true;
            clearTimeout(timeout);
            clearTimeout(fallback);
            if (check !== null) clearInterval(check);
            image.onload = image.onerror = null;
            if (error) reject(error);
            else resolve(image);
          }
          function loaded() {
            if (decoding || finished) return;
            decoding = true;
            if (!decode) return finish();
            function drawSample() {
              if (finished) return;
              try {
                const sample = document.createElement("canvas");
                sample.width = sample.height = 1;
                sample.getContext("2d").drawImage(image, 0, 0, 1, 1);
                finish();
              } catch (error) {
                finish(error);
              }
            }
            if (typeof image.decode === "function") {
              if (legacyLayout) fallback = setTimeout(drawSample, 700);
              image.decode().then(() => finish(), () => legacyLayout ? drawSample() : finish(new Error("Cannot decode " + url)));
            } else if (legacyLayout) drawSample();
            else finish();
          }
          function checkSize() {
            if (image.complete && image.naturalWidth > 0) loaded();
          }
          const timeout = setTimeout(() => finish(new Error("Timed out loading " + url)), 15e3);
          const check = typeof setInterval === "function" ? setInterval(checkSize, 150) : null;
          image.onload = loaded;
          image.onerror = () => finish(new Error("Cannot load " + url));
          if (!image.getAttribute || image.getAttribute("src") !== url) image.src = url;
          checkSize();
        });
      }
      function prepareRoom(room) {
        const file = scenery[room];
        if (roomFrames.has(file)) {
          const cached = roomFrames.get(file);
          roomFrames.delete(file);
          roomFrames.set(file, cached);
          return cached;
        }
        const url = assetPath(file);
        const loading = loadPicture(url).catch((error) => {
          if (legacyLayout && file.endsWith(".png")) return loadPicture("../supermarket-game/assets/" + file);
          if (legacyLayout && room === "hello") return loadPicture("../supermarket-game/assets/legacy/shop.png");
          throw error;
        });
        roomFrames.set(file, loading);
        if (roomFrames.size > (legacyLayout ? 2 : 4)) roomFrames.delete(roomFrames.keys().next().value);
        loading.catch(() => {
          if (roomFrames.get(file) === loading) roomFrames.delete(file);
        });
        return loading;
      }
      function warmRooms(room) {
        const next = nextRooms[room] || [];
        if (room === "map") return;
        if (room === "bye" && typeof s !== "undefined" && s.daySales.length === customersPerDay) {
          prepareRoom("summary");
          return;
        }
        if (room === "delivery" && typeof s !== "undefined" && pendingItems(s).length) prepareRoom(receiveRoom(departmentFor(pendingItems(s)[0])));
        if (next.length) prepareRoom(next[0]);
      }
      async function preparePictures(room, urls) {
        const pictures = /* @__PURE__ */ new Map();
        const pending = Array.from(/* @__PURE__ */ new Set([toolbarPath, ...urls]));
        const background = await prepareRoom(room);
        pictures.set(assetPath(scenery[room]), background);
        async function loadNext() {
          while (pending.length) {
            const url = pending.shift();
            const cached = activePictures.get(url);
            const image = cached && cached.complete && cached.naturalWidth ? cached : await loadPicture(url);
            pictures.set(url, image);
          }
        }
        await Promise.all(Array.from({ length: legacyLayout ? 2 : 4 }, loadNext));
        return pictures;
      }
      function camera(stage2, from, to) {
        if (legacyLayout || !canMove(stage2)) return;
        const origin = { fruit: 19, veg: 41, milk: 62, bread: 82 };
        const returning = to === "map" && origin[from];
        const focus = origin[to] || returning || (to === "scan" ? 22 : 50);
        const layer = stage2.cloneNode(true);
        layer.removeAttribute("id");
        layer.className = "previousRoom";
        layer.setAttribute("aria-hidden", "true");
        layer.inert = true;
        stage2.after(layer);
        const timing = { duration: returning ? 730 : 850, easing: "cubic-bezier(.32,.05,.18,1)" };
        layer.style.transformOrigin = stage2.style.transformOrigin = focus + "% 38%";
        playMotion(stage2, [{ transform: "scale(" + (returning ? 1.38 : 1.065) + ")" }, { transform: "scale(1)" }], timing);
        const movement = playMotion(layer, [
          { opacity: 1, transform: "scale(1)" },
          { opacity: 0.96, offset: 0.27 },
          { opacity: 0, transform: "scale(" + (returning ? 1.03 : 1.42) + ")" }
        ], timing);
        return movement.then(() => {
          layer.remove();
          stage2.style.transformOrigin = "";
        });
      }
      const guideProfile = {
        language: "he-IL",
        preferredVoice: "",
        rate: 0.88,
        clips: {}
      };
      async function speakGuide(text, turn) {
        const file = guideProfile.clips[text];
        const current = () => turn === voiceTurn && !muted && !document.hidden;
        const fallback = () => {
          if (current()) return speakOnDevice(text, false);
        };
        if (!current()) return;
        if (!file || !AudioEngine) return fallback();
        try {
          wakeAudio();
          if (!audio) return fallback();
          const data = await recording(file);
          if (!current()) return;
          await playVoiceClip(data.slice(0), 1, turn);
        } catch (error) {
          fallback();
        }
      }
      function equation(state) {
        const prices2 = state.scan.map((index) => priceOf(state, index)).join(" + ");
        return state.phase === "total" ? prices2 + " = " + (state.answer || "?") : prices2;
      }
      function receipt(state) {
        const price = (value) => '<span class="receiptPrice">' + pic("coin") + value + "</span>";
        const rows = state.scan.map((index) => "<div>" + pic(types[state.order[index]]) + price(priceOf(state, index)) + "</div>");
        const total = totalOf(state);
        const label = state.scan.map((index) => labels[state.order[index]] + ", " + coinWords(priceOf(state, index))).join(". ");
        const paper = '<span class="paper' + (state.order.length === 3 ? " three" : "") + '"><span class="brand">' + visitorPic(visitorIndex(state)) + shopText("קבלה") + "</span>" + rows.join("") + '<div><span class="totalLabel">' + shopText("סה") + "״" + shopText("כ") + "</span>" + price(total) + "</div></span>";
        return btn("deliver", "מסירת קבלה. " + label + ". סך הכל " + total + " מטבעות", paper, "receipt");
      }
      function scanSlot(state, i) {
        const three = state.order.length === 3;
        return loc(three ? 46 + i * 5.3 : 47 + i * 7, 26, three ? 6.3 : 8, 13);
      }
      async function advanceBelt(positions) {
        const belt = $(".belt");
        if (!canMove(belt)) return;
        const slides = [];
        for (const item of stage.querySelectorAll("[data-a=scan]")) {
          const previous = positions.get(item.dataset.n);
          if (!previous) continue;
          const dx = previous.left - item.getBoundingClientRect().left;
          if (dx > 0) slides.push([item, dx]);
        }
        if (!slides.length) return;
        belt.classList.add("advancing");
        const options = { duration: 420, easing: "ease-in-out" };
        try {
          await Promise.all(slides.map(([item, dx]) => playMotion(item, [
            { transform: "translateX(" + dx + "px)" },
            { transform: "none" }
          ], options)));
        } finally {
          belt.classList.remove("advancing");
        }
      }
      async function scanItem(button, from, i) {
        const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
        const scanner = $(".scanner");
        const area = stage.getBoundingClientRect();
        const item = button.querySelector("img").cloneNode();
        item.className = "reading";
        stage.append(item);
        const left = from.left + from.width / 2 - area.left;
        const top = from.top + from.height / 2 - area.top;
        const at = (x, y, scale) => ({
          transform: "translate(-50%,-50%) translate(" + (x - area.width * 0.5) + "px," + (y - area.height * 0.61) + "px) scale(" + scale + ")"
        });
        button.style.visibility = "hidden";
        const move = async (frames, duration) => {
          if (!reduced) await playMotion(item, frames, { duration, fill: "forwards", easing: "ease-in-out" });
        };
        const center = at(area.width * 0.5, area.height * 0.61, 1.18);
        try {
          await move([at(left, top, 1), center], left > area.width * 0.67 ? 430 : 150);
          scanner.classList.add("readingNow");
          beep(1320);
          if (!reduced) setTimeout(() => {
            if (scanner.isConnected && !document.hidden) beep(1760);
          }, 85);
          const price = document.createElement("div");
          price.className = "pricePop";
          price.innerHTML = pic("coin") + priceOf(s, i);
          scanner.append(price);
          await move([center, center], 480);
          scanner.classList.remove("readingNow");
          await move([center, at(area.width * 0.5, area.height * 0.41, 0.94), at(area.width * (s.order.length === 3 ? 0.4915 + 0.053 * i : 0.51 + 0.07 * i), area.height * 0.33, 0.64)], 350);
        } finally {
          item.remove();
          scanner.textContent = "";
          scanner.classList.remove("readingNow");
          button.style.visibility = "";
        }
      }
      function printReceipt() {
        const paper = $(".receipt");
        if (!canMove(paper)) return;
        paper.style.overflow = "hidden";
        playMotion(paper.firstElementChild, [
          { transform: "translateY(100%)" },
          { transform: "translateY(0)" }
        ], { duration: 950, easing: "ease-out" }).then(() => {
          paper.style.overflow = "";
        });
        for (let tick = 0; tick < 7; tick++) {
          setTimeout(() => {
            if (paper.isConnected && s.phase === "receipt" && !document.hidden) beep(230 + tick % 2 * 60);
          }, tick * 110);
        }
      }
      function customerBasket(state) {
        const rim = '<div class="customerRim"></div>';
        if (!visitorIndex(state) && recordedOrder(state)) return rim;
        const goods = state.order.map((id) => pic(types[id])).join("");
        return '<div class="emptyBasket"></div><div class="customerGoods">' + goods + "</div>" + rim;
      }
      function receiptStub() {
        return '<div class="basketReceipt" role="img" aria-label="קבלה בסל"></div>';
      }
      async function handOver(paper) {
        const motion = canMove(paper);
        if (motion) {
          finishMotion(paper.firstElementChild);
          paper.style.overflow = "";
          const destination = visitorIndex(s) ? "translate(38rem,-9.6rem) rotate(9deg) scale(.25)" : "translate(41.3rem,-9.6rem) rotate(9deg) scale(.25)";
          await playMotion(paper, [
            { transform: "rotate(-4deg)" },
            { transform: "translate(23rem,-13rem) rotate(6deg) scale(.65)", offset: 0.52 },
            { transform: destination }
          ], { duration: 800, easing: "ease-in-out", fill: "forwards" });
        }
        paper.remove();
        stage.insertAdjacentHTML("beforeend", receiptStub());
        if (motion) {
          await playMotion(stage.querySelector(".basketReceipt"), [
            { transform: "translateY(-3rem) rotate(9deg)" },
            { transform: "rotate(9deg)" }
          ], { duration: 330, easing: "ease-out" });
        }
        if (motion) await new Promise((resolve) => setTimeout(resolve, legacyLayout ? 280 : 650));
      }
      async function creditShop(balance, count2) {
        const tag = $(".tag");
        if (!canMove(tag)) return;
        const value = tag.querySelector("span");
        const target = tag.querySelector("img").getBoundingClientRect();
        value.textContent = balance - count2;
        const flights = Array.from({ length: count2 }, async (_, index) => {
          const coin = tag.querySelector("img").cloneNode();
          coin.className = "earning";
          stage.append(coin);
          const start2 = coin.getBoundingClientRect();
          const dx = target.left + target.width / 2 - start2.left - start2.width / 2;
          const dy = target.top + target.height / 2 - start2.top - start2.height / 2;
          await playMotion(coin, [
            { transform: "translate(0,0) scale(.6)", opacity: 0 },
            { transform: "translate(15rem,-15rem) scale(1.12)", opacity: 1, offset: 0.32 },
            { transform: "translate(" + dx + "px," + dy + "px) scale(.85)", opacity: 1 }
          ], { delay: index * Math.min(230, 650 / count2), duration: 680, fill: "both", easing: "ease-in-out" });
          coin.remove();
          if (!tag.isConnected) return;
          value.textContent = balance - count2 + index + 1;
          playMotion(tag, [{ transform: "scale(1)" }, { transform: "scale(1.08)" }, { transform: "scale(1)" }], { duration: 190 });
          if (!document.hidden) beep(640 + index * 155);
        });
        await Promise.all(flights);
        value.textContent = balance;
      }
      var _a;
      const runningVersion = typeof document !== "undefined" && document.currentScript ? (_a = (new URL(document.currentScript.src).searchParams.get("v") || "").match(/^play[0-9]+$/)) == null ? void 0 : _a[0] : "";
      let readyVersion = "";
      function applyUpdate(newRound = false) {
        if (supplyDemo || milkDemo || !readyVersion || readyVersion === runningVersion || document.hidden || !newRound && busy || !["opening", "hello"].includes(s.phase) || welcomed) return;
        const target = readyVersion;
        readyVersion = "";
        if (new URL(location.href).searchParams.get("updated") === target) return;
        location.replace("./?updated=" + encodeURIComponent(target));
        return true;
      }
      function checkForUpdates() {
        return;
        const workers = navigator.serviceWorker;
        const script = "./sw.js" + (legacyLayout ? "?legacy=1" : "");
        function askVersion() {
          if (workers.controller) workers.controller.postMessage("shop-version");
        }
        workers.addEventListener("controllerchange", askVersion);
        workers.addEventListener("message", (event) => {
          if (event.source !== workers.controller || !event.data || !event.data.shopVersion) return;
          readyVersion = event.data.shopVersion;
          applyUpdate();
        });
        function check() {
          if (document.hidden) return;
          askVersion();
          workers.register(script, { updateViaCache: "none" }).then((registration) => {
            if (!registration.installing) return registration.update();
          }).catch((error) => console.warn("Offline update unavailable", error));
        }
        document.addEventListener("visibilitychange", check);
        window.addEventListener("pageshow", (event) => {
          if (event.persisted) check();
        });
        check();
      }
      const $ = (q) => document.querySelector(q);
      const stage = $("#stage");
      const bar = $("#bar");
      const out = $("output");
      const demo = typeof location !== "undefined" && new URL(location.href).searchParams.get("demo");
      const milkDemo = demo === "milk";
      const supplyDemo = demo === "supply";
      const key = supplyDemo ? "shop-supply-demo" : milkDemo ? "shop-stock-milk-demo" : "shopping-preview-1";
      const voice = window.speechSynthesis;
      let s;
      let muted = false;
      let drag;
      let timer;
      let audio;
      let busy = false;
      if (supplyDemo) {
        s = start();
        s.phase = "summary";
        s.wallet = 76;
        s.served = 3;
        s.daySales = [3, 6, 7];
        s.receipts = [[0, 1], [5, 5], [2, 2, 5]];
        s.stock[5] = 1;
        s.stock[2] = 8;
        s.stock[8] = 9;
      }
      if (milkDemo) {
        s = newDay();
        s.phase = "delivery";
        s.restock[5] = 9;
        s.stock[5] = 1;
      }
      try {
        s = JSON.parse(sessionStorage.getItem(key)) || s;
        muted = sessionStorage.getItem(key + "-mute") === "1";
      } catch (error) {
      }
      const pic = (x) => '<img draggable="false" alt="" src="' + assetPath(x + (x === "coin" ? ".png" : ".webp")) + '">';
      const loc = (x, y, w, h) => 'style="left:' + x + "%;top:" + y + "%;width:" + w + "%;height:" + h + '%"';
      const btn = (a, label, content, cls = "", pos = "", n = -1) => '<button aria-label="' + label + '" data-a="' + a + '" data-n="' + n + '" class="' + cls + '" ' + pos + ">" + content + "</button>";
      const box = (pos, c, cls = "") => "<div " + pos + ' class="' + cls + '">' + c + "</div>";
      if (s) s = restore(s);
      else {
        s = newDay();
        save();
      }
      const orderWords = [
        ["מלפפון אחד", "שני מלפפונים", "שלושה מלפפונים"],
        ["יוגורט אחד", "שני יוגורטים", "שלושה יוגורטים"],
        ["תפוח אחד", "שני תפוחים", "שלושה תפוחים"],
        ["בננה אחת", "שתי בננות", "שלוש בננות"],
        ["עגבנייה אחת", "שתי עגבניות", "שלוש עגבניות"],
        ["קרטון חלב אחד", "שני קרטוני חלב", "שלושה קרטוני חלב"],
        ["גבינה אחת", "שתי גבינות", "שלוש גבינות"],
        ["כיכר לחם אחת", "שתי כיכרות לחם", "שלוש כיכרות לחם"],
        ["ביצה אחת", "שתי ביצים", "שלוש ביצים"]
      ];
      const number = ["אפס", "אחד", "שניים", "שלושה", "ארבעה", "חמישה", "שישה", "שבעה", "שמונה", "תשעה", "עשרה"];
      const feminine = ["אפס", "אחת", "שתיים", "שלוש", "ארבע", "חמש", "שש", "שבע", "שמונה", "תשע", "עשר"];
      const counted = (id, n) => ([3, 4, 6, 7, 8].includes(id) ? feminine : number)[n];
      const coinWords = (n) => {
        if (n === 1) return "מטבע אחד";
        if (n === 2) return "שני מטבעות";
        if (n === 11) return "אחד עשר מטבעות";
        if (n === 12) return "שנים עשר מטבעות";
        if (n < 20 && n > 12) return number[n - 10] + " עשר מטבעות";
        if (n === 30) return "שלושים מטבעות";
        if (n >= 20) return "עשרים" + (n === 20 ? "" : " ו" + number[n - 20]) + " מטבעות";
        return number[n] + " מטבעות";
      };
      function orderText() {
        const list = requestItems().map((item) => orderWords[item.id][item.want - 1].replace(/ (אחד|אחת)$/, ""));
        const items = list.length === 1 ? list[0] : list.slice(0, -1).join(", ") + " ו" + list[list.length - 1];
        return visitor().request(items);
      }
      const lines = {
        get hello() {
          return orderText();
        },
        veg: "ירקות",
        milk: "מוצרי חלב",
        bread: "לחם וביצים",
        fruit: "פירות",
        scan: "סרוק את המוצרים",
        total: "כמה הכול עולה?",
        get pay() {
          return "שים " + coinWords(totalOf(s)) + " בקופה.";
        },
        quiz: "כמה עודף מגיע לי?",
        give: "החזר את העודף.",
        receipt: "תן את הקבלה."
      };
      function changeExplanation() {
        return number[s.paid] + " פחות " + number[totalOf(s)] + " שָׁוֶה " + number[s.paid - totalOf(s)] + ".";
      }
      let pendingVoice;
      let finishSpeech;
      let speechSource;
      let voiceTurn = 0;
      let welcomed = false;
      const recordings = /* @__PURE__ */ new Map();
      const characterRates = { 0: 1.25, 1: 1.2, 2: 1.23, 5: 1.25 };
      function recording(name) {
        if (!recordings.has(name)) {
          const data = fetch("../supermarket-game/audio/" + name).then((response) => {
            if (!response.ok) throw Error("Missing voice recording");
            return name.endsWith(".json") ? response.json() : response.arrayBuffer();
          });
          recordings.set(name, data);
          data.catch(() => recordings.delete(name));
        }
        return recordings.get(name);
      }
      async function characterClip(id) {
        if (typeof id === "number") return (await recording(id + ".wav")).slice(0);
        const [index, pack] = await Promise.all([recording("orders-index.json"), recording("orders.bin")]);
        const [start2, end] = index[id];
        return pack.slice(start2, end);
      }
      async function playVoiceClip(data, rate, turn) {
        const buffer = await new Promise((resolve, reject) => audio.decodeAudioData(data, resolve, reject));
        if (turn !== voiceTurn || document.hidden) return;
        const source = speechSource = audio.createBufferSource();
        source.buffer = buffer;
        source.playbackRate.value = rate;
        source.connect(audio.destination);
        try {
          await new Promise((resolve) => {
            source.onended = resolve;
            source.start(0);
          });
        } finally {
          source.disconnect();
          if (speechSource === source) speechSource = null;
        }
      }
      const visitors = [
        { label: "טריצרטופס", greeting: "איזה כיף נועם!", bye: "תודה נועם! ביי!", request: (items) => "אפשר " + items + "?" },
        { label: "סטגוזאורוס", pitch: 0.94, rate: 1.1, greeting: "שלום נועם.", bye: "תודה רבה! יום נעים.", request: (items) => "אשמח לקבל " + items + "." },
        { label: "שועלון", pitch: 1.48, rate: 1.1, greeting: "היי נועם!", bye: "תודה נועם! ביי!", request: (items) => "אני מחפש " + items + "." },
        { label: "דורבן", pitch: 1.22, rate: 1.16, greeting: "שלום נועם.", bye: "תודה נועם! איזה כיף!", request: (items) => "אפשר בבקשה " + items + "?" },
        { label: "ג׳ירפה", pitch: 1.15, rate: 1.14, greeting: "שלום נועם!", bye: "תודה! נתראה בקרוב.", request: (items) => "אני צריכה " + items + ", בבקשה." },
        { label: "צב", pitch: 0.86, rate: 1.1, greeting: "היי נועם.", bye: "תודה! אני יוצא לדרך.", request: (items) => "אפשר " + items + ", בבקשה?" }
      ].map((profile, index) => __spreadProps(__spreadValues({}, profile), { name: customerNames[index] }));
      const visitorSlot = (state) => state.daySales.length - (state.phase === "bye" ? 1 : 0);
      const visitorIndex = (state) => state.customers[visitorSlot(state)];
      const visitor = () => visitors[visitorIndex(s)] || visitors[0];
      const visitorPic = (index) => visitors[index].name === "triceratops" ? pic("triceratops") : '<img draggable="false" alt="' + visitors[index].label + '" src="../supermarket-game/assets/' + visitors[index].name + '.png">';
      const visitorScenes = { map: "map", scan: "scan", total: "scan", pay: "pay", quiz: "pay", give: "pay", receipt: "pay", bye: "bye" };
      function visitorArt(phase) {
        const index = visitorIndex(s);
        if (!index) return "";
        const scene = visitorScenes[phase];
        if (!scene) return "";
        const art = '<img class="visitorBackdrop" src="../supermarket-game/assets/visitor-' + scene + '.png" alt="">';
        return art + box("", visitorPic(index), "visitor visitor-" + scene + " " + visitor().name);
      }
      const customerLine = (text, id) => ({ text, id, profile: visitor() });
      function characterSpeech(ids, followUp) {
        const profile = visitor();
        const steps = ids.map((id) => customerLine(id === 0 ? profile.greeting : id === 5 ? profile.bye : id === 2 ? profile === visitors[0] ? "רגע, מה זה?" : "רגע, יש פה משהו נוסף." : orderText(), id));
        if (followUp) steps.push(customerLine(followUp));
        return speakSteps(steps, s.phase === "hello");
      }
      async function speakSteps(steps, ordering = false) {
        stopVoice();
        if (muted || document.hidden) return;
        const turn = voiceTurn;
        if (ordering) bar.classList.add("ordering");
        try {
          for (const step of steps) {
            if (turn !== voiceTurn || document.hidden) return;
            if (s.phase === "pay" && stage.dataset) {
              stage.dataset.speaking = typeof step === "string" ? "price" : "payment";
            }
            if (typeof step === "string") await speakGuide(step, turn);
            else await speakCustomer(step, turn);
          }
        } finally {
          if (turn === voiceTurn && stage.dataset) delete stage.dataset.speaking;
          if (ordering && turn === voiceTurn) bar.classList.remove("ordering");
        }
      }
      async function speakCustomer({ text, id, profile }, turn) {
        if (profile === visitors[0] && id !== void 0 && AudioEngine) {
          try {
            wakeAudio();
            if (audio) {
              const data = await characterClip(id);
              if (turn !== voiceTurn || document.hidden) return;
              return await playVoiceClip(data, characterRates[id] || characterRates[1], turn);
            }
          } catch (error) {
            if (turn !== voiceTurn || document.hidden) return;
          }
        }
        return speakOnDevice(text, true, profile);
      }
      function requestOrder() {
        const first = !welcomed && s.phase === "hello";
        welcomed = true;
        const requested = s.requested || s.order;
        const id = recordedOrder({ order: requested }) ? 1 : requested.slice().sort().join("");
        if (visitor() === visitors[0] && !muted && AudioEngine && typeof id === "string") {
          recording("orders-index.json");
          recording("orders.bin");
        }
        characterSpeech(first ? [0, id] : [id], shortageMessage());
      }
      function stopVoice() {
        voiceTurn++;
        if (stage.dataset) delete stage.dataset.speaking;
        if (finishSpeech) finishSpeech();
        if (speechSource) {
          speechSource.stop();
          speechSource = null;
        }
        clearTimeout(pendingVoice);
        if (bar.classList) bar.classList.remove("ordering");
        if (voice) voice.cancel();
      }
      function say(t, customer = false) {
        return speakSteps([customer ? { text: t } : t]);
      }
      function customerVoice(voices, profile) {
        if (!profile || !voices.length) return;
        const preferred = voices.find((v) => v.name === profile.voiceName);
        if (preferred) return preferred;
        const female = voices.find((v) => /carmit|karmit|hila|female|כרמית|הילה/i.test(v.name + " " + v.voiceURI));
        if (profile.name === "giraffe") return female || voices.find((v) => v !== voices[0]);
        const primary = voices.find((v) => v.localService) || voices[0];
        if (profile.name === "fox") return primary;
        const alternatives = voices.filter((v) => v !== primary && v !== female);
        const index = ["stegosaurus", "porcupine", "turtle", "triceratops"].indexOf(profile.name);
        return alternatives[index];
      }
      function speakOnDevice(t, customer, profile) {
        if (!voice) return;
        const turn = voiceTurn;
        return new Promise((resolve) => {
          const finish = () => {
            if (finishSpeech === finish) finishSpeech = null;
            resolve();
          };
          finishSpeech = finish;
          function speak(attempt) {
            if (turn !== voiceTurn || document.hidden) return finish();
            const voices = voice.getVoices();
            const preferred = !customer && guideProfile.preferredVoice;
            const hebrew = voices.filter((v2) => /^(he|iw)/i.test(v2.lang));
            const defaultVoice = hebrew.find((v2) => v2.localService) || hebrew[0];
            const selected = customer ? customerVoice(hebrew, profile) : null;
            const v = voices.find((v2) => preferred && v2.name === preferred) || selected || defaultVoice;
            if (!v && attempt < 20) {
              pendingVoice = setTimeout(() => speak(attempt + 1), 100);
              return;
            }
            const spoken = t.replace(/סופר/g, "סוּפֶּר").replace(/(ו?)בננ(ה|ות)/g, (_, prefix, end) => (prefix ? "וּ" : "") + "בָּנָנ" + (end === "ה" ? "ָה" : "וֹת"));
            const u = new SpeechSynthesisUtterance(spoken);
            if (v) u.voice = v;
            u.lang = customer ? "he-IL" : guideProfile.language;
            u.rate = customer ? 1.14 : guideProfile.rate;
            if (customer) u.pitch = 1.35;
            if (profile && profile.pitch) {
              u.pitch = profile.name === "giraffe" && !selected ? 1.32 : profile.pitch;
              u.rate = profile.rate;
            }
            u.onend = u.onerror = finish;
            voice.speak(u);
          }
          speak(0);
        });
      }
      async function celebrateTotal() {
        busy = true;
        const text = "נכון! הכול עולה " + coinWords(totalOf(s)) + ".";
        const display = $(".equation");
        if (display && display.classList) display.classList.add("solved");
        out.textContent = text;
        try {
          if (muted || !voice && !guideProfile.clips[text]) await sleep(750);
          else {
            const speech = say(text);
            const turn = voiceTurn;
            const timeout = setTimeout(() => {
              if (turn === voiceTurn) stopVoice();
            }, 8e3);
            try {
              await speech;
            } finally {
              clearTimeout(timeout);
            }
          }
        } finally {
          if (display && display.classList) display.classList.remove("solved");
          busy = false;
        }
      }
      function payPrompt() {
        const steps = [];
        if (!count(s, "drawer")) steps.push(customerLine("הנה " + coinWords(s.paid) + "!", "paid" + s.paid));
        const missing = totalOf(s) - count(s, "drawer");
        steps.push(missing === totalOf(s) ? lines.pay : "עוד " + coinWords(missing) + " לקופה.");
        return speakSteps(steps);
      }
      function repeatCheckout() {
        if (s.phase === "pay") return payPrompt();
        if (s.phase === "quiz") return speakSteps([number[s.paid] + " פחות " + number[totalOf(s)] + ".", customerLine(lines.quiz, "change")]);
        if (s.phase === "total") return speakSteps([s.scan.map((i) => number[priceOf(s, i)]).join(" ועוד ") + ".", lines.total]);
        if (s.phase === "give" || s.phase === "receipt") return speakSteps([changeExplanation(), lines[s.phase]]);
        if (s.phase === "scan") return say(lines.scan);
      }
      const AudioEngine = window.AudioContext || window.webkitAudioContext;
      function wakeAudio() {
        if (muted || !AudioEngine) return;
        try {
          if (!audio) audio = new AudioEngine();
          if (audio.state === "suspended" || audio.state === "interrupted") audio.resume();
        } catch (error) {
          audio = null;
        }
      }
      function beep(freq = 610) {
        if (muted || !AudioEngine) return;
        wakeAudio();
        if (!audio) return;
        let osc = audio.createOscillator(), g = audio.createGain();
        osc.frequency.value = freq;
        osc.connect(g);
        g.connect(audio.destination);
        g.gain.value = 0.07;
        g.gain.exponentialRampToValueAtTime(1e-3, audio.currentTime + 0.16);
        osc.start();
        osc.stop(audio.currentTime + 0.17);
      }
      let feedback = "";
      function banner() {
        out.textContent = feedback || (["scan", "total", "pay", "quiz", "give", "receipt"].includes(s.phase) ? lines[s.phase] : "");
      }
      function flash(t, ms) {
        clearTimeout(timer);
        feedback = t;
        banner();
        timer = setTimeout(() => {
          feedback = "";
          banner();
        }, ms);
      }
      function note(t) {
        flash(t, 3500);
        say(t);
      }
      const hintButton = () => btn("hint", "רמז", "", "tile lamp" + (s.help ? " call" : ""));
      function settle(item, from, dragged) {
        if (!canMove(item) || !from) return;
        const dest = item.getBoundingClientRect();
        const dx = from.left + from.width / 2 - dest.left - dest.width / 2;
        const dy = from.top + from.height / 2 - dest.top - dest.height / 2;
        const arc = Math.min(stage.clientHeight * 0.21, Math.hypot(dx, dy) * 0.31);
        const start2 = Math.min(from.width, from.height) / Math.min(dest.width, dest.height);
        const at = (x, y, scale, angle) => "translate(" + x + "px," + y + "px) rotate(" + angle + "deg) scale(" + scale + ")";
        playMotion(item, [
          { transform: at(dx, dy, start2, 0), easing: "ease-out" },
          { transform: at(dx * 0.52, dy * 0.52 - arc, 1.09, dx > 0 ? -8 : 8), offset: 0.42, easing: "ease-in" },
          { transform: "scale(1.05,.93)", offset: 0.76, easing: "ease-out" },
          { transform: "translateY(-5%) scale(.98,1.02)", offset: 0.88 },
          { transform: "none" }
        ], { duration: dragged ? 320 : 530 });
      }
      function shoppingNote(map) {
        const items = shoppingProgress(s);
        const complete = ready(s);
        const description = items.map((i) => i.want + " " + i.name + (i.have === i.want ? " נאסף" : "")).join(", ");
        const cards = items.map(({ product, have, want }) => {
          const done = have === want;
          const mark = done ? '<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-11" fill="none" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>' : "";
          return '<span class="requestItem' + (done ? " collected" : !have && s.hint ? " missing" : "") + '"><i>' + pic(product) + (done ? "<em>" + mark + "</em>" : "") + '</i><b dir="ltr">' + want + "</b></span>";
        }).join("");
        return btn(
          "order",
          "רשימת קניות, " + description + (complete ? ", ההזמנה מוכנה" : ""),
          cards,
          "shoppingNote" + (items.length === 3 ? " many" : "") + (complete ? " allDone" : ""),
          map ? loc(36, 1, 28, 13) : loc(73, 16, 26, 19)
        );
      }
      function drawerSlot(index, total) {
        const column = index % 3;
        const row = Math.floor(index / 3);
        const rows = Math.ceil(total / 3);
        const offset = (row - (rows - 1) / 2) * (rows === 3 ? 19.5 : 28);
        const left = 17.5 + 28 * column + offset * 0.18;
        const top = 44 - 5 * column + offset;
        return 'style="left:' + left + "%;top:" + top + '%"';
      }
      const stockNames = ["מלפפונים", "גביעי יוגורט", "תפוחים", "בננות", "עגבניות", "קרטוני חלב", "גבינות", "כיכרות לחם", "ביצים"];
      const vanImage = () => '<img draggable="false" alt="" src="../supermarket-game/assets/delivery-van.png">';
      const dayButton = (action, title, icon = "", cls = "") => btn(action, title, icon + shopText(title), "ivory " + cls);
      const dayPhases = ["summary", "supplies", "dispatch", "evening", "closed", "arrival", "delivery", "opening"];
      const dayScreen = (phase) => dayPhases.includes(phase) || isPlan(phase) || isReceiving(phase);
      const missingIn = (room) => departments[room].filter((id) => s.stock[id] < limit);
      const stockLeft = (id) => limit - s.stock[id] - s.restock[id];
      const allOrdered = () => s.stock.every((_, id) => stockLeft(id) === 0);
      function shelfPrompt() {
        const id = s.focus;
        if (allOrdered()) return "ההזמנה מוכנה!";
        if (!stockLeft(id)) return "הזמנו הכול למדף הזה.";
        return s.stock[id] === 0 ? "המדף ריק. מה נזמין?" : "מה חסר כאן?";
      }
      const shortagePrompt = () => s.shortages.length ? "הלקוח רצה גם " + labels[s.shortages[0]] + "." : "";
      const celebration = () => dayIncome(s) ? "הרווחת היום " + coinWords(dayIncome(s)) + "!" : "סיימנו להיום.";
      function dayPrompt() {
        if (isPlan(s.phase)) return shelfPrompt();
        if (s.phase === "supplies") return allOrdered() ? "ההזמנה מוכנה!" : "מה חסר לנו במדפים?";
        return {
          opening: "בוקר טוב! בוא נפתח את הסופר.",
          summary: celebration(),
          dispatch: "תן את ההזמנה לפילון.",
          evening: "בוא נסגור את הסופר.",
          closed: "לילה טוב!",
          arrival: "המשלוח הגיע!",
          delivery: s.cargo && s.cargo.length === s.restock.reduce((sum, n) => sum + n, 0) ? "בוא נכניס את העגלה." : "גע במוצר כדי להעביר אותו לעגלה."
        }[s.phase];
      }
      function shortageMessage() {
        if (!s.unavailable.length) return "";
        return s.order.length ? "ניקח את מה שיש." : "נתראה בפעם הבאה!";
      }
      function requestItems() {
        return shoppingProgress({ order: s.requested || s.order, basket: [] });
      }
      function nextCustomerButton(action, title) {
        const icon = title === "סיכום היום" ? pic("coin") : visitorPic(s.customers[visitorSlot(s) + 1]);
        return dayButton(action, title, icon, "orderReady");
      }
      function customerProgress() {
        const marks = Array.from({ length: customersPerDay }, (_, i) => {
          const served = i < s.daySales.length;
          return '<span class="portrait' + (served ? " served" : "") + '">' + visitorPic(s.customers[i]) + (served ? "<b>✓</b>" : "") + "</span>";
        }).join("");
        return box(loc(1.6, 2.4, 18, 10.5), marks, "customerProgress");
      }
      function daySummary() {
        const tickets = s.daySales.map((sale, i) => {
          const products = (s.receipts[i] || []).map((id) => pic(types[id])).join("");
          const paper = '<span class="brand">' + visitorPic(s.customers[i]) + shopText("קבלה") + '</span><span class="ticketItems">' + products + '</span><span class="ticketTotal">' + pic("coin") + sale + "</span>";
          return box(loc([61.6, 42.3, 23][i], 33.5, 15.4, 36.6), paper, "paper dayTicket ticket" + i);
        }).join("");
        const amount = box(loc(36, 18, 28, 12), shopText("היום") + pic("coin") + "<b>" + (s.summaryDone ? dayIncome(s) : 0) + "</b>", "paper earned");
        const coinCount = dayIncome(s);
        const rows = Math.ceil(coinCount / 10);
        const size = rows === 1 ? 4.15 : rows === 2 ? 3.25 : 2.12;
        const step = rows === 1 ? 4.55 : rows === 2 ? 3.65 : 2.55;
        const slots = rows ? Math.ceil(coinCount / rows) : 0;
        const pile = Array.from({ length: coinCount }, (_, i) => {
          const row = Math.floor(i / slots), col = i % slots;
          const count2 = Math.min(slots, coinCount - row * slots);
          const x = 50 + (col - (count2 - 1) / 2) * step - size / 2;
          const y = 85.6 + ((row - (rows - 1) / 2) * step - size / 2) * 100 / 56.25;
          return box(loc(x, y, size, size * 100 / 56.25), pic("coin"), "trayCoin" + (s.summaryDone ? " landed" : ""));
        }).join("");
        const reminder = s.shortages.length ? box(loc(36, 18, 28, 12), pic(types[s.shortages[0]]) + shopText("למחר"), "paper reminder" + (s.summaryDone ? " shown" : "")) : "";
        return tickets + amount + pile + reminder;
      }
      function orderSlip(page) {
        const itemsOnOrder = pendingItems(s);
        const ids = page === void 0 ? itemsOnOrder : itemsOnOrder.slice(page * pageSize, (page + 1) * pageSize);
        const items = ids.map((id) => {
          const count2 = s.restock[id];
          return "<span>" + pic(types[id]) + "<b>" + count2 + "</b></span>";
        }).join("");
        const layout = ids.length <= 3 ? "singleColumn" : ids.length === 4 ? "cols2 rows2" : "compact";
        return '<span class="heldBoard"><span class="boardItems ' + layout + '">' + items + "</span></span>";
      }
      function supplyMap() {
        let html = box("", '<img alt="נועם" src="../supermarket-game/assets/day-boy.png">' + orderSlip(), "stockBoy");
        Object.keys(departments).forEach((room, i) => {
          const missing = missingIn(room);
          const left = missing.filter((id2) => stockLeft(id2) > 0);
          const id = left.length ? left[0] : missing[0];
          const pos = loc([9, 31, 52, 72][i], 11, 20, 55);
          const marker = left.length ? "" : '<span class="roomMark complete"><b>✓</b></span>';
          if (left.length) html += box('style="left:' + [9, 31, 52, 72][i] + '%"', "", "glint");
          html += missing.length ? btn("selectProduct", lines[room], marker, "clear planEntrance" + (s.hint && left.length ? " glow" : ""), pos, id) : box(pos, marker, "planEntrance");
        });
        return html;
      }
      function shelfPosition(room, row, slot) {
        const fridge = room === "milk";
        const x = fridge ? 43.2 : 32.5, w = fridge ? 5.18 : 7.1, h = fridge ? 9.1 : 11.4;
        const y = fridge ? 30.5 + row * 20 : 31 + row * 30;
        return loc(x + slot % 5 * w, y + Math.floor(slot / 5) * h, w, h);
      }
      function stockShelf(room, planning) {
        let html = room === "milk" ? "" : departmentSign(room, lines[room]);
        departments[room].forEach((id, row) => {
          for (let slot = 0; slot < limit; slot++) {
            const pos = shelfPosition(room, row, slot);
            const product = pic(types[id]);
            if (slot < s.stock[id]) {
              html += box(pos, product, "unit stockUnit");
              continue;
            }
            const selected = planning && s.reserved[id].includes(slot);
            const active = planning && id === s.focus;
            const content = selected ? product + "<b>✓</b>" : "";
            const cls = "clear stockSpace" + (selected ? " reserved" : "") + (active ? " focused" : "") + (active && s.hint && !selected ? " counted" : "");
            const name = (selected ? "ביטול הזמנה של " : "הזמנת ") + labels[id] + " " + (slot + 1);
            html += planning ? btn("reserve", name, content, cls, pos, slot * 10 + id) : box(pos + ' data-location="' + id + "-" + slot + '"', "", "stockSpace");
          }
        });
        if (!planning) return html;
        const label = departments[room].map((id) => '<span class="' + (stockLeft(id) ? "" : "filled") + '">' + pic(types[id]) + "<b>" + s.restock[id] + "</b></span>").join("");
        if (room !== "milk") html += box(loc(68, 36, 31, 56), "", "boardArt");
        html += btn("repeatGuide", "האזנה חוזרת", label, "clear orderBoard", loc(74.2, 49, 15.8, 39));
        return html;
      }
      function shelfControls() {
        return dayButton("departments", "לסופר", pic("basket")) + hintButton();
      }
      function signFaces() {
        return '<span class="signRope"></span><span class="signFace closed">' + shopText("סגור") + '</span><span class="signFace opened">' + shopText("פתוח") + "</span>";
      }
      function dayOpening() {
        return btn("open", "פתיחת הסופר", signFaces(), "clear daySign", loc(42.8, 42.6, 21.3, 18.5));
      }
      const boyPose = (wave) => box("", "<i></i>", "walker" + (wave ? " wave" : ""));
      function truckScene() {
        const truck = box("", vanImage(), "van");
        const friend = box("", '<img alt="פילון" src="../supermarket-game/assets/elephant.png">', "friend");
        return truck + boyPose(false) + friend + btn("send", "מסירת ההזמנה לפילון", orderSlip(), "clear handoffNote");
      }
      function closeSign() {
        const content = signFaces();
        return s.phase === "closed" ? box(loc(42.8, 42.6, 21.3, 18.5), content, "daySign") : btn("closeShop", "סגירת הסופר", content, "clear daySign flipped", loc(42.8, 42.6, 21.3, 18.5));
      }
      function crateMarkup(crate, slot) {
        const cls = "crate" + (slot ? " second" : "");
        if (!crate) return box("", "", cls);
        const { id, count: count2 } = crate;
        const product = pic(types[id]).replace("<img ", '<img data-kind="' + types[id] + '" ');
        const items = Array.from({ length: count2 }, () => btn("cargo", "העברת " + labels[id] + " לעגלה", product, "clear piece", 'data-slot="' + slot + '"', id)).join("");
        return box("", '<span class="goods">' + items + "</span>", cls);
      }
      function progressStrip(received, page) {
        const ids = pendingItems(s).slice(page * pageSize, (page + 1) * pageSize);
        const groups = ids.map((id) => {
          const checks = Array.from({ length: s.restock[id] }, (_, i) => "<i>" + (i < received[id] ? "✓" : "") + "</i>").join("");
          return "<span>" + pic(types[id]) + "<b>" + checks + "</b></span>";
        }).join("");
        return box("", groups, "unloadProgress");
      }
      function deliveryMarkup() {
        const { received, slots, page } = deliveryCrates(s);
        const total = s.restock.reduce((sum, n) => sum + n, 0);
        const ready2 = s.cargo.length === total;
        const cargo = slots.map(crateMarkup).join("");
        const van = box("", '<img src="../supermarket-game/assets/day-truck.png" alt="">' + cargo, "van");
        const friend = box("", '<img alt="פילון" src="../supermarket-game/assets/day-helper.png">', "friend");
        const board = box("", orderSlip(page), "handoffNote");
        const products = s.cargo.slice(-6).map((id) => pic(types[id]).replace("<img ", '<img data-kind="' + types[id] + '" ')).join("");
        const goods = box("", products, "goods");
        const cart = ready2 ? btn("unload", "הכנסת העגלה לסופר", goods, "clear cart ready") : box("", goods, "cart");
        return boyPose(false) + board + progressStrip(received, page) + cart + (ready2 ? "" : van + friend);
      }
      // Local review only. Use the actual summary, wallet and toolbar of the game.
const catalog={
 fruit:[
  ['אננס',35,71,66,21,31],['קוקוס',45,51,66,19,31],
  ['אבטיח',60,31,66,19,31],['מנגו',70,11,66,19,31]
 ],
 room:[
  ['מכונית',10,26,69,15,21],['דינוזאור',25,43,63,13,27],['רכבת',50,57,62,15,28]
 ],
 departments:[
  ['גלידות',180,67,18,29,79],['מאפייה',240,34,22,31,75],['מיצים',300,5,18,27,79]
 ]
}
const images={choice:'13-choice',store:'14-invest',fruit:'15-fruit',room:'19-room',departments:'16-departments'}
const art=screen=>'./shopping-art/'+images[screen]+'.png'
const shoppingPictures=Object.keys(images).map(screen=>{const img=new Image();img.src=art(screen);return img})

// Positions in the approved 1672 × 941 illustrations. Each purchase lands
// on a surface in its scene, with its original proportions intact.
const placements={
 'מכונית': [570,780, 241,806,.79,'466 754 471 730 484 715 515 708 528 685 548 670 583 665 620 667 639 678 652 706 670 717 677 739 669 749 660 765 638 768 628 749 609 752 602 772 588 781 569 777 558 769 514 770 505 780 485 779 476 767 466 763'],
 'דינוזאור': [827,771, 330,545,.73,'745 725 755 714 770 715 764 697 774 683 759 673 766 661 767 644 784 632 803 630 820 617 840 607 857 614 867 625 886 626 898 644 895 664 907 683 903 701 889 713 879 714 900 744 894 765 881 772 851 770 835 778 806 775 797 772 774 775 752 761 751 748 742 737'],
 'רכבת': [1070,765, 1385,820,.74,'961 752 982 714 990 713 978 694 981 666 999 650 1013 647 1007 623 1000 616 1004 599 1012 592 1040 592 1053 603 1056 616 1048 624 1044 650 1070 648 1066 636 1058 633 1064 621 1080 609 1100 605 1153 606 1171 619 1171 632 1164 637 1164 682 1176 692 1177 725 1170 731 1166 747 1153 757 1133 756 1115 745 1108 759 1089 765 1074 762 1058 750 1049 759 991 764 964 759'],
 'אננס': [718,469, 1037,605,.53,'656 423 659 394 676 367 704 356 698 343 676 328 692 324 715 326 687 299 704 300 725 316 706 269 722 276 741 310 760 289 784 282 755 316 790 314 804 320 769 324 750 345 778 334 798 349 800 355 781 354 755 367 773 390 775 417 761 456 740 456 710 471 679 465 666 455'],
 'קוקוס': [1065,783, 938,605,.69,'997 711 1010 690 1041 681 1075 680 1106 691 1133 719 1137 744 1127 765 1113 784 1016 783 994 767 991 732'],
 'אבטיח': [709,784, 826,605,.61,'617 733 778 689 790 715 791 745 777 767 750 782 667 783 635 767'],
 'מנגו': [383,784, 720,605,.68,'318 786 328 756 348 739 374 731 404 731 429 745 441 770 440 792 431 800 414 786'],
 'גלידות': [1334,646, 1186,887,.49,'1122 281 1183 224 1252 218 1272 193 1300 191 1329 169 1350 173 1375 193 1406 204 1418 217 1505 219 1575 281 1576 313 1540 313 1542 376 1525 385 1519 376 1518 422 1550 424 1590 432 1621 624 1559 641 1550 597 1521 607 1504 638 1468 654 1427 643 1398 606 1192 608 1181 608 1176 639 1136 639 1124 564 1153 481 1152 319 1124 307'],
 'מאפייה': [824,640, 505,882,.55,'581 345 622 314 705 278 810 244 875 252 945 286 942 236 1011 236 1013 313 1058 343 1055 364 1030 368 1030 412 1054 419 1069 527 1066 614 1028 614 1012 637 631 641 567 625 562 510 582 454 604 460 605 373 583 367'],
 'מיצים': [350,640, 1186,887,.49,'107 299 180 229 251 223 263 204 300 187 347 169 384 189 432 204 450 224 495 239 535 297 531 334 506 345 497 468 518 511 510 636 190 648 168 625 110 639 98 563 143 531 166 411 139 386']
}
function purchaseArt(screen,item,position){
 const [x,y,defaultX,defaultY,defaultScale,outline]=placements[item[0]]
 const [tx,ty,scale]=position||[defaultX,defaultY,defaultScale]
 const points=outline.split(' ').map((v,i)=>v/(i%2?941:1672)*100+'%')
 const clip=points.reduce((p,v,i)=>p+(i===0?'':i%2?' ':',')+v,'')
 const style='background-image:url('+art(screen)+');clip-path:polygon('+clip+');transform-origin:'+x/16.72+'% '+y/9.41+'%'
 const move='translate('+(tx-x)/16.72+'rem,'+(ty-y)/16.72+'rem) scale('+scale+')'
 return '<div aria-hidden="true" class="placed" style="transform-origin:'+x/16.72+'% '+y/9.41+'%;transform:'+move+'"><div style="'+style+'"></div></div>'
}

const shopState={screen:'',selected:null,goal:null,owned:[],prompt:'',page:0,pending:null,visiting:false}
const shopIcon=icon=>'<span aria-hidden="true" class="shopIcon '+icon+'"></span>'
const shopButton=(action,label,icon)=>dayButton(action,label,icon,'shopAction')
const shopBack=(action='shopBack')=>shopButton(action,'חזרה',shopIcon('returnIcon'))
const shopTap=(action,label,position,inner='',cls='')=>btn(action,label,inner,'clear shopTap '+cls,loc(...position))
const shopBalance=()=>box(loc(84,1.6,15,10.5),pic('coin')+'<b>'+s.wallet+'</b>','tag shopBalance')
const itemLabel=item=>item[0]+' · '+item[1]+' מטבעות'

function shopCard(item){
 const [name,price,x,y,w,h]=item
 const owned=shopState.owned.includes(name)
 const goal=shopState.goal===name
 const badge=owned?'<b class="shopTick">✓</b>':goal?'<b class="shopGoal">'+s.wallet+' / '+price+'</b>':''
 return shopTap('item',itemLabel(item),[x,y,w,h],badge,shopState.selected===item?'selected':owned?'owned':goal?'goal':'')
}

// Isolated evening and visit sketches. The day's stock stays in the game model.
const nightArt={playroom:'./shopping-bedroom.png',bed:'./shopping-bedroom.png',sleep:'./shopping-sleep.png'}
const glimpse=screen=>nightArt[screen]||({display:assetPath('map.png'),shelf:assetPath('fruit.png'),walk:assetPath('map.png')})[screen]||art(screen)
const extraPictures={}
for(const key of ['playroom','sleep','shelf','walk']){
 const img=new Image()
 img.src=glimpse(key)
 extraPictures[key]=img
}
const bedButton=()=>shopButton('bed','למיטה','<span class="moon"></span>')
const playButton=()=>shopButton('playroom','לחדר',shopIcon('toyIcon'))
const backToGame=()=>shopButton('resume','חזרה',shopIcon('returnIcon'))
const nightButton=()=>shopButton('newDay','יום חדש','<span class="sunrise">☀</span>')
const closedButtons=()=>shopState.waking?nightButton():bedButton()+shopButton('shopping','קניות',shopIcon('cart'))
const fruitOrder=()=>shopState.owned.filter(name=>catalog.fruit.some(item=>item[0]===name))
const shelfPage=()=>fruitOrder().slice((shopState.page-1)*2,shopState.page*2)
const toyPosition=index=>[1140+index%3*190,index<3?340:552]
function face(name,x,y,w,h){
 const style='left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%;background-image:url('+glimpse(shopState.screen)+');background-size:'+10000/w+'% '+10000/h+'%;background-position:'+100*x/(100-w)+'% '+100*y/(100-h)+'%'
 return box('style="'+style+'"','','shopFace '+name)
}
const heads={
 choice:[['noam',12,32,13,19],['noam',56,31,15,22],['friend',76,46,15,19]],
 room:[['noam',27,17,20,31],['friend',72,38,20,26]],
 fruit:[['noam',20,21,16,25],['friend',70,39,17,23]],
 shelf:[['noam',11,24,18,29]],
 walk:[['noam',5,45,13,20],['friend',82,60,14,20]],
 display:[['noam',5,45,13,20],['friend',82,60,14,20]],
 playroom:[['noam',17,25,14,21]],bed:[['noam',17,25,14,21]]
}
function roomView(screen){
 const toys=catalog.room.filter(item=>shopState.owned.includes(item[0]))
 let html=toys.map((item,index)=>{
  const [x,y]=toyPosition(index)
  return purchaseArt('room',item,[x,y,.74])+(screen==='playroom'?shopTap('toy',item[0],[x/16.72-5.2,y/9.41-15,10.5,16],'','toyTarget'):'')
 }).join('')
 if(screen==='bed')html+=shopTap('lamp','כיבוי המנורה',[42,34,12,22],'','nightLamp')
 const controls=screen==='sleep'?nightButton():screen==='bed'?shopBack():shopState.visiting?backToGame():shopBack()+bedButton()
 return {html,controls}
}
function fruitView(){
 const page=shopState.page
 let html=page?departmentSign('fruit',lines.fruit):stockShelf('fruit',false)
 const products=page?shelfPage():[]
 products.forEach((name,index)=>{
  const item=catalog.fruit.find(item=>item[0]===name)
  const waiting=shopState.pending===name
  const scale=name==='אננס'?.85:name==='אבטיח'?1.15:1.32
  html+=purchaseArt('fruit',item,waiting?[1395,755,scale]:[855,501+index*286,scale])
  if(waiting)html+=shopTap('placeFruit',name,[73,56,21,26],'','fruitTarget')
 })
 let controls=shopBack()
 if(!shopState.pending){
  if(page>0)controls=shopButton('prevShelf','הקודם',shopIcon('prevIcon'))+controls
  if(page<Math.ceil(fruitOrder().length/2))controls+=shopButton('nextShelf','הבא',shopIcon('nextIcon'))
 }
 return {html,controls}
}
function shopMove(item,from,to,scale=1){
 const target=item.firstElementChild
 const x=(from[0]-to[0])/16.72/scale,y=(from[1]-to[1])/16.72/scale
 return playMotion(target,[{transform:'translate('+x+'rem,'+y+'rem)'},{transform:'translate('+x*.48+'rem,'+(y*.5-6)+'rem)',offset:.5},{transform:'none'}],{duration:760,easing:'ease-in-out'})
}
function playToy(name){
 const index=catalog.room.filter(item=>shopState.owned.includes(item[0])).findIndex(item=>item[0]===name)
 const node=stage.querySelectorAll('.placed')[index]
 const [x,y]=toyPosition(index)
 const move='translate('+(900-x)/16.72/.74+'rem,'+(855-y)/16.72/.74+'rem)'
 const game=name==='דינוזאור'?'translateY(-3rem) rotate(-9deg)':name==='מכונית'?'translateX(-18rem)':'translateX(18rem)'
 beep(name==='רכבת'?450:620)
 playMotion(node.firstElementChild,[{transform:'none'},{transform:move,offset:.26},{transform:move+' '+game,offset:.55},{transform:move,offset:.76},{transform:'none'}],{duration:2200,easing:'ease-in-out'})
}
async function showNight(screen){
 const img=extraPictures[screen==='bed'?'playroom':screen]
 if(img&&img.decode)await img.decode().catch(()=>{})
 showShopping(screen)
 if(screen==='bed'){
  await playMotion(stage,[{transform:'scale(.88)',opacity:.45},{transform:'none',opacity:1}],{duration:700,easing:'ease-out'})
  if(shopState.screen==='bed')shopPrompt('לילה טוב, נועם! נגע במנורה כדי לכבות אותה.')
 }
}

function shopScene(){
 const {screen,selected}=shopState
 if(nightArt[screen])return roomView(screen)
 if(screen==='shelf')return fruitView()
 if(screen==='walk'){
  let html=shopTap('seeFruit','מחלקת הפירות',[9,13,20,37])
  return {html,controls:shopBack()}
 }
 const back=shopTap('shopBack','חזרה',[1,1,7.5,12])
 let html=shopBalance(),controls=shopBack()
 if(screen==='display'){
  const stands=catalog.departments.filter(item=>shopState.owned.includes(item[0])&&item[0]===shopState.stand)
  html+=stands.map(item=>purchaseArt('departments',item)).join('')
  return {html,controls}
 }

 if(screen==='choice'&&shopState.visiting){
  return {html:shopTap('playroom','לחדר שלי',[3,15,40,69])+shopTap('walk','לסופר שלי',[56,15,41,70]),controls:backToGame()}
 }
 if(screen==='choice'){
  controls=shopBack()+playButton()
  const goal=Object.values(catalog).flat().find(item=>item[0]===shopState.goal)
  html+=shopTap('room','לחדר שלי',[3,15,40,69])+shopTap('store','לסופר שלי',[56,15,41,70])
  html+=box(loc(41.8,87.5,16.5,8.8),goal?s.wallet+' / '+goal[1]:s.wallet+' '+pic('coin'),'shopJar')
  html+=back
 }else if(screen==='store'){
  html+=back+shopTap('fruit','מוצרים חדשים',[47,44,30,48])+shopTap('departments','מחלקות חדשות',[14,46,30,46])
 }else{
  if(screen!=='departments')html+=back
  if(screen==='room'&&shopState.owned.some(name=>catalog.room.some(item=>item[0]===name)))controls+=playButton()
  html+=catalog[screen].map(shopCard).join('')
  if(selected){
   const [name,price]=selected
   const left=s.wallet-price
   const amount=left>=0?s.wallet+' − '+price+' = '+left:price+' − '+s.wallet+' = '+(-left)
   const label=left>=0?'יישארו לך':'חסרים לך'
   controls=shopBack()+'<div class="shopMath'+(amount.length>14?' compact':'')+'" aria-label="'+label+' '+Math.abs(left)+' מטבעות"><span>'+amount+'</span>'+pic('coin')+'</div>'
   controls+=left>=0?shopButton('buyItem','קנייה',pic('coin')):shopButton('saveGoal','לחסוך',shopIcon('jarIcon'))
  }
 }
 return {html,controls}
}
function shopPrompt(text){
 shopState.prompt=text
 if(!muted)say(text)
}
function showShopping(screen){
 shopState.screen=screen
 shopState.selected=null
 if(!screen){
  stage.style.backgroundImage='url("'+activePictures.get(assetPath(scenery[s.phase])).src+'")'
  render()
  return
 }
 const view=shopScene()
 stage.dataset.phase='shopping'
 stage.dataset.bg=images[screen]||screen
 stage.style.backgroundImage='url("'+glimpse(screen)+'")'
 stage.innerHTML=view.html+(heads[screen]||[]).map(args=>face(...args)).join('')
 renderControls(view.controls)
 out.textContent=''
}
async function shopAction(button){
 const action=button.dataset.a
 const {screen,selected}=shopState
 if(!button.isConnected)return
 stopVoice()
 if(action==='mute'){
  muted=!muted
  renderControls(shopScene().controls)
  if(!muted)shopPrompt(shopState.prompt)
  return
 }
 if(action==='newDay'&&screen==='sleep'){
  shopState.waking=true
  showShopping('')
  shopState.waking=false
  return act(bar.querySelector('[data-a=newDay]'))
 }
 if(action==='visit'||action==='resume'){
  shopState.visiting=action==='visit'
  showShopping(shopState.visiting?'choice':'')
  return
 }
 if(action==='shopBack'){
  if(screen==='shelf'&&shopState.pending)shopState.pending=null
  showShopping({choice:'',store:'choice',room:'choice',fruit:'store',departments:'store',display:'departments',shelf:shopState.visiting?'walk':'fruit',walk:'choice',playroom:'choice',bed:''}[screen])
  return
 }
 if(action==='bed'||action==='playroom'||action==='walk'){
  await showNight(action)
  if(action==='playroom'&&shopState.owned.some(name=>catalog.room.some(item=>item[0]===name)))shopPrompt('גע בצעצוע כדי לשחק!')
  return
 }
 if(action==='lamp'){
  if(shopState.turning)return
  shopState.turning=true
  beep(460)
  const image=extraPictures.sleep
  if(image.decode)await image.decode().catch(()=>{})
  if(button.isConnected){
   await playMotion(stage,[{filter:'none'},{filter:'brightness(.63)'}],{duration:380})
   showShopping('sleep')
   await playMotion(stage,[{opacity:.7},{opacity:1}],{duration:420})
  }
  shopState.turning=false
  return
 }
 if(action==='toy')return playToy(button.getAttribute('aria-label'))
 if(action==='seeFruit'||action==='nextShelf'||action==='prevShelf'){
  shopState.page=action==='seeFruit'?0:shopState.page+(action==='nextShelf'?1:-1)
  await showNight('shelf')
  if(action!=='seeFruit')playMotion(stage,[{opacity:.77},{opacity:1}],{duration:260})
  return
 }
 if(action==='placeFruit'){
  const name=shopState.pending
  if(!name)return
  shopState.pending=null
  const index=shelfPage().indexOf(name)
  showShopping('shelf')
  const target=stage.querySelectorAll('.placed')[index]
  await shopMove(target,[1395,755],[855,501+index*286],name==='אננס'?.85:name==='אבטיח'?1.15:1.32)
  if(target.isConnected)beep(740)
  return
 }
 if(action==='item'){
  const item=catalog[screen].find(item=>itemLabel(item)===button.getAttribute('aria-label'))
  if(!item)return
  const [name,price]=item
  if(shopState.owned.includes(name)){
   if(screen==='departments'){shopState.stand=name;showShopping('display');return}
   if(screen==='room')return showNight('playroom')
   if(screen==='fruit'){shopState.page=1+Math.floor(fruitOrder().indexOf(name)/2);return showNight('shelf')}
   shopPrompt('כבר קנית את זה!')
   return
  }
  shopState.selected=item
  const view=shopScene()
  stage.innerHTML=view.html+(heads[screen]||[]).map(args=>face(...args)).join('')
  renderControls(view.controls)
  const difference=s.wallet-price
  const amount=difference===0?'יישארו לך אפס מטבעות':difference>=0?'יישארו לך '+difference+' מטבעות':difference===-1?'חסר לך מטבע אחד':'חסרים לך '+(-difference)+' מטבעות'
  shopPrompt(name+' עולה '+price+' מטבעות. '+amount+'.')
  return
 }
 if(action==='buyItem'||action==='saveGoal'){
  if(!selected)return
  const [name,price]=selected
  if(action==='saveGoal'){
   shopState.goal=name
   showShopping(screen)
   shopPrompt('נחסוך בשביל '+name+'!')
   return
  }
  if(price>s.wallet||shopState.owned.includes(name))return
  s.wallet-=price
  shopState.owned.push(name)
  if(shopState.goal===name)shopState.goal=null
  if(screen==='departments'){
   const picture=new Image()
   picture.src=assetPath('map.png')
   if(picture.decode)await picture.decode().catch(()=>{})
   if(!button.isConnected)return
  }
  if(screen==='fruit'){
   shopState.page=Math.ceil(fruitOrder().length/2)
   shopState.pending=name
   await showNight('shelf')
   shopPrompt('הנה '+name+'! גע בו כדי לשים אותו על המדף.')
   return
  }
  if(screen==='room'){
   await showNight('playroom')
   const toys=catalog.room.filter(item=>shopState.owned.includes(item[0]))
   const index=toys.indexOf(selected)
   shopMove(stage.querySelectorAll('.placed')[index],[900,850],toyPosition(index),.74)
   shopPrompt('איזה כיף! גע בצעצוע כדי לשחק!')
   return
  }
  shopState.stand=name
  showShopping('display')
  const placed=stage.querySelectorAll('.placed')
  const target=placed[0].firstElementChild
  playMotion(target,[{transform:'translateY(2rem) scale(.7)',opacity:0},{transform:'none',opacity:1}],{duration:720,easing:'ease-in-out'})
  beep(740)
  shopPrompt('איזה כיף! קנית '+name+'!')
  return
 }
 if(action==='shopping'||images[action]){
  const destination=action==='shopping'?'choice':action
  const picture=shoppingPictures[Object.keys(images).indexOf(destination)]
  if(picture.decode)await picture.decode().catch(()=>{})
  if(!button.isConnected)return
  showShopping(destination)
  shopPrompt({choice:'מה תרצה לקנות? לסופר או לחדר?',store:'מוצרים או מחלקה חדשה?',fruit:'איזה פרי תרצה?',departments:'איזו מחלקה תרצה?',room:'איזה צעצוע תרצה?'}[destination])
 }
}

function dayScene() {
        const phase = s.phase;
        let html = "", controls = "";
        if (phase === "opening") html = dayOpening();
        if (phase === "summary") {
          html = daySummary();
          controls = dayButton("plan", "ספירת מלאי", '<img alt="" src="../supermarket-game/assets/clipboard.png">', "forward");
        }
        if (phase === "supplies") {
          html = supplyMap();
          controls = dayButton("reviewOrder", pendingItems(s).length ? "למשאית" : "סיום", pendingItems(s).length ? vanImage() : '<span class="moon"></span>', "forward") + hintButton();
        }
        if (isPlan(phase) || isReceiving(phase)) {
          html = stockShelf(phase.split("-")[1], isPlan(phase));
          if (isPlan(phase)) controls = shelfControls();
        }
        if (phase === "dispatch") {
          html = truckScene();
          controls = dayButton("editOrder", "לסופר", pic("basket"));
        }
        if (phase === "delivery") html = deliveryMarkup();
        if (phase === "evening" || phase === "closed") {
          html = (phase === "evening" ? boyPose(true) : "") + closeSign();
          if (phase === "closed") controls = closedButtons();
        }
        return { html, controls };
      }
      function ringBell() {
        if (muted || !AudioEngine) return;
        wakeAudio();
        if (!audio) return;
        const now = audio.currentTime;
        for (const [frequency, delay, level] of [[880, 0, 0.07], [1320, 0, 0.026], [659, 0.14, 0.054], [1318, 0.14, 0.015]]) {
          const tone = audio.createOscillator(), gain = audio.createGain();
          const start2 = now + delay;
          tone.frequency.value = frequency;
          gain.gain.setValueAtTime(level, start2);
          gain.gain.exponentialRampToValueAtTime(1e-3, start2 + 0.55);
          tone.connect(gain);
          gain.connect(audio.destination);
          tone.start(start2);
          tone.stop(start2 + 0.56);
        }
      }
      async function openDoors() {
        const sign = $(".daySign");
        sign.classList.add("flipped");
        ringBell();
        if (!canMove(sign)) return;
        await sleep(360);
        stage.style.transformOrigin = "54% 52%";
        await playMotion(stage, [{ transform: "scale(1)" }, { transform: "scale(1.18)", opacity: ".2" }], { duration: 620, easing: "ease-in" });
        stage.style.transformOrigin = "";
      }
      function paintedCharacters(phase) {
        const scene = visitorScenes[phase];
        const room = phase === "milk" || phase.endsWith("-milk") ? "milk" : scene || "shelf";
        const guest = scene && visitorIndex(s);
        const backdrop = guest ? 'style="background-image:url(../supermarket-game/assets/visitor-' + scene + '.png)"' : "";
        const eyes = (name) => phase === "map" ? '<div class="mapBlink ' + name + 'Blink"><i></i><i></i></div>' : "";
        const portrait = (name, source) => '<div aria-hidden="true" class="paintedHead ' + name + "Motion " + room + 'Head" ' + source + ">" + eyes(name) + "</div>";
        return portrait("noam", backdrop) + (scene && !guest ? portrait("dino", "") : "");
      }
      function sceneMarkup(displayBalance = s.wallet) {
        let p = s.phase, html = "", controls = "", bg = scenery[p];
        const items = shoppingProgress(s);
        const list = (p === "hello" ? requestItems() : items).map((item) => {
          const missed = p === "hello" && s.unavailable.includes(item.id);
          return "<span" + (missed ? ' class="missingRequest"' : "") + ">" + pic(item.product) + item.want + "</span>";
        }).join("");
        if (dayScreen(p)) {
          const view = dayScene();
          html = view.html;
          controls = view.controls;
        } else if (p === "hello") {
          if (runningVersion) html += '<small class="shopVersion" dir="ltr">' + runningVersion + "</small>";
          html += box(loc(33, 3, 36, 11), woodTitle("הסופר שלי"), "woodTitle") + box(loc(4, 21, 26, 54), pic("seller"), "alive") + box(loc(69, 25, 28, 51), visitorPic(visitorIndex(s)), "alive greetingVisitor " + visitor().name) + box(loc(38, 44, 24, 34), pic("basket"));
          html += btn("again", "הזמנה", speechShape + '<span class="orderPics">' + list + "</span>", "clear greeting" + (items.length === 3 ? " many" : ""), loc(34, 16, 35, 27));
          if (s.unavailable.length) {
            const items2 = shoppingProgress(s);
            const available = items2.map((item) => "<span>" + pic(item.product) + item.want + "</span>").join("");
            html += box(loc(34, 78, 34, 15), available || shopText("להתראות!"), "availableOrder");
          }
          const next = s.daySales.length === customersPerDay - 1 ? "סיכום היום" : "לקוח נוסף";
          controls = s.order.length ? btn("map", "לסופר", pic("basket") + shopText("לסופר"), "ivory orderReady") : nextCustomerButton("noSale", next);
        } else if (p === "map" || departments[p]) {
          const missing = items.find((item) => item.have < item.want);
          const needed = missing ? missing.id : -1;
          const map = p === "map", fridge = p === "milk";
          if (map) {
            Object.keys(departments).forEach((id, i) => html += btn(id, lines[id], "", "clear entrance" + (s.hint && departments[id].includes(needed) ? " glow" : ""), loc([9, 31, 52, 72][i], 14, 20, 48)));
          } else {
            html += departmentSign(p, lines[p]);
            departments[p].forEach((type, row) => {
              const x2 = fridge ? 43 : 32.5, w = fridge ? 5.25 : 7.1, h = fridge ? 9.3 : 11.4;
              const y2 = fridge ? 30 + row * 20 : 31 + row * 30;
              html += box(loc(x2 - 2, y2 - 2, w * 5 + 4, h * 2 + 4), "", "returnArea");
              for (let slot = 0; slot < s.stock[type]; slot++) {
                const id = slot * 10 + type;
                if (!s.basket.includes(id)) html += btn("add", labels[type] + " " + (slot + 1), pic(types[type]), "clear unit" + (s.hint && needed === type ? " glow" : ""), loc(x2 + slot % 5 * w, y2 + Math.floor(slot / 5) * h, w, h), id);
              }
            });
          }
          html += shoppingNote(map);
          const x = map ? 36 : 70, y = map ? 61 : 54;
          html += box(loc(x, y, 29, 39), "", "zone basket");
          s.basket.forEach((id, j) => {
            const i = kind(id), extra = s.hint && extraItem(s, j);
            html += btn("remove", "להחזיר " + labels[i], pic(types[i]), "clear packed" + (j < 3 ? " front" : "") + (extra ? " extra" : ""), loc((map ? 37.6 : 72.1) + [1, 0, 2][j % 3] * 7.4, (map ? 76 : 71.5) - (j >= 3 ? 10 : 0) - (j % 3 ? 1.4 : 0), 8, 15), id);
          });
          if (s.basket.length) html += box("", "", "rim " + (map ? "mapRim" : "shopRim"));
          controls = hintButton() + (ready(s) ? btn("checkout", "לקופה", "", "tile checkout checkoutReady") : "") + (map ? "" : btn("map", "לסופר", pic("basket") + shopText("לסופר"), "ivory" + (s.hint && needed >= 0 && !departments[p].includes(needed) ? " glow" : "")));
        } else if (p === "scan" || p === "total") {
          html += box(loc(8, 31, 21, 11), equation(s) || "—", "display equation" + (s.order.length === 3 ? " long" : ""));
          html += box(loc(35, 49, 31, 28), "", "zone scanner");
          if (p === "scan") html += box(loc(67, 51, 33, 19), "", "belt");
          let beltIndex = 0;
          s.order.forEach((id, i) => {
            if (s.scan.includes(i)) {
              html += box(scanSlot(s, i), pic(types[id]));
              return;
            }
            const position = s.order.length === 3 ? loc(71.5 + beltIndex * 9.4, 52.5, 9.4, 16.8) : loc(72.2 + beltIndex * 13.8, 52.5, 12.8, 16.8);
            const name = labels[id] + (s.order.indexOf(id) === s.order.lastIndexOf(id) ? "" : " " + (i + 1));
            html += btn("scan", name, pic(types[id]), "clear", position, i);
            beltIndex++;
          });
          html += box(loc(8.8, 45.6, 21.2, 32.3), [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => btn("key", n, n, "", "", n)).join("") + btn("erase", "מחיקה", "⌫") + btn("key", "0", "0", "", "", 0) + btn("ok", "אישור", "✓", "green"), "keys " + (p === "scan" ? 'locked" inert="' : ""));
          controls = p === "scan" ? "" : hintButton() + (s.hint ? '<div class="prices">' + s.scan.map((i) => "<div>" + pic(types[s.order[i]]) + "<div>" + pic("coin").repeat(priceOf(s, i)) + "</div></div>").join("<b>+</b>") + "</div>" : "");
        } else if (["pay", "quiz", "give", "receipt"].includes(p)) {
          html += customerBasket(s);
          const goal = p === "pay" ? "drawer" : p === "give" ? "tray" : "mat";
          const result = p === "pay" || p === "quiz" ? "?" : s.paid - totalOf(s);
          const amounts = '<span><span class="paidValue">' + s.paid + '</span> − <span class="priceValue">' + totalOf(s) + "</span> = " + result + "</span>";
          html += btn("repeatCheckout", "השמעה חוזרת", amounts, "display", loc(9, 47, 20, 16));
          for (const [z, pos] of [["drawer", loc(7, 67, 29, 23)], ["mat", loc(36, 57, 28, 34)], ["tray", loc(69, 62, 26, 24)]]) {
            const amount = count(s, z);
            let coins = "", index = 0;
            s.coins.forEach((v, i) => {
              if (v !== z) {
                if (z === "mat") coins += '<span aria-hidden="true"></span>';
                return;
              }
              coins += z === "mat" && p !== "quiz" ? btn("coin", "מטבע " + (i + 1), pic("coin"), "clear", "", i) : '<span data-coin="' + i + '" ' + (z === "drawer" ? drawerSlot(index++, amount) : "") + ">" + pic("coin") + "</span>";
            });
            html += "<div " + pos + ' data-zone="' + z + '" class="zone ' + (z === "drawer" ? "rows-" + Math.ceil(amount / 3) + " " : (z === "mat" ? s.paid : amount) > 8 ? "crowded " : "") + (z === goal && s.hint ? "glow" : "") + '">' + coins + "</div>";
          }
          controls = hintButton() + (p === "quiz" ? choices(s).map((n) => btn("choose", n, n, "choice", "", n)).join("") : "");
          if (p === "receipt") {
            html += box("", "", "printerSlot") + receipt(s);
            controls = "";
          }
        } else {
          html += customerProgress();
          if (s.order.length) html += customerBasket(s) + receiptStub();
          const next = s.daySales.length === customersPerDay ? "סיכום היום" : "לקוח נוסף";
          controls = nextCustomerButton("reset", next);
        }
        if(location.pathname.endsWith("/walk.html") && p==="hello") controls+=shopButton("visit","לטייל",shopIcon("toyIcon")); if (visitorScenes[p] || departments[p] || isPlan(p) || isReceiving(p)) html = visitorArt(p) + paintedCharacters(p) + html;
        html += box(p === "summary" ? loc(81, 3, 16, 11) : loc(85, 2, 14, 10), pic("coin") + "<span>" + displayBalance + "</span>", "tag");
        return { html, controls, bg };
      }
      function controlMarkup(controls) {
        return controls + btn("mute", muted ? "הפעלת צליל" : "השתקת צליל", muted ? '<span aria-hidden="true">×</span>' : "", "tile speaker silence" + (muted ? " muted" : ""));
      }
      function fragment(html) {
        const template = document.createElement("template");
        template.innerHTML = html;
        return template.content;
      }
      async function prepareScene(balance) {
        const view = sceneMarkup(balance);
        const panel = fragment(view.html), buttons = fragment(controlMarkup(view.controls));
        const images = [...panel.querySelectorAll("img"), ...buttons.querySelectorAll("img")];
        const urls = images.map((image) => image.getAttribute("src"));
        if (isReceiving(s.phase)) for (const id of departments[s.phase.slice(8)]) urls.push(assetPath(types[id] + ".webp"));
        if (panel.querySelector(".walker") || s.phase === "closed") urls.push("../supermarket-game/assets/day-poses.png");
        if (s.phase === "delivery") urls.push("../supermarket-game/assets/day-cart.png", "../supermarket-game/assets/elephant.png");
        if (panel.querySelector(".boardArt,.heldBoard")) urls.push("../supermarket-game/assets/clipboard.png");
        if (panel.querySelector(".emptyBasket")) urls.push(visitorIndex(s) ? assetPath("basket.webp") : "../supermarket-game/assets/basket-" + (s.phase === "bye" ? "bye" : "pay") + ".png");
        if (view.bg === scenery.pay && !visitorIndex(s)) urls.push(assetPath("triceratops.webp"));
        view.pictures = await preparePictures(s.phase, urls);
        view.panel = document.adoptNode(panel);
        view.buttons = document.adoptNode(buttons);
        await Promise.all(images.map((image) => {
          const url = image.getAttribute("src");
          if (!image.complete || !image.naturalWidth) image.src = url;
          return image.complete && image.naturalWidth ? null : loadPicture(url, image, false);
        }));
        await new Promise((resolve) => requestAnimationFrame(resolve));
        return view;
      }
      function patchChildren(parent, html) {
        const old = new Set(Array.from(parent.children));
        const desired = Array.from(fragment(html).children, (node) => {
          for (const child of old) {
            if (child.isEqualNode(node)) {
              old.delete(child);
              return child;
            }
          }
          return node;
        });
        for (const child of old) {
          finishMotion(child);
          child.remove();
        }
        desired.forEach((node, i) => {
          if (parent.children[i] !== node) parent.insertBefore(node, parent.children[i] || null);
        });
      }
      let lastControls;
      function renderControls(controls, prepared) {
        const markup = controlMarkup(controls);
        if (markup === lastControls) return;
        lastControls = markup;
        if (prepared) {
          bar.textContent = "";
          bar.appendChild(prepared);
        } else if (bar.children) patchChildren(bar, markup);
        else bar.innerHTML = markup;
      }
      function render(displayBalance = s.wallet, prepared) {
        const view = prepared || sceneMarkup(displayBalance);
        if (prepared) {
          activePictures = view.pictures;
          stage.style.backgroundImage = 'url("' + activePictures.get(assetPath(view.bg)).src + '")';
          stage.textContent = "";
          stage.appendChild(view.panel);
        } else if (stage.children) patchChildren(stage, view.html);
        else stage.innerHTML = view.html;
        stage.dataset.bg = view.bg;
        stage.dataset.phase = s.phase;
        stage.classList.toggle("guest", !dayScreen(s.phase) && visitorIndex(s) > 0);
        stage.classList.toggle("unloading", s.phase === "delivery");
        stage.classList.toggle("counted", s.phase === "summary" && !!s.summaryDone);
        if (s.phase !== "summary") stage.classList.remove("celebrate");
        renderControls(view.controls, view.buttons);
        banner();
      }
      function save() {
        try {
          sessionStorage.setItem(key, JSON.stringify(s));
          sessionStorage.setItem(key + "-mute", muted ? "1" : "0");
        } catch (error) {
          note("המשחק לא נשמר.");
        }
      }
      function fly(from, coin) {
        if (!from || !canMove(coin)) return;
        const dest = coin.getBoundingClientRect();
        const dx = from.left + from.width / 2 - dest.left - dest.width / 2;
        const dy = from.top + from.height / 2 - dest.top - dest.height / 2;
        const scale = Math.min(from.width, from.height) / Math.min(dest.width, dest.height);
        return playMotion(coin, [
          { transform: "translate(" + dx + "px," + dy + "px) scale(" + scale + ")" },
          { transform: "translate(" + dx / 2 + "px," + (dy / 2 - stage.clientHeight * 0.12) + "px) scale(" + (scale + 1) / 2 + ")" },
          { transform: "none" }
        ], { duration: 340 });
      }
      const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
      async function summarizeDay() {
        if (s.summaryDone) return;
        busy = true;
        const reduced = !canMove(stage);
        const earned = $(".earned b");
        const coins = stage.querySelectorAll(".trayCoin");
        let count2 = 0;
        try {
          for (const [index, sale] of s.daySales.entries()) {
            const ticket = $(".ticket" + index);
            ticket.classList.add("lit");
            const source = ticket.querySelector(".ticketTotal img");
            if (!reduced) await sleep(180);
            const start2 = count2;
            for (let i = 0; i < sale; i++) {
              const coin = coins[start2 + i];
              const from = source.getBoundingClientRect(), to = coin.getBoundingClientRect();
              const x = from.left - to.left, y = from.top - to.top;
              playMotion(coin, [{ transform: "translate(" + x + "px," + y + "px) scale(.7)" }, { transform: "translateY(-.5rem)" }, { transform: "none" }], { duration: 280 });
              coin.classList.add("landed");
              if (!reduced) await sleep(80);
            }
            if (!reduced) await sleep(190);
            count2 += sale;
            earned.textContent = count2;
            ticket.classList.remove("lit");
            beep(600 + index * 130);
          }
          stage.classList.add("celebrate");
          const celebrationSpeech = say(celebration());
          if (!reduced) await sleep(1200);
          if (s.shortages.length) {
            $(".reminder").classList.add("shown");
            const turn = voiceTurn;
            celebrationSpeech.then(() => {
              if (turn === voiceTurn) say(shortagePrompt());
            });
          }
          s.summaryDone = true;
          stage.classList.add("counted");
          save();
        } finally {
          busy = false;
        }
      }
      async function receiveDelivery() {
        busy = true;
        const reduced = !canMove(stage);
        try {
          while (isReceiving(s.phase)) {
            const room = s.phase.slice(8);
            for (const id of departments[room]) {
              while (s.restock[id]) {
                const slot = s.stock[id];
                const target = stage.querySelector('[data-location="' + id + "-" + slot + '"]');
                if (!target) throw Error("Missing shelf");
                const product = fragment(pic(types[id])).firstChild;
                target.appendChild(product);
                const rect = target.getBoundingClientRect();
                const dx = stage.clientWidth * 0.8 - (rect.left + rect.width / 2 - stage.getBoundingClientRect().left);
                const dy = stage.clientHeight * 0.65 - (rect.top + rect.height / 2 - stage.getBoundingClientRect().top);
                await playMotion(product, [
                  { transform: "translate(" + dx + "px," + dy + "px) scale(1.3)", opacity: "0" },
                  { transform: "translate(" + dx * 0.45 + "px," + (dy * 0.45 - stage.clientHeight * 0.1) + "px)", opacity: "1" },
                  { transform: "none", opacity: "1" }
                ], { duration: 290 });
                if (receiveUnit(s, id)) {
                  target.className = "unit stockUnit arrived";
                  save();
                  beep(435 + slot * 36);
                }
              }
            }
            if (!reduced) await sleep(420);
            const previous = s.phase;
            const saved = s;
            s = advanceDay(s, "received");
            try {
              const prepared = await prepareScene(s.wallet);
              save();
              render(s.wallet, prepared);
            } catch (error) {
              console.warn("Cannot prepare delivery", error);
              s = saved;
              s.phase = previous;
              note("בוא ננסה שוב.");
              return;
            }
          }
          say("אפשר לפתוח את הסופר!");
          warmRooms(s.phase);
        } finally {
          busy = false;
        }
      }
      async function dayTransition(action) {
        const reduced = !canMove(stage);
        if (action === "send") {
          const board = $(".handoffNote");
          $(".walker").classList.add("wave");
          board.classList.add("released");
          await playMotion(board, [{ transform: "none" }, { transform: "translate(6rem,-2rem) scale(.88)" }, { transform: "translate(7.45rem,11rem) scale(.65)" }], { duration: 690, fill: "forwards" });
          beep(610);
          say("תודה! מחר אביא הכול.", true);
          await leaveTruck(board);
        }
        if (action === "closeShop") {
          $(".daySign").classList.remove("flipped");
          beep(480);
          if (!reduced) await sleep(370);
          await walk(false);
        }
        if (action === "unload") {
          beep(490);
          await playMotion($(".cart"), [{ transform: "none" }, { transform: "translate(-33rem,-8rem) scale(.55)", opacity: 0 }], { duration: 620, fill: "forwards" });
        }
        if (action === "newDay") {
          $(".daySign").classList.add("leaving");
          await playMotion(stage, [{ filter: "brightness(.65)" }, { filter: "none" }], { duration: 740, easing: "ease-out" });
        }
      }
      function walk(enter) {
        const actor = $(".walker");
        if (!actor) return;
        const frames = enter ? [{ opacity: 0, transform: "translateX(-8rem)" }, { opacity: 1, transform: "none" }] : [{ opacity: 1 }, { opacity: 0 }];
        return playMotion(actor, frames, { duration: 740, easing: "ease-in-out", fill: "forwards" });
      }
      async function leaveTruck(board) {
        const van = $(".van"), friend = $(".friend");
        if (!van || !friend) return;
        const options = { duration: 620, fill: "forwards", easing: "ease-in-out" };
        await Promise.all([
          playMotion(friend, [{ transform: "none" }, { transform: "translate(11rem,-10rem) scale(.48)", opacity: 0 }], options),
          board && playMotion(board, [{ opacity: 1 }, { opacity: 0 }], { duration: 360, fill: "forwards" })
        ]);
        friend.remove();
        van.insertAdjacentHTML("beforeend", '<img class="driver" src="../supermarket-game/assets/elephant.png" alt="פילון">');
        horn();
        await playMotion(van, [{ transform: "none" }, { transform: "translateX(-110rem)" }], { duration: 1050, easing: "ease-in", fill: "forwards" });
        van.remove();
      }
      function horn() {
        if (muted || !AudioEngine) return;
        wakeAudio();
        if (!audio) return;
        const start2 = audio.currentTime;
        for (const delay of [0, 0.25]) {
          const t = start2 + delay;
          const osc = audio.createOscillator(), gain = audio.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(493, t);
          osc.frequency.linearRampToValueAtTime(466, t + 0.13);
          gain.gain.setValueAtTime(1e-3, t);
          gain.gain.linearRampToValueAtTime(0.15, t + 0.018);
          gain.gain.setValueAtTime(0.15, t + 0.11);
          gain.gain.exponentialRampToValueAtTime(1e-3, t + 0.16);
          osc.connect(gain);
          gain.connect(audio.destination);
          osc.start(t);
          osc.stop(t + 0.17);
        }
      }
      async function arrive() {
        const move = (node, frames, duration) => playMotion(node, frames, { duration, fill: "forwards", easing: "ease-in-out" });
        const board = $(".handoffNote"), van = $(".van"), helper = $(".friend"), cart = $(".cart");
        if (canMove(van)) {
          helper.style.visibility = cart.style.visibility = "hidden";
          van.style.visibility = "hidden";
          van.insertAdjacentHTML("beforeend", '<div class="cabInside"></div><div class="cabDoor"></div><img class="driver" src="../supermarket-game/assets/day-helper.png" alt=""><div class="cargoCover"><div></div></div>');
          await Promise.all([walk(true), move(board, [{ opacity: 0, transform: "translateX(-8rem)" }, { opacity: 1, transform: "none" }], 740)]);
          van.style.visibility = "";
          await move(van, [{ transform: "translateX(63rem)" }, { transform: "none" }], 1050);
          horn();
          const door = $(".cabDoor"), driver = $(".driver");
          const swing = [{ transform: "none" }, { transform: "perspective(48rem) rotateY(-68deg)" }];
          await move(driver, [{ opacity: 1 }, { opacity: 0, transform: "translateY(1rem)" }], 150);
          driver.remove();
          helper.style.visibility = "";
          const land = move(helper, [
            { transform: "translate(9.8rem,-9.4rem) scale(.63)", opacity: 0 },
            { transform: "translate(9.8rem,-9.4rem) scale(.63)", opacity: 0, offset: 0.12 },
            { transform: "translate(9.6rem,-9.2rem) scale(.66)", opacity: 1, offset: 0.29 },
            { transform: "translate(8rem,-8rem) scale(.8)", offset: 0.48 },
            { transform: "translate(5rem,.32rem) scale(.98)", offset: 0.88 },
            { transform: "translate(5rem,0)" }
          ], 850);
          await Promise.all([land, move(door, swing, 360)]);
          cart.style.visibility = "";
          await Promise.all([
            move(door, swing.reverse(), 350),
            move($(".cargoCover div"), [{ transform: "none" }, { transform: "translateY(-101%)" }], 740),
            move(cart, [{ transform: "translateX(7rem)", opacity: 0 }, { transform: "translateX(5rem)", opacity: 1, offset: 0.24 }, { transform: "translateX(5rem)" }], 260).then(() => move(cart, [{ transform: "translateX(5rem)" }, { transform: "none" }], 540)),
            sleep(260).then(() => move(helper, [{ transform: "translate(5rem,0)" }, { transform: "translate(3.7rem,-.46rem) rotate(-2deg)" }, { transform: "translate(2.5rem,0)" }, { transform: "translate(1.2rem,-.4rem) rotate(2deg)" }, { transform: "none" }], 540))
          ]);
          for (const node of van.querySelectorAll(".cabInside,.cabDoor,.cargoCover")) node.remove();
        }
        speakSteps(["המשלוח הגיע!", dayPrompt()]);
      }
      async function transferCargo(button, id) {
        const slot = Number(button.dataset.slot);
        const { page: previousPage, slots } = deliveryCrates(s);
        if (!slots[slot] || slots[slot].id !== id) return;
        busy = true;
        try {
          const cart = $(".cart .goods");
          const board = $(".handoffNote");
          const source = button.querySelector("img");
          const start2 = source.getBoundingClientRect();
          stopVoice();
          const item = source.cloneNode(true);
          source.style.visibility = "hidden";
          if (cart.children.length === 6) cart.firstElementChild.remove();
          cart.appendChild(item);
          const target = item.getBoundingClientRect();
          const dx = start2.left + start2.width / 2 - target.left - target.width / 2;
          const dy = start2.bottom - target.bottom;
          const scale = Math.min(start2.width / target.width, start2.height / target.height);
          await playMotion(item, [{ transform: "translate(" + dx + "px," + dy + "px) scale(" + scale + ")" }, { transform: "none" }], { duration: 410, easing: "ease-in-out" });
          takeCargo(s, id, slot);
          save();
          const { received, page } = deliveryCrates(s);
          const count2 = received[id];
          const ready2 = s.cargo.length === s.restock.reduce((sum, n) => sum + n, 0);
          beep(480 + count2 * 35);
          const steps = [counted(id, count2)];
          if (ready2) steps.push({ text: "הכול הגיע!" }, "בוא נכניס את העגלה.");
          else if (count2 === s.restock[id]) steps.push("יופי!");
          speakSteps(steps);
          $(".unloadProgress").outerHTML = progressStrip(received, previousPage);
          if (page !== previousPage) {
            const paper = board.querySelector(".boardItems");
            await playMotion(paper, [{ transform: "skewX(-4deg)" }, { transform: "skewX(-4deg) scaleY(.05)", opacity: 0 }], { duration: 320, easing: "ease-in" });
            board.innerHTML = orderSlip(page);
            $(".unloadProgress").outerHTML = progressStrip(received, page);
            await playMotion(board.querySelector(".boardItems"), [{ opacity: 0 }, { opacity: 1 }], { duration: 180 });
          }
          if (ready2) stage.querySelectorAll(".crate").forEach((crate) => crate.remove());
          if (ready2) {
            if (canMove(stage)) await sleep(390);
            await leaveTruck();
          }
          render();
        } finally {
          busy = false;
        }
      }
      function guideDay() {
        if (s.phase === "summary" && s.summaryDone && s.shortages.length) say(shortagePrompt());
        else if (dayPrompt()) say(dayPrompt());
      }
      function orderSlot(n) {
        const id = kind(n), slot = Math.floor(n / 10);
        if (!isPlan(s.phase) || !departments[s.phase.slice(5)].includes(id)) return;
        const step = s.reserved[id].includes(slot) ? -1 : 1;
        if (!adjustRestock(s, id, step, slot)) return;
        s.focus = id;
        s.hint = false;
        save();
        render();
        beep(step === 1 ? 570 + s.restock[id] * 38 : 340);
        const amount = s.restock[id];
        const quantity = amount === 0 ? "אפס" : amount <= 3 ? orderWords[id][amount - 1] : counted(id, amount) + " " + stockNames[id];
        speakSteps(stockLeft(id) ? [quantity] : [quantity, allOrdered() ? "ההזמנה מוכנה!" : "המדף יהיה מלא!"]);
      }
      const queuedScans = [];
      async function act(b, z, r) { if(b && !busy && (shopState.screen || ["shopping","bed","visit"].includes(b.dataset.a))) return shopAction(b);
        if (busy) {
          if (b && b.dataset.a === "mute") {
            muted = !muted;
            stopVoice();
            save();
            renderControls(sceneMarkup().controls);
            return;
          }
          if (b && b.dataset.a === "scan" && b.style.visibility !== "hidden" && ($(".reading") || $(".belt.advancing"))) {
            const line = Number(b.dataset.n);
            if (!queuedScans.includes(line)) queuedScans.push(line);
          }
          if (b && stage.parentNode.querySelector(".previousRoom")) {
            for (const el of [stage, ...stage.parentNode.querySelectorAll(".previousRoom")]) {
              finishMotion(el);
            }
            const retry = () => {
              if (!b.isConnected) return;
              if (!busy) act(b, z, r);
              else if (stage.parentNode.querySelector(".previousRoom")) requestAnimationFrame(retry);
            };
            requestAnimationFrame(retry);
          }
          return;
        }
        const before = JSON.stringify(s);
        let flight, coinFlight, beltPositions;
        let a = b && b.dataset.a, n = Number(b && b.dataset.n), old = s.phase;
        clearTimeout(timer);
        feedback = "";
        banner();
        if (!a || b.isConnected === false) return;
        if (a === "mute") {
          muted = !muted;
          stopVoice();
          if (old === "receipt") {
            if (!muted) repeatCheckout();
            save();
            renderControls("");
            return;
          }
          if (!muted) {
            if (dayScreen(old)) guideDay();
            else if (old === "hello" || old === "map" || departments[old]) requestOrder();
            else if (old === "bye") characterSpeech([5]);
            else repeatCheckout();
          }
        } else if (a === "order" && ready(s)) {
          say("מעולה! לקופה.");
          return;
        } else if (a === "again" || a === "order") {
          if (old !== "hello") flash(orderText(), 3500);
          requestOrder();
          return;
        } else if (a === "wrong") {
          note("בוא נסתכל ברשימה.");
          return;
        } else if (a === "extra") {
          note("גע במוצר המיותר.");
          return;
        } else if (a === "cargo") return transferCargo(b, n);
        else if (a === "reserve") return orderSlot(n);
        else if (a === "repeatGuide") return guideDay();
        else if (a === "repeatCheckout") return repeatCheckout();
        else if (a === "hint" && (old === "supplies" || isPlan(old))) {
          s.hint = true;
          save();
          render();
          say(isPlan(old) ? "ספור את המקומות הריקים." : dayPrompt());
          return;
        } else if (["reset", "newDay", "open", "plan", "selectProduct", "departments", "reviewOrder", "editOrder", "send", "closeShop", "shipment", "unload"].includes(a)) {
          const focus = s.focus;
          s = advanceDay(s, a, n);
          if (s.phase === old && focus === s.focus) return;
          stopVoice();
        } else {
          if (a === "coin" && z === "mat") {
            s.help = true;
            render();
            return;
          }
          if (a === "coin" && !z) z = old === "pay" ? "drawer" : "tray";
          const el = a === "coin" ? $('[data-a=coin][data-n="' + n + '"] img') : b && b.querySelector("img");
          const from = r || el && el.getBoundingClientRect(), src = el && el.src;
          if (a === "add" || a === "remove" || a === "map" || departments[a] || a === "checkout") stopVoice();
          if (a === "add" || a === "remove") {
            s.hint = false;
            s.help = false;
          }
          if (a === "add" && s.basket.length >= 6) {
            if (r) settle(b, r, true);
            flash("הסל מלא", 1400);
            return;
          }
          if (a === "add" || a === "remove") flight = { src, from };
          if (a === "scan") {
            if (old !== "scan" || s.scan.includes(n) || b.isConnected === false) return;
            if (!muted) wakeAudio();
            busy = true;
            stopVoice();
            try {
              await scanItem(b, from, n);
              beltPositions = new Map(Array.from(stage.querySelectorAll("[data-a=scan]"), (item) => [item.dataset.n, item.getBoundingClientRect()]));
            } finally {
              busy = false;
            }
          }
          if (old === "total" && a === "ok" && correctTotal(s)) await celebrateTotal();
          let msg = change(s, a, n, z);
          if (a === "noSale" && s.phase === "bye") s = advanceDay(s, "reset");
          if (a === "hint") {
            const missing = shoppingProgress(s).find((item) => item.have < item.want);
            msg = { pay: "מטבע אחד בכל פעם.", quiz: "ספור מה נשאר.", give: "שים את העודף במגש.", total: "ספור את המטבעות." }[old];
            if (!msg) {
              if (s.basket.some((_, i) => extraItem(s, i))) msg = "בוא נחזיר את זה.";
              else if (!missing) msg = "לקופה!";
              else {
                const dept = Object.keys(departments).find((key2) => departments[key2].includes(missing.id));
                msg = "נחפש " + missing.name + " ב" + lines[dept] + ".";
              }
            }
          }
          if (msg && a === "checkout" && s.basket.some((_, i) => extraItem(s, i))) {
            flash(msg, 4500);
            characterSpeech([2]);
          } else if (msg) note(msg);
          if (a === "add" && ready(s)) say("מעולה! לקופה.");
          if (a === "coin" && !msg) {
            stopVoice();
            coinFlight = { from, index: n };
          }
          if (a === "key" || a === "erase") stopVoice();
        }
        const travelling = scenery[old] !== scenery[s.phase] || old !== s.phase && dayScreen(s.phase);
        const animateCredit = old === "receipt" && s.phase === "bye" && canMove(stage);
        const balance = animateCredit ? s.wallet - totalOf(s) : s.wallet;
        let motion, prepared;
        if (travelling) {
          busy = true;
          cancel();
          const main = stage.parentNode;
          main.setAttribute("aria-busy", "true");
          const waiting = setTimeout(() => {
            out.textContent = "טוענים…";
          }, 650);
          try {
            prepared = await prepareScene(balance);
          } catch (error) {
            console.warn("Cannot prepare scene", error);
            s = JSON.parse(before);
            busy = false;
            note("בוא ננסה שוב.");
            return;
          } finally {
            clearTimeout(waiting);
            main.removeAttribute("aria-busy");
          }
          if (old === "receipt" && b.dataset.a === "deliver") {
            out.textContent = "";
            await handOver(b);
          }
          if (old === "opening" && s.phase === "hello") await openDoors();
          else if (dayScreen(old) || dayScreen(s.phase)) await dayTransition(a);
          else motion = camera(stage, old, s.phase);
        }
        save();
        if (!flight && !dayScreen(s.phase) && a !== "open" && a !== "scan" && s.phase !== "receipt" && old !== "receipt") beep(650);
        if (s.phase !== old || a === "noSale" || a === "selectProduct") {
          if (s.phase === "map") {
            stopVoice();
          } else if (s.phase === "hello") {
            welcomed = false;
            if (!applyUpdate(true)) requestOrder();
          } else if (dayScreen(s.phase)) {
            if (s.phase === "opening") {
              welcomed = false;
              applyUpdate(true);
            }
            if (s.phase !== "summary" && s.phase !== "delivery" && !isReceiving(s.phase) && a !== "send") guideDay();
          } else if (s.phase === "bye") characterSpeech([5]);
          else if (s.phase === "pay") payPrompt();
          else if (s.phase === "give") speakSteps([changeExplanation(), lines.give]);
          else if (s.phase === "receipt") speakSteps(old === "quiz" ? [changeExplanation(), "אין עודף.", lines.receipt] : [lines.receipt]);
          else if (s.phase === "total" || s.phase === "scan") say(lines[s.phase]);
        }
        render(balance, prepared);
        if (a === "newDay" && s.phase === "delivery") await arrive();
        if (travelling) warmRooms(s.phase);
        if (s.phase === "summary" && !s.summaryDone) return summarizeDay();
        if (isReceiving(s.phase)) return receiveDelivery();
        if (coinFlight) {
          const turn = voiceTurn;
          const flight2 = fly(coinFlight.from, $('[data-coin="' + coinFlight.index + '"] img'));
          if (s.phase === "quiz") Promise.resolve(flight2).then(() => {
            if (turn === voiceTurn && s.phase === "quiz") speakSteps([customerLine(lines.quiz, "change")]);
          });
        }
        if (s.phase === "receipt" && old !== s.phase) printReceipt();
        if (beltPositions && s.phase === "scan") {
          busy = true;
          try {
            await advanceBelt(beltPositions);
          } finally {
            busy = false;
          }
        }
        if (old === "scan" && queuedScans.length) {
          const next = $('[data-a=scan][data-n="' + queuedScans.shift() + '"]');
          if (next) return act(next);
        }
        if (old === "scan" && s.phase === "total") $(".keys").classList.add("yourTurn");
        if (old === "total" && s.phase === "pay" && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
          const drawer = document.createElement("div");
          drawer.className = "openingDrawer";
          stage.append(drawer);
          drawer.addEventListener("animationend", () => drawer.remove(), { once: true });
          setTimeout(() => drawer.remove(), 1350);
        }
        if (travelling) {
          await motion;
          busy = false;
          if (animateCredit) await creditShop(s.wallet, totalOf(s));
          return;
        }
        if (flight) {
          const end = $("[data-a=" + (a === "add" ? "remove" : "add") + '][data-n="' + n + '"]');
          settle(end, flight.from, !!r);
          if (!muted) {
            wakeAudio();
            const delay = end && !matchMedia("(prefers-reduced-motion: reduce)").matches ? r ? 243 : 403 : 0;
            setTimeout(() => {
              if (!document.hidden && s.phase === old) beep(a === "add" ? 445 : 330);
            }, delay);
          }
        }
      }
      function zoneAt(element) {
        const zone = element.closest("[data-zone]");
        return zone && zone.dataset.zone;
      }
      document.onpointerdown = (e) => {
        suppress = null;
        if (busy || !e.isPrimary || e.button !== 0) return;
        const b = e.target.closest("button");
        if (!b || !["add", "remove", "coin", "scan"].includes(b.dataset.a)) return;
        drag = { b, x: e.clientX, y: e.clientY, id: e.pointerId };
        if (b.setPointerCapture) b.setPointerCapture(e.pointerId);
      };
      document.onpointermove = (e) => {
        if (!drag || drag.id !== e.pointerId) return;
        if (!drag.im && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > Math.max(7, stage.clientWidth * 0.012)) {
          let im = drag.im = drag.b.querySelector("img").cloneNode();
          drag.b.classList.add("moving");
          im.className = "fly";
          im.style.width = im.style.height = stage.clientWidth * 0.095 + "px";
          document.body.append(im);
        }
        if (drag.im && drag.b.dataset.a === "scan") {
          const rect = $(".scanner").getBoundingClientRect();
          if (e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom) {
            const b = drag.b;
            const r = { left: e.clientX - drag.im.offsetWidth / 2, top: e.clientY - drag.im.offsetHeight / 2, width: drag.im.offsetWidth, height: drag.im.offsetHeight };
            cancel();
            suppress = b;
            act(b, null, r);
            return;
          }
        }
        if (drag.im) {
          drag.im.style.left = e.clientX - drag.im.offsetWidth / 2 + "px";
          drag.im.style.top = e.clientY - drag.im.offsetHeight / 2 + "px";
        }
      };
      let suppress = null;
      function cancel() {
        if (!drag) return;
        drag.b.classList.remove("moving");
        if (drag.im) drag.im.remove();
        drag = null;
      }
      document.onpointercancel = cancel;
      document.onpointerup = (e) => {
        if (!drag || drag.id !== e.pointerId) return;
        let { b, im } = drag, r = im && im.getBoundingClientRect();
        cancel();
        if (!im) return;
        suppress = b;
        let dest = document.elementFromPoint(e.clientX, e.clientY), a = b.dataset.a;
        if (!dest) {
          settle(b, r, true);
          return;
        }
        const zone = zoneAt(dest);
        if (a === "coin" && zone || a === "add" && dest.closest(".basket,[data-a=remove]") || a === "remove" && dest.closest(".returnArea,.unit,.entrance,[data-a=map]") || a === "scan" && dest.closest(".scanner")) act(b, zone, r);
        else if (a === "add" || a === "remove" || a === "scan") settle(b, r, true);
      };
      if (typeof document.addEventListener === "function" && !window.PointerEvent) {
        const touchPoint = (touch) => ({
          target: touch.target,
          clientX: touch.clientX,
          clientY: touch.clientY,
          pointerId: touch.identifier,
          isPrimary: true,
          button: 0
        });
        document.addEventListener("touchstart", (event) => {
          if (event.touches.length !== 1) return;
          wakeAudio();
          document.onpointerdown(touchPoint(event.changedTouches[0]));
        }, { passive: true });
        document.addEventListener("touchmove", (event) => {
          if (!drag) return;
          event.preventDefault();
          document.onpointermove(touchPoint(event.changedTouches[0]));
        }, { passive: false });
        document.addEventListener("touchend", (event) => {
          const touch = event.changedTouches[0];
          if (!touch || event.touches.length > 1) return;
          if (drag && drag.im) {
            event.preventDefault();
            document.onpointerup(touchPoint(touch));
            return;
          }
          if (drag) document.onpointerup(touchPoint(touch));
          if (!event.cancelable || !touch.target.closest("main")) return;
          event.preventDefault();
          const button = touch.target.closest("button");
          if (button && button.isConnected) button.click();
          else if (!busy && touch.target.closest(".dayPrompt,.earned,.reminder,.dayTicket")) guideDay();
          else if (!busy && touch.target.closest(".display,output")) repeatCheckout();
        }, { passive: false });
        document.addEventListener("touchcancel", cancel);
      }
      document.onclick = (e) => {
        if (e.target.id === "startup" || e.target.closest("main[hidden]")) return;
        wakeAudio();
        if (e.detail && e.target.closest("button") === suppress && suppress) {
          suppress = null;
          return;
        }
        const b = e.target.closest("button");
        if (!b && !busy && e.target.closest(".dayPrompt,.earned,.reminder,.dayTicket")) return guideDay();
        if (!b && !busy && e.target.closest(".display,output")) return repeatCheckout();
        act(b, b ? null : zoneAt(e.target));
      };
      document.onvisibilitychange = () => {
        queuedScans.length = 0;
        cancel();
        stopVoice();
      };
      if (legacyLayout) document.documentElement.classList.add("legacy");
      if (typeof window.addEventListener === "function") {
        let correctTabletViewport2 = function() {
          if (!standaloneTablet || typeof window.orientation !== "number") return;
          const landscape = Math.abs(window.orientation) === 90;
          const screenWidth = window.screen.width, screenHeight = window.screen.height;
          const expected = landscape ? Math.max(screenWidth, screenHeight) : Math.min(screenWidth, screenHeight);
          const other = landscape ? Math.min(screenWidth, screenHeight) : Math.max(screenWidth, screenHeight);
          const meta = $("meta[name=viewport]");
          const actual = document.documentElement.clientWidth;
          if (!meta || !actual || expected === other) return;
          const locked = meta.content.match(/width=(\d+)/);
          if (!locked && Math.abs(actual - other) > 2) return;
          const next = meta.content.replace(/width=(device-width|\d+)/, "width=" + expected);
          if (meta.content !== next) meta.content = next;
        }, fitScreen2 = function() {
          correctTabletViewport2();
          const bounds = document.body.getBoundingClientRect();
          const style = getComputedStyle(document.body);
          const inset = (side) => parseFloat(style["padding" + side]) || 0;
          const layoutWidth = document.documentElement.clientWidth || bounds.width;
          const width = (standaloneTablet ? layoutWidth : Math.min(window.innerWidth, bounds.width)) - inset("Left") - inset("Right");
          let height = Math.min(window.innerHeight, bounds.height) - inset("Top") - inset("Bottom");
          if (width <= 0 || height <= 0) return;
          if (legacyLayout && !standaloneTablet && width === previousWidth && height > previousHeight && width >= height && width >= previousHeight) height = previousHeight;
          if (width === previousWidth && height === previousHeight) return;
          previousWidth = width;
          previousHeight = height;
          cancel();
          const portrait = height > width;
          main.hidden = portrait;
          turn.hidden = !portrait;
          if (portrait) {
            queuedScans.length = 0;
            stopVoice();
            return;
          }
          document.documentElement.style.fontSize = Math.min(width / 100, height / 66.25) + "px";
        }, resize2 = function() {
          cancelAnimationFrame(resizeFrame);
          resizeFrame = requestAnimationFrame(fitScreen2);
        };
        var correctTabletViewport = correctTabletViewport2, fitScreen = fitScreen2, resize = resize2;
        const main = $("main"), turn = $("#turn");
        let previousWidth = 0, previousHeight = 0, resizeFrame;
        const standaloneTablet = legacyLayout && window.navigator && window.navigator.standalone && /iPad/.test(window.navigator.userAgent);
        fitScreen2();
        window.addEventListener("load", resize2);
        window.addEventListener("resize", resize2);
        window.addEventListener("orientationchange", resize2);
        window.addEventListener("pageshow", resize2);
        if (standaloneTablet) document.addEventListener("visibilitychange", resize2);
        const prevent = (event) => {
          if (event.cancelable) event.preventDefault();
        };
        for (const name of ["gesturestart", "gesturechange", "gestureend", "touchmove", "dblclick", "dragstart"]) {
          document.addEventListener(name, prevent, { passive: false });
        }
        document.addEventListener("touchstart", (event) => {
          if (event.touches.length > 1) {
            cancel();
            prevent(event);
          }
        }, { passive: false });
      }
      async function openShop() {
        busy = true;
        const status = $("#startup");
        if (status) status.disabled = true;
        try {
          const prepared = await prepareScene(s.wallet);
          render(s.wallet, prepared);
          if (status) status.hidden = true;
          if (!milkDemo && !supplyDemo) checkForUpdates();
          if (s.phase === "summary" && !s.summaryDone) await summarizeDay();
          if (s.phase === "delivery") guideDay();
          if (isReceiving(s.phase)) await receiveDelivery();
          warmRooms(s.phase);
          if (!legacyLayout && typeof fetch === "function" && AudioEngine) {
            for (const name of ["0.wav", "1.wav", "2.wav", "5.wav"]) recording(name);
          }
        } catch (error) {
          console.error("Cannot open shop", error);
          if (status) {
            status.disabled = false;
            status.hidden = false;
            status.textContent = "נסו שוב · מסך המשחק";
            status.onclick = () => {
              status.textContent = "טוענים את הסופר…";
              openShop();
            };
          }
        } finally {
          busy = false;
        }
        applyUpdate();
      }
      openShop();
    }
  });
  require_stdin();
})();

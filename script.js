function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
import { c as _c } from "react/compiler-runtime";
import React, { useState, useEffect, useRef } from 'react';
import { Clock, Scroll, MapPin, Feather } from 'lucide-react';

// --- 游戏配置与初始状态 ---
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
var MAX_ACTIONS = 5; // 在真相大白前，你只能做5次行动

var INITIAL_STATE = {
  scene: 'intro',
  actionsLeft: MAX_ACTIONS,
  health: 100,
  // 你的命
  trust: 50,
  // 将军对你的信任度，太低会直接砍了你
  inventory: [],
  knowledge: [],
  // 获得的口供/情报
  killer: 'merchant',
  // 设定真凶（可以是随机的，这里为了演示固定为胡商）
  gameOverReason: null
};

// --- 剧情节点数据库 ---
// 风格：古龙风 + 悬疑推理。短句，冷峻，压抑。

var STORY_NODES = {
  intro: {
    title: '酉时 · 龙门荒漠',
    bgType: 'sandstorm_exterior',
    text: ['黄沙遮天蔽日。这是龙门驿站十年来最大的一场沙暴。', '你叫沈锋，是这破败驿站的驿丞。你只有一把锈刀，和半壶浑酒。', '今晚，驿站里不得不留宿了三拨要命的客人：', '东上阁的**王公公**，带着圣旨回京；护送他的禁军**赵将军**，那是从死人堆里爬出来的杀神；还有一个贩卖香料的**粟特胡商**，满脸堆笑，却透着鬼气。', '“啊——！！！”', '一声惨叫撕裂了风声。是从王公公的上房传来的。'],
    choices: [{
      text: '提刀冲上楼去',
      next: 'crime_scene_entry',
      cost: 0
    }]
  },
  crime_scene_entry: {
    title: '凶案现场',
    bgType: 'room_murder',
    text: ['门被撞开。王公公趴在桌上，背心插着一把匕首，血已经流到了地板缝里。', '圣旨不见了。', '赵将军拔出横刀，寒光照亮了整个房间：“谁也不许动。”', '胡商缩在角落瑟瑟发抖，手里紧紧攥着他的包袱。', '赵将军死死盯着你：“驿丞，这里只有你熟悉地形。给你半个时辰，把凶手找出来。否则，屠驿。”', '你看着那把滴血的刀，知道他不是在开玩笑。'],
    choices: [{
      text: '勘查尸体与现场',
      next: 'investigate_body',
      cost: 1
    }, {
      text: '询问赵将军',
      next: 'interrogate_general',
      cost: 1
    }, {
      text: '询问胡商',
      next: 'interrogate_merchant',
      cost: 1
    }]
  },
  hub: {
    title: '大堂 · 抉择',
    bgType: 'inn_hall',
    text: ['大堂内烛火摇曳，风沙拍打着窗棂，像无数厉鬼索命。', '赵将军按刀坐在门口，胡商在不停地擦汗。时间一分一秒流逝。', '你还需要更多线索，但沙暴似乎快要停了。一旦风停，若无真凶，便是死期。'],
    choices: function choices(state) {
      var list = [];
      if (state.actionsLeft > 0) {
        if (!state.knowledge.includes('body_checked')) list.push({
          text: '回房验尸 (消耗1行动)',
          next: 'investigate_body',
          cost: 1
        });
        if (!state.knowledge.includes('general_asked')) list.push({
          text: '盘问赵将军 (消耗1行动)',
          next: 'interrogate_general',
          cost: 1
        });
        if (!state.knowledge.includes('merchant_asked')) list.push({
          text: '盘问胡商 (消耗1行动)',
          next: 'interrogate_merchant',
          cost: 1
        });
        if (!state.knowledge.includes('window_checked')) list.push({
          text: '检查窗户与外墙 (消耗1行动)',
          next: 'check_window',
          cost: 1
        });
        if (state.knowledge.includes('merchant_poison') && !state.knowledge.includes('bag_checked')) list.push({
          text: '强行搜胡商的包 (消耗1行动)',
          next: 'check_bag',
          cost: 1
        });
      }
      list.push({
        text: '【指认凶手】',
        next: 'accusation',
        cost: 0
      });
      return list;
    }
  },
  investigate_body: {
    title: '尸体',
    bgType: 'room_murder',
    text: ['你仔细检查王公公的尸体。', '匕首直没入柄，一刀毙命。这需要极大的手劲，或者极快的速度。', '奇怪的是，死者面部发紫，嘴角有白沫。在被刺中之前，他似乎已经中毒了。', '桌上有一杯倒翻的茶水，茶渍边缘泛着诡异的蓝色。'],
    gainKnowledge: 'body_checked',
    gainClue: '中毒迹象',
    choices: [{
      text: '返回大堂',
      next: 'hub',
      cost: 0
    }]
  },
  interrogate_general: {
    title: '将军的证词',
    bgType: 'inn_hall',
    text: ['赵将军冷冷道：“案发时，某就在楼下大堂守着。没有任何人上楼，除了送茶水的那个胡商。”', '“那胡商送完茶下来，不到半盏茶功夫，公公就叫了。”', '你注意到赵将军的右手虎口有老茧，那是常年练刀留下的。但他此刻的呼吸有些紊乱。'],
    gainKnowledge: 'general_asked',
    choices: [{
      text: '返回大堂',
      next: 'hub',
      cost: 0
    }]
  },
  interrogate_merchant: {
    title: '胡商的辩解',
    bgType: 'inn_hall',
    text: ['胡商大喊冤枉：“大人！小的只是上去送了一壶西域进贡的葡萄酒！公公根本没喝我的酒，他在喝茶！”', '“小的下来的时候，看见窗户外面有个黑影一闪而过！真的！小的没撒谎！”', '他的眼神游移不定，手一直护着那个羊皮包袱。'],
    gainKnowledge: 'merchant_asked',
    choices: [{
      text: '返回大堂',
      next: 'hub',
      cost: 0
    }]
  },
  check_window: {
    title: '窗外风沙',
    bgType: 'sandstorm_exterior',
    text: ['你推开二楼的窗户。狂风夹着沙砾瞬间灌了进来。', '窗框下沿积了厚厚一层沙。如果有“黑影”从窗户进来，这层沙绝对会留下痕迹。', '然而，沙面平整如镜，没有任何印记。', '胡商在撒谎。没有人从窗户进来过。'],
    gainKnowledge: 'window_checked',
    gainClue: '窗台无痕',
    choices: [{
      text: '返回大堂',
      next: 'hub',
      cost: 0
    }]
  },
  check_bag: {
    title: '羊皮包袱',
    bgType: 'bag_zoom',
    text: ['你趁赵将军按住胡商的瞬间，夺过了包袱。', '包袱里全是金银细软，但在最底层，你摸到了一个夹层。', '里面是一封密信，信戳赫然是敌国吐蕃的狼头印。', '还有一小瓶这就只剩半瓶的无色液体——那是西域奇毒“见血封喉”。'],
    gainKnowledge: 'bag_checked',
    gainClue: '通敌密信与毒药',
    choices: [{
      text: '返回大堂',
      next: 'hub',
      cost: 0
    }]
  },
  accusation: {
    title: '最终指控',
    bgType: 'inn_hall',
    text: ['沙暴渐歇。赵将军站了起来，刀锋出鞘三寸。', '“时辰到了，驿丞。告诉我，谁杀了公公？”', '这不仅关乎真相，更关乎你的项上人头。想清楚。'],
    choices: [{
      text: '是胡商！他在茶里下了毒！',
      next: 'ending_merchant',
      cost: 0
    }, {
      text: '是赵将军！他在监守自盗！',
      next: 'ending_general',
      cost: 0
    }, {
      text: '是自杀...或者意外？',
      next: 'ending_bad_silly',
      cost: 0
    }]
  },
  // --- 结局分支 ---
  ending_merchant: {
    title: '真相...的一部分？',
    bgType: 'ending_victory',
    text: ['你指出了胡商下毒的事实，以及窗台无痕的证据。', '赵将军手起刀落，胡商的人头滚落在地。', '“做得好。”将军收刀，拿走了胡商包袱里的密信，却对丢失的圣旨只字不提。', '你看着将军离去的背影，突然意识到：胡商确实下了毒，但那把插在背后的匕首呢？', '也许，这是一场“双重谋杀”。但既然将军没杀你，这已经是最好的结局了。'],
    isEnding: true,
    outcome: 'good'
  },
  ending_general: {
    title: '知道得太多',
    bgType: 'ending_death',
    text: ['你颤抖着指向赵将军。', '“窗台无痕，胡商没说谎，那就是内贼。只有你能...”', '话音未落，你只觉得喉头一凉。', '赵将军擦着刀上的血：“聪明人通常活不长。圣旨这种东西，原本就不该存在。”', '你倒在血泊中，成了这场阴谋的陪葬品。'],
    isEnding: true,
    outcome: 'bad'
  },
  ending_bad_silly: {
    title: '平庸之死',
    bgType: 'ending_death',
    text: ['你支支吾吾说不出个所以然。', '赵将军叹了口气：“废物。”', '他不想在一个废物身上浪费时间，一刀解决了你，然后把胡商也杀了，最后放火烧了驿站。', '死无对证。'],
    isEnding: true,
    outcome: 'bad'
  }
};

// --- 2.0版 像素渲染引擎 ---
var PixelRenderEngine = function PixelRenderEngine(_ref) {
  var type = _ref.type;
  var canvasRef = useRef(null);
  useEffect(function () {
    var canvas = canvasRef.current;
    var ctx = canvas.getContext('2d');
    // 宽幅电影感比例
    var w = 320;
    var h = 160;
    canvas.width = w;
    canvas.height = h;
    var frame = 0;
    var animationId;

    // 粒子系统：沙尘
    var particles = Array.from({
      length: 100
    }, function () {
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        speed: Math.random() * 10 + 5,
        size: Math.random() * 2
      };
    });
    var colors = {
      sand_bg: '#C2B280',
      // 沙黄
      sand_dark: '#8B7E66',
      // 暗沙
      sky_storm: '#5D5C61',
      // 风暴灰
      blood: '#8A0707',
      wood_dark: '#3E2723',
      wood_light: '#5D4037',
      night_blue: '#1A237E'
    };

    // 绘图辅助
    var rect = function rect(x, y, w_0, h_0, c) {
      ctx.fillStyle = c;
      ctx.fillRect(Math.floor(x), Math.floor(y), Math.floor(w_0), Math.floor(h_0));
    };
    var drawSandstorm = function drawSandstorm() {
      // 背景
      var grd = ctx.createLinearGradient(0, 0, 0, h);
      grd.addColorStop(0, colors.sky_storm);
      grd.addColorStop(1, colors.sand_dark);
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, w, h);

      // 地平线建筑剪影 (龙门客栈风格)
      ctx.fillStyle = '#2d2d2d';
      rect(50, h - 60, 40, 60, '#2d2d2d'); // 左楼
      rect(40, h - 70, 60, 20, '#2d2d2d'); // 屋顶
      rect(200, h - 50, 80, 50, '#2d2d2d'); // 右楼

      // 狂风旗帜
      var sway = Math.sin(frame * 0.2) * 5;
      ctx.beginPath();
      ctx.moveTo(50, h - 70);
      ctx.lineTo(50, h - 100);
      ctx.lineTo(80 + sway, h - 90 + sway);
      ctx.lineTo(50, h - 85);
      ctx.fillStyle = '#8A0707';
      ctx.fill();

      // 沙尘粒子
      ctx.fillStyle = 'rgba(230, 220, 200, 0.6)';
      particles.forEach(function (p) {
        p.x -= p.speed;
        p.y += (Math.random() - 0.5) * 2;
        if (p.x < 0) p.x = w;
        ctx.fillRect(p.x, p.y, p.speed * 2, 1); // 拉长的线条模拟风速
      });
    };
    var drawInterior = function drawInterior(isMurderScene) {
      // 墙壁
      rect(0, 0, w, h, '#1a120b');
      // 地板
      for (var i = 0; i < h; i += 4) {
        rect(0, h - 40 + i, w, 2, '#2a1d15');
      }
      // 柱子
      rect(40, 20, 20, h, '#3e2723');
      rect(260, 20, 20, h, '#3e2723');

      // 窗户 (外面在刮风)
      rect(100, 40, 120, 60, '#4e342e'); // 窗框
      if (frame % 20 > 10) {
        rect(105, 45, 110, 50, '#5D5C61'); // 闪烁的风沙光
      } else {
        rect(105, 45, 110, 50, '#444');
      }

      // 烛光氛围
      var flicker = Math.random() * 0.1 + 0.8;
      var grd_0 = ctx.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, 150);
      grd_0.addColorStop(0, "rgba(255, 160, 0, ".concat(0.2 * flicker, ")"));
      grd_0.addColorStop(1, 'rgba(0,0,0,0.8)');
      ctx.fillStyle = grd_0;
      ctx.fillRect(0, 0, w, h);
      if (isMurderScene) {
        // 尸体轮廓 (抽象)
        rect(120, h - 40, 80, 20, '#1a237e'); // 衣服
        // 血迹
        ctx.fillStyle = '#8A0707';
        for (var i_0 = 0; i_0 < 10; i_0++) {
          var r = Math.random() * 10;
          ctx.fillRect(140 + r, h - 30 + Math.random() * 20, Math.random() * 5, Math.random() * 15);
        }
      }
    };
    var _render = function render() {
      frame++;
      if (type === 'sandstorm_exterior') {
        drawSandstorm();
      } else if (type === 'inn_hall') {
        drawInterior(false);
      } else if (type === 'room_murder') {
        drawInterior(true);
      } else if (type === 'bag_zoom') {
        rect(0, 0, w, h, '#3e2723');
        rect(w / 2 - 40, h / 2 - 30, 80, 60, '#d7ccc8'); // 信件
        rect(w / 2 + 20, h / 2, 20, 30, '#00bcd4'); // 毒药瓶
      } else if (type === 'ending_death') {
        rect(0, 0, w, h, '#000');
        ctx.fillStyle = '#8A0707';
        ctx.font = '20px serif';
        ctx.fillText('死', w / 2 - 10, h / 2);
        // 血幕下流
        if (frame < 100) rect(0, 0, w, frame * 2, 'rgba(138, 7, 7, 0.5)');
      } else {
        // 默认
        rect(0, 0, w, h, '#111');
      }

      // 全局噪点
      var imageData = ctx.getImageData(0, 0, w, h);
      var data = imageData.data;
      for (var i_1 = 0; i_1 < data.length; i_1 += 4) {
        if (Math.random() > 0.8) {
          var noise = (Math.random() - 0.5) * 20;
          data[i_1] += noise;
          data[i_1 + 1] += noise;
          data[i_1 + 2] += noise;
        }
      }
      ctx.putImageData(imageData, 0, 0);
      animationId = requestAnimationFrame(_render);
    };
    _render();
    return function () {
      return cancelAnimationFrame(animationId);
    };
  }, [type]);
  return /*#__PURE__*/_jsx("canvas", {
    ref: canvasRef,
    className: "w-full h-full object-cover pixelated absolute inset-0",
    style: {
      imageRendering: 'pixelated'
    }
  });
};

// --- 主逻辑 ---

var DragonGateInn = function DragonGateInn() {
  var $ = _c(22);
  var _useState = useState(INITIAL_STATE),
    _useState2 = _slicedToArray(_useState, 2),
    state = _useState2[0],
    setState = _useState2[1];
  var _useState3 = useState(0),
    _useState4 = _slicedToArray(_useState3, 2),
    textIndex = _useState4[0],
    setTextIndex = _useState4[1];
  var _useState5 = useState(0),
    _useState6 = _slicedToArray(_useState5, 2),
    charCount = _useState6[0],
    setCharCount = _useState6[1];
  var node = STORY_NODES[state.scene];
  var currentText = node.text[textIndex];
  var isTextDone = charCount >= currentText.length;
  var isNodeDone = isTextDone && textIndex === node.text.length - 1;
  var t0;
  if ($[0] === Symbol["for"]("react.memo_cache_sentinel")) {
    t0 = function t0() {
      setCharCount(0);
    };
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  useEffect(t0, [currentText]);
  useEffect(function () {
    var timer = setInterval(function () {
      setCharCount(function (prev) {
        return prev < currentText.length ? prev + 1 : prev;
      });
    }, 20);
    return function () {
      return clearInterval(timer);
    };
  }, [currentText]);
  var handleNext = function handleNext() {
    if (!isTextDone) {
      setCharCount(currentText.length);
    } else {
      if (textIndex < node.text.length - 1) {
        setTextIndex(_temp);
      }
    }
  };
  var handleChoice = function handleChoice(choice) {
    if (choice.cost > state.actionsLeft) {
      return;
    }
    setState(function (prev_1) {
      var newState = _objectSpread(_objectSpread({}, prev_1), {}, {
        scene: choice.next,
        actionsLeft: prev_1.actionsLeft - choice.cost,
        knowledge: node.gainKnowledge ? [].concat(_toConsumableArray(prev_1.knowledge), [node.gainKnowledge]) : prev_1.knowledge,
        inventory: node.gainClue ? [].concat(_toConsumableArray(prev_1.inventory), [node.gainClue]) : prev_1.inventory
      });
      return newState;
    });
    setTextIndex(0);
  };
  var t1;
  if ($[1] === Symbol["for"]("react.memo_cache_sentinel")) {
    t1 = function t1() {
      setState(INITIAL_STATE);
      setTextIndex(0);
    };
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  var restart = t1;
  var t2 = "flex items-center gap-2 px-3 py-1 rounded border ".concat(state.actionsLeft <= 1 ? "bg-red-900/50 border-red-500 text-red-200 animate-pulse" : "bg-zinc-800/80 border-zinc-600 text-zinc-300");
  var t3;
  if ($[2] === Symbol["for"]("react.memo_cache_sentinel")) {
    t3 = /*#__PURE__*/_jsx(Clock, {
      size: 16
    });
    $[2] = t3;
  } else {
    t3 = $[2];
  }
  var t4;
  if ($[3] !== state.actionsLeft) {
    t4 = /*#__PURE__*/_jsxs("span", {
      className: "font-mono font-bold text-sm",
      children: ["\u5269\u4F59\u884C\u52A8: ", state.actionsLeft]
    });
    $[3] = state.actionsLeft;
    $[4] = t4;
  } else {
    t4 = $[4];
  }
  var t5;
  if ($[5] !== t2 || $[6] !== t4) {
    t5 = /*#__PURE__*/_jsxs("div", {
      className: t2,
      children: [t3, t4]
    });
    $[5] = t2;
    $[6] = t4;
    $[7] = t5;
  } else {
    t5 = $[7];
  }
  var t6;
  if ($[8] === Symbol["for"]("react.memo_cache_sentinel")) {
    t6 = /*#__PURE__*/_jsxs("div", {
      className: "hidden md:flex items-center gap-2 px-3 py-1 rounded bg-zinc-800/80 border-zinc-600 text-zinc-400 text-sm",
      children: [/*#__PURE__*/_jsx(MapPin, {
        size: 16
      }), " \u9F99\u95E8\u9A7F"]
    });
    $[8] = t6;
  } else {
    t6 = $[8];
  }
  var t7;
  if ($[9] !== t5) {
    t7 = /*#__PURE__*/_jsxs("div", {
      className: "flex gap-4",
      children: [t5, t6]
    });
    $[9] = t5;
    $[10] = t7;
  } else {
    t7 = $[10];
  }
  var t8;
  if ($[11] !== state.inventory) {
    t8 = state.inventory.length > 0 && /*#__PURE__*/_jsx("div", {
      className: "flex flex-col items-end gap-1",
      children: state.inventory.map(_temp2)
    });
    $[11] = state.inventory;
    $[12] = t8;
  } else {
    t8 = $[12];
  }
  var t9;
  if ($[13] !== t7 || $[14] !== t8) {
    t9 = /*#__PURE__*/_jsxs("div", {
      className: "absolute top-0 left-0 w-full p-2 flex justify-between items-start bg-gradient-to-b from-black/80 to-transparent z-10",
      children: [t7, t8]
    });
    $[13] = t7;
    $[14] = t8;
    $[15] = t9;
  } else {
    t9 = $[15];
  }
  var t10;
  if ($[16] === Symbol["for"]("react.memo_cache_sentinel")) {
    t10 = /*#__PURE__*/_jsx("div", {
      className: "absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"
    });
    $[16] = t10;
  } else {
    t10 = $[16];
  }
  var t11;
  if ($[17] === Symbol["for"]("react.memo_cache_sentinel")) {
    t11 = /*#__PURE__*/_jsx("span", {
      className: "inline-block w-2 h-5 bg-red-600 ml-1 animate-pulse align-middle"
    });
    $[17] = t11;
  } else {
    t11 = $[17];
  }
  var t12;
  if ($[18] !== isTextDone) {
    t12 = !isTextDone && /*#__PURE__*/_jsx("div", {
      className: "mt-2 text-xs text-zinc-600",
      children: "\u70B9\u51FB\u7EE7\u7EED..."
    });
    $[18] = isTextDone;
    $[19] = t12;
  } else {
    t12 = $[19];
  }
  var t13 = "grid gap-3 z-10";
  var t14 = isNodeDone ? node.isEnding ? /*#__PURE__*/_jsx("button", {
    onClick: restart,
    className: "w-full py-4 border-2 border-zinc-700 hover:border-red-600 bg-black hover:bg-red-900/20 text-white transition-all font-bold tracking-widest uppercase",
    children: node.outcome === "good" ? "\u6C5F\u6E56\u518D\u89C1 (\u91CD\u6765)" : "\u80DC\u8D25\u4E43\u5175\u5BB6\u5E38\u4E8B (\u91CD\u6765)"
  }) : (typeof node.choices === "function" ? node.choices(state) : node.choices).map(function (c, i_0) {
    return /*#__PURE__*/_jsxs("button", {
      onClick: function onClick() {
        return handleChoice(c);
      },
      disabled: state.actionsLeft < c.cost,
      className: "text-left p-4 border border-zinc-700 transition-all flex justify-between items-center group\n                          ".concat(state.actionsLeft < c.cost ? "opacity-50 cursor-not-allowed bg-zinc-900 grayscale" : "bg-zinc-800/50 hover:bg-zinc-700 hover:border-yellow-600 hover:translate-x-1"),
      children: [/*#__PURE__*/_jsx("span", {
        className: "font-medium text-zinc-200 group-hover:text-yellow-400 transition-colors",
        children: c.text
      }), c.cost > 0 && /*#__PURE__*/_jsxs("span", {
        className: "text-xs font-mono px-2 py-1 rounded ".concat(state.actionsLeft < c.cost ? "bg-red-900 text-red-300" : "bg-black/40 text-zinc-500"),
        children: ["-", c.cost, " AP"]
      })]
    }, i_0);
  }) : /*#__PURE__*/_jsxs("div", {
    className: "h-16 flex items-center justify-center text-zinc-600 italic animate-pulse",
    children: [/*#__PURE__*/_jsx(Feather, {
      size: 16,
      className: "mr-2"
    }), " \u7B49\u5F85\u4E0B\u6587..."]
  });
  var t15;
  if ($[20] !== t14) {
    t15 = /*#__PURE__*/_jsx("div", {
      className: t13,
      children: t14
    });
    $[20] = t14;
    $[21] = t15;
  } else {
    t15 = $[21];
  }
  return /*#__PURE__*/_jsx("div", {
    className: "min-h-screen bg-zinc-950 flex items-center justify-center font-serif text-zinc-200 p-4 selection:bg-red-900",
    children: /*#__PURE__*/_jsxs("div", {
      className: "w-full max-w-3xl bg-zinc-900 border-2 border-zinc-800 shadow-2xl relative overflow-hidden flex flex-col h-[80vh]",
      children: [/*#__PURE__*/_jsxs("div", {
        className: "relative h-[45%] w-full border-b-4 border-black bg-black shrink-0",
        children: [/*#__PURE__*/_jsx(PixelRenderEngine, {
          type: node.bgType
        }), t9, /*#__PURE__*/_jsx("div", {
          className: "absolute bottom-4 left-4",
          children: /*#__PURE__*/_jsx("h2", {
            className: "text-2xl md:text-3xl font-bold text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] tracking-widest border-l-4 border-red-600 pl-3",
            children: node.title
          })
        })]
      }), /*#__PURE__*/_jsxs("div", {
        className: "flex-1 flex flex-col p-6 md:p-8 bg-[#1a1a1a] relative",
        children: [t10, /*#__PURE__*/_jsxs("div", {
          className: "flex-1 overflow-y-auto mb-8 cursor-pointer pr-2",
          onClick: handleNext,
          children: [/*#__PURE__*/_jsxs("p", {
            className: "text-lg md:text-xl leading-8 md:leading-9 text-zinc-300 tracking-wide font-medium",
            children: [currentText.slice(0, charCount), t11]
          }), t12]
        }), t15]
      })]
    })
  });
};
export default function App() {
  var $ = _c(1);
  var t0;
  if ($[0] === Symbol["for"]("react.memo_cache_sentinel")) {
    t0 = /*#__PURE__*/_jsx(DragonGateInn, {
      name: "React"
    });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}
function _temp(prev_0) {
  return prev_0 + 1;
}
function _temp2(item, i) {
  return /*#__PURE__*/_jsx("span", {
    className: "text-xs bg-yellow-900/40 border border-yellow-700 text-yellow-500 px-2 py-0.5 rounded shadow-sm backdrop-blur-sm",
    children: item
  }, i);
}
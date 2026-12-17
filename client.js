window.__ModuleLoader__.load({
  id: '@local/dsh-breath-show',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const { useEffect, useRef } = React;
    const ROUTE = '/dsh-breath/stream';
    const CN_NUM = ['零', '壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖', '拾', '拾壹', '拾贰'];

    // 14 种呼吸法，每种绑定一位原著角色；style 决定刀痕与粒子形态
    const BREATHS = {
      sun:     { key: 'sun', cn: '日之呼吸', kanji: '日', c1: '#ffcf5a', c2: '#ff6a2b', c3: '#fff3c4', ult: '日晕·圆舞', forms: ['日晕·圆舞', '烈日·炎阳', '灼骨·炎阳', '幻日·虹'], char: 'tanjiro', style: 'ray' },
      flame:   { key: 'flame', cn: '炎之呼吸', kanji: '炎', c1: '#ff7a2f', c2: '#ff2d2d', c3: '#ffe0a3', ult: '炼狱·炎虎', forms: ['不知火·斩', '炎天升腾', '炼狱·炎虎', '盛炎·旋'], char: 'kyojuro', style: 'flame' },
      water:   { key: 'water', cn: '水之呼吸', kanji: '水', c1: '#46c8ff', c2: '#1d6dff', c3: '#d8f6ff', ult: '生生流转·千重浪', forms: ['水面斩', '水车', '流流舞', '打潮', '生生流转'], char: 'giyu', style: 'ripple' },
      thunder: { key: 'thunder', cn: '雷之呼吸', kanji: '雷', c1: '#ffe14a', c2: '#ff9d1e', c3: '#fffbe0', ult: '霹雳一闪·神速', forms: ['霹雳一闪', '稻魂', '聚蚊成雷', '裂雷'], char: 'zenitsu', style: 'bolt' },
      wind:    { key: 'wind', cn: '风之呼吸', kanji: '风', c1: '#7dffb0', c2: '#18b26b', c3: '#e7ffef', ult: '黑色岚风·乱', forms: ['尘旋风·削斩', '爪·爪爪', '晴岚风树', '黑风·烟岚'], char: 'sanemi', style: 'gale' },
      mist:    { key: 'mist', cn: '霞之呼吸', kanji: '霞', c1: '#c9b6ff', c2: '#8a6cff', c3: '#f4efff', ult: '无间·胧月', forms: ['垂天远霞', '八重霞', '霞幕·胧', '无间·胧月'], char: 'muichiro', style: 'haze' },
      insect:  { key: 'insect', cn: '虫之呼吸', kanji: '虫', c1: '#ff8ad4', c2: '#57d5ff', c3: '#fff0fa', ult: '蜂牙·蝶之舞', forms: ['蝶之舞·戏弄', '蜂牙之舞', '蜻蜓之舞·复眼', '百足之舞'], char: 'shinobu', style: 'butterfly' },
      flower:  { key: 'flower', cn: '花之呼吸', kanji: '花', c1: '#ff9fbd', c2: '#ff4f8b', c3: '#fff0f5', ult: '彼岸·狂华', forms: ['六华·菖蒲', '四华·红椿', '五华·杜若', '彼岸·朱华'], char: 'kanao', style: 'petal' },
      stone:   { key: 'stone', cn: '岩之呼吸', kanji: '岩', c1: '#ffc76b', c2: '#d97b22', c3: '#fff1d6', ult: '岩崩·天降', forms: ['蛇纹·岩斩', '砂流·旋', '岩突·裂地', '庐舍·天降'], char: 'gyomei', style: 'rock' },
      serpent: { key: 'serpent', cn: '蛇之呼吸', kanji: '蛇', c1: '#b98aff', c2: '#6b2bd9', c3: '#f0e5ff', ult: '蜿蜒·双蛇', forms: ['委蛇·曲斩', '狭头·蛇', '巢绞·缠', '蜿蜒·双蛇'], char: 'obanai', style: 'snake' },
      beast:   { key: 'beast', cn: '兽之呼吸', kanji: '兽', c1: '#ffb36b', c2: '#c25a12', c3: '#ffeed6', ult: '猪突·獠牙乱舞', forms: ['壹之型·獠牙撕碎', '贰之型·猪突猛进', '伍之型·狂爪乱斩', '拾之型·野性爆发'], char: 'inosuke', style: 'claw' },
      moon:    { key: 'moon', cn: '月之呼吸', kanji: '月', c1: '#c9d8ff', c2: '#6a4bd0', c3: '#f4f0ff', ult: '月魄灾涡·常夜', forms: ['月魄灾涡', '常夜孤月·无间', '厄镜·月映', '珠华弄月·厌忌月'], char: 'kokushibo', style: 'crescent' },
      sound:   { key: 'sound', cn: '音之呼吸', kanji: '音', c1: '#ffe17a', c2: '#e0459a', c3: '#fff4d6', ult: '轰音·祭典终曲', forms: ['音之呼吸·壹之型', '轰音·鸣', '共鸣·三重', '爆音斩'], char: 'tengen', style: 'sonic' },
      love:    { key: 'love', cn: '恋之呼吸', kanji: '恋', c1: '#ff9ec4', c2: '#ff3f7f', c3: '#fff0f6', ult: '恋心·欢喜终型', forms: ['恋之呼吸·壹之型', '心跳加速', '软软·爱之刃', '恋慕扭曲斩'], char: 'mitsuri', style: 'heart' },
    };
    const BREATH_ORDER = ['sun', 'flame', 'water', 'thunder', 'wind', 'mist', 'insect', 'flower', 'stone', 'serpent', 'beast', 'moon', 'sound', 'love'];

    // 角色语料：名言/口头禅 canon + 信念短语 cry + 招式 verb + 修饰 adj，组合生成每人 100+ 条
    // ponytail: canon/cry 不含角色自称——台词显示时前缀已有【角色：】，再喊自己名字会很蠢
    const CHARS = {
      tanjiro:  { name: '灶门炭治郎', canon: ['全集中·常中！', '我要保护重要的人！', '嗅觉绝不会骗我。', '日轮刀，斩！', '绝不放弃！', '这股气味……是鬼！', '要温柔地活下去。', '成为能被依靠的人。'], cry: ['全集中', '护住家人', '嗅到了', '绝不退缩', '相信嗅觉', '斩断吧', '温柔地活', '拼尽全力'], verb: ['日晕·圆舞', '烈日·炎阳', '灼骨·炎阳', '幻日·虹', '生生流转', '火之神神乐', '打潮', '圆舞'], adj: ['灼热的', '温柔而坚定的', '拼尽全力的', '静谧的'] },
      kyojuro:  { name: '炼狱杏寿郎', canon: ['燃吧！', '弱者不该被虐待！', '贯彻始终！', '这一刀，是我的职责！', '呀嘞呀嘞！', '要活得堂堂正正！', '把热血燃尽！', '强大的人要保护弱小！'], cry: ['燃起来', '呀嘞呀嘞', '贯彻始终', '堂堂正正', '看好了', '热血', '职责所在', '不要小看'], verb: ['不知火', '炎天升腾', '炼狱·炎虎', '盛炎·旋', '一闪', '炎之壹型', '灼热的拳', '奥义'], adj: ['炽烈的', '堂堂正正的', '燃烧的', '锐利的'] },
      giyu:     { name: '富冈义勇', canon: ['……', '我不需要理由。', '被讨厌也无所谓。', '斩鬼，仅此而已。', '别妨碍我。', '……哼。', '我并非柱的料。', '水会映照一切。'], cry: ['……', '不需要理由', '别妨碍我', '无须多言', '斩吧', '哼', '仅此而已', '静'], verb: ['水面斩', '水车', '流流舞', '打潮', '生生流转', '如雨', '涡潮', '水之奥义'], adj: ['寂静的', '冰冷的', '无声的', '沉静的'] },
      zenitsu:  { name: '我妻善逸', canon: ['我死了！我真的要死了！', '只练一招就够了！', '霹雳一闪！', '要相信我！', '我明明只想平静地生活！', '不要啊——！', '睡梦中也能斩鬼！', '稻魂！'], cry: ['呜哇', '我死了', '别杀我', '只看一招', '相信我', '救命啊', '睡梦中斩', '害怕也要斩'], verb: ['霹雳一闪', '稻魂', '聚蚊成雷', '裂雷', '神速', '电光', '一闪·六连', '雷鸣'], adj: ['害怕到极致的', '瞬息的', '电光石火的', '睡梦中的'] },
      sanemi:   { name: '不死川实弥', canon: ['别碍事！', '我讨厌鬼！', '来啊，尽管上！', '玄弥……', '斩尽杀绝！', '这点伤算什么！', '滚开！', '绝不让伙伴再牺牲。'], cry: ['别碍事', '来啊', '滚开', '讨厌鬼', '斩了', '别小看我', '尽管上', '绝不原谅'], verb: ['尘旋风·削斩', '爪·爪爪', '晴岚风树', '黑风·烟岚', '风刃', '割裂', '一闪', '奥义'], adj: ['狂暴的', '恶劣的', '毫不留情的', '撕裂的'] },
      muichiro: { name: '时透无一郎', canon: ['……原来如此。', '我忘了。', '忘了，就不重要。', '谁是天才？', '无间·胧月！', '看破了。', '两分钟就够。', '我能做到。'], cry: ['原来如此', '忘了', '看破了', '无间', '两分钟', '哦', '是吗', '不重要'], verb: ['垂天远霞', '八重霞', '霞幕·胧', '无间·胧月', '胧', '霞斩', '雾隐', '七之型'], adj: ['遗忘的', '轻描淡写的', '朦胧的', '天生的'] },
      shinobu:  { name: '蝴蝶忍', canon: ['我最讨厌鬼了。', '笑一个。', '毒性，会慢慢发作。', '姐姐，我替你报仇。', '蝶之舞！', '真可惜呢。', '请坐。', '以毒还毒。'], cry: ['笑一个', '真可惜呢', '讨厌鬼', '带毒的', '替姐姐报仇', '请', '呵呵', '慢慢来'], verb: ['蝶之舞·戏弄', '蜂牙之舞', '蜻蜓之舞·复眼', '百足之舞', '毒刃', '蜂针', '蝶舞', '终之型'], adj: ['微笑的', '带毒的', '轻盈的', '礼貌的'] },
      kanao:    { name: '栗花落香奈乎', canon: ['……', '硬币决定了。', '我会努力的。', '姐姐……', '由我自己决定。', '彼岸·狂华！', '嗯。', '不再犹豫。'], cry: ['……', '硬币', '我来', '嗯', '姐姐', '自己决定', '决定了', '努力'], verb: ['六华·菖蒲', '四华·红椿', '五华·杜若', '彼岸·朱华', '花舞', '绽放', '花刃', '终华'], adj: ['沉默的', '绽放的', '决定了的', '温柔的'] },
      gyomei:   { name: '悲鸣屿行冥', canon: ['南无……', '阿弥陀佛……', '把鬼送往下界。', '泪流不止。', '南无，南无。', '相信孩子们。', '南无加特林菩萨（不是）。', '泪水是心的证明。'], cry: ['南无', '阿弥陀佛', '南无南无', '哭吧', '巨岩', '悲鸣', '送往下界', '相信'], verb: ['蛇纹·岩斩', '砂流·旋', '岩突·裂地', '庐舍·天降', '岩锤', '巨岩', '碎地', '奥义'], adj: ['热泪的', '沉重的', '慈悲的', '岩石般的'] },
      obanai:   { name: '伊黑小芭内', canon: ['你是异世界来的？', '我讨厌说谎的人。', '镝丸，上。', '甘露寺……', '缠绕吧！', '蜿蜒·双蛇！', '闭嘴。', '绝不说谎。'], cry: ['闭嘴', '镝丸', '讨厌说谎', '缠绕', '……', '异世界', '上', '守护'], verb: ['委蛇·曲斩', '狭头·蛇', '巢绞·缠', '蜿蜒·双蛇', '蛇咬', '缠身', '毒牙', '终之型'], adj: ['阴暗的', '缠绕的', '锐利的', '沉默的'] },
      inosuke:  { name: '嘴平伊之助', canon: ['头套摘不掉！', '来打架啊！', '老子最强！', '哦哦哦！', '猪突猛进！', '把你们全打扁！', '嘎嘎！', '兽之呼吸！'], cry: ['哦哦哦', '来打架', '猪突猛进', '老子最强', '头套', '嘎嘎', '打扁你', '野性爆发'], verb: ['壹之型·獠牙撕碎', '贰之型·猪突猛进', '伍之型·狂爪乱斩', '拾之型·野性爆发', '双刀乱舞', '猛撞', '乱斩', '奥义'], adj: ['野性的', '乱来的', '凶猛的', '头套下的'] },
      kokushibo:{ name: '黑死牟', canon: ['……', '追求最强，有何不可？', '时透……', '月魄灾涡！', '弱者，只会嫉妒。', '斩。', '吾辈的追求，永不停止。', '超越人类。'], cry: ['吾辈', '斩', '弱者', '嫉妒', '时透', '……', '追求最强', '永不停止'], verb: ['月魄灾涡', '常夜孤月·无间', '厄镜·月映', '珠华弄月', '月刃', '弦月', '暗月', '终型'], adj: ['黑暗的', '至高的', '冷峻的', '嫉妒的'] },
      tengen:   { name: '宇髄天元', canon: ['华丽，即是正义！', '要华丽地斩！', '祭典！', '三味线，响！', '我可是忍者！', '轰隆——！', '华丽的，才是最强的！', '三个老婆在等我。'], cry: ['华丽', '祭典', '轰隆', '忍者', '响吧', '看好了', '正义', '最强'], verb: ['音之壹型', '轰音', '共鸣', '爆音斩', '雷鸣·轰', '音波', '华丽的斩击', '终之型'], adj: ['华丽的', '轰鸣的', '祭典的', '夸张的'] },
      mitsuri:  { name: '甘露寺蜜璃', canon: ['喜欢的人，是炎柱大人！', '软软的……', '太可爱了！', '心跳加速！', '我要变强！', '拼尽全力！', '恋之呼吸！', '为了并肩而战！'], cry: ['太可爱了', '心跳', '喜欢', '软软的', '加油', '拼了', '变强', '并肩作战'], verb: ['恋之壹型', '心跳加速', '软软·爱之刃', '恋慕', '扭曲', '甜心', '爱之刃', '终之型'], adj: ['心跳的', '软软的', '可爱的', '恋慕的'] },
    };

    // 对白四类：羁绊 / 个性 / 口头禅 / 喊招式。前三类随机播；喊招式按招式名精确绑定，只在放出该招式时播。
    const DLG_TYPES = [
      { id: 'bond', label: '羁绊', hint: '与家人、伙伴、重要之人的羁绊' },
      { id: 'persona', label: '个性', hint: '性格、信念、战斗态度' },
      { id: 'catch', label: '口头禅', hint: '标志性口头禅 / 名台词' },
      { id: 'move', label: '喊招式', hint: '每行「招式名｜台词」；只在实际使出该招式时播，招式名须与游戏内招式一致' },
    ];
    // 默认对白只是起点：在「配置 → 对白配置」里按角色改，或直接改这里
    const DLG_SEED = {
      tanjiro: {
        bond: ['妹妹还在等我，我绝不能倒下。', '家人教会我温柔地活下去。', '伙伴的性命，由我来守护！', '祢豆子，我一定会带你回家。'],
        persona: ['嗅觉绝不会骗我。', '这股气味……是鬼！', '就算折断骨头也要前进！', '我会成为能被依靠的人。'],
      },
      kyojuro: {
        bond: ['弱小的人，就由我来保护！', '母亲，我活成了您说的样子吗？', '把这份热血交给下一代！', '同行者的性命，绝不能丢！'],
        persona: ['要活得堂堂正正！', '强大的人要保护弱小！', '这一刀，是我的职责！', '绝不让悲剧重演！'],
      },
      giyu: {
        bond: ['同伴的性命，不能再被夺走。', '我不配当他们的同伴……但我会留下来。', '姐姐，我还在战斗。', '锖兔，看着吧。'],
        persona: ['我不需要理由。', '被讨厌也无所谓。', '斩鬼，仅此而已。', '水会映照一切。'],
      },
      zenitsu: {
        bond: ['爷爷，我没有辜负您的教导！', '伙伴都在战斗，我也能行！', '要相信我啊——！', '那只麻雀，还在等我。'],
        persona: ['我明明只想平静地生活！', '我死了！我真的要死了！', '只练一招就够了！', '睡梦中也别小看雷之呼吸！'],
      },
      sanemi: {
        bond: ['玄弥，回来……', '这次，绝不再让弟弟死在我面前！', '绝不让伙伴再牺牲。', '母亲的温柔，我记得。'],
        persona: ['我讨厌鬼！', '别碍事！', '这点伤算什么！', '来啊，尽管上！'],
      },
      muichiro: {
        bond: ['哥哥，我记起来了……', '与你并肩，就足够了。', '伙伴会把我拉回来。', '要救下身边的人。'],
        persona: ['我忘了。', '忘了，就不重要。', '谁是天才？', '我能做到。'],
      },
      shinobu: {
        bond: ['姐姐，我替你报仇。', '要守护同伴，而不是被仇恨吞没。', '愿这世上，温柔的人不再被伤害。', '后辈们，要好好活着。'],
        persona: ['我最讨厌鬼了。', '以毒还毒。', '请坐。', '我的力气，只有这么一点。'],
      },
      kanao: {
        bond: ['姐姐，我找到了自己的心。', '谢谢你把我带到阳光下。', '想和喜欢的人并肩战斗。', '你教会我，我可以自己决定。'],
        persona: ['不再犹豫。', '由我自己决定。', '我会努力的。', '……'],
      },
      gyomei: {
        bond: ['孩子们，就托付给这些年轻人吧。', '相信孩子们。', '对不起，没能救下你们……', '泷川，这次我绝不会再失去任何人。'],
        persona: ['把鬼送往下界。', '泪水是心的证明。', '命不过是宇宙的一缕因果。', '阿弥陀佛……'],
      },
      obanai: {
        bond: ['甘露寺，这次换我来保护你。', '绝不说谎。', '蛇会缠到最后。', '再也不让重要的人受伤。'],
        persona: ['我讨厌说谎的人。', '你是异世界来的？', '闭嘴。', '阴暗，是我的本分。'],
      },
      inosuke: {
        bond: ['伙伴的命，老子来守！', '我才不是一个人！', '打倒你，再一起回去！', '脑海里那个人的声音，我听见了。'],
        persona: ['老子最强！', '来打架啊！', '头套摘不掉！', '才不怕呢，哦哦哦！'],
      },
      kokushibo: {
        bond: ['缘一，我从未忘记你。', '吾辈的道路，只能向前。', '纵使化为鬼，也不回头。', '月下，唯我独存。'],
        persona: ['弱者，只会嫉妒。', '追求最强，有何不可？', '超越人类。', '嫉妒，也是一种执念。'],
      },
      tengen: {
        bond: ['三个老婆在等我，不能死在这里！', '同伴的命，要华丽地守住！', '祭典之后，我还要回家。', '我的妻子们，这次也原谅我。'],
        persona: ['我可是忍者！', '华丽的，才是最强的！', '忍者的直觉不差。', '别小看祭典之神！'],
      },
      mitsuri: {
        bond: ['为了能与喜欢的人并肩而战！', '身边的大家，都太可爱了！', '我要保护这份温暖！', '想和重要的人一起活下去。'],
        persona: ['软软的……', '太可爱了！', '我要变强！', '心跳加速！'],
      },
    };
    const DEFAULT_DLG = {};
    for (const k of BREATH_ORDER) {
      const b = BREATHS[k];
      const seed = DLG_SEED[b.char];
      const move = {};
      for (const f of [...b.forms, b.ult]) move[f] = [`${f}！`, `接招——${f}！`, `${f}，斩！`];
      // 前三类默认对白里把招式名/奥义名剔掉：喊招式只能跟实际招式走，不能从其他分类串台
      const moveNames = [b.ult, ...b.forms];
      const keep = (arr) => arr.filter((s) => !moveNames.some((mv) => s.includes(mv)));
      DEFAULT_DLG[b.char] = { bond: keep(seed.bond), persona: keep(seed.persona), catch: keep(CHARS[b.char].canon), move };
    }
    let dlgOverrides = {};
    const DLG_KEY = 'dshb.dialogues.v2';
    const loadDlgOverrides = () => {
      try { const o = JSON.parse(localStorage.getItem(DLG_KEY) || 'null'); if (o && typeof o === 'object') dlgOverrides = o; } catch { /* ignore */ }
    };
    const saveDlgOverrides = () => { try { localStorage.setItem(DLG_KEY, JSON.stringify(dlgOverrides)); } catch { /* ignore */ } };
    const cleanLines = (v) => Array.isArray(v) ? v.map((s) => String(s).trim()).filter(Boolean) : [];
    const dialogueFor = (charKey) => {
      const d = DEFAULT_DLG[charKey] || DEFAULT_DLG.tanjiro;
      const o = dlgOverrides[charKey] || {};
      const out = { move: {} };
      for (const t of ['bond', 'persona', 'catch']) { const ov = cleanLines(o[t]); out[t] = ov.length ? ov : d[t]; }
      for (const [k, v] of Object.entries(d.move)) out.move[k] = v.slice();
      if (o.move && typeof o.move === 'object') {
        for (const [k, v] of Object.entries(o.move)) { const ov = cleanLines(v); if (ov.length) out.move[k] = ov; }
      }
      return out;
    };
    const parseMoveText = (raw) => {
      const out = {};
      for (const line of String(raw || '').split(/\r?\n/)) {
        const m = line.match(/^\s*([^｜|]+?)\s*[｜|]\s*(.+?)\s*$/);
        if (m) (out[m[1]] = out[m[1]] || []).push(m[2]);
      }
      return out;
    };

    const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const hash = (s) => { let x = 2166136261; for (let i = 0; i < String(s).length; i++) { x ^= String(s).charCodeAt(i); x = Math.imul(x, 16777619); } return Math.abs(x); };

    // ponytail: 配置存 localStorage 少量键，升级路径 = DSH Config schema 后再迁
    let cfg = { mode: 'random', picked: ['thunder', 'flame', 'water'], scope: 'thirdparty', dwellFx: 1600, dwellSpeech: 2600 };
    const loadCfg = () => {
      try {
        const mode = localStorage.getItem('dshb.mode');
        const picked = JSON.parse(localStorage.getItem('dshb.picked') || 'null');
        const scope = localStorage.getItem('dshb.scope');
        const fx = parseInt(localStorage.getItem('dshb.dwellFx'), 10);
        const sp = parseInt(localStorage.getItem('dshb.dwellSpeech'), 10);
        cfg = {
          mode: mode === 'pick' ? 'pick' : 'random',
          picked: Array.isArray(picked) && picked.length ? picked.filter((k) => BREATHS[k]) : ['thunder', 'flame', 'water'],
          scope: scope === 'all' ? 'all' : 'thirdparty',
          dwellFx: fx >= 600 && fx <= 5000 ? fx : 1600,
          dwellSpeech: sp >= 800 && sp <= 8000 ? sp : 2600,
        };
      } catch { /* ignore */ }
    };
    const saveCfg = () => {
      try {
        localStorage.setItem('dshb.mode', cfg.mode);
        localStorage.setItem('dshb.picked', JSON.stringify(cfg.picked));
        localStorage.setItem('dshb.scope', cfg.scope);
        localStorage.setItem('dshb.dwellFx', String(cfg.dwellFx));
        localStorage.setItem('dshb.dwellSpeech', String(cfg.dwellSpeech));
      } catch { /* ignore */ }
    };
    const pickBreaths = () => {
      // 自选多选：每次只从勾选项里随机出一条，绝不混播
      if (cfg.mode === 'pick') {
        const pool = cfg.picked.length ? cfg.picked : BREATH_ORDER;
        return [pool[Math.floor(Math.random() * pool.length)]];
      }
      // 完全随机：从全部 14 种里随机挑 1~14 种同场（种数不设上限）
      const pool = BREATH_ORDER.slice();
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      return pool.slice(0, 1 + Math.floor(Math.random() * pool.length));
    };
    const pickFrom = (list, ref, key) => {
      if (!list || !list.length) return '';
      let i = Math.floor(Math.random() * list.length);
      if (list.length > 1 && list[i] === ref[key]) i = (i + 1) % list.length;
      ref[key] = list[i];
      return list[i];
    };
    // allowMove=false 时（蓄力提示、失败、无招语境）只从前三类随机；喊招式只在确实放出该招式时用
    const pickSpeech = (breath, move, allowMove, ref) => {
      const d = dialogueFor(breath.char);
      if (allowMove && move && Math.random() < 0.3) {
        const ml = d.move[move];
        if (ml && ml.length) return pickFrom(ml, ref, `${breath.char}:move:${move}`);
      }
      const pool = ['bond', 'persona', 'catch'].filter((t) => d[t] && d[t].length);
      const cat = pool.length ? pool[Math.floor(Math.random() * pool.length)] : 'catch';
      return pickFrom(d[cat] || [], ref, `${breath.char}:${cat}`);
    };

    class Sound {
      constructor() { this.on = false; this.ac = null; }
      enable() {
        try {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return false;
          if (!this.ac) this.ac = new AC();
          if (this.ac.state === 'suspended') this.ac.resume();
          return true;
        } catch { return false; }
      }
      noise(dur, f0, f1, gain, q) {
        if (!this.on || !this.ac) return;
        try {
          const ac = this.ac; const n = Math.floor(ac.sampleRate * dur);
          const buf = ac.createBuffer(1, n, ac.sampleRate); const d = buf.getChannelData(0);
          for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
          const src = ac.createBufferSource(); src.buffer = buf;
          const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = q || 1.2;
          bp.frequency.setValueAtTime(f0, ac.currentTime); bp.frequency.exponentialRampToValueAtTime(Math.max(40, f1), ac.currentTime + dur);
          const g = ac.createGain(); g.gain.setValueAtTime(gain, ac.currentTime); g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + dur);
          src.connect(bp).connect(g).connect(ac.destination); src.start();
        } catch { /* ignore */ }
      }
      tone(f0, f1, dur, gain, type) {
        if (!this.on || !this.ac) return;
        try {
          const ac = this.ac; const o = ac.createOscillator(); const g = ac.createGain();
          o.type = type || 'sine'; o.frequency.setValueAtTime(f0, ac.currentTime);
          o.frequency.exponentialRampToValueAtTime(Math.max(30, f1), ac.currentTime + dur);
          g.gain.setValueAtTime(gain, ac.currentTime); g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + dur);
          o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + dur + 0.02);
        } catch { /* ignore */ }
      }
      call(phase) { this.noise(0.32 + phase * 0.05, 2400, 220, 0.07 + phase * 0.02, 1.4); this.tone(520 + phase * 90, 160, 0.22, 0.035, 'triangle'); }
      win() { this.tone(880, 1320, 0.18, 0.035, 'sine'); this.noise(0.2, 4200, 900, 0.045, 2); }
      fail() { this.tone(180, 70, 0.28, 0.06, 'sawtooth'); }
      ultimate() {
        this.noise(0.7, 3000, 90, 0.12, 1.1);
        this.tone(110, 38, 0.75, 0.11, 'sawtooth');
        setTimeout(() => this.tone(1040, 1560, 0.28, 0.04, 'sine'), 240);
      }
    }

    class Fx {
      constructor(canvas) {
        this.cv = canvas; this.ctx = canvas.getContext('2d');
        this.queue = []; this.particles = []; this.after = [];
        this.raf = 0; this.flash = 0; this.shake = 0; this.reduce = false;
        try { this.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { /* ignore */ }
        this.resize = this.resize.bind(this);
        this.tick = this.tick.bind(this);
        window.addEventListener('resize', this.resize); this.resize();
      }
      resize() {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        this.w = window.innerWidth; this.h = window.innerHeight;
        this.cv.width = Math.floor(this.w * dpr); this.cv.height = Math.floor(this.h * dpr);
        this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      destroy() { window.removeEventListener('resize', this.resize); cancelAnimationFrame(this.raf); }
      // 落点随机：每次出招位置与角度都不同（需求 1）
      focus(seed) {
        const s = seed || Math.random() * 10000;
        const r = (n) => { const v = Math.sin(s * 12.9898 + n * 78.233) * 43758.5453; return v - Math.floor(v); };
        const mobile = this.w < 760;
        return { x: this.w * (mobile ? 0.2 + r(1) * 0.6 : 0.18 + r(2) * 0.64), y: this.h * (mobile ? 0.2 + r(3) * 0.4 : 0.16 + r(4) * 0.46) };
      }
      start() {
        if (this.raf) return;
        const loop = (t) => { this.raf = 0; this.tick(t); };
        this.raf = requestAnimationFrame(loop);
      }
      add(e) { this.queue.push({ ...e, start: performance.now() }); this.start(); }
      slash(breath, phase) {
        const seed = Math.random() * 10000;
        const f = this.focus(seed);
        const layers = this.reduce ? 1 : 1 + Math.floor(Math.random() * (phase + 2));
        const flip = Math.random() < 0.5 ? 1 : -1;
        const base = (-1.15 + Math.random() * 2.3) * flip;
        const style = (breath.style || breath.key);
        for (let i = 0; i < layers; i++) {
          this.add({
            kind: 'slash', style, seed: Math.random() * 1000,
            dur: 380 + phase * 80 + i * 90, color: i % 2 ? breath.c3 : breath.c1, color2: breath.c2,
            width: (this.reduce ? 5 : 11 - i * 2) + phase,
            a: base + i * (0.06 + Math.random() * 0.12) * flip,
            bend: (Math.random() - 0.5) * 0.9,
            jx: (Math.random() - 0.5) * 60, jy: (Math.random() - 0.5) * 60,
            x: f.x, y: f.y,
          });
        }
        // 交叉追加刀痕：位置/角度继续随机
        if (!this.reduce && Math.random() < 0.6) {
          const f2 = this.focus(seed + 7.7);
          this.add({ kind: 'slash', style, seed: Math.random() * 1000, dur: 420 + phase * 70,
            color: breath.c2, color2: breath.c3, width: 7 + phase, a: base + (1.0 + Math.random() * 0.9) * flip,
            bend: (Math.random() - 0.5) * 0.7, jx: (Math.random() - 0.5) * 40, jy: (Math.random() - 0.5) * 40,
            x: f2.x, y: f2.y, delay: 70 });
        }
        this.add({ kind: 'wave', style: breath.key, dur: 900 + phase * 220, color: breath.c1, color2: breath.c2, x: f.x, y: f.y, phase });
        this.add({ kind: 'ring', dur: 640 + phase * 100, color: breath.c2, x: f.x, y: f.y, r: 34 + phase * 22 });
        if (phase >= 2) this.add({ kind: 'ring', dur: 780 + phase * 100, color: breath.c3, x: f.x, y: f.y, r: 12 + phase * 10, delay: 90 });
        if (phase >= 3 && !this.reduce) this.add({ kind: 'speed', dur: 520, color: breath.c1, seed: Math.random() * 1000 });
        this.flash = Math.max(this.flash, 0.18 + phase * 0.07);
        this.spawn(breath, phase === 1 ? 26 : phase === 2 ? 52 : 92, f.x, f.y, 1 + phase * 0.25);
      }
      result(breath, phase, ok) {
        const f = this.focus();
        this.spawn(breath, ok ? 20 : 12, f.x, f.y, 0.9, !ok);
        this.add({ kind: 'burst', dur: 560, color: ok ? breath.c3 : '#ff4a4a', x: f.x, y: f.y, ok });
        if (!ok && !this.reduce) {
          const base = (Math.random() - 0.5) * 2;
          this.add({ kind: 'slash', dur: 260, color: '#ff3d3d', width: 5, a: base, b: -base, x: f.x, y: f.y });
        }
      }
      ultimate(breath) {
        const f = this.focus();
        this.flash = this.reduce ? 0.15 : 0.62;
        if (!this.reduce) this.shake = 620;
        this.add({ kind: 'ultimate', dur: 2500, breath, x: f.x, y: f.y });
        this.add({ kind: 'wave', style: breath.key, dur: 2200, color: breath.c1, color2: breath.c2, x: f.x, y: f.y, phase: 3 });
        for (let i = 0; i < 3; i++) this.add({ kind: 'ring', dur: 1600 + i * 260, color: i % 2 ? breath.c3 : breath.c2, x: f.x, y: f.y, r: 26 + i * 18, delay: i * 150 });
        this.spawn(breath, this.reduce ? 30 : 150, f.x, f.y, 1.8);
      }
      spawn(breath, n, x, y, power = 1, dark = false) {
        const cap = this.reduce ? Math.min(n, 18) : n;
        for (let i = 0; i < cap; i++) {
          const ang = Math.random() * Math.PI * 2; const sp = (1.4 + Math.random() * 5.2) * power;
          this.particles.push({
            style: breath.key, dark, x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 0.8 * power,
            life: 520 + Math.random() * (760 + power * 280), age: 0, size: (2.5 + Math.random() * 5.5) * (0.8 + power * 0.2),
            rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.22, hue: Math.random(),
          });
        }
      }
      tick(now) {
        const ctx = this.ctx; const w = this.w; const h = this.h;
        ctx.save();
        if (this.shake > 0) { const k = this.shake / 620 * 12; ctx.translate((Math.random() - 0.5) * k, (Math.random() - 0.5) * k); }
        ctx.clearRect(-30, -30, w + 60, h + 60);
        ctx.globalCompositeOperation = 'lighter';
        let alive = false;
        if (this.flash > 0.005) {
          ctx.fillStyle = `rgba(255,255,255,${this.flash})`;
          ctx.fillRect(0, 0, w, h);
          this.flash *= 0.86;
        }
        for (const e of this.queue) {
          const dt = now - e.start - (e.delay || 0);
          if (dt < 0) { alive = true; continue; }
          const p = Math.min(1, dt / e.dur);
          if (p >= 1) { e.dead = true; continue; }
          alive = true;
          this.drawEffect(ctx, e, p, w, h);
        }
        this.queue = this.queue.filter((e) => !e.dead);
        for (const pt of this.particles) {
          pt.age += 16.7; const q = pt.age / pt.life;
          if (q >= 1) { pt.dead = true; continue; }
          alive = true;
          pt.x += pt.vx; pt.y += pt.vy; pt.vx *= 0.985; pt.vy = pt.vy * 0.985 + (pt.style === 'flame' ? -0.075 : pt.style === 'stone' ? 0.11 : 0.025);
          pt.rot += pt.vr;
          this.drawParticle(ctx, pt, q, w, h);
        }
        this.particles = this.particles.filter((pt) => !pt.dead);
        ctx.restore();
        if (this.shake > 0) this.shake = Math.max(0, this.shake - 16.7);
        if (alive) {
          const loop = (t) => { this.raf = 0; this.tick(t); };
          this.raf = requestAnimationFrame(loop);
        } else {
          ctx.clearRect(0, 0, w, h);
        }
      }
      drawEffect(ctx, e, p, w, h) {
        const alpha = p < 0.15 ? p / 0.15 : 1 - Math.pow((p - 0.15) / 0.85, 2);
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
        if (e.kind === 'slash') this.drawSlash(ctx, e, p, w, h);
        else if (e.kind === 'ring') {
          const r = e.r + p * Math.min(w, h) * 0.36;
          ctx.strokeStyle = e.color; ctx.lineWidth = 2 + (1 - p) * 5; ctx.beginPath(); ctx.arc(e.x, e.y, r, 0, Math.PI * 2); ctx.stroke();
          ctx.globalAlpha *= 0.45; ctx.beginPath(); ctx.arc(e.x, e.y, r * 0.72, 0, Math.PI * 2); ctx.stroke();
        } else if (e.kind === 'burst') {
          const r = 18 + p * 85; const n = e.ok ? 12 : 7;
          ctx.strokeStyle = e.color; ctx.lineWidth = e.ok ? 3 : 4; ctx.shadowColor = e.color; ctx.shadowBlur = 22;
          for (let i = 0; i < n; i++) {
            const a = i * Math.PI * 2 / n + 0.2; const r0 = r * 0.2; const r1 = r * (i % 2 ? 0.78 : 1.05);
            ctx.beginPath(); ctx.moveTo(e.x + Math.cos(a) * r0, e.y + Math.sin(a) * r0); ctx.lineTo(e.x + Math.cos(a) * r1, e.y + Math.sin(a) * r1); ctx.stroke();
          }
          ctx.shadowBlur = 0;
        } else if (e.kind === 'speed') {
          ctx.strokeStyle = e.color; ctx.lineWidth = 1.4;
          for (let i = 0; i < 16; i++) {
            const a = (i * 2.399 + e.seed) % 6.28; const r0 = 80 + hash(i + e.seed) % 180; const kick = (p - 0.5) * 300;
            ctx.beginPath(); ctx.moveTo(e.x + Math.cos(a) * r0, e.y + Math.sin(a) * r0); ctx.lineTo(e.x + Math.cos(a) * (r0 + 90), e.y + Math.sin(a) * (r0 + 90)); ctx.stroke();
          }
        } else if (e.kind === 'wave') this.drawWave(ctx, e, p, w, h);
        else if (e.kind === 'ultimate') this.drawUltimate(ctx, e, p, w, h);
      }
      drawSlash(ctx, e, p, w, h) {
        const len = Math.min(w, h) * 1.2;
        const reach = p < 0.45 ? Math.pow(p / 0.45, 0.55) : 1;
        const fade = p > 0.45 ? 1 - (p - 0.45) / 0.55 : 1;
        const ox = (e.x + (e.jx || 0)), oy = (e.y + (e.jy || 0));
        const a = e.a; const bend = (e.bend || 0) * len * 0.3;
        const sx = ox - Math.cos(a) * len * 0.52 * reach, sy = oy + Math.sin(a) * len * 0.52 * reach;
        const ex = ox + Math.cos(a) * len * 0.52 * reach, ey = oy - Math.sin(a) * len * 0.52 * reach;
        const cx = ox + bend, cy = oy + bend * 0.4;
        const seed = e.seed || 0;
        const rand = (i) => { const v = Math.sin(seed * 12.9898 + i * 78.233) * 43758.5453; return v - Math.floor(v); };
        const stroke = () => { ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(cx, cy, ex, ey); ctx.stroke(); };
        ctx.lineCap = 'round'; ctx.shadowColor = e.color; ctx.shadowBlur = 24 * fade;
        ctx.strokeStyle = e.color; ctx.lineWidth = Math.max(1, e.width * fade);
        const style = e.style || 'flame';
        if (style === 'bolt') {
          ctx.lineWidth = Math.max(1, (e.width - 3) * fade);
          for (let pass = 0; pass < 2; pass++) {
            ctx.beginPath(); const off = pass ? 16 : -12; const steps = 11;
            for (let i = 0; i <= steps; i++) {
              const t = i / steps; const px = sx + (ex - sx) * t, py = sy + (ey - sy) * t;
              const jag = (i === 0 || i === steps) ? 0 : (rand(i + pass * 20) - 0.5) * 46 + off;
              i ? ctx.lineTo(px + jag, py + jag * 0.35) : ctx.moveTo(px, py);
            }
            ctx.stroke();
          }
          ctx.shadowBlur = 0;
        } else if (style === 'ray') {
          ctx.lineWidth = Math.max(1, e.width * fade); stroke();
          ctx.lineWidth = Math.max(1, e.width * fade * 0.45); ctx.strokeStyle = e.color2 || e.color;
          for (let i = 0; i < 12; i++) {
            const t = 0.1 + rand(i + 30) * 0.8; const px = sx + (ex - sx) * t, py = sy + (ey - sy) * t;
            const ra = a + (i % 2 ? 1 : -1) * (0.5 + rand(i + 60) * 0.7); const rl = 30 + rand(i + 90) * 90 * fade;
            ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + Math.cos(ra) * rl, py - Math.sin(ra) * rl); ctx.stroke();
          }
          ctx.shadowBlur = 0;
        } else if (style === 'flame') {
          stroke(); ctx.strokeStyle = e.color2 || e.color; ctx.lineWidth = Math.max(1, e.width * fade * 0.6); stroke();
          ctx.fillStyle = e.color2 || e.color;
          for (let i = 0; i < 9; i++) {
            const t = 0.08 + (i / 9) * 0.84; const px = sx + (ex - sx) * t, py = sy + (ey - sy) * t;
            const fw = (10 + rand(i + 5) * 22) * fade; const fh = (28 + rand(i + 25) * 78) * fade;
            const dir = i % 2 ? 1 : -1;
            ctx.globalAlpha = Math.max(0, ctx.globalAlpha * (0.5 + rand(i + 44) * 0.5));
            ctx.beginPath(); ctx.moveTo(px - fw, py);
            ctx.quadraticCurveTo(px - fw * 0.7, py - fh * 0.6 * dir, px + (rand(i + 3) - 0.5) * 20, py - fh * dir);
            ctx.quadraticCurveTo(px + fw * 0.7, py - fh * 0.5 * dir, px + fw, py); ctx.fill();
          }
          ctx.shadowBlur = 0;
        } else if (style === 'ripple' || style === 'haze') {
          stroke(); ctx.lineWidth = Math.max(1, e.width * fade * 0.5); ctx.strokeStyle = e.color2 || e.color;
          for (let k = 0; k < 3; k++) {
            ctx.beginPath(); const sh = (k + 1) * 13;
            for (let i = 0; i <= 24; i++) {
              const t = i / 24; const px = sx + (ex - sx) * t, py = sy + (ey - sy) * t;
              const wob = Math.sin(t * 12 + k) * 5 * fade;
              i ? ctx.lineTo(px + sh * 0.25 + wob, py + sh) : ctx.moveTo(px + sh * 0.25 + wob, py + sh);
            }
            ctx.stroke();
          }
          ctx.shadowBlur = 0;
        } else if (style === 'gale' || style === 'snake') {
          stroke(); ctx.lineWidth = Math.max(1, e.width * fade * 0.4); ctx.strokeStyle = e.color2 || e.color;
          for (let k = 0; k < 2; k++) {
            ctx.beginPath();
            for (let i = 0; i <= 30; i++) {
              const t = i / 30; const px = sx + (ex - sx) * t, py = sy + (ey - sy) * t;
              const ph = t * (style === 'snake' ? 9 : 14) + k * Math.PI + seed;
              const amp = Math.sin(t * Math.PI) * (style === 'snake' ? 22 : 16) * fade;
              i ? ctx.lineTo(px + Math.cos(ph) * amp, py + Math.sin(ph) * amp) : ctx.moveTo(px + Math.cos(ph) * amp, py + Math.sin(ph) * amp);
            }
            ctx.stroke();
          }
          ctx.shadowBlur = 0;
        } else if (style === 'butterfly') {
          stroke(); ctx.shadowBlur = 0;
          for (let i = 0; i < 6; i++) {
            const t = 0.1 + (i / 6) * 0.8; const px = sx + (ex - sx) * t, py = sy + (ey - sy) * t;
            const s = (7 + rand(i + 11) * 10) * fade; const rot = (rand(i + 21) - 0.5) * 1.4;
            ctx.save(); ctx.translate(px + (rand(i + 31) - 0.5) * 34, py + (rand(i + 41) - 0.5) * 34); ctx.rotate(rot);
            ctx.fillStyle = i % 2 ? e.color : (e.color2 || e.color);
            ctx.beginPath(); ctx.ellipse(-s * 0.7, 0, s * 0.85, s * 0.42, -0.5, 0, 6.28); ctx.ellipse(s * 0.7, 0, s * 0.85, s * 0.42, 0.5, 0, 6.28); ctx.fill();
            ctx.fillStyle = '#7fe7ff'; ctx.beginPath(); ctx.arc(0, 0, s * 0.22, 0, 6.28); ctx.fill();
            ctx.restore();
          }
        } else if (style === 'petal') {
          stroke(); ctx.shadowBlur = 0; ctx.fillStyle = e.color;
          for (let i = 0; i < 10; i++) {
            const t = 0.08 + (i / 10) * 0.84; const px = sx + (ex - sx) * t, py = sy + (ey - sy) * t;
            const s = (6 + rand(i + 7) * 8) * fade;
            ctx.save(); ctx.translate(px + (rand(i + 17) - 0.5) * 30, py + (rand(i + 27) - 0.5) * 30); ctx.rotate(rand(i + 37) * 6.28);
            ctx.beginPath(); ctx.ellipse(0, 0, s * 1.4, s * 0.6, 0, 0, 6.28); ctx.fill(); ctx.restore();
          }
        } else if (style === 'rock') {
          stroke(); ctx.shadowBlur = 0; ctx.fillStyle = e.color2 || e.color;
          for (let i = 0; i < 9; i++) {
            const t = 0.1 + (i / 9) * 0.8; const px = sx + (ex - sx) * t, py = sy + (ey - sy) * t;
            const s = (7 + rand(i + 9) * 11) * fade;
            ctx.save(); ctx.translate(px + (rand(i + 19) - 0.5) * 26, py + (rand(i + 29) - 0.5) * 26); ctx.rotate(rand(i + 39) * 6.28);
            ctx.fillRect(-s / 2, -s / 2, s, s * 0.7); ctx.restore();
          }
        } else if (style === 'claw') {
          // 兽：三道平行利爪
          ctx.shadowBlur = 0;
          for (let k = -1; k <= 1; k++) {
            ctx.strokeStyle = k === 0 ? e.color : (e.color2 || e.color);
            ctx.lineWidth = Math.max(1, e.width * fade * (k === 0 ? 1 : 0.6));
            ctx.beginPath();
            for (let i = 0; i <= 10; i++) {
              const t = i / 10; const px = sx + (ex - sx) * t, py = sy + (ey - sy) * t + k * 20 * fade + Math.sin(t * 3 + k) * 4 * fade;
              i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
            }
            ctx.stroke();
          }
        } else if (style === 'crescent') {
          // 月：主刀痕 + 半月弧 + 月牙
          stroke(); ctx.shadowBlur = 0;
          ctx.strokeStyle = e.color2 || e.color; ctx.lineWidth = Math.max(1, e.width * fade * 0.7);
          ctx.beginPath(); ctx.arc(ox, oy, Math.min(w, h) * 0.26 * (0.4 + p * 0.6), a - 1.1, a + 1.1); ctx.stroke();
          ctx.fillStyle = e.color; ctx.globalAlpha *= 0.5;
          ctx.beginPath(); ctx.arc(ox + 18, oy - 10, 60 * fade, a, a + 2.4); ctx.arc(ox + 34, oy - 10, 48 * fade, a + 2.4, a, true); ctx.fill();
        } else if (style === 'sonic') {
          // 音：主刀痕 + 同心音波
          stroke(); ctx.shadowBlur = 0; ctx.strokeStyle = e.color2 || e.color;
          for (let k = 0; k < 4; k++) {
            ctx.lineWidth = Math.max(1, e.width * fade * 0.45 / (k + 1));
            ctx.beginPath(); ctx.ellipse(ox, oy, (60 + k * 46) * fade * (0.5 + p), (26 + k * 20) * fade * (0.5 + p), a, 0, 6.28); ctx.stroke();
          }
        } else if (style === 'heart') {
          // 恋：主刀痕 + 爱心
          stroke(); ctx.shadowBlur = 0; ctx.fillStyle = e.color2 || e.color;
          for (let i = 0; i < 7; i++) {
            const t = 0.1 + (i / 7) * 0.8; const px = sx + (ex - sx) * t, py = sy + (ey - sy) * t;
            const s = (8 + rand(i + 13) * 9) * fade;
            ctx.save(); ctx.translate(px + (rand(i + 23) - 0.5) * 30, py + (rand(i + 33) - 0.5) * 30); ctx.rotate((rand(i + 43) - 0.5) * 1.2);
            ctx.beginPath(); ctx.moveTo(0, s * 0.7);
            ctx.bezierCurveTo(-s * 1.6, -s * 0.4, -s * 0.5, -s * 1.3, 0, -s * 0.5);
            ctx.bezierCurveTo(s * 0.5, -s * 1.3, s * 1.6, -s * 0.4, 0, s * 0.7); ctx.fill(); ctx.restore();
          }
        } else {
          ctx.strokeStyle = e.color; stroke();
          ctx.strokeStyle = e.color2 || e.color; ctx.lineWidth = Math.max(1, e.width * fade * 0.5); stroke();
          ctx.shadowBlur = 0;
        }
      }
      drawWave(ctx, e, p, w, h) {
        const x = e.x; const y = e.y; const phase = e.phase;
        if (e.style === 'water') {
          ctx.strokeStyle = e.color; ctx.lineWidth = 3 + phase;
          for (let k = 0; k < 4; k++) {
            ctx.globalAlpha = (0.55 - k * 0.08) * (1 - p * 0.4);
            ctx.beginPath();
            for (let i = 0; i <= 60; i++) {
              const px = i / 60 * w; const py = h * (0.72 + k * 0.06) + Math.sin(i * 0.24 + p * 8 + k) * (18 + p * 26);
              i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
            }
            ctx.stroke();
          }
        } else if (e.style === 'flame') {
          for (let k = 0; k < 7; k++) {
            ctx.fillStyle = k % 2 ? e.color2 : e.color; ctx.globalAlpha = (0.35 + 0.1 * Math.sin(k)) * (1 - p);
            const bx = x + (k - 3) * 26 * (0.5 + phase * 0.25); const by = y + 24; const hgt = (120 + k * 22 + p * 120) * (0.5 + phase * 0.3);
            ctx.beginPath(); ctx.moveTo(bx - 20, by); ctx.quadraticCurveTo(bx - 40, by - hgt * 0.45, bx + Math.sin(p * 8 + k) * 26, by - hgt); ctx.quadraticCurveTo(bx + 34, by - hgt * 0.4, bx + 20, by); ctx.fill();
          }
        } else if (e.style === 'thunder' || e.style === 'sun') {
          if (e.style === 'thunder') {
            ctx.strokeStyle = e.color; ctx.lineWidth = 2.2 + phase; ctx.shadowColor = e.color; ctx.shadowBlur = 18;
            for (let k = 0; k < 2 + phase; k++) {
              let px = x + (Math.random() - 0.5) * 90; let py = 0; ctx.beginPath(); ctx.moveTo(px + (k - 1) * 100, 0);
              for (let j = 0; j < 12; j++) { px += (Math.random() - 0.5) * 80; py = y * (j / 12); ctx.lineTo(px, py); }
              ctx.stroke();
            }
            ctx.shadowBlur = 0;
          } else {
            ctx.strokeStyle = e.color; ctx.lineWidth = 2 + phase;
            for (let k = 0; k < 14; k++) {
              const a = k * Math.PI * 2 / 14; const r1 = 40 + p * 260; const r0 = 16 + p * 30;
              ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); ctx.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); ctx.stroke();
            }
          }
        } else if (e.style === 'wind') {
          ctx.strokeStyle = e.color; ctx.lineWidth = 2 + phase * 0.7;
          for (let k = 0; k < 5; k++) {
            ctx.beginPath();
            for (let i = 0; i <= 42; i++) {
              const a = p * 5 + k * 0.7 + i * 0.09; const r = 50 + i * (5 + p * 9) + k * 14;
              const px = x + Math.cos(a) * r; const py = y + Math.sin(a) * r * 0.62;
              i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
            }
            ctx.stroke();
          }
        } else if (e.style === 'mist') {
          for (let k = 0; k < 4; k++) {
            const grd = ctx.createLinearGradient(0, y - 80 + k * 42, 0, y - 20 + k * 46);
            grd.addColorStop(0, 'rgba(255,255,255,0)'); grd.addColorStop(0.5, k % 2 ? e.color : e.color2); grd.addColorStop(1, 'rgba(255,255,255,0)');
            ctx.globalAlpha = 0.18 * (1 - p); ctx.fillStyle = grd; ctx.fillRect(0, y - 80 + k * 40 + Math.sin(p * 6 + k) * 12, w, 46);
          }
        } else if (e.style === 'insect') {
          ctx.fillStyle = e.color;
          for (let i = 0; i < 7; i++) {
            const ang = p * 5 + i * 0.9; const r = 40 + i * 9 + p * 60;
            const px = x + Math.cos(ang) * r, py = y + Math.sin(ang) * r * 0.55;
            const s = (7 + (i % 3) * 3) * (1 - p * 0.3);
            ctx.save(); ctx.translate(px, py); ctx.rotate(ang + 0.4);
            ctx.beginPath(); ctx.ellipse(-s * 0.7, 0, s * 0.85, s * 0.4, -0.5, 0, 6.28); ctx.ellipse(s * 0.7, 0, s * 0.85, s * 0.4, 0.5, 0, 6.28); ctx.fill();
            ctx.fillStyle = '#7fe7ff'; ctx.beginPath(); ctx.arc(0, 0, s * 0.2, 0, 6.28); ctx.fill(); ctx.fillStyle = e.color;
            ctx.restore();
          }
        } else if (e.style === 'flower') {
          ctx.strokeStyle = e.color; ctx.lineWidth = 1.6;
          for (let k = 0; k < 3; k++) {
            ctx.beginPath();
            for (let i = 0; i <= 50; i++) {
              const a = p * 6 + k * 2.1 + i * 0.16; const r = 30 + i * (5 + phase * 1.6);
              const px = x + Math.cos(a) * r; const py = y + Math.sin(a) * r * 0.68;
              i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
            }
            ctx.stroke();
          }
        } else if (e.style === 'serpent') {
          ctx.strokeStyle = e.color; ctx.lineWidth = 3 + phase;
          for (let k = 0; k < 2; k++) {
            ctx.beginPath();
            for (let i = 0; i <= 46; i++) {
              const t = i / 46; const px = w * 0.18 + t * w * 0.64; const py = h * (0.68 + k * 0.1) + Math.sin(t * 10 + p * 5 + k * 2) * 46 * (1 - p * 0.4);
              i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
            }
            ctx.stroke();
          }
        } else if (e.style === 'beast') {
          ctx.strokeStyle = e.color; ctx.lineWidth = 3 + phase; ctx.shadowColor = e.color; ctx.shadowBlur = 12;
          for (let k = 0; k < 3; k++) {
            ctx.beginPath();
            for (let i = 0; i <= 36; i++) {
              const t = i / 36; const px = w * 0.1 + t * w * 0.8; const py = h * (0.5 + k * 0.08) + Math.sin(t * 7 + p * 6 + k * 2) * 34 * (1 - p * 0.5);
              i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
            }
            ctx.stroke();
          }
          ctx.shadowBlur = 0;
        } else if (e.style === 'moon') {
          ctx.strokeStyle = e.color; ctx.lineWidth = 2 + phase;
          for (let k = 0; k < 6; k++) {
            const r = 40 + p * 260 + k * 18; ctx.globalAlpha = (0.5 - k * 0.06) * (1 - p * 0.3);
            ctx.beginPath(); ctx.arc(x, y, r, p * 4 + k * 0.4, p * 4 + k * 0.4 + 2.2); ctx.stroke();
          }
        } else if (e.style === 'sound') {
          for (let k = 0; k < 5; k++) {
            ctx.strokeStyle = k % 2 ? e.color2 : e.color; ctx.lineWidth = 2 + (1 - p) * 4; ctx.globalAlpha = 0.5 * (1 - p);
            ctx.beginPath(); ctx.ellipse(x, y, 40 + k * 38 + p * 120, 24 + k * 22 + p * 70, 0, 0, 6.28); ctx.stroke();
          }
        } else if (e.style === 'love') {
          ctx.fillStyle = e.color;
          for (let k = 0; k < 9; k++) {
            const a = k * 6.28 / 9 + p * 3; const px = x + Math.cos(a) * (50 + p * 150), py = y + Math.sin(a) * (40 + p * 100);
            const s = (8 + k % 3 * 5) * (1 - p * 0.4);
            ctx.save(); ctx.translate(px, py); ctx.rotate(a);
            ctx.beginPath(); ctx.moveTo(0, s * 0.7);
            ctx.bezierCurveTo(-s * 1.6, -s * 0.4, -s * 0.5, -s * 1.3, 0, -s * 0.5);
            ctx.bezierCurveTo(s * 0.5, -s * 1.3, s * 1.6, -s * 0.4, 0, s * 0.7); ctx.fill(); ctx.restore();
          }
        } else {
          ctx.strokeStyle = e.color; ctx.lineWidth = 2;
          for (let k = 0; k < 10; k++) {
            const bx = x + (k - 4.5) * 34; const by = h * 0.72 + (k % 2) * 32;
            ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + Math.sin(k + p * 4) * 18, by - 18 - p * 60 - (k % 3) * 16); ctx.stroke();
            ctx.strokeRect(bx - 10, by - 8, 16 + (k % 3) * 5, 12 + (k % 2) * 8);
          }
        }
      }
      drawUltimate(ctx, e, p, w, h) {
        const b = e.breath; const cx = w / 2; const cy = h / 2;
        const R = Math.min(w, h);
        const dark = p < 0.62 ? Math.min(1, p / 0.12) : 1 - (p - 0.62) / 0.38;
        ctx.globalCompositeOperation = 'source-over';
        const g = ctx.createRadialGradient(cx, cy, 30, cx, cy, Math.max(w, h) * 0.75);
        g.addColorStop(0, `rgba(12,8,20,${0.28 * dark})`); g.addColorStop(1, `rgba(4,2,10,${0.72 * dark})`);
        ctx.fillStyle = g; ctx.fillRect(-40, -40, w + 80, h + 80);
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 1 - Math.pow(p, 1.4);
        this.drawUltMotif(ctx, b.style, b, p, cx, cy, w, h, R);
        ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = (p < 0.7 ? p / 0.14 : 1 - (p - 0.7) / 0.3);
        ctx.fillStyle = b.c3; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.font = `900 ${Math.floor(R * (0.2 + 0.2 * Math.min(1, p / 0.3)))}px "Songti SC","Noto Serif SC",serif`;
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.05); ctx.shadowColor = b.c2; ctx.shadowBlur = 40; ctx.fillText(b.kanji, 0, -R * 0.03); ctx.restore();
        ctx.globalAlpha = (p < 0.72 ? p / 0.16 : 1 - (p - 0.72) / 0.28);
        ctx.fillStyle = b.c1; ctx.shadowColor = b.c2; ctx.shadowBlur = 18;
        ctx.font = `700 ${Math.floor(R * 0.052)}px "Noto Sans SC","Microsoft YaHei",sans-serif`;
        ctx.fillText(`${b.cn}·${b.ult}`, cx, cy + R * 0.17);
        ctx.shadowBlur = 0;
        ctx.globalCompositeOperation = 'lighter';
      }
      // 奥义主题：每种呼吸法一套专属图形（不是只换颜色）
      drawUltMotif(ctx, style, b, p, cx, cy, w, h, R) {
        const c1 = b.c1, c2 = b.c2, c3 = b.c3;
        const A = ctx.globalAlpha;
        const grow = Math.pow(Math.min(1, p / 0.45), 0.55);
        ctx.lineCap = 'round';
        const hrt = (px, py, ss) => {
          ctx.beginPath(); ctx.moveTo(px, py + ss * 0.7);
          ctx.bezierCurveTo(px - ss * 1.6, py - ss * 0.4, px - ss * 0.5, py - ss * 1.3, px, py - ss * 0.5);
          ctx.bezierCurveTo(px + ss * 0.5, py - ss * 1.3, px + ss * 1.6, py - ss * 0.4, px, py + ss * 0.7);
          ctx.fill();
        };
        if (style === 'ray') {
          // 日：十三道日轮 + 旋转光轮
          ctx.save(); ctx.translate(cx, cy);
          for (let k = 0; k < 13; k++) {
            const a = k * Math.PI * 2 / 13 + p * 0.9;
            ctx.strokeStyle = k % 2 ? c1 : c2; ctx.lineWidth = 3 + (k % 3) * 2; ctx.shadowColor = c1; ctx.shadowBlur = 26;
            ctx.beginPath(); ctx.moveTo(Math.cos(a) * R * 0.14 * grow, Math.sin(a) * R * 0.14 * grow);
            ctx.lineTo(Math.cos(a) * R * (0.5 + (k % 3) * 0.14) * grow, Math.sin(a) * R * (0.5 + (k % 3) * 0.14) * grow); ctx.stroke();
          }
          ctx.shadowBlur = 0;
          ctx.fillStyle = c1; ctx.globalAlpha = A * 0.85; ctx.beginPath(); ctx.arc(0, 0, R * 0.12 * grow, 0, 6.28); ctx.fill();
          ctx.strokeStyle = c3; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, R * 0.2 * grow, 0, 6.28); ctx.stroke();
          ctx.restore();
        } else if (style === 'flame') {
          // 炎：冲天火柱 + 火舌
          for (let k = 0; k < 11; k++) {
            const bx = w * (0.12 + k * 0.076) + Math.sin(p * 8 + k) * 18;
            const hgt = R * (0.36 + (k % 4) * 0.14) * grow;
            const col = k % 3 === 0 ? c3 : k % 2 ? c1 : c2;
            ctx.fillStyle = col; ctx.globalAlpha = A * (0.3 + 0.12 * Math.sin(p * 9 + k));
            ctx.beginPath(); ctx.moveTo(bx - 26, cy + R * 0.42);
            ctx.quadraticCurveTo(bx - 56, cy + R * 0.42 - hgt * 0.5, bx + Math.sin(p * 10 + k) * 34, cy + R * 0.42 - hgt);
            ctx.quadraticCurveTo(bx + 44, cy + R * 0.42 - hgt * 0.45, bx + 26, cy + R * 0.42); ctx.fill();
          }
          ctx.strokeStyle = c3; ctx.lineWidth = 5; ctx.globalAlpha = A;
          ctx.beginPath(); ctx.arc(cx, cy + R * 0.1, R * 0.22 * grow, Math.PI * 0.1, Math.PI * 0.9); ctx.stroke();
        } else if (style === 'ripple') {
          // 水：层叠巨浪 + 涟漪
          for (let k = 0; k < 5; k++) {
            ctx.strokeStyle = k % 2 ? c1 : c2; ctx.lineWidth = 4 + k * 1.5; ctx.globalAlpha = A * (0.55 - k * 0.07);
            ctx.beginPath();
            for (let i = 0; i <= 60; i++) {
              const px = i / 60 * w; const py = h * (0.42 + k * 0.075) + Math.sin(i * 0.2 + p * 9 + k) * (20 + p * 40);
              i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
            }
            ctx.stroke();
          }
          ctx.globalAlpha = A;
          for (let k = 0; k < 4; k++) {
            ctx.strokeStyle = k % 2 ? c3 : c1; ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.ellipse(cx, cy, R * (0.12 + k * 0.09 + p * 0.3), R * (0.06 + k * 0.045 + p * 0.13), 0, 0, 6.28); ctx.stroke();
          }
        } else if (style === 'bolt') {
          // 雷：分叉闪电 + 一线白雷
          ctx.strokeStyle = c1; ctx.lineWidth = 3; ctx.shadowColor = c1; ctx.shadowBlur = 22; ctx.globalAlpha = A;
          for (let k = 0; k < 6; k++) {
            const a = k * 1.047 + 0.3; let px = cx + Math.cos(a) * 30, py = cy + Math.sin(a) * 30;
            ctx.beginPath(); ctx.moveTo(px, py);
            for (let j = 1; j <= 10; j++) {
              const r = 30 + j * R * 0.055 * grow;
              px = cx + Math.cos(a) * r + (hash(k * 31 + j) % 46 - 23);
              py = cy + Math.sin(a) * r + (hash(k * 57 + j + 7) % 46 - 23);
              ctx.lineTo(px, py);
            }
            ctx.stroke();
          }
          ctx.shadowBlur = 0; ctx.strokeStyle = c3; ctx.lineWidth = 7 * (1 - p * 0.5);
          ctx.beginPath(); ctx.moveTo(0, cy + R * 0.02); ctx.lineTo(w, cy - R * 0.02); ctx.stroke();
          ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, cy - R * 0.06); ctx.lineTo(w, cy + R * 0.07); ctx.stroke();
        } else if (style === 'gale') {
          // 风：螺旋风刃
          ctx.strokeStyle = c1; ctx.lineWidth = 3.4; ctx.shadowColor = c1; ctx.shadowBlur = 16; ctx.globalAlpha = A;
          for (let k = 0; k < 7; k++) {
            ctx.beginPath();
            for (let i = 0; i <= 44; i++) {
              const a = p * 6 + k * 0.9 + i * 0.1; const r = (24 + i * (4 + p * 8) + k * 18) * grow;
              const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r * 0.66;
              i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
            }
            ctx.stroke();
          }
          ctx.shadowBlur = 0;
          for (const a of [0.5, 0.5 + 1.1]) {
            ctx.strokeStyle = c3; ctx.lineWidth = 5; ctx.beginPath();
            ctx.moveTo(cx - Math.cos(a) * R * 0.9, cy - Math.sin(a) * R * 0.9);
            ctx.lineTo(cx + Math.cos(a) * R * 0.9, cy + Math.sin(a) * R * 0.9); ctx.stroke();
          }
        } else if (style === 'haze') {
          // 霞：朦胧雾带 + 隐约刀弧
          for (let k = 0; k < 7; k++) {
            const yy = h * (0.12 + k * 0.115) + Math.sin(p * 5 + k) * 26;
            const grd = ctx.createLinearGradient(0, yy - 50, 0, yy + 50);
            grd.addColorStop(0, 'rgba(0,0,0,0)'); grd.addColorStop(0.5, k % 2 ? c1 : c2); grd.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = grd; ctx.globalAlpha = A * (0.16 + 0.06 * Math.sin(p * 7 + k)); ctx.fillRect(0, yy - 50, w, 100);
          }
          ctx.globalAlpha = A;
          for (let k = 0; k < 5; k++) {
            ctx.strokeStyle = k % 2 ? c3 : c1; ctx.lineWidth = 2.6;
            ctx.beginPath(); ctx.arc(cx, cy, R * (0.2 + k * 0.13 + p * 0.3), p * 3 + k * 1.1, p * 3 + k * 1.1 + 1.5); ctx.stroke();
          }
        } else if (style === 'butterfly') {
          // 虫：成群蝴蝶螺旋飞舞
          for (let i = 0; i < 16; i++) {
            const a = p * 5 + i * 0.62; const r = R * (0.14 + i * 0.027 + p * 0.5);
            const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r * 0.62;
            const s = R * 0.028 * (0.55 + (i % 4) * 0.22) * (1 - p * 0.25);
            ctx.save(); ctx.translate(px, py); ctx.rotate(a + 0.5); ctx.fillStyle = i % 2 ? c1 : c2; ctx.globalAlpha = A;
            ctx.beginPath(); ctx.ellipse(-s * 0.72, 0, s, s * 0.46, -0.6, 0, 6.28); ctx.ellipse(s * 0.72, 0, s, s * 0.46, 0.6, 0, 6.28); ctx.fill();
            ctx.fillStyle = c3; ctx.beginPath(); ctx.arc(0, 0, s * 0.22, 0, 6.28); ctx.fill();
            ctx.restore();
          }
          for (let k = 0; k < 3; k++) {
            ctx.strokeStyle = c2; ctx.lineWidth = 3; ctx.globalAlpha = A * 0.8;
            ctx.beginPath(); ctx.ellipse(cx, cy, R * (0.2 + k * 0.16) * grow, R * (0.1 + k * 0.08) * grow, k, 0, 6.28); ctx.stroke();
          }
        } else if (style === 'petal') {
          // 花：绽放的五瓣花 + 飘飞花瓣
          for (let k = 0; k < 8; k++) {
            const a = k * Math.PI * 2 / 8; const d = R * (0.2 + 0.2 * (k % 2) + p * 0.3);
            const fx = cx + Math.cos(a) * d, fy = cy + Math.sin(a) * d * 0.7;
            const s = R * 0.05 * (0.8 + (k % 3) * 0.3) * grow; ctx.fillStyle = k % 2 ? c1 : c2; ctx.globalAlpha = A * 0.9;
            for (let j = 0; j < 5; j++) {
              const pa = j * 1.2566 + p * 0.8 + k;
              ctx.beginPath(); ctx.ellipse(fx + Math.cos(pa) * s, fy + Math.sin(pa) * s, s * 0.9, s * 0.48, pa, 0, 6.28); ctx.fill();
            }
            ctx.fillStyle = c3; ctx.beginPath(); ctx.arc(fx, fy, s * 0.32, 0, 6.28); ctx.fill();
          }
          ctx.globalAlpha = A * 0.85; ctx.fillStyle = c1;
          for (let i = 0; i < 22; i++) {
            const a = i * 1.9 + p * 3; const r = R * (0.25 + i * 0.02 + p * 0.4);
            const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r * 0.6;
            ctx.save(); ctx.translate(px, py); ctx.rotate(a); ctx.beginPath(); ctx.ellipse(0, 0, R * 0.016, R * 0.008, 0, 0, 6.28); ctx.fill(); ctx.restore();
          }
        } else if (style === 'rock') {
          // 岩：崩裂岩块 + 地裂纹
          ctx.globalAlpha = A;
          ctx.strokeStyle = c2; ctx.lineWidth = 2.4;
          for (let k = 0; k < 10; k++) {
            const a = k * 0.628 + 0.2; let px = cx, py = cy; ctx.beginPath(); ctx.moveTo(px, py);
            for (let j = 1; j <= 6; j++) {
              px = cx + Math.cos(a) * R * 0.6 * (j / 6) + (hash(k * 13 + j) % 24 - 12);
              py = cy + Math.sin(a) * R * 0.5 * (j / 6) + (hash(k * 29 + j) % 24 - 12);
              ctx.lineTo(px, py);
            }
            ctx.stroke();
          }
          for (let k = 0; k < 11; k++) {
            const a = k * 0.571 + p * 0.4; const d = R * (0.14 + p * 0.62 + (k % 3) * 0.06);
            const px = cx + Math.cos(a) * d, py = cy + Math.sin(a) * d * 0.66;
            const s = R * 0.03 * (0.6 + (k % 4) * 0.3) * grow; ctx.save(); ctx.translate(px, py); ctx.rotate(a * 2 + p * 2);
            ctx.fillStyle = k % 2 ? c1 : c2; ctx.shadowColor = c1; ctx.shadowBlur = 12;
            ctx.beginPath(); ctx.moveTo(-s, -s * 0.7); ctx.lineTo(s * 0.8, -s); ctx.lineTo(s, s * 0.5); ctx.lineTo(-s * 0.4, s); ctx.closePath(); ctx.fill(); ctx.restore();
          }
          ctx.shadowBlur = 0;
        } else if (style === 'snake') {
          // 蛇：双蛇缠绕
          ctx.globalAlpha = A;
          for (let k = 0; k < 2; k++) {
            ctx.strokeStyle = k ? c1 : c2; ctx.lineWidth = 16 * (1 - p * 0.35); ctx.shadowColor = c1; ctx.shadowBlur = 24;
            ctx.beginPath();
            for (let i = 0; i <= 50; i++) {
              const t = i / 50; const px = w * (0.08 + t * 0.84); const py = h * (0.5 + k * 0.06) + Math.sin(t * 11 + p * 6 + k * Math.PI) * R * 0.24;
              i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
            }
            ctx.stroke();
            ctx.fillStyle = c3; ctx.shadowBlur = 0;
            ctx.beginPath(); ctx.arc(w * 0.9, h * 0.5 + Math.sin(11 + p * 6 + k * Math.PI) * R * 0.24, 5, 0, 6.28); ctx.fill();
          }
          ctx.shadowBlur = 0;
        } else if (style === 'claw') {
          // 兽：三道巨型獠牙爪痕
          for (let k = 0; k < 3; k++) {
            const off = (k - 1) * R * 0.11;
            ctx.strokeStyle = k === 1 ? c3 : c1; ctx.lineWidth = 12 * (1 - p * 0.45); ctx.shadowColor = c1; ctx.shadowBlur = 26; ctx.globalAlpha = A;
            ctx.beginPath(); ctx.moveTo(cx - R * 0.7, cy + off - R * 0.2);
            ctx.quadraticCurveTo(cx, cy + off + R * 0.5, cx + R * 0.7, cy + off - R * 0.24); ctx.stroke();
            for (let j = 0; j < 6; j++) {
              const t = (j + 0.5) / 6; const px = cx + (t * 2 - 1) * R * 0.62; const py = cy + off + Math.sin(t * Math.PI) * R * 0.26 - R * 0.2;
              ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + 10, py + (j % 2 ? 22 : 16)); ctx.stroke();
            }
          }
          ctx.shadowBlur = 0;
        } else if (style === 'crescent') {
          // 月：环绕残月 + 灾涡
          ctx.save(); ctx.translate(cx, cy); ctx.rotate(p * 0.7);
          for (let k = 0; k < 7; k++) {
            const a = k * Math.PI * 2 / 7; const r = R * (0.24 + p * 0.36 + (k % 2) * 0.06);
            const mx = Math.cos(a) * r, my = Math.sin(a) * r * 0.66; const s = R * 0.085 * (0.7 + (k % 3) * 0.2) * grow;
            ctx.fillStyle = k % 2 ? c1 : c3; ctx.shadowColor = c2; ctx.shadowBlur = 20;
            // 用两段圆弧拼出残月轮廓，避免 destination-out 抠穿暗幕
            ctx.beginPath();
            ctx.arc(mx, my, s, Math.PI * 0.38, Math.PI * 1.62, false);
            ctx.arc(mx + s * 0.62, my, s * 0.92, Math.PI * 1.18, Math.PI * 0.82, true);
            ctx.closePath(); ctx.fill();
          }
          ctx.restore();
          ctx.strokeStyle = c2; ctx.lineWidth = 4; ctx.shadowBlur = 0;
          for (let k = 0; k < 3; k++) {
            ctx.globalAlpha = A * (0.6 - k * 0.12);
            ctx.beginPath(); ctx.ellipse(cx, cy, R * (0.34 + k * 0.08), R * (0.1 + k * 0.035), -0.5 + k * 0.3, p * 5, p * 5 + 3.4); ctx.stroke();
          }
          ctx.globalAlpha = A; ctx.strokeStyle = c3; ctx.lineWidth = 5;
          ctx.beginPath(); ctx.moveTo(cx - R * 0.7, cy - R * 0.8); ctx.lineTo(cx + R * 0.7, cy + R * 0.8); ctx.stroke();
        } else if (style === 'sonic') {
          // 音：冲击声波 + 三味线弦
          for (let k = 0; k < 7; k++) {
            ctx.strokeStyle = k % 2 ? c1 : c2; ctx.lineWidth = 4 - k * 0.35; ctx.globalAlpha = A * (0.65 - k * 0.07);
            ctx.beginPath(); ctx.ellipse(cx, cy, R * (0.1 + k * 0.085) * grow + p * 60, R * (0.06 + k * 0.05) * grow + p * 34, 0.12, 0, 6.28); ctx.stroke();
          }
          ctx.globalAlpha = A;
          for (const a of [0.6, -0.6]) {
            ctx.strokeStyle = c3; ctx.lineWidth = 7 * (1 - p * 0.45); ctx.shadowColor = c1; ctx.shadowBlur = 22;
            ctx.beginPath(); ctx.moveTo(cx - Math.cos(a) * R * 0.82, cy - Math.sin(a) * R * 0.82); ctx.lineTo(cx + Math.cos(a) * R * 0.82, cy + Math.sin(a) * R * 0.82); ctx.stroke();
          }
          ctx.shadowBlur = 0; ctx.strokeStyle = c2; ctx.lineWidth = 2.5;
          for (let k = 0; k < 4; k++) {
            ctx.beginPath(); ctx.moveTo(cx - R * 0.5, cy - R * 0.35 + k * R * 0.12); ctx.lineTo(cx + R * 0.5, cy - R * 0.35 + k * R * 0.12); ctx.stroke();
          }
        } else if (style === 'heart') {
          // 恋：爱心绕环 + 绸带
          ctx.globalAlpha = A;
          for (let k = 0; k < 12; k++) {
            const a = k * 0.5236 + p * 2.4; const r = R * (0.2 + (k % 3) * 0.09 + p * 0.32);
            const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r * 0.68;
            const s = R * 0.03 * (0.6 + (k % 4) * 0.28) * grow;
            ctx.save(); ctx.translate(px, py); ctx.rotate(a * 0.6); ctx.fillStyle = k % 3 === 0 ? c3 : k % 2 ? c1 : c2; ctx.shadowColor = c2; ctx.shadowBlur = 16;
            hrt(0, 0, s); ctx.restore();
          }
          ctx.shadowBlur = 0;
          for (let k = 0; k < 3; k++) {
            ctx.strokeStyle = k % 2 ? c2 : c1; ctx.lineWidth = 3; ctx.globalAlpha = A * 0.75;
            ctx.beginPath();
            for (let i = 0; i <= 40; i++) {
              const t = i / 40; const px = w * (0.06 + t * 0.88); const py = h * (0.5 + Math.sin(t * 8 + p * 5 + k * 2) * 0.22) + (k - 1) * 18;
              i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
            }
            ctx.stroke();
          }
        } else {
          const a0 = Math.random() * Math.PI; const fade = p > 0.42 ? 1 - (p - 0.42) / 0.58 : 1;
          for (const [ang, col, wd] of [[a0, c3, 18], [a0 + 1.3, c1, 12]]) {
            const L = R * 1.2 * grow; ctx.strokeStyle = col; ctx.lineWidth = wd * fade; ctx.globalAlpha = Math.max(0, A * fade); ctx.shadowColor = col; ctx.shadowBlur = 32;
            ctx.beginPath(); ctx.moveTo(cx - Math.cos(ang) * L, cy + Math.sin(ang) * L); ctx.lineTo(cx + Math.cos(ang) * L, cy - Math.sin(ang) * L); ctx.stroke();
          }
          ctx.shadowBlur = 0;
        }
      }
      drawParticle(ctx, pt, q, w, h) {
        const fade = 1 - q; const c1 = pt.dark ? '#ff4a4a' : null;
        ctx.globalAlpha = fade * 0.9;
        const s = pt.size * (1 - q * 0.35);
        const heartPath = (px, py, ss) => {
          ctx.beginPath(); ctx.moveTo(px, py + ss * 0.7);
          ctx.bezierCurveTo(px - ss * 1.6, py - ss * 0.4, px - ss * 0.5, py - ss * 1.3, px, py - ss * 0.5);
          ctx.bezierCurveTo(px + ss * 0.5, py - ss * 1.3, px + ss * 1.6, py - ss * 0.4, px, py + ss * 0.7); ctx.fill();
        };
        if (pt.style === 'flame') {
          ctx.fillStyle = c1 || (pt.hue > 0.5 ? '#ffcc66' : '#ff7a2f');
          ctx.beginPath(); ctx.arc(pt.x, pt.y, s * 0.65, 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = fade * 0.25; ctx.beginPath(); ctx.arc(pt.x, pt.y, s * 1.6, 0, Math.PI * 2); ctx.fill();
        } else if (pt.style === 'stone') {
          ctx.fillStyle = c1 || (pt.hue > 0.5 ? '#ffc76b' : '#c87628');
          ctx.save(); ctx.translate(pt.x, pt.y); ctx.rotate(pt.rot); ctx.beginPath(); ctx.moveTo(-s, -s * 0.5); ctx.lineTo(s * 0.8, -s * 0.7); ctx.lineTo(s, s * 0.5); ctx.lineTo(-s * 0.6, s * 0.7); ctx.closePath(); ctx.fill(); ctx.restore();
        } else if (pt.style === 'thunder' || pt.style === 'sun') {
          ctx.strokeStyle = c1 || '#ffe14a'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(pt.x - s, pt.y); ctx.lineTo(pt.x + s * 0.2, pt.y - s * 0.4); ctx.lineTo(pt.x - s * 0.1, pt.y + s * 0.3); ctx.lineTo(pt.x + s, pt.y); ctx.stroke();
        } else if (pt.style === 'flower' || pt.style === 'insect' || pt.style === 'love') {
          ctx.fillStyle = c1 || (pt.style === 'love' ? '#ff5f95' : pt.hue > 0.5 ? '#ff9fbd' : '#ffd4e2');
          if (pt.style === 'love') heartPath(pt.x, pt.y, s * 0.8);
          else {
            ctx.save(); ctx.translate(pt.x, pt.y); ctx.rotate(pt.rot); ctx.beginPath(); ctx.ellipse(-s * 0.6, 0, s * 0.85, s * 0.4, 0, 0, Math.PI * 2); ctx.ellipse(s * 0.6, 0, s * 0.85, s * 0.4, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
            if (pt.style === 'insect') { ctx.fillStyle = '#7fe7ff'; ctx.beginPath(); ctx.arc(pt.x, pt.y, s * 0.25, 0, Math.PI * 2); ctx.fill(); }
          }
        } else if (pt.style === 'mist') {
          ctx.fillStyle = c1 || 'rgba(205,190,255,0.35)'; ctx.beginPath(); ctx.arc(pt.x, pt.y, s * 2.6 * fade, 0, Math.PI * 2); ctx.fill();
        } else if (pt.style === 'serpent' || pt.style === 'wind' || pt.style === 'beast') {
          ctx.strokeStyle = c1 || (pt.style === 'serpent' ? '#b98aff' : pt.style === 'beast' ? '#ffb36b' : '#7dffb0'); ctx.lineWidth = s * 0.55; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(pt.x - pt.vx * 3.5, pt.y - pt.vy * 3.5); ctx.quadraticCurveTo(pt.x + Math.sin(pt.rot) * s * 2, pt.y + Math.cos(pt.rot) * s * 2, pt.x, pt.y); ctx.stroke();
        } else if (pt.style === 'moon' || pt.style === 'sound') {
          ctx.strokeStyle = c1 || (pt.style === 'moon' ? '#c9d8ff' : '#ffe17a'); ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(pt.x, pt.y, s * 0.9, pt.rot, pt.rot + 2.4); ctx.stroke();
        } else {
          ctx.fillStyle = c1 || (pt.style === 'water' ? '#66d4ff' : '#ffd166');
          ctx.beginPath(); ctx.ellipse(pt.x, pt.y, s * 0.65, s * 1.25, pt.rot, 0, Math.PI * 2); ctx.fill();
        }
      }
    }

    const FORM_LABEL = (count) => `${CN_NUM[((Math.max(1, count || 1) - 1) % 12) + 1]}之型`;
    const PHASE_LABEL = (p) => (p >= 3 ? '白热·终局' : p === 2 ? '中盘·交锋' : '序·探手');
    const makeStyle = (root, breath) => {
      root.style.setProperty('--b1', breath.c1);
      root.style.setProperty('--b2', breath.c2);
      root.style.setProperty('--b3', breath.c3);
    };

    class Director {
      constructor(root) {
        this.root = root;
        this.sound = new Sound();
        this.lineRef = {};
        this.timers = new Set();
        this.active = new Map();
        this.log = [];
        this.panelOpen = false;
        this.liveTurnCalls = 0;
        this.lastBreath = null;
        this.es = null;
        this.reconnect = 0;
        this.destroyed = false;
        this.soundOn = false;
        try { this.soundOn = localStorage.getItem('dshb.sound') === '1'; } catch { /* ignore */ }
        this.sound.on = this.soundOn;
        loadCfg();
        loadDlgOverrides();
        this.mount();
      }
      later(fn, ms) {
        const id = setTimeout(() => { this.timers.delete(id); if (!this.destroyed) fn(); }, ms);
        this.timers.add(id); return id;
      }
      mount() {
        const style = document.createElement('style');
        style.setAttribute('data-dsh-breath', '1');
        style.textContent = `
.dshb-react{position:fixed;inset:0;pointer-events:none;z-index:2147482000;font-family:"Noto Sans SC","Microsoft YaHei",system-ui,sans-serif}
.dshb-shell{position:absolute;inset:0;pointer-events:none;--b1:#ffcf5a;--b2:#ff6a2b;--b3:#fff3c4;--fade:.3s}
.dshb-canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.dshb-ultra{position:absolute;inset:0;opacity:0;background:radial-gradient(circle at 50% 48%, color-mix(in srgb, var(--b1) 22%, transparent), transparent 58%), linear-gradient(transparent 0 49.6%, rgba(255,255,255,.18) 50%, transparent 50.4%);transition:opacity .12s}
.dshb-shell.ult .dshb-ultra{opacity:1}
.dshb-shell.ult .dshb-ultra{animation:dshbUltra 2.5s ease-out both}
@keyframes dshbUltra{0%{opacity:0}8%{opacity:1}45%{opacity:.55}100%{opacity:0}}
.dshb-title{position:absolute;right:4vw;top:12vh;max-width:min(46vw,680px);text-align:right;opacity:0;pointer-events:none;color:var(--b3);transform-origin:100% 50%;filter:drop-shadow(0 2px 4px rgba(0,0,0,.85)) drop-shadow(0 0 18px var(--b1));}
.dshb-title.ph1{top:18vh}
.dshb-title.show{animation:dshbTitle var(--fxdur,1.55s) cubic-bezier(.16,.9,.24,1) both}
.dshb-title.show.ult{animation:dshbUltTitle var(--fxdur,2.7s) cubic-bezier(.12,.9,.2,1) both;right:0;left:0;top:19vh;max-width:100%;text-align:center}
.dshb-title .dshb-kicker{font-size:13px;letter-spacing:.24em;color:var(--b1);font-weight:700;margin-bottom:8px;text-transform:uppercase}
.dshb-title .dshb-main{font-family:"Noto Serif SC","Songti SC","STSong",serif;font-weight:900;font-size:clamp(30px,4.4vw,62px);line-height:1.05;letter-spacing:.03em;text-shadow:0 0 22px var(--b2),0 0 2px #000}
.dshb-title .dshb-move{font-family:"Noto Serif SC","Songti SC",serif;font-size:clamp(20px,2.5vw,36px);font-weight:700;margin-top:8px;color:#fff}
.dshb-title .dshb-sub{font-size:12px;margin-top:11px;color:rgba(255,255,255,.8);letter-spacing:.06em;display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap}
.dshb-title.ult .dshb-sub{justify-content:center}
.dshb-title .dshb-chip{border:1px solid color-mix(in srgb,var(--b1) 55%,transparent);padding:2px 8px;border-radius:2px;background:rgba(8,5,14,.46)}
.dshb-title .dshb-kanji{position:absolute;right:-.12em;top:-.55em;font-family:"Noto Serif SC","Songti SC",serif;font-weight:900;font-size:clamp(110px,15vw,230px);line-height:1;color:var(--b1);opacity:.11;z-index:-1;text-shadow:none}
.dshb-title.ult .dshb-kanji{right:.04em;top:-.25em;font-size:clamp(150px,26vw,380px);opacity:.16}
@keyframes dshbTitle{0%{opacity:0;transform:translateX(34px) skewX(-16deg) scale(1.12);filter:blur(9px) drop-shadow(0 0 18px var(--b1))}16%{opacity:1;transform:translateX(0) skewX(-4deg) scale(1.03);filter:blur(0) drop-shadow(0 0 18px var(--b1))}38%{transform:translateX(-4px) skewX(2deg)}72%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-8px)}}
@keyframes dshbUltTitle{0%{opacity:0;transform:scale(1.5) translateY(10px);filter:blur(14px)}10%{opacity:1;transform:scale(1)}18%{transform:scale(1.04) translateX(-5px)}23%{transform:scale(1) translateX(5px)}32%{transform:none}82%{opacity:1}100%{opacity:0;transform:scale(.96)}}
.dshb-speech{position:absolute;left:5vw;top:14vh;max-width:min(40vw,480px);padding:9px 14px 10px;background:linear-gradient(180deg,rgba(16,10,22,.88),rgba(10,7,16,.8));border-left:3px solid var(--b1);border-radius:0 6px 6px 0;color:#f4f0ff;font-family:"Noto Serif SC","Songti SC",serif;font-size:15px;line-height:1.5;letter-spacing:.03em;opacity:0;transform:translateX(-12px);transition:opacity var(--fade) ease,transform var(--fade) ease;box-shadow:0 8px 30px rgba(0,0,0,.35);pointer-events:none}
.dshb-speech.show{opacity:1;transform:none}
.dshb-speech b{color:var(--b1);font-weight:700}
.dshb-result{position:absolute;left:50%;top:64vh;transform:translate(-50%,8px) skewX(-6deg);padding:7px 20px 8px;background:linear-gradient(90deg,transparent,rgba(10,6,18,.84) 12% 88%,transparent);border-top:1px solid var(--b1);border-bottom:1px solid var(--b1);text-align:center;color:#fff;opacity:0;transition:opacity .22s,transform .22s;pointer-events:none;max-width:min(64vw,720px)}
.dshb-result.show{opacity:1;transform:translate(-50%,0) skewX(-6deg)}
.dshb-result b{font-family:"Noto Serif SC","Songti SC",serif;font-size:17px;letter-spacing:.1em;color:var(--b1)}
.dshb-result.ok b{color:#9cffb8}.dshb-result.bad b{color:#ff7474}
.dshb-result p{margin:3px 0 0;font-size:12px;opacity:.78;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dshb-hud{position:absolute;right:18px;bottom:18px;display:flex;flex-direction:column;align-items:flex-end;gap:8px;pointer-events:auto;z-index:2}
.dshb-pill{display:flex;align-items:center;gap:8px;max-width:min(70vw,340px);padding:7px 12px 7px 10px;border:1px solid color-mix(in srgb,var(--b1) 45%,rgba(255,255,255,.15));border-radius:999px;background:rgba(14,9,22,.78);color:#f4f0ff;font:inherit;font-size:12px;letter-spacing:.03em;cursor:pointer;backdrop-filter:blur(10px);box-shadow:0 6px 22px rgba(0,0,0,.28);transition:border-color .2s,transform .2s}
.dshb-pill:hover{border-color:var(--b1);transform:translateY(-1px)}
.dshb-orb{width:9px;height:9px;flex:none;border-radius:50%;background:var(--b1);box-shadow:0 0 0 0 var(--b1);animation:dshbOrb 2.6s ease-out infinite}
@keyframes dshbOrb{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--b1) 55%,transparent)}70%,100%{box-shadow:0 0 0 8px transparent}}
.dshb-pill span:nth-child(2){font-family:"Noto Serif SC","Songti SC",serif;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dshb-pill small{opacity:.6;flex:none}
.dshb-panel{display:none;flex-direction:column;width:min(90vw,380px);max-height:62vh;overflow:hidden;background:rgba(12,8,20,.94);border:1px solid color-mix(in srgb,var(--b1) 35%,rgba(255,255,255,.12));border-radius:10px;padding:12px 12px 8px;color:#f4f0ff;box-shadow:0 16px 50px rgba(0,0,0,.45);backdrop-filter:blur(14px)}
.dshb-panel.open{display:flex}
.dshb-tabs{display:flex;gap:6px;margin:8px 0 4px;flex:none}
.dshb-tabs button{flex:1;padding:6px 8px;border:1px solid rgba(255,255,255,.16);border-radius:6px;background:rgba(255,255,255,.05);color:#cfc6e6;font:inherit;font-size:12px;cursor:pointer;transition:all .18s}
.dshb-tabs button:hover{border-color:var(--b1)}
.dshb-tabs button.on{border-color:var(--b1);color:#fff;background:color-mix(in srgb,var(--b1) 22%,rgba(0,0,0,.35))}
.dshb-tab-body{flex:1;min-height:0;overflow:auto;padding-right:2px}
.dshb-tab-body[hidden]{display:none}
.dshb-panel h4{margin:0;font-family:"Noto Serif SC","Songti SC",serif;font-size:15px;letter-spacing:.08em;color:var(--b1)}
.dshb-panel .dshb-cap{font-size:11px;opacity:.66;margin:4px 0 10px;line-height:1.5}
.dshb-row{display:flex;gap:8px;align-items:flex-start;padding:7px 0;border-top:1px solid rgba(255,255,255,.07);font-size:12px}
.dshb-row .dshb-rd{width:6px;height:6px;border-radius:50%;background:var(--b1);margin-top:6px;flex:none}
.dshb-row.bad .dshb-rd{background:#ff5d5d}.dshb-row.ult .dshb-rd{background:#fff;box-shadow:0 0 8px var(--b1)}
.dshb-row .dshb-rb{min-width:0;flex:1}
.dshb-row b{font-weight:700;color:#fff;margin-right:6px}
.dshb-row small{opacity:.62;white-space:nowrap}
.dshb-row p{margin:2px 0 0;opacity:.72;font-size:11px;line-height:1.45;word-break:break-word;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.dshb-row em{font-style:normal;font-size:10px;opacity:.55;flex:none;margin-top:3px}
.dshb-tag{display:inline-block;font-size:10px;padding:1px 6px;border-radius:3px;margin-right:5px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12)}
.dshb-tag.third{color:#9cffb8;border-color:rgba(156,255,184,.35)}
.dshb-tag.core{color:#ffd166;border-color:rgba(255,209,102,.35)}
.dshb-acts{display:flex;gap:8px;padding-top:9px;margin-top:4px;border-top:1px solid rgba(255,255,255,.09)}
.dshb-acts button{flex:1;padding:5px 8px;border:1px solid rgba(255,255,255,.16);border-radius:6px;background:rgba(255,255,255,.05);color:#f4f0ff;font:inherit;font-size:11px;cursor:pointer}
.dshb-acts button:hover{border-color:var(--b1)}
.dshb-choose{padding-top:9px;margin-top:6px;border-top:1px solid rgba(255,255,255,.09)}
.dshb-choose .dshb-cap{margin:0 0 7px}
.dshb-modes{display:flex;gap:5px;margin-bottom:8px}
.dshb-modes button{flex:1;padding:5px 4px;border:1px solid rgba(255,255,255,.14);border-radius:5px;background:rgba(255,255,255,.04);color:#cfc6e6;font:inherit;font-size:11px;cursor:pointer;transition:all .18s}
.dshb-modes button.on{border-color:var(--b1);color:#fff;background:color-mix(in srgb,var(--b1) 16%,transparent)}
.dshb-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;transition:opacity .2s}
.dshb-grid.off{opacity:.3;pointer-events:none}
.dshb-grid button{position:relative;padding:6px 2px 5px;border:1px solid rgba(255,255,255,.12);border-radius:5px;background:rgba(255,255,255,.03);color:#e8e2f5;font:inherit;font-size:10px;cursor:pointer;line-height:1.15;transition:all .18s}
.dshb-grid button .bg{display:block;font-family:"Noto Serif SC","Songti SC",serif;font-size:17px;font-weight:900;line-height:1.1}
.dshb-grid button.on{border-color:var(--b1);color:#fff;background:color-mix(in srgb,var(--b1) 20%,transparent);box-shadow:0 0 12px color-mix(in srgb,var(--b1) 30%,transparent) inset}
.dshb-grid button:hover{border-color:var(--b1)}
.dshb-tests{display:flex;flex-wrap:wrap;gap:4px;margin-top:7px}
.dshb-tests button{padding:3px 7px;border:1px solid rgba(255,255,255,.14);border-radius:4px;background:rgba(255,255,255,.04);color:#e8e2f5;font:inherit;font-size:10px;cursor:pointer}
.dshb-tests button:hover{border-color:var(--b1);background:color-mix(in srgb,var(--b1) 14%,transparent)}
.dshb-tests button b{font-family:"Noto Serif SC","Songti SC",serif;font-size:12px;margin-right:3px}
.dshb-set{margin-top:8px;padding-top:8px;border-top:1px solid rgba(255,255,255,.09);display:flex;flex-direction:column;gap:7px}
.dshb-set label{display:flex;align-items:center;gap:8px;font-size:11px;opacity:.85}
.dshb-set label span:first-child{width:76px;flex:none}
.dshb-set input[type=range]{flex:1;accent-color:var(--b1)}
.dshb-set select{flex:1;background:rgba(255,255,255,.06);color:#f4f0ff;border:1px solid rgba(255,255,255,.16);border-radius:4px;padding:3px 5px;font:inherit;font-size:11px}
.dshb-scope{display:flex;gap:5px;width:100%}
.dshb-scope button{flex:1;padding:6px 4px;border:1px solid rgba(255,255,255,.18);border-radius:5px;background:rgba(255,255,255,.05);color:#cfc6e6;font:inherit;font-size:11px;line-height:1.35;cursor:pointer;transition:all .18s}
.dshb-scope button:hover{border-color:var(--b1)}
.dshb-scope button.on{border-color:var(--b1);color:#fff;background:color-mix(in srgb,var(--b1) 22%,rgba(0,0,0,.35));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--b1) 40%,transparent)}
.dshb-scope-wrap>span{display:block;font-size:11px;opacity:.85;margin-bottom:5px}
.dshb-scope button small{opacity:.7;font-size:9px}
.dshb-set b{color:var(--b1);width:44px;text-align:right;flex:none}
.dshb-choose .dshb-note{font-size:10px;opacity:.5;margin:7px 0 0;line-height:1.45}
.dshb-dlg{margin-top:8px;padding-top:8px;border-top:1px solid rgba(255,255,255,.09);display:flex;flex-direction:column;gap:7px}
.dshb-dlg-pick{display:flex;gap:8px;align-items:center;font-size:11px;opacity:.9}
.dshb-dlg-pick>span{width:76px;flex:none}
.dshb-dlg select{flex:1;background:rgba(255,255,255,.06);color:#f4f0ff;border:1px solid rgba(255,255,255,.16);border-radius:4px;padding:3px 5px;font:inherit;font-size:11px;color-scheme:dark}
.dshb-dlg select option{background:#1a1226;color:#f4f0ff}
.dshb-dlg label{display:block;font-size:11px;line-height:1.4}
.dshb-dlg label span{font-weight:700;color:var(--b1)}
.dshb-dlg label small{display:block;opacity:.55;font-size:10px;margin:2px 0 3px}
.dshb-dlg textarea{width:100%;box-sizing:border-box;resize:vertical;min-height:56px;background:rgba(255,255,255,.05);color:#f4f0ff;border:1px solid rgba(255,255,255,.14);border-radius:5px;padding:5px 6px;font:inherit;font-size:11px;line-height:1.5;outline:none}
.dshb-dlg textarea:focus{border-color:var(--b1)}
.dshb-dlg-acts{display:flex;gap:8px}
.dshb-dlg-acts button{flex:1;padding:5px 8px;border:1px solid rgba(255,255,255,.16);border-radius:6px;background:rgba(255,255,255,.05);color:#f4f0ff;font:inherit;font-size:11px;cursor:pointer}
.dshb-dlg-acts button.primary{border-color:var(--b1);background:color-mix(in srgb,var(--b1) 22%,rgba(0,0,0,.35))}
.dshb-dlg-status{font-size:10px;opacity:.55;min-height:14px}
.dshb-empty{font-size:12px;opacity:.55;padding:8px 0 10px}
.dshb-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media (max-width:760px){.dshb-title{right:5vw;left:5vw;top:10vh;max-width:none;text-align:left;transform-origin:0 50%}.dshb-title .dshb-sub{justify-content:flex-start}.dshb-speech{left:4vw;right:4vw;max-width:none;top:auto;bottom:82px}.dshb-result{top:58vh;max-width:90vw}.dshb-pill{max-width:72vw}.dshb-panel{width:92vw}}
@media (prefers-reduced-motion:reduce){.dshb-title.show,.dshb-title.show.ult{animation-duration:.5s}.dshb-shell.ult .dshb-ultra{animation:none;opacity:0}.dshb-orb{animation:none}}
`;
        document.head.appendChild(style);
        this.styleEl = style;
        this.shell = document.createElement('div');
        this.shell.className = 'dshb-shell';
        this.shell.innerHTML = `
          <canvas class="dshb-canvas" aria-hidden="true"></canvas>
          <div class="dshb-ultra" aria-hidden="true"></div>
          <div class="dshb-title" role="status" aria-live="off"></div>
          <div class="dshb-speech" aria-hidden="true"></div>
          <div class="dshb-result" aria-live="off"></div>
          <div class="dshb-sr" aria-live="polite"></div>
          <div class="dshb-hud">
            <button class="dshb-pill" type="button" aria-expanded="false" aria-label="打开呼吸法演示面板"><i class="dshb-orb"></i><span>尚未出招</span><small>0</small></button>
            <div class="dshb-panel" role="dialog" aria-label="呼吸法演示面板">
              <h4>呼吸法演出 · 实录</h4>
              <div class="dshb-tabs" role="tablist" aria-label="面板切换">
                <button type="button" role="tab" data-tab="log" aria-selected="true" class="on">调用记录</button>
                <button type="button" role="tab" data-tab="config" aria-selected="false">配置</button>
              </div>
              <div class="dshb-tab-body" role="tabpanel" data-body="log">
                <div class="dshb-cap">每次工具或技能调用都会触发一段「鬼灭呼吸法」演出：随机落点刀痕 + 角色台词 + 奥义。仅在本页显示，不影响任何功能。</div>
                <div class="dshb-rows"></div>
                <div class="dshb-acts">
                  <button type="button" class="dshb-clear">清空本页记录</button>
                </div>
              </div>
              <div class="dshb-tab-body" role="tabpanel" data-body="config" hidden>
                <div class="dshb-choose">
                  <div class="dshb-cap">出招模式</div>
                  <div class="dshb-modes">
                    <button type="button" data-mode="random">完全随机</button>
                    <button type="button" data-mode="pick">自选多选</button>
                  </div>
                  <div class="dshb-grid"></div>
                  <p class="dshb-note">完全随机：每一招从全部 14 种里随机挑 1~14 种，种数不设上限。自选多选：只从你勾选的呼吸法里随机出一条，每次只播一种、不混播。</p>
                  <div class="dshb-cap" style="margin-top:9px">一键测试 · 播放一次完整演示（出招 → 台词 → 奥义）</div>
                  <div class="dshb-tests"></div>
                </div>
                <div class="dshb-set">
                  <div class="dshb-scope-wrap"><span>生效范围</span><div class="dshb-scope">
                    <button type="button" data-scope="thirdparty">仅第三方插件</button>
                    <button type="button" data-scope="all">所有工具<br><small>含 DSH 核心工具</small></button>
                  </div></div>
                  <label><span>特效停留</span><input type="range" class="dshb-dfx" min="600" max="5000" step="100"><b class="dshb-dfxv"></b></label>
                  <label><span>台词停留</span><input type="range" class="dshb-dsp" min="800" max="8000" step="200"><b class="dshb-dspv"></b></label>
                  <p class="dshb-note">停留时间到后自动淡出；范围切换即时生效。</p>
                </div>
                <div class="dshb-dlg">
                  <div class="dshb-dlg-pick"><span>对白配置</span><select class="dshb-dlg-char" aria-label="选择角色"></select></div>
                  <p class="dshb-note" style="margin:0">每行一条对白。羁绊 / 个性 / 口头禅随机播；喊招式每行写「招式名｜台词」，只在放出该招式时播。保存后立即生效，仅存在本页浏览器。</p>
                  <label><span>羁绊</span><small>与家人、伙伴、重要之人的羁绊</small><textarea rows="3" data-dlg="bond" spellcheck="false"></textarea></label>
                  <label><span>个性</span><small>性格、信念、战斗态度</small><textarea rows="3" data-dlg="persona" spellcheck="false"></textarea></label>
                  <label><span>口头禅</span><small>标志性口头禅 / 名台词</small><textarea rows="3" data-dlg="catch" spellcheck="false"></textarea></label>
                  <label><span>喊招式</span><small>每行「招式名｜台词」，招式名须与游戏内招式一致</small><textarea rows="6" data-dlg="move" spellcheck="false"></textarea></label>
                  <div class="dshb-dlg-acts">
                    <button type="button" class="dshb-dlg-save primary">保存对白</button>
                    <button type="button" class="dshb-dlg-reset">恢复默认</button>
                  </div>
                  <div class="dshb-dlg-status" aria-live="polite"></div>
                </div>
                <div class="dshb-acts">
                  <button type="button" class="dshb-sound"></button>
                </div>
              </div>
            </div>
          </div>`;
        this.root.appendChild(this.shell);
        this.canvas = this.shell.querySelector('.dshb-canvas');
        this.title = this.shell.querySelector('.dshb-title');
        this.speech = this.shell.querySelector('.dshb-speech');
        this.result = this.shell.querySelector('.dshb-result');
        this.sr = this.shell.querySelector('.dshb-sr');
        this.pill = this.shell.querySelector('.dshb-pill');
        this.panel = this.shell.querySelector('.dshb-panel');
        this.rows = this.shell.querySelector('.dshb-rows');
        this.soundBtn = this.shell.querySelector('.dshb-sound');
        this.grid = this.shell.querySelector('.dshb-grid');
        this.tests = this.shell.querySelector('.dshb-tests');
        this.scopeBtns = Array.from(this.shell.querySelectorAll('.dshb-scope button'));
        this.dfx = this.shell.querySelector('.dshb-dfx');
        this.dsp = this.shell.querySelector('.dshb-dsp');
        this.dfxv = this.shell.querySelector('.dshb-dfxv');
        this.dspv = this.shell.querySelector('.dshb-dspv');
        this.modeBtns = Array.from(this.shell.querySelectorAll('.dshb-modes button'));
        this.tabBtns = Array.from(this.shell.querySelectorAll('.dshb-tabs button'));
        this.tabBodies = Array.from(this.shell.querySelectorAll('.dshb-tab-body'));
        this.dlgCharSel = this.shell.querySelector('.dshb-dlg-char');
        this.dlgAreas = Array.from(this.shell.querySelectorAll('.dshb-dlg textarea'));
        this.dlgStatus = this.shell.querySelector('.dshb-dlg-status');
        const gridHtml = BREATH_ORDER.map((k) => {
          const b = BREATHS[k];
          return `<button type="button" data-key="${k}" title="${esc(b.cn)}（${esc(CHARS[b.char].name)}）"><span class="bg" style="color:${b.c1}">${esc(b.kanji)}</span></button>`;
        }).join('');
        this.grid.innerHTML = gridHtml;
        this.tests.innerHTML = BREATH_ORDER.map((k) => {
          const b = BREATHS[k];
          return `<button type="button" data-test="${k}" title="测试 ${esc(b.cn)} · ${esc(CHARS[b.char].name)}"><b style="color:${b.c1}">${esc(b.kanji)}</b></button>`;
        }).join('');
        this.dlgCharSel.innerHTML = BREATH_ORDER.map((k) => {
          const b = BREATHS[k];
          return `<option value="${k}">${esc(b.cn)} · ${esc(CHARS[b.char].name)}</option>`;
        }).join('');
        this.fx = new Fx(this.canvas);
        this.pill.addEventListener('click', () => {
          this.panelOpen = !this.panelOpen;
          this.panel.classList.toggle('open', this.panelOpen);
          this.pill.setAttribute('aria-expanded', String(this.panelOpen));
          if (this.panelOpen) this.renderRows();
        });
        this.soundBtn.addEventListener('click', () => {
          if (!this.sound.enable()) return;
          this.soundOn = !this.soundOn; this.sound.on = this.soundOn;
          try { localStorage.setItem('dshb.sound', this.soundOn ? '1' : '0'); } catch { /* ignore */ }
          this.renderSound();
        });
        this.shell.querySelector('.dshb-clear').addEventListener('click', () => { this.log = []; this.renderRows(); this.renderPill(); });
        this.modeBtns.forEach((btn) => btn.addEventListener('click', () => {
          cfg.mode = btn.dataset.mode; saveCfg(); this.renderChoose();
        }));
        this.grid.addEventListener('click', (e) => {
          const btn = e.target.closest('button[data-key]');
          if (!btn) return;
          const k = btn.dataset.key;
          const i = cfg.picked.indexOf(k);
          if (i >= 0) { if (cfg.picked.length > 1) cfg.picked.splice(i, 1); }
          else cfg.picked.push(k);
          saveCfg(); this.renderChoose();
        });
        this.tests.addEventListener('click', (e) => {
          const btn = e.target.closest('button[data-test]');
          if (btn) this.demoBreath(btn.dataset.test);
        });
        this.scopeBtns.forEach((btn) => btn.addEventListener('click', () => { cfg.scope = btn.dataset.scope; saveCfg(); this.renderScope(); }));
        this.dfx.addEventListener('input', () => { cfg.dwellFx = Number(this.dfx.value); saveCfg(); this.renderDwell(); });
        this.dsp.addEventListener('input', () => { cfg.dwellSpeech = Number(this.dsp.value); saveCfg(); this.renderDwell(); });
        this.tabBtns.forEach((btn) => btn.addEventListener('click', () => this.switchTab(btn.dataset.tab)));
        this.dlgCharSel.addEventListener('change', () => this.renderDlgEditor());
        this.shell.querySelector('.dshb-dlg-save').addEventListener('click', () => this.saveDlgEditor());
        this.shell.querySelector('.dshb-dlg-reset').addEventListener('click', () => this.resetDlgEditor());
        this.renderSound(); this.renderChoose(); this.renderDwell(); this.renderPill(); this.renderRows(); this.renderDlgEditor();
        this.connect();
      }
      switchTab(tab) {
        this.tab = tab === 'config' ? 'config' : 'log';
        this.tabBtns.forEach((btn) => {
          const on = btn.dataset.tab === this.tab;
          btn.classList.toggle('on', on); btn.setAttribute('aria-selected', String(on));
        });
        this.tabBodies.forEach((el) => { el.hidden = el.dataset.body !== this.tab; });
        if (this.tab === 'log') this.renderRows();
      }
      renderDlgEditor() {
        const breath = BREATHS[this.dlgCharSel.value] || BREATHS[BREATH_ORDER[0]];
        const d = dialogueFor(breath.char);
        this.dlgAreas.forEach((ta) => {
          const t = ta.dataset.dlg;
          if (t === 'move') {
            const lines = [];
            for (const [mv, arr] of Object.entries(d.move)) for (const s of arr) lines.push(`${mv}｜${s}`);
            ta.value = lines.join('\n');
          } else ta.value = d[t].join('\n');
        });
        this.dlgStatus.textContent = '';
      }
      saveDlgEditor() {
        const breath = BREATHS[this.dlgCharSel.value] || BREATHS[BREATH_ORDER[0]];
        const over = {};
        this.dlgAreas.forEach((ta) => {
          const t = ta.dataset.dlg;
          if (t === 'move') { const mv = parseMoveText(ta.value); if (Object.keys(mv).length) over.move = mv; }
          else { const arr = ta.value.split(/\r?\n/).map((s) => s.trim()).filter(Boolean); if (arr.length) over[t] = arr; }
        });
        dlgOverrides[breath.char] = over; saveDlgOverrides();
        this.dlgStatus.textContent = `已保存 ${CHARS[breath.char].name} 的对白，下次出招起用。`;
      }
      resetDlgEditor() {
        const breath = BREATHS[this.dlgCharSel.value] || BREATHS[BREATH_ORDER[0]];
        delete dlgOverrides[breath.char]; saveDlgOverrides();
        this.renderDlgEditor();
        this.dlgStatus.textContent = `已恢复 ${CHARS[breath.char].name} 的默认对白。`;
      }
      renderSound() { this.soundBtn.textContent = this.soundOn ? '🔊 音效：开' : '🔈 音效：关'; }
      renderScope() { this.scopeBtns.forEach((btn) => btn.classList.toggle('on', btn.dataset.scope === cfg.scope)); }
      renderDwell() {
        this.renderScope();
        this.dfx.value = String(cfg.dwellFx); this.dfxv.textContent = `${cfg.dwellFx}ms`;
        this.dsp.value = String(cfg.dwellSpeech); this.dspv.textContent = `${cfg.dwellSpeech}ms`;
        this.shell.style.setProperty('--fade', `${Math.min(900, Math.max(200, Math.round(cfg.dwellSpeech * 0.18)))}ms`);
      }
      renderChoose() {
        this.modeBtns.forEach((btn) => btn.classList.toggle('on', btn.dataset.mode === cfg.mode));
        this.grid.classList.toggle('off', cfg.mode !== 'pick');
        Array.from(this.grid.querySelectorAll('button[data-key]')).forEach((btn) => {
          btn.classList.toggle('on', cfg.picked.includes(btn.dataset.key));
        });
      }
      connect() {
        if (this.destroyed || typeof EventSource === 'undefined') return;
        try {
          const es = new EventSource(ROUTE);
          this.es = es;
          es.onopen = () => { this.reconnect = 0; };
          es.onmessage = (e) => { try { this.handle(JSON.parse(e.data)); } catch { /* ignore malformed */ } };
          es.addEventListener('hello', (e) => { try { this.handleHello(JSON.parse(e.data)); } catch { /* ignore */ } });
          es.onerror = () => {
            try { es.close(); } catch { /* ignore */ }
            this.es = null; this.reconnect += 1;
            if (!this.destroyed) this.later(() => this.connect(), Math.min(15000, 1500 * this.reconnect));
          };
        } catch { /* ignore */ }
      }
      handleHello(snap) {
        if (!snap || !Array.isArray(snap.history)) return;
        for (const ev of snap.history) this.pushLog(ev, false);
        this.renderRows(); this.renderPill();
      }
      pushLog(ev) {
        if (ev.kind === 'call') {
          this.log.push({ id: ev.callId, type: 'call', plugin: ev.plugin, label: ev.label, kind: ev.actionKind, tool: ev.tool, skill: ev.skill, friendly: ev.friendly, origin: ev.origin, arg: ev.arg, count: ev.turnCount, phase: ev.phase, t: ev.t || Date.now(), pending: true });
        } else if (ev.kind === 'result') {
          const row = this.log.find((r) => r.id === ev.callId && r.type === 'call');
          if (row) { row.pending = false; row.ok = ev.ok; row.ms = ev.ms; row.detail = ev.detail; }
        } else if (ev.kind === 'ultimate') {
          this.log.push({ id: `ult-${ev.t || Date.now()}`, type: 'ultimate', t: ev.t || Date.now(), count: ev.turnCount });
        }
        if (this.log.length > 40) this.log.splice(0, this.log.length - 40);
      }
      visible(ev) { return !(ev && ev.origin === 'builtin' && cfg.scope !== 'all'); }
      handle(ev) {
        if (!ev || !ev.kind) return;
        if (!this.visible(ev)) return;
        this.pushLog(ev);
        if (ev.kind === 'call') this.onCall(ev);
        else if (ev.kind === 'result') this.onResult(ev);
        else if (ev.kind === 'ultimate') this.onUltimate(ev);
        this.renderPill(); if (this.panelOpen) this.renderRows();
      }
      showTitle(html, className, ms, breath) {
        makeStyle(this.shell, breath);
        this.shell.style.setProperty('--fxdur', `${ms}ms`);
        this.title.className = 'dshb-title';
        this.title.innerHTML = html;
        void this.title.offsetWidth;
        this.title.className = `dshb-title show ${className || ''}`;
        clearTimeout(this.titleTimer);
        this.titleTimer = this.later(() => { this.title.className = 'dshb-title'; }, ms);
      }
      speak(character, text, ms) {
        if (!text) return;
        this.speech.innerHTML = `<b>【${esc(character)}：</b>${esc(text)}】`;
        this.speech.classList.add('show');
        clearTimeout(this.speechTimer);
        this.speechTimer = this.later(() => this.speech.classList.remove('show'), ms || cfg.dwellSpeech);
      }
      showResult(html, cls, ms, breath) {
        if (breath) makeStyle(this.shell, breath);
        this.result.className = `dshb-result ${cls || ''}`;
        this.result.innerHTML = html;
        void this.result.offsetWidth;
        this.result.classList.add('show');
        clearTimeout(this.resultTimer);
        this.resultTimer = this.later(() => this.result.classList.remove('show'), ms || 1900);
      }
      sourceTag(ev) {
        const core = ev.origin === 'builtin';
        return `<span class="dshb-tag ${core ? 'core' : 'third'}">${core ? '核心工具' : '第三方插件'}</span>`;
      }
      actionText(ev) {
        const kind = ev.actionKind === 'skill' ? '技能' : '工具';
        const name = ev.friendly || ev.tool || ev.skill || '';
        const raw = (ev.tool || ev.skill || '');
        return `${kind} · ${name}${raw && raw !== name ? `（${esc(raw)}）` : ''}`;
      }
      playAttack(ev, keys, breath, phase) {
        makeStyle(this.shell, breath);
        this.lastBreath = breath;
        this.liveTurnCalls += 1;
        const move = breath.forms[(Math.max(1, ev.turnCount || 1) - 1) % breath.forms.length];
        keys.forEach((k, idx) => {
          const b = BREATHS[k];
          if (idx === 0) this.fx.slash(b, phase);
          else this.later(() => this.fx.slash(b, Math.max(1, phase - 1)), idx * 130);
        });
        this.sound.call(phase);
        const src = ev.origin === 'builtin' ? 'DSH 核心' : (ev.label || '扩展');
        const combo = keys.length > 1 ? `<span class="dshb-chip">${keys.length} 呼吸法连携</span>` : '';
        this.showTitle(
          `<div class="dshb-kanji" aria-hidden="true">${esc(breath.kanji)}</div>` +
          `<div class="dshb-kicker">${esc(PHASE_LABEL(phase))} · ${esc(src)}</div>` +
          `<div class="dshb-main">${esc(breath.cn)} · ${esc(FORM_LABEL(ev.turnCount))}</div>` +
          `<div class="dshb-move">${esc(move)}</div>` +
          `<div class="dshb-sub">${combo}<span class="dshb-chip">${esc(this.actionText(ev).replace(/<[^>]+>/g, ''))}</span>${ev.arg ? `<span class="dshb-chip">${esc(ev.arg)}</span>` : ''}</div>`,
          `ph${phase}`, cfg.dwellFx, breath
        );
        this.sr.textContent = `${breath.cn} ${FORM_LABEL(ev.turnCount)}，${src} 调用 ${this.actionText(ev).replace(/<[^>]+>/g, '')}`;
        this.speak(CHARS[breath.char].name, pickSpeech(breath, move, true, this.lineRef), cfg.dwellSpeech);
      }
      onCall(ev) {
        const keys = pickBreaths();
        const breath = BREATHS[keys[0]];
        const phase = ev.phase || 1;
        this.playAttack(ev, keys, breath, phase);
        this.active.set(ev.callId, { ev, phase, breath, timer: this.later(() => {
          if (this.active.has(ev.callId)) this.speak(CHARS[breath.char].name, pickSpeech(breath, null, false, this.lineRef), cfg.dwellSpeech);
        }, Math.max(cfg.dwellFx + 1500, 3600 + (hash(ev.callId || '') % 5) * 280)) });
      }
      onResult(ev) {
        const entry = this.active.get(ev.callId);
        if (entry) { clearTimeout(entry.timer); this.timers.delete(entry.timer); this.active.delete(ev.callId); }
        if (!entry) return; // 页面中途加入：历史已记录，跳过误导性的新演出
        const breath = entry.breath; const phase = entry.phase;
        makeStyle(this.shell, breath);
        this.fx.result(breath, phase, Boolean(ev.ok));
        if (ev.ok) this.sound.win(); else this.sound.fail();
        const verdict = ev.ok ? '命中 · 斩获' : '未成 · 受挫';
        const detail = ev.detail ? `<p>${esc(ev.detail)}</p>` : `<p>耗时 ${esc(ev.ms)} ms</p>`;
        this.showResult(`<b>${esc(ev.label || '')} · ${verdict}</b>${detail}`, ev.ok ? 'ok' : 'bad', 1800, breath);
        if (!ev.ok) this.speak(CHARS[breath.char].name, pickSpeech(breath, null, false, this.lineRef), cfg.dwellSpeech);
      }
      playUltimate(breath, count, src) {
        makeStyle(this.shell, breath);
        this.fx.ultimate(breath);
        this.sound.ultimate();
        this.shell.classList.add('ult');
        clearTimeout(this.ultTimer);
        this.ultTimer = this.later(() => this.shell.classList.remove('ult'), 2550);
        this.speak(CHARS[breath.char].name, pickSpeech(breath, breath.ult, true, this.lineRef), Math.max(cfg.dwellSpeech, 2500));
        this.showTitle(
          `<div class="dshb-kanji" aria-hidden="true">${esc(breath.kanji)}</div>` +
          `<div class="dshb-kicker">奥义 · 终之型 · ${esc(src || '')}</div>` +
          `<div class="dshb-main">${esc(breath.cn)} · ${esc(breath.ult)}</div>` +
          `<div class="dshb-sub"><span class="dshb-chip">本战出招 ${esc(count)} 次</span></div>`,
          'ult', Math.max(cfg.dwellFx + 1100, 2700), breath
        );
        this.sr.textContent = `${breath.cn} 奥义，${breath.ult}`;
      }
      onUltimate(ev) {
        if (this.liveTurnCalls <= 0) return;
        const breath = this.lastBreath || BREATHS.water;
        this.playUltimate(breath, ev.turnCount, '收刀');
        this.liveTurnCalls = 0;
      }
      demoBreath(key) {
        const breath = BREATHS[key];
        if (!breath) return;
        const ev = { origin: 'demo', label: '一键测试', actionKind: 'tool', tool: 'demo', arg: '演示', turnCount: 1, phase: 2 };
        this.playAttack(ev, [key], breath, 2);
        this.later(() => this.playUltimate(breath, 3, '演示奥义'), Math.max(cfg.dwellFx, 1400) + 320);
      }
      renderPill() {
        const label = this.shell.querySelector('.dshb-pill span');
        const count = this.shell.querySelector('.dshb-pill small');
        const calls = this.log.filter((r) => r.type === 'call');
        const last = calls[calls.length - 1];
        if (!last) { label.textContent = '尚未出招'; count.textContent = '0'; return; }
        const pending = last.pending ? ' · 蓄力' : '';
        const src = last.origin === 'builtin' ? '核心' : last.origin === 'demo' ? '演示' : '插件';
        label.textContent = `${src}·${last.label || '扩展'} · ${last.friendly || last.tool || last.skill || ''}${pending}`;
        count.textContent = String(calls.length);
      }
      renderRows() {
        const rows = this.log.slice().reverse();
        if (!rows.length) { this.rows.innerHTML = '<div class="dshb-empty">本页还没有出招记录。点上方任一「一键测试」即可预览效果。</div>'; return; }
        const html = rows.map((r) => {
          if (r.type === 'ultimate') {
            return `<div class="dshb-row ult"><i class="dshb-rd"></i><div class="dshb-rb"><b>奥义 · 终之型</b><small>本战 ${esc(r.count)} 招收束</small></div><em>${esc(this.time(r.t))}</em></div>`;
          }
          const status = r.pending ? '蓄力中' : r.ok ? `${r.ms}ms` : '失败';
          const detail = r.pending ? '' : (r.detail || r.arg || '');
          const tag = r.origin === 'demo' ? '<span class="dshb-tag">演示</span>' : this.sourceTag(r);
          return `<div class="dshb-row ${r.pending ? '' : r.ok ? 'ok' : 'bad'}"><i class="dshb-rd"></i><div class="dshb-rb"><b>${tag}${esc(r.label || '扩展')}</b><small>${esc(this.actionText(r).replace(/<[^>]+>/g, ''))}</small><p>${esc(detail)}</p></div><em>${esc(status)} · ${esc(this.time(r.t))}</em></div>`;
        }).join('');
        this.rows.innerHTML = html;
      }
      time(t) { try { return new Date(t).toLocaleTimeString('zh-CN', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }); } catch { return ''; } }
      destroy() {
        this.destroyed = true;
        for (const id of this.timers) clearTimeout(id);
        this.timers.clear();
        for (const v of this.active.values()) clearTimeout(v.timer);
        try { if (this.es) this.es.close(); } catch { /* ignore */ }
        this.fx.destroy();
        try { this.styleEl.remove(); } catch { /* ignore */ }
        try { this.shell.remove(); } catch { /* ignore */ }
      }
    }

    function BreathOverlay() {
      const hostRef = useRef(null);
      useEffect(() => {
        if (!hostRef.current) return undefined;
        const dir = new Director(hostRef.current);
        return () => dir.destroy();
      }, []);
      return h('div', { ref: hostRef, className: 'dshb-react' });
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'dsh-breath-overlay',
          order: 97,
        }, BreathOverlay));
      },
    };
  },
});

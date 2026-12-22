window.__ModuleLoader__.load({
  id: '@local/dsh-breath-show',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const { useEffect, useRef } = React;
  const ROUTE = '/dsh-breath/stream';
    const CFG_ROUTE = '/dshb-config';
    const CN_NUM = ['零', '壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖', '拾', '拾壹', '拾贰'];

    // 14 种呼吸法，每种绑定一位原著角色；style 决定刀痕与粒子形态
    const BREATHS = {
      sun:     { key: 'sun', cn: '日之呼吸', kanji: '日', c1: '#ffb347', c2: '#ff5a1f', c3: '#fff3c4', ult: '拾叁之型·十三之型', forms: ['壹之型·圆舞', '贰之型·碧罗天', '叁之型·烈日红镜', '肆之型·幻日虹', '伍之型·火车', '陆之型·灼骨阳炎', '柒之型·阳华突', '捌之型·飞轮阳炎', '玖之型·斜阳转身', '拾之型·辉辉恩光', '拾壹之型·日晕之龙·头舞', '拾贰之型·炎舞', '拾叁之型·十三之型'], char: 'tanjiro', style: 'ray' },
      flame:   { key: 'flame', cn: '炎之呼吸', kanji: '炎', c1: '#ff7a2f', c2: '#ff2d2d', c3: '#ffe0a3', ult: '玖之型·炼狱', forms: ['壹之型·不知火', '贰之型·升炎天', '叁之型·气炎万象', '肆之型·盛炎之涡卷', '伍之型·炎虎', '玖之型·炼狱'], char: 'kyojuro', style: 'flame' },
      water:   { key: 'water', cn: '水之呼吸', kanji: '水', c1: '#46c8ff', c2: '#1d6dff', c3: '#d8f6ff', ult: '拾壹之型·凪', forms: ['壹之型·水面斩', '贰之型·水车', '贰之型·改·横水车', '叁之型·流流舞', '肆之型·打潮', '伍之型·干天之慈雨', '陆之型·扭转漩涡', '柒之型·水滴波纹刺', '柒之型·变·水滴波纹刺·曲', '捌之型·泷壶', '玖之型·水流飞沫', '拾之型·生生流转', '拾壹之型·凪'], char: 'giyu', style: 'ripple' },
      thunder: { key: 'thunder', cn: '雷之呼吸', kanji: '雷', c1: '#ffe14a', c2: '#ff9d1e', c3: '#fffbe0', ult: '柒之型·火雷神', forms: ['壹之型·霹雳一闪', '壹之型·衍·六连', '壹之型·衍·八连', '壹之型·衍·神速', '贰之型·稻魂', '叁之型·聚蚊成雷', '肆之型·远雷', '伍之型·热界雷', '陆之型·电轰雷轰', '柒之型·火雷神'], char: 'zenitsu', style: 'bolt' },
      wind:    { key: 'wind', cn: '风之呼吸', kanji: '风', c1: '#7dffb0', c2: '#18b26b', c3: '#e7ffef', ult: '玖之型·韦驮天台风', forms: ['壹之型·尘旋风·削', '贰之型·爪爪·科户风', '叁之型·晴岚风树', '肆之型·升上沙尘岚', '伍之型·寒风下山', '陆之型·黑风·烟岚', '柒之型·劲风·天狗风', '捌之型·初烈风斩', '玖之型·韦驮天台风'], char: 'sanemi', style: 'gale' },
      mist:    { key: 'mist', cn: '霞之呼吸', kanji: '霞', c1: '#ece7f6', c2: '#b9aacd', c3: '#ffffff', ult: '柒之型·胧', forms: ['壹之型·垂天远霞', '贰之型·八重霞', '叁之型·霞散飞沫', '肆之型·移流斩', '伍之型·霞云之海', '陆之型·月之霞消', '柒之型·胧', '柒之型·变·胧·蜿蜒'], char: 'muichiro', style: 'haze' },
      insect:  { key: 'insect', cn: '虫之呼吸', kanji: '虫', c1: '#ff9ed6', c2: '#9463e8', c3: '#f8eaff', ult: '蜈蚣之舞·百足蛇腹', forms: ['蝶之舞·戏弄', '蜂牙之舞·真靡', '蜻蛉之舞·复眼六角', '蜈蚣之舞·百足蛇腹'], char: 'shinobu', style: 'butterfly' },
      flower:  { key: 'flower', cn: '花之呼吸', kanji: '花', c1: '#ffb7c8', c2: '#e4647a', c3: '#fff4f2', ult: '终之型·彼岸朱眼', forms: ['贰之型·御影梅', '肆之型·红花衣', '伍之型·无果芍药', '陆之型·涡桃', '终之型·彼岸朱眼'], char: 'kanao', style: 'petal' },
      stone:   { key: 'stone', cn: '岩之呼吸', kanji: '岩', c1: '#e0b062', c2: '#9c8a6e', c3: '#f5ecd9', ult: '伍之型·瓦轮刑部', forms: ['壹之型·蛇纹岩·双极', '贰之型·天面碎', '叁之型·岩躯之肤', '肆之型·流纹岩·速征', '伍之型·瓦轮刑部'], char: 'gyomei', style: 'rock' },
      serpent: { key: 'serpent', cn: '蛇之呼吸', kanji: '蛇', c1: '#c7a2ff', c2: '#3b1d66', c3: '#ecdcff', ult: '伍之型·蜿蜿长蛇', forms: ['壹之型·委蛇斩', '贰之型·狭头之毒牙', '叁之型·盘绕绞', '肆之型·颈蛇双生', '伍之型·蜿蜿长蛇'], char: 'obanai', style: 'snake' },
      beast:   { key: 'beast', cn: '兽之呼吸', kanji: '兽', c1: '#a9c7d9', c2: '#637b8c', c3: '#eef3f6', ult: '捌之技·爆裂猛进', forms: ['壹之牙·穿刺', '贰之牙·切裂', '叁之牙·噬裂', '肆之牙·切细裂', '伍之牙·狂裂', '陆之牙·乱桩咬', '柒之技·空间识觉', '捌之技·爆裂猛进', '玖之牙·伸·蜿蜒裂', '拾之牙·圆转旋牙', '拾壹之牙·突然投掷裂'], char: 'inosuke', style: 'claw' },
      moon:    { key: 'moon', cn: '月之呼吸', kanji: '月', c1: '#cfd8ff', c2: '#5c44a8', c3: '#f4f0ff', ult: '拾陆之型·月虹·碎月', forms: ['壹之型·暗月·宵之宫', '贰之型·珠华弄月', '叁之型·厌忌月·销', '伍之型·月魄灾涡', '陆之型·常夜孤月·无间', '柒之型·厄镜·月映', '捌之型·月龙轮尾', '玖之型·降月·连面', '拾之型·穿面斩·萝月', '拾肆之型·凶变·天满纤月', '拾陆之型·月虹·碎月'], char: 'kokushibo', style: 'crescent' },
      sound:   { key: 'sound', cn: '音之呼吸', kanji: '音', c1: '#ffd76a', c2: '#f2a53a', c3: '#ffffff', ult: '伍之型·鸣弦奏奏', forms: ['壹之型·轰', '肆之型·响斩无间', '伍之型·鸣弦奏奏'], char: 'tengen', style: 'sonic' },
      love:    { key: 'love', cn: '恋之呼吸', kanji: '恋', c1: '#ff9ec4', c2: '#ff3f7f', c3: '#fff0f6', ult: '陆之型·猫足恋风', forms: ['壹之型·初恋的战栗', '贰之型·懊恼回旋之恋', '叁之型·恋猫时雨', '伍之型·摇曳恋情·乱爪', '陆之型·猫足恋风'], char: 'mitsuri', style: 'heart' },
    };

    const BREATH_ORDER = ['sun', 'flame', 'water', 'thunder', 'wind', 'mist', 'insect', 'flower', 'stone', 'serpent', 'beast', 'moon', 'sound', 'love'];

    // 角色语料：名言/口头禅 canon + 信念短语 cry + 招式 verb + 修饰 adj，组合生成每人 100+ 条
    // ponytail: canon/cry 不含角色自称——台词显示时前缀已有【角色：】，再喊自己名字会很蠢
    const CHARS = {
      tanjiro:  { name: '灶门炭治郎', canon: ['全集中·常中！', '我要保护重要的人！', '嗅觉绝不会骗我。', '日轮刀，斩！', '绝不放弃！', '这股气味……是鬼！', '要温柔地活下去。', '成为能被依靠的人。'], cry: ['全集中', '护住家人', '嗅到了', '绝不退缩', '相信嗅觉', '斩断吧', '温柔地活', '拼尽全力'], verb: ['日晕·圆舞', '烈日·炎阳', '灼骨·炎阳', '幻日·虹', '生生流转', '火之神神乐', '打潮', '圆舞'], adj: ['灼热的', '温柔而坚定的', '拼尽全力的', '静谧的'] },
      kyojuro:  { name: '炼狱杏寿郎', canon: ['燃吧！', '弱者不该被虐待！', '贯彻始终！', '这一刀，是我的职责！', '呀嘞呀嘞！', '要活得堂堂正正！', '把热血燃尽！', '强大的人要保护弱小！'], cry: ['燃起来', '呀嘞呀嘞', '贯彻始终', '堂堂正正', '看好了', '热血', '职责所在', '不要小看'], verb: ['不知火', '炎天升腾', '炼狱·炎虎', '盛炎·旋', '一闪', '炎之壹型', '灼热的拳', '奥义'], adj: ['炽烈的', '堂堂正正的', '燃烧的', '锐利的'] },
      giyu:     { name: '富冈义勇', canon: ['……', '我不需要理由。', '被讨厌也无所谓。', '斩鬼，仅此而已。', '别妨碍我。', '……哼。', '我并非柱的料。', '水会映照一切。'], cry: ['……', '不需要理由', '别妨碍我', '无须多言', '斩吧', '哼', '仅此而已', '静'], verb: ['水面斩', '水车', '流流舞', '打潮', '生生流转', '如雨', '涡潮', '水之奥义'], adj: ['寂静的', '冰冷的', '无声的', '沉静的'] },
      zenitsu:  { name: '我妻善逸', canon: ['我死了！我真的要死了！', '只练一招就够了！', '雷会劈下来的！', '要相信我！', '我明明只想平静地生活！', '不要啊——！', '睡梦中也能斩鬼！', '别小看睡着的我！'], cry: ['呜哇', '我死了', '别杀我', '只看一招', '相信我', '救命啊', '睡梦中斩', '害怕也要斩'], verb: ['霹雳一闪', '稻魂', '聚蚊成雷', '裂雷', '神速', '电光', '一闪·六连', '雷鸣'], adj: ['害怕到极致的', '瞬息的', '电光石火的', '睡梦中的'] },
      sanemi:   { name: '不死川实弥', canon: ['别碍事！', '我讨厌鬼！', '来啊，尽管上！', '玄弥……', '斩尽杀绝！', '这点伤算什么！', '滚开！', '绝不让伙伴再牺牲。'], cry: ['别碍事', '来啊', '滚开', '讨厌鬼', '斩了', '别小看我', '尽管上', '绝不原谅'], verb: ['尘旋风·削斩', '爪·爪爪', '晴岚风树', '黑风·烟岚', '风刃', '割裂', '一闪', '奥义'], adj: ['狂暴的', '恶劣的', '毫不留情的', '撕裂的'] },
      muichiro: { name: '时透无一郎', canon: ['……原来如此。', '我忘了。', '忘了，就不重要。', '谁是天才？', '霞散了。', '看破了。', '两分钟就够。', '我能做到。'], cry: ['原来如此', '忘了', '看破了', '无间', '两分钟', '哦', '是吗', '不重要'], verb: ['垂天远霞', '八重霞', '霞幕·胧', '无间·胧月', '胧', '霞斩', '雾隐', '七之型'], adj: ['遗忘的', '轻描淡写的', '朦胧的', '天生的'] },
      shinobu:  { name: '蝴蝶忍', canon: ['我最讨厌鬼了。', '笑一个。', '毒性，会慢慢发作。', '姐姐，我替你报仇。', '请多指教。', '真可惜呢。', '请坐。', '以毒还毒。'], cry: ['笑一个', '真可惜呢', '讨厌鬼', '带毒的', '替姐姐报仇', '请', '呵呵', '慢慢来'], verb: ['蝶之舞·戏弄', '蜂牙之舞', '蜻蜓之舞·复眼', '百足之舞', '毒刃', '蜂针', '蝶舞', '终之型'], adj: ['微笑的', '带毒的', '轻盈的', '礼貌的'] },
      kanao:    { name: '栗花落香奈乎', canon: ['……', '硬币决定了。', '我会努力的。', '姐姐……', '由我自己决定。', '花开了。', '嗯。', '不再犹豫。'], cry: ['……', '硬币', '我来', '嗯', '姐姐', '自己决定', '决定了', '努力'], verb: ['六华·菖蒲', '四华·红椿', '五华·杜若', '彼岸·朱华', '花舞', '绽放', '花刃', '终华'], adj: ['沉默的', '绽放的', '决定了的', '温柔的'] },
      gyomei:   { name: '悲鸣屿行冥', canon: ['南无……', '阿弥陀佛……', '把鬼送往下界。', '泪流不止。', '南无，南无。', '相信孩子们。', '南无加特林菩萨（不是）。', '泪水是心的证明。'], cry: ['南无', '阿弥陀佛', '南无南无', '哭吧', '巨岩', '悲鸣', '送往下界', '相信'], verb: ['蛇纹·岩斩', '砂流·旋', '岩突·裂地', '庐舍·天降', '岩锤', '巨岩', '碎地', '奥义'], adj: ['热泪的', '沉重的', '慈悲的', '岩石般的'] },
      obanai:   { name: '伊黑小芭内', canon: ['你是异世界来的？', '我讨厌说谎的人。', '镝丸，上。', '甘露寺……', '缠绕吧！', '嘶——', '闭嘴。', '绝不说谎。'], cry: ['闭嘴', '镝丸', '讨厌说谎', '缠绕', '……', '异世界', '上', '守护'], verb: ['委蛇·曲斩', '狭头·蛇', '巢绞·缠', '蜿蜒·双蛇', '蛇咬', '缠身', '毒牙', '终之型'], adj: ['阴暗的', '缠绕的', '锐利的', '沉默的'] },
      inosuke:  { name: '嘴平伊之助', canon: ['头套摘不掉！', '来打架啊！', '老子最强！', '哦哦哦！', '猪突猛进！', '把你们全打扁！', '嘎嘎！', '兽之呼吸！'], cry: ['哦哦哦', '来打架', '猪突猛进', '老子最强', '头套', '嘎嘎', '打扁你', '野性爆发'], verb: ['壹之型·獠牙撕碎', '贰之型·猪突猛进', '伍之型·狂爪乱斩', '拾之型·野性爆发', '双刀乱舞', '猛撞', '乱斩', '奥义'], adj: ['野性的', '乱来的', '凶猛的', '头套下的'] },
      kokushibo:{ name: '黑死牟', canon: ['……', '追求最强，有何不可？', '时透……', '月色真美。', '弱者，只会嫉妒。', '斩。', '吾辈的追求，永不停止。', '超越人类。'], cry: ['吾辈', '斩', '弱者', '嫉妒', '时透', '……', '追求最强', '永不停止'], verb: ['月魄灾涡', '常夜孤月·无间', '厄镜·月映', '珠华弄月', '月刃', '弦月', '暗月', '终型'], adj: ['黑暗的', '至高的', '冷峻的', '嫉妒的'] },
      tengen:   { name: '宇髄天元', canon: ['华丽，即是正义！', '要华丽地斩！', '祭典！', '三味线，响！', '我可是忍者！', '轰隆——！', '华丽的，才是最强的！', '三个老婆在等我。'], cry: ['华丽', '祭典', '轰隆', '忍者', '响吧', '看好了', '正义', '最强'], verb: ['音之壹型', '轰音', '共鸣', '爆音斩', '雷鸣·轰', '音波', '华丽的斩击', '终之型'], adj: ['华丽的', '轰鸣的', '祭典的', '夸张的'] },
      mitsuri:  { name: '甘露寺蜜璃', canon: ['喜欢的人，是炎柱大人！', '软软的……', '太可爱了！', '啊，好开心！', '我要变强！', '拼尽全力！', '恋之呼吸！', '为了并肩而战！'], cry: ['太可爱了', '心跳', '喜欢', '软软的', '加油', '拼了', '变强', '并肩作战'], verb: ['恋之壹型', '心跳加速', '软软·爱之刃', '恋慕', '扭曲', '甜心', '爱之刃', '终之型'], adj: ['心跳的', '软软的', '可爱的', '恋慕的'] },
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

    // ponytail: 配置以宿主 profile patch 为准（SSE hello 下发 + POST 回写，config_sync 可跨设备同步）；localStorage 仅作离线兜底
    const CFG_DEFAULTS = { mode: 'random', picked: ['thunder', 'flame', 'water'], scope: 'thirdparty', dwellFx: 1600, dwellSpeech: 2600, uiAlpha: 10, sound: false, fxScale: 1, pillX: null, pillY: null };
    let cfg = { ...CFG_DEFAULTS };
    const clamp = (v, lo, hi, d) => { const n = Number(v); return Number.isFinite(n) && n >= lo && n <= hi ? n : d; };
    const normCfg = (v) => {
      const s = v && typeof v === 'object' ? v : {};
      const picked = Array.isArray(s.picked) && s.picked.length ? s.picked.filter((k) => BREATHS[k]) : CFG_DEFAULTS.picked;
      return {
        mode: s.mode === 'pick' ? 'pick' : 'random',
        picked: picked.slice(0, 14),
        scope: s.scope === 'all' ? 'all' : 'thirdparty',
        dwellFx: clamp(s.dwellFx, 600, 5000, CFG_DEFAULTS.dwellFx),
        dwellSpeech: clamp(s.dwellSpeech, 800, 8000, CFG_DEFAULTS.dwellSpeech),
        uiAlpha: clamp(s.uiAlpha, 0, 70, CFG_DEFAULTS.uiAlpha),
        sound: s.sound === true,
        fxScale: clamp(s.fxScale, 0.4, 2, CFG_DEFAULTS.fxScale),
        pillX: Number.isFinite(s.pillX) ? clamp(s.pillX, 0, 100000, 0) : null,
        pillY: Number.isFinite(s.pillY) ? clamp(s.pillY, 0, 100000, 0) : null,
      };
    };
    const loadCfg = () => {
      try {
        const mode = localStorage.getItem('dshb.mode');
        const picked = JSON.parse(localStorage.getItem('dshb.picked') || 'null');
        const scope = localStorage.getItem('dshb.scope');
        const fx = parseInt(localStorage.getItem('dshb.dwellFx'), 10);
        const sp = parseInt(localStorage.getItem('dshb.dwellSpeech'), 10);
        const ua = parseInt(localStorage.getItem('dshb.uiAlpha'), 10);
        const sc = parseFloat(localStorage.getItem('dshb.fxScale'), 10);
        const px = localStorage.getItem('dshb.pillX');
        const py = localStorage.getItem('dshb.pillY');
        cfg = normCfg({
          mode: mode ?? undefined,
          picked: Array.isArray(picked) ? picked : undefined,
          scope: scope ?? undefined,
          dwellFx: Number.isNaN(fx) ? undefined : fx,
          dwellSpeech: Number.isNaN(sp) ? undefined : sp,
          uiAlpha: Number.isNaN(ua) ? undefined : ua,
          sound: localStorage.getItem('dshb.sound') === '1',
          fxScale: Number.isNaN(sc) ? undefined : sc,
          pillX: px == null ? null : Number(px),
          pillY: py == null ? null : Number(py),
        });
      } catch { /* ignore */ }
    };
    let cfgPostTimer = 0;
    const saveCfg = () => {
      try {
        localStorage.setItem('dshb.mode', cfg.mode);
        localStorage.setItem('dshb.picked', JSON.stringify(cfg.picked));
        localStorage.setItem('dshb.scope', cfg.scope);
        localStorage.setItem('dshb.dwellFx', String(cfg.dwellFx));
        localStorage.setItem('dshb.dwellSpeech', String(cfg.dwellSpeech));
        localStorage.setItem('dshb.uiAlpha', String(cfg.uiAlpha));
        localStorage.setItem('dshb.sound', cfg.sound ? '1' : '0');
        localStorage.setItem('dshb.fxScale', String(cfg.fxScale));
        if (cfg.pillX == null) localStorage.removeItem('dshb.pillX'); else localStorage.setItem('dshb.pillX', String(cfg.pillX));
        if (cfg.pillY == null) localStorage.removeItem('dshb.pillY'); else localStorage.setItem('dshb.pillY', String(cfg.pillY));
      } catch { /* ignore */ }
      // 回写宿主（防抖 400ms），让配置进 profile patch 供 config_sync 同步
      clearTimeout(cfgPostTimer);
      cfgPostTimer = setTimeout(() => {
        try {
          fetch(CFG_ROUTE, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cfg) }).catch(() => {});
        } catch { /* ignore */ }
      }, 400);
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
      // 每系不同音色：f0/f1 扫频、波形、噪声亮度，均随 phase 加力
      call(phase, breath) {
        const v = breath ? breath.key : '';
        const s = SOUND_OF[v] || SOUND_OF._;
        const g = 0.05 + phase * 0.015;
        this.noise(s.dur + phase * 0.04, s.nf0, s.nf1, g, s.q);
        this.tone(s.t0 + phase * s.step, s.t1, s.td, s.gain, s.type);
        if (s.echo) setTimeout(() => this.tone(s.t0 * 0.75, s.t1, s.td * 1.3, s.gain * 0.6, s.type), 90);
      }
      win() { this.tone(880, 1320, 0.18, 0.035, 'sine'); this.noise(0.2, 4200, 900, 0.045, 2); }
      fail() { this.tone(180, 70, 0.28, 0.06, 'sawtooth'); }
      ultimate(breath) {
        const v = breath ? breath.key : '';
        const s = SOUND_OF[v] || SOUND_OF._;
        this.noise(0.72, s.nf0 * 1.1, 70, 0.12, s.q);
        this.tone(Math.max(70, s.t0 * 0.24), 38, 0.78, 0.11, s.type);
        setTimeout(() => this.tone(s.t0 * 1.6, s.t0 * 2.2, 0.3, 0.045, s.type), 240);
      }
    }

    // 14 系音色指纹（独立于画面配色）：nf0→nf1 噪声扫频、t0→t1 振荡扫频、波形
    const SOUND_OF = {
      _:     { dur: 0.34, nf0: 2400, nf1: 220, q: 1.4, t0: 520, t1: 160, step: 90, td: 0.22, gain: 0.035, type: 'triangle' },
      sun:   { dur: 0.30, nf0: 3200, nf1: 400, q: 1.2, t0: 660, t1: 220, step: 110, td: 0.20, gain: 0.04, type: 'sine', echo: true },
      flame: { dur: 0.42, nf0: 1400, nf1: 180, q: 0.8, t0: 300, t1: 90, step: 55, td: 0.28, gain: 0.05, type: 'sawtooth' },
      water: { dur: 0.30, nf0: 2600, nf1: 900, q: 2.2, t0: 720, t1: 480, step: 70, td: 0.24, gain: 0.03, type: 'sine', echo: true },
      thunder:{ dur: 0.22, nf0: 5200, nf1: 300, q: 0.6, t0: 180, t1: 60, step: 40, td: 0.14, gain: 0.065, type: 'square', echo: true },
      wind:  { dur: 0.44, nf0: 900, nf1: 1500, q: 1.0, t0: 420, t1: 620, step: 60, td: 0.30, gain: 0.028, type: 'triangle' },
      mist:  { dur: 0.38, nf0: 1100, nf1: 600, q: 2.6, t0: 480, t1: 360, step: 45, td: 0.28, gain: 0.026, type: 'sine' },
      insect:{ dur: 0.24, nf0: 4200, nf1: 2600, q: 3.2, t0: 1100, t1: 900, step: 120, td: 0.12, gain: 0.04, type: 'square', echo: true },
      flower:{ dur: 0.34, nf0: 3000, nf1: 1200, q: 1.8, t0: 640, t1: 880, step: 80, td: 0.24, gain: 0.03, type: 'sine', echo: true },
      stone: { dur: 0.40, nf0: 700, nf1: 120, q: 0.7, t0: 240, t1: 70, step: 40, td: 0.30, gain: 0.06, type: 'sawtooth' },
      serpent:{ dur: 0.36, nf0: 1800, nf1: 500, q: 2.0, t0: 560, t1: 240, step: 75, td: 0.26, gain: 0.035, type: 'triangle', echo: true },
      beast: { dur: 0.38, nf0: 1000, nf1: 260, q: 0.9, t0: 200, t1: 80, step: 35, td: 0.30, gain: 0.058, type: 'sawtooth' },
      moon:  { dur: 0.40, nf0: 2200, nf1: 1400, q: 2.4, t0: 880, t1: 660, step: 60, td: 0.32, gain: 0.028, type: 'sine', echo: true },
      sound: { dur: 0.30, nf0: 2600, nf1: 1600, q: 1.6, t0: 780, t1: 1180, step: 95, td: 0.22, gain: 0.035, type: 'sine', echo: true },
      love:  { dur: 0.36, nf0: 2000, nf1: 1100, q: 1.8, t0: 620, t1: 930, step: 70, td: 0.28, gain: 0.032, type: 'sine', echo: true },
    };

    // ———— 招式专属演出：每个呼吸法的每一项剑型/之舞各有一条动作编排，与 BREATHS[key].forms 一一对应 ————
    // 角度约定：0=横斩(右向)，正角向上斜斩，±1.57=竖劈；dx/dy 为相对落点的偏移；P 为定向粒子爆发
    const mkFxApi = (fx, b, f, ph) => {
      const at = (o) => ({ x: f.x + (o.dx || 0), y: f.y + (o.dy || 0) });
      return {
        S: (o = {}) => fx.add({ kind: 'slash', style: o.style || b.style || b.key, seed: Math.random() * 1000,
          dur: o.dur || 420 + ph * 70, color: o.color || b.c1, color2: o.color2 || b.c2,
          width: (fx.reduce ? 5 : (o.width || 13)) + ph * 0.6, a: o.a ?? 0, bend: o.bend ?? 0, len: o.len || 1,
          jx: 0, jy: 0, delay: o.delay || 0, ...at(o) }),
        A: (o = {}) => fx.add({ kind: 'arc', color: o.color || b.c1, color2: o.color2 || b.c2,
          r: o.r || 150, a0: o.a0 ?? 0, a1: o.a1 ?? Math.PI * 2, width: fx.reduce ? 4 : (o.width || 11),
          dur: o.dur || 560, delay: o.delay || 0, inward: !!o.inward, ...at(o) }),
        B: (o = {}) => fx.add({ kind: 'beam', color: o.color || b.c1, color2: o.color2 || b.c2,
          a: o.a ?? 0, len: (o.len || 1) * 0.85 * Math.min(fx.w, fx.h), width: fx.reduce ? 4 : (o.width || 14),
          dur: o.dur || 360, delay: o.delay || 0, lightning: !!o.lightning, ...at(o) }),
        R: (o = {}) => fx.add({ kind: 'ring', dur: o.dur || 640 + ph * 90, color: o.color || b.c2,
          r: o.r || 34 + ph * 18, delay: o.delay || 0, ...at(o) }),
        W: (o = {}) => fx.add({ kind: 'wave', style: o.style || b.key, dur: o.dur || 950 + ph * 200,
          color: o.color || b.c1, color2: o.color2 || b.c2, x: f.x, y: f.y, phase: ph, delay: o.delay || 0 }),
        X: (o = {}) => fx.add({ kind: 'burst', dur: o.dur || 560, color: o.color || b.c3, ok: true, delay: o.delay || 0, ...at(o) }),
        V: (o = {}) => fx.add({ kind: 'speed', dur: o.dur || 520, color: o.color || b.c1, seed: Math.random() * 1000, delay: o.delay || 0, ...at(o) }),
        P: (n, o = {}) => fx.spawn(b, Math.round(n * (1 + ph * 0.12)), f.x + (o.dx || 0), f.y + (o.dy || 0), o.power || (1 + ph * 0.22), false, o),
        F: (v) => { fx.flash = Math.max(fx.flash, fx.reduce ? Math.min(v, 0.2) : v); },
        K: (ms) => { if (!fx.reduce) fx.shake = Math.max(fx.shake, ms * (0.75 + ph * 0.1)); },
      };
    };
    const FULL = Math.PI * 2;
    const MOTIONS = {
      sun: [
        // 圆舞：右上→左下弧形纵斩，白热刀身拉出橙红火弧，末端炸火星
        (A, b) => { A.S({ a: -0.92, bend: 0.72, len: 1.35, width: 18, color: '#ffad4a', color2: '#ff5a1f' }); A.A({ r: 190, a0: -0.35, a1: -2.35, width: 11, color: '#ff7a2f', delay: 50 }); A.P(110, { angle: -0.85, spread: 0.85, speed: 7, shape: 'ember', dx: 70, dy: 64 }); A.P(40, { angle: 1.57, spread: 1.4, speed: 1.6, shape: 'spark', gravity: 0.05, dx: 40, dy: 60, scale: 0.7 }); A.F(0.34); A.K(340); },
        // 碧罗天：腰身回旋一整圈，环形火焰外扩，中心上升气流带火星上高空
        (A, b) => { A.A({ r: 178, a0: 0, a1: FULL, width: 16 }); A.A({ r: 122, a0: FULL, a1: 0, width: 10, delay: 80, color: b.c3 }); A.B({ a: 1.2, len: 0.85, width: 16, dy: 20, color: '#ffd36b' }); A.P(100, { angle: 1.57, spread: 1.0, speed: 3.2, shape: 'ember', gravity: -0.06, dy: 40 }); A.P(60, { angle: 0, spread: FULL, speed: 5.5, shape: 'spark', gravity: -0.04 }); A.F(0.28); A.K(340); },
        // 烈日红镜：赤金双环前后错开，像日轮的镜像，环过之处空气热扭曲
        (A, b) => { A.A({ r: 205, a0: -0.5, a1: 2.6, width: 15, color: '#ff6a35', color2: '#ffb347' }); A.A({ r: 168, a0: 2.8, a1: 5.9, width: 12, color: '#ffc24d', color2: '#ff6a2b', delay: 170 }); A.S({ a: 0.32, bend: 0.3, len: 1.2, width: 9, color: '#ffb347', delay: 20 }); A.P(65, { angle: 1.57, spread: FULL, speed: 3.8, shape: 'ember', gravity: -0.03 }); A.P(40, { angle: 0.2, spread: FULL, speed: 2.4, shape: 'dust', scale: 0.7 }); A.F(0.26); },
        // 幻日虹：连续扭转闪避，三四层带青紫虹彩的半透明残影，真身从最后一层穿出
        (A, b) => { [0, 1, 2, 3].forEach((i) => A.S({ a: 0.2 + i * 0.07, bend: 0.28 * (i % 2 ? 1 : -1), len: 0.95, width: 8, dur: 520 + i * 80, delay: i * 130, dx: (i - 1.5) * 46, color: '#8fd8ff', color2: '#b58bff' })); A.S({ a: 0.15, bend: 0.05, len: 1.15, width: 13, dur: 300, delay: 430, color: b.c3, color2: b.c1 }); A.P(45, { angle: 0.3, spread: FULL, speed: 3.2, shape: 'spark', scale: 0.7, life: 720, gravity: 0 }); A.F(0.1); },
        // 火车：空翻拖出完整火环，落地一记下劈把火环砸成放射状火舌
        (A, b) => { A.A({ r: 176, a0: 0, a1: FULL, width: 17, color: '#ff8a3c' }); A.A({ r: 126, a0: FULL, a1: 0, width: 9, delay: 90, color: b.c3 }); A.S({ a: -1.45, bend: 0.05, len: 1.25, width: 22, delay: 170, dy: 10, color: '#ffcf6a' }); [0, 1, 2, 3, 4, 5].forEach((k) => A.S({ a: -1.2 + k * 0.45, bend: 0.2, len: 0.85, width: 9, delay: 280 + k * 28, dx: (k % 2 ? 1 : -1) * 30, dy: 80, color: '#ff7a2f' })); A.X({ dy: 90, delay: 260, color: '#ffe0a3' }); A.P(130, { angle: 0, spread: FULL, speed: 7, shape: 'ember' }); A.F(0.36); A.K(480); },
        // 灼骨阳炎：刀锋沿螺旋由外向内推进，贴地赤红火焰漩涡
        (A, b) => { A.A({ r: 230, a0: 0.2, a1: FULL * 1.4, width: 15, inward: true, dur: 900, color: '#ff6a2f' }); A.A({ r: 180, a0: 2.6, a1: FULL + 2.2, width: 10, inward: true, dur: 760, delay: 110, color: b.c3 }); A.S({ a: 0.35, bend: 0.6, len: 1.05, width: 15, delay: 80, dy: 40 }); A.S({ a: -0.3, bend: -0.4, len: 0.9, width: 11, delay: 280, dy: 50 }); A.P(100, { angle: 0.2, spread: 2.4, speed: 5, shape: 'ember', dy: 50 }); A.P(30, { angle: 1.57, spread: 1.4, speed: 1.2, shape: 'dust', dy: 80, life: 900 }); A.F(0.32); A.K(400); },
        // 阳华突：直线前刺，锥形火焰前端白热、尾部黑烟，命中炸开环状火浪
        (A, b) => { A.B({ a: 0, len: 1.25, width: 20, color: '#ffb347', color2: '#ff3b1f' }); A.S({ a: 0, len: 1.1, width: 11, delay: 30, color: '#fff3c4' }); A.X({ dx: 200, delay: 120, color: '#fff3c4' }); A.A({ r: 90, a0: -0.6, a1: 0.6, width: 10, dx: 200, delay: 150 }); A.A({ r: 90, a0: 2.5, a1: 3.7, width: 10, dx: 200, delay: 150 }); A.P(70, { angle: 0, spread: 0.5, speed: 8, shape: 'ember' }); A.P(35, { angle: 3.14, spread: 0.6, speed: 2.2, shape: 'smoke', dx: 120, life: 900 }); A.F(0.3); },
        // 飞轮阳炎：轻描淡写斜挥，最后一瞬刃尖加速，热浪残影错位遮蔽真刃
        (A, b) => { [0, 1, 2, 3].forEach((i) => A.S({ a: 0.5, bend: 0.35, len: 1.15 - i * 0.04, width: 8 + i, dur: 420, delay: i * 85, dx: (i - 1.5) * 30, dy: (i - 1.5) * -14, color: '#ffb46b' })); A.S({ a: 0.5, len: 1.35, width: 16, dur: 260, delay: 380, color: '#fff3c4' }); A.P(85, { angle: 0.4, spread: 1.2, speed: 4.5, shape: 'ember' }); A.P(25, { angle: 0.3, spread: 2.2, speed: 1.1, shape: 'dust', life: 900 }); A.K(240); },
        // 斜阳转身：倒空翻放横薙，刀光自下而上斜向金红弧，落地脚边火星圈
        (A, b) => { A.S({ a: 0.9, bend: 0.65, len: 1.25, width: 17, color: '#ffcf5a' }); A.A({ r: 190, a0: 0.6, a1: 2.4, width: 9, color: '#ff7a2f', delay: 60 }); A.S({ a: -0.4, bend: 0.2, len: 1.1, width: 11, delay: 150, color: '#ffd27a' }); [0, 1, 2].forEach((i) => A.R({ r: 40 + i * 18, dy: 100, delay: 150 + i * 90, color: '#ffb347' })); A.P(80, { angle: 1.57, spread: 1.8, speed: 2.4, shape: 'spark', dy: 90, gravity: -0.02 }); A.F(0.24); },
        // 辉辉恩光：地面腾起数十道火柱，斩击在火柱间穿行，多段由下向上撩斩
        (A, b) => { [0, 1, 2, 3, 4, 5, 6, 7].forEach((i) => A.B({ a: 1.57, len: 0.55 + (i % 3) * 0.12, width: 12 - (i % 3) * 2, dx: (i - 3.5) * 38, dy: 110, delay: i * 55, dur: 420, color: i % 2 ? '#ffcf6a' : '#ff6a2f' })); [0, 1, 2, 3].forEach((i) => A.S({ a: 1.25 - i * 0.1, bend: 0.3, len: 1.0, width: 10, delay: 180 + i * 90, dx: (i - 1.5) * 40, dy: -10 })); A.P(110, { angle: 1.57, spread: 1.3, speed: 4, shape: 'ember', gravity: -0.04 }); A.K(500); A.F(0.3); },
        // 日晕之龙·头舞：连斩残光拼成火焰巨龙，龙首最后一斩处咬合，留烧灼龙鳞纹
        (A, b) => { [0, 1, 2, 3, 4, 5, 6, 7, 8].forEach((i) => A.S({ a: (i % 2 ? 1 : -1) * 0.75, bend: (i % 2 ? -1 : 1) * 0.55, len: 1.0, width: 15 - i * 0.7, delay: i * 95, dx: -120 + i * 30, dy: Math.sin(i * 0.9) * 34 })); A.S({ a: -0.55, bend: 0.5, len: 1.15, width: 20, delay: 855, dx: 130, color: '#fff3c4' }); A.X({ dx: 130, delay: 900, color: '#ffcf5a' }); A.P(150, { angle: 0.2, spread: 1.6, speed: 7, shape: 'ember', gravity: -0.02 }); A.F(0.38); A.K(520); },
        // 炎舞：第一斩留下竖直火墙，第二斩横切拦腰截断，向两侧崩散
        (A, b) => { A.S({ a: 1.57, bend: 0.05, len: 1.15, width: 22, color: '#ff6a2f', dy: -20 }); A.B({ a: 1.57, len: 0.95, width: 28, dy: 40, delay: 20, dur: 520, color: '#ff7a2f', color2: '#ff3b1f' }); A.S({ a: 0, bend: 0.08, len: 1.45, width: 24, delay: 160 }); A.P(80, { angle: 0, spread: 1.3, speed: 7, shape: 'ember', dy: 20 }); A.P(80, { angle: 3.14, spread: 1.3, speed: 7, shape: 'ember', dy: 20 }); A.F(0.34); A.K(400); },
        // 十三之型：壹至拾贰无间断连用，十二道刀光叠成环形光带，一圈接一圈越转越亮
        (A, b) => { [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].forEach((i) => A.S({ a: i * Math.PI / 6 + 0.1, bend: 0.25 * (i % 2 ? 1 : -1), len: 1.15, width: 9 + (i % 3), delay: i * 42, color: i % 2 ? b.c1 : b.c2 })); A.A({ r: 200, a0: 0, a1: FULL, width: 14, delay: 320, color: b.c3 }); A.A({ r: 140, a0: FULL, a1: 0, width: 10, delay: 420 }); A.A({ r: 80, a0: 0, a1: FULL * 1.5, width: 8, delay: 560, color: '#fff3c4' }); A.W({ dur: 1600 }); A.P(200, { angle: 0.3, spread: FULL, speed: 7, shape: 'ember' }); A.P(70, { angle: 1.57, spread: 2.8, speed: 2.2, shape: 'spark', gravity: -0.05 }); A.F(0.55); A.K(800); },
      ],
      flame: [
        // 不知火：压低身体极速直线横斩，身后拖赤色火线，斩击瞬间爆成一面火幕
        (A, b) => { A.B({ a: Math.PI, len: 0.85, width: 12, dx: -20, dy: 20, color: '#ff6a2f', color2: '#ffb347' }); A.S({ a: 0.03, len: 1.45, width: 22, delay: 60, color: '#ff7a2f' }); A.B({ a: 0, len: 0.95, width: 26, dx: 40, delay: 100, dur: 420, color: b.c3, color2: '#ffb347' }); A.P(120, { angle: 0, spread: 1.0, speed: 8, shape: 'ember' }); A.P(30, { angle: 3.14, spread: 0.6, speed: 2, shape: 'smoke', life: 800, dx: -30 }); A.F(0.34); A.K(400); },
        // 升炎天：自下段撩起弧形上斩，地面喷出火舌像火山喷发，把目标挑起
        (A, b) => { A.S({ a: 1.15, bend: 0.45, len: 1.25, width: 22, dy: 30, color: '#ff9a3c' }); A.B({ a: 1.57, len: 0.85, width: 22, dx: 0, dy: 100, delay: 60, dur: 520, color: '#ffcf6a', color2: '#ff3b1f' }); A.P(110, { angle: 1.57, spread: 1.2, speed: 4.5, shape: 'ember', gravity: -0.07, dy: 60 }); A.P(25, { angle: 3.14, spread: 0.8, speed: 1.2, shape: 'smoke', life: 900 }); A.F(0.32); A.K(300); },
        // 气炎万象：自上段压下弧形纵斩，整面火墙压下，落地火焰向两侧铺开成扇形
        (A, b) => { A.S({ a: -1.2, bend: -0.35, len: 1.35, width: 23, dy: -20, color: '#ff8a3c' }); A.B({ a: -1.57, len: 0.8, width: 26, dy: -100, delay: 50, dur: 460, color: '#ff6a2f', color2: '#ffcf6a' }); A.P(110, { angle: -1.57, spread: 1.3, speed: 5.5, shape: 'ember', gravity: 0.04 }); A.P(70, { angle: 0.15, spread: 0.9, speed: 6.5, shape: 'ember', dy: 80, life: 700 }); A.P(70, { angle: 2.99, spread: 0.9, speed: 6.5, shape: 'ember', dy: 80, life: 700 }); A.X({ dy: 100, delay: 220, color: b.c3 }); A.F(0.34); A.K(420); },
        // 盛炎之涡卷：腰带动画圆连续斩，绕身一周以上，旋转火环点燃弹开来袭物
        (A, b) => { A.A({ r: 175, a0: 0, a1: FULL * 2.2, width: 16, color: '#ff7a2f' }); A.A({ r: 135, a0: FULL, a1: FULL * 2.4, width: 10, delay: 100, color: '#ffd27a' }); [0, 1, 2, 3].forEach((i) => A.S({ a: i * 1.5 + 0.2, bend: 0.35, len: 1.0, width: 11, delay: 60 + i * 120 })); A.S({ a: 0.1, bend: 0.35, len: 1.1, width: 8, delay: 330, color: b.c3 }); A.P(130, { angle: 0.4, spread: FULL, speed: 6, shape: 'ember' }); A.K(360); },
        // 炎虎：火焰聚成咆哮猛虎包裹施术者，虎口张开扑击，冲过地面留爪状焦痕
        (A, b) => { A.S({ a: 0.35, bend: 0.45, len: 1.15, width: 18, dx: -40, dy: -10 }); A.S({ a: -0.3, bend: -0.45, len: 1.2, width: 16, dx: 20, dy: -30, delay: 90 }); A.S({ a: 0.08, bend: 0.3, len: 1.5, width: 20, dx: 40, delay: 180, color: '#ffcf6a' }); A.A({ r: 220, a0: -0.55, a1: 0.55, width: 12, dx: 40, delay: 120, color: '#ff7a2f' }); [0, 1, 2].forEach((i) => A.S({ a: 0.2 + i * 0.25, bend: 0.1, len: 1.0, width: 10, dx: 110, dy: 70, delay: 260 + i * 40, color: '#ffd27a' })); A.P(160, { angle: 0.15, spread: 1.1, speed: 8, shape: 'ember' }); A.K(500); A.F(0.3); },
        // 炼狱：全身重量压进一记斩击，生成吞没全场的火焰龙卷，白热中心赤红外缘，烟柱直上
        (A, b) => { A.A({ r: 240, a0: 0, a1: FULL * 1.8, width: 20, inward: true, dur: 1100, color: '#ff5a2a', color2: '#ffb347' }); A.A({ r: 190, a0: FULL, a1: FULL * 2.1, width: 14, dur: 1000, color: '#ffd27a' }); A.A({ r: 120, a0: 0.4, a1: FULL * 1.6, width: 10, delay: 120, dur: 900, inward: true, color: '#fff3c4' }); A.S({ a: 0.9, bend: 0.5, len: 1.4, width: 28, dx: -60, dy: 20 }); A.B({ a: 1.57, len: 1.05, width: 26, dy: 20, delay: 260, dur: 700, color: '#ff7a2f', color2: '#ffe0a3' }); A.P(200, { angle: 0.3, spread: FULL, speed: 6, shape: 'ember' }); A.P(50, { angle: 1.57, spread: 0.9, speed: 2.2, shape: 'smoke', life: 1200, dy: 20 }); A.P(60, { angle: 0.2, spread: FULL, speed: 5, shape: 'spark' }); A.F(0.55); A.K(760); },
      ],
      water: [
        // 水面斩：平直水蓝刃线贴着目标推出，末端溅成扇形水雾
        (A, b) => { A.S({ a: 0, bend: 0.02, len: 1.35, width: 16, color: '#7fe0ff', color2: '#2a8fff' }); A.B({ a: 0, len: 1.0, width: 16, dy: 6, color: '#d8f6ff', color2: '#46c8ff' }); A.P(70, { angle: 0, spread: 0.95, speed: 4.5, shape: 'drop', dx: 120, dy: 6, life: 620 }); A.P(25, { angle: 0, spread: 0.9, speed: 1.6, shape: 'mist', dx: 110, life: 800 }); A.F(0.12); },
        // 水车：前空翻一周，刀在竖直面画完整圆，环内水花沿圆周飞旋
        (A, b) => { A.A({ r: 170, a0: 0, a1: FULL, width: 16 }); A.A({ r: 120, a0: FULL, a1: 0, width: 9, delay: 80, color: b.c3 }); A.S({ a: 0.8, bend: 0.8, len: 1.0, width: 11, delay: 60, style: 'ripple' }); A.P(95, { angle: 0, spread: FULL, speed: 5.5, shape: 'drop', gravity: 0.04 }); A.K(280); },
        // 横水车：跃起后改为横向旋转，水平水轮盘向外扫开，水珠沿切线甩出
        (A, b) => { A.A({ r: 190, a0: 0.2, a1: FULL, width: 15, color: '#9be7ff' }); A.A({ r: 140, a0: FULL, a1: FULL * 2, width: 9, delay: 80, color: b.c2 }); A.A({ r: 90, a0: 0, a1: FULL, width: 7, delay: 160, color: b.c3 }); A.P(110, { angle: 0.6, spread: 1.6, speed: 6.5, shape: 'drop' }); A.P(60, { angle: 2.6, spread: 1.6, speed: 6.5, shape: 'drop' }); A.K(260); },
        // 流流舞：边转身流动边连续挥斩，刀路连成蜿蜒水流带，每一步落地荡开一圈水纹
        (A, b) => { [0, 1, 2, 3, 4, 5].forEach((i) => A.S({ a: [0.7, 0.15, -0.35, 0.55, -0.15, 0.3][i], bend: [0.6, 0.3, -0.5, -0.4, 0.45, 0.55][i], len: 0.95, width: 10 - i * 0.5, delay: i * 90, dx: (i - 2.5) * 42, dy: Math.sin(i) * 26 })); [0, 1, 2, 3].forEach((i) => A.R({ r: 14, dx: (i - 1.5) * 60, dy: 80, delay: i * 110, color: b.c3, dur: 600 })); A.W({ dur: 1100 }); A.P(70, { angle: 0.3, spread: FULL, speed: 4, shape: 'drop' }); },
        // 打潮：一波接一波连续横斩，节奏从缓到密，多层水墙依次叠压推进
        (A, b) => { const D = [0, 150, 270, 360, 420, 460]; [0, 1, 2, 3, 4, 5].forEach((i) => { A.S({ a: 0.04 - i * 0.015, bend: 0.12, len: 1.05 + i * 0.06, width: 14 - i, delay: D[i], dx: i * 16, color: i % 2 ? b.c1 : '#7fe0ff' }); A.A({ r: 170 + i * 10, a0: -0.3, a1: 0.45, width: 9, delay: D[i] + 40, dx: i * 18 }); }); A.P(120, { angle: 0.05, spread: 0.5, speed: 6.2, shape: 'drop' }); A.P(35, { angle: 0.05, spread: 0.4, speed: 2.2, shape: 'mist', life: 900 }); A.K(420); },
        // 干天之慈雨：改换握法极轻一记横斩，不加亮光，只落一层细雨，一枚水珠沿刃口滑落
        (A, b) => { A.S({ a: 0.03, bend: 0.02, len: 1.25, width: 6, dur: 900, color: b.c3, color2: '#bfeaff' }); A.P(80, { angle: 1.57, spread: 1.3, speed: 0.32, shape: 'drop', gravity: 0.035, scale: 0.8, life: 1400 }); A.P(3, { angle: 0.1, spread: 0.2, speed: 0.5, shape: 'drop', scale: 1.7, dx: 60, dy: 10, life: 1200, gravity: 0 }); A.F(0.04); },
        // 扭转漩涡：上下半身反向拧转，腰为轴生成漏斗状水旋，旋缘高速成刃
        (A, b) => { A.A({ r: 175, a0: 0, a1: FULL * 1.7, width: 14, dur: 700 }); A.A({ r: 125, a0: FULL, a1: FULL * 2.4, width: 10, delay: 90, dur: 650, color: b.c2 }); A.A({ r: 75, a0: 0, a1: FULL * 2, width: 8, delay: 180, dur: 600, color: b.c3 }); A.S({ a: 0.35, bend: 0.7, len: 0.95, width: 11, delay: 60 }); A.P(120, { angle: 0.6, spread: FULL, speed: 5.5, shape: 'drop' }); A.P(30, { angle: 1.57, spread: 1.0, speed: 1.8, shape: 'mist', life: 800 }); A.K(360); },
        // 水滴波纹刺：刀尖一点直刺，刺出瞬间正前方炸开同心圆水波纹
        (A, b) => { A.B({ a: 0, len: 1.25, width: 13, color: '#d8f6ff', color2: '#46c8ff' }); A.S({ a: 0, bend: 0, len: 1.05, width: 9, delay: 30 }); A.R({ r: 14, dx: 150, delay: 80, color: b.c3, dur: 740 }); A.R({ r: 26, dx: 150, delay: 170, dur: 780 }); A.R({ r: 40, dx: 150, delay: 260, dur: 820, color: b.c1 }); A.R({ r: 58, dx: 150, delay: 360, dur: 860, color: b.c2 }); A.P(60, { angle: 0, spread: 0.3, speed: 8, shape: 'drop', dx: 20 }); A.P(20, { angle: 1.57, spread: 1.4, speed: 1.5, shape: 'mist', dx: 110, life: 800 }); A.F(0.18); },
        // 水滴波纹刺·曲：斜向弧线突刺，弯月形细水线贴目标表面滑入，轻得几乎无声
        (A, b) => { A.S({ a: -0.35, bend: -0.95, len: 1.1, width: 7, dur: 380, color: '#bfeaff', color2: '#46c8ff' }); A.A({ r: 130, a0: -0.5, a1: 0.25, width: 5, delay: 120, dur: 700, color: b.c3 }); A.P(35, { angle: 0.2, spread: FULL, speed: 2.6, shape: 'drop', scale: 0.8 }); A.F(0.05); },
        // 泷壶：头顶倾泻瀑布状水柱直砸地面，落地炸开环状水花与白雾
        (A, b) => { A.S({ a: -1.53, bend: 0.05, len: 1.2, width: 22, dy: -50 }); A.B({ a: -1.57, len: 0.75, width: 26, dy: -150, color: '#9be7ff', color2: '#2a8fff', dur: 480 }); [0, 1, 2, 3, 4].forEach((i) => A.B({ a: -1.57, len: 0.5, width: 8, delay: 80 + i * 70, dx: (i - 2) * 50, dy: -90, color: b.c2, dur: 380 })); A.R({ r: 30, dy: 110, delay: 180, dur: 760, color: b.c3 }); A.R({ r: 50, dy: 110, delay: 280, dur: 820 }); A.P(120, { angle: 1.57, spread: 1.35, speed: 5.2, shape: 'drop', dy: 80, gravity: 0.06 }); A.P(45, { angle: 1.57, spread: 1.4, speed: 1.7, shape: 'mist', dy: 100, life: 950 }); A.K(560); A.F(0.28); },
        // 水流飞沫：贴地滑行低姿态步法，脚下一路炸开细碎水花，所过只留一串飞沫
        (A, b) => { [0, 1, 2, 3, 4, 5, 6].forEach((i) => A.S({ a: -0.03, bend: 0.03, len: 0.75, width: 8 - i * 0.5, dur: 260, delay: i * 55, dx: (i - 3) * 36, dy: 42 })); A.V({ dur: 700, dy: 40 }); A.P(80, { angle: 0.1, spread: 1.6, speed: 2.8, shape: 'drop', dy: 56, scale: 0.75, life: 520, gravity: 0.05 }); A.P(25, { angle: 0.2, spread: 1.8, speed: 1.2, shape: 'mist', dy: 56, life: 700 }); A.K(260); },
        // 生生流转：旋斩借势层层加粗成水龙，末段从上方砸下，水柱贯穿地面后向四周爆开
        (A, b) => { [0, 1, 2, 3, 4].forEach((i) => A.A({ r: 120 + i * 24, a0: i * 1.2, a1: i * 1.2 + 3.6, width: 9 + i, dur: 520, delay: i * 95, color: i % 2 ? b.c1 : b.c2 })); [0, 1, 2, 3, 4].forEach((i) => A.S({ a: 0.25 + i * 0.62, bend: 0.35, len: 0.95 + i * 0.05, width: 9 + i * 0.6, delay: i * 100 })); A.S({ a: -1.5, bend: 0.05, len: 1.25, width: 22, delay: 560, dy: -40, color: b.c3 }); A.B({ a: -1.57, len: 0.8, width: 20, dy: -40, delay: 620, color: '#bfeaff', color2: '#1d6dff', dur: 420 }); A.X({ dy: 120, delay: 640, color: b.c3 }); A.R({ r: 40, dy: 120, delay: 640, dur: 760 }); A.P(140, { angle: 0.3, spread: FULL, speed: 6, shape: 'drop', gravity: 0.05 }); A.P(40, { angle: 0.2, spread: FULL, speed: 1.8, shape: 'mist', dy: 60, life: 1000 }); A.K(620); A.F(0.3); },
        // 凪：纹丝不动，静止水珠与无风水面，来袭攻击触及前被看不见的细线切开
        (A, b) => { A.S({ a: 0.02, bend: 0.02, len: 1.2, width: 6, dur: 1200, color: '#e8fbff', color2: '#7fe0ff' }); A.S({ a: -0.48, bend: 0.03, len: 0.62, width: 4, dur: 900, delay: 520, color: '#ffffff' }); A.R({ r: 20, dur: 1700, color: b.c3 }); A.R({ r: 10, dur: 2100, delay: 260, color: b.c1 }); A.P(45, { angle: 0.2, spread: FULL, speed: 0.18, shape: 'drop', gravity: 0, scale: 1.35, life: 1900 }); A.P(6, { angle: 0.1, spread: 0.3, speed: 0.2, shape: 'drop', gravity: 0, scale: 2.1, life: 1700 }); A.F(0.05); },
      ],
      thunder: [
        // 霹雳一闪：拔刀突进与一记横斩瞬间完成，一道折线电弧横穿画面，入鞘瞬间雷声炸响
        (A, b) => { A.S({ a: 0, bend: 0, len: 1.5, width: 18, dur: 180, color: '#ffe14a', color2: '#ff9d1e' }); A.B({ a: 0, len: 1.35, width: 7, dur: 160, lightning: true }); A.S({ a: 0.08, bend: 0.04, len: 0.9, width: 8, dur: 180, delay: 260 }); A.P(70, { angle: 0, spread: 0.3, speed: 9, shape: 'spark' }); A.F(0.5); A.K(480); },
        // 六连：同一动作连续六次，六道黄色电弧在同一帧交错叠加，收刀后同时炸开
        (A, b) => { [0, 1, 2, 3, 4, 5].forEach((i) => A.S({ a: -0.14 + i * 0.056, bend: 0.02, len: 1.35, width: 12 - i, dur: 140, delay: i * 32, dx: Math.sin(i * 1.3) * 16, dy: Math.cos(i * 1.7) * 12 })); A.X({ dx: 40, delay: 290, color: '#fffbe0' }); A.X({ dx: -50, delay: 320, color: '#ffe14a' }); A.P(120, { angle: 0.1, spread: FULL, speed: 8.5, shape: 'spark' }); A.F(0.5); A.K(520); },
        // 八连：八道黄色电弧同帧交叠、落点略偏，收刀后同时炸开
        (A, b) => { [0, 1, 2, 3, 4, 5, 6, 7].forEach((i) => A.S({ a: -0.28 + i * 0.08, bend: 0.015, len: 1.25, width: 11 - i * 0.5, dur: 130, delay: i * 27, dx: (i % 2 ? 1 : -1) * (18 + i), dy: (i - 3.5) * 6 })); A.X({ dx: 30, delay: 280 }); A.X({ dx: -40, delay: 300, color: '#ffe14a' }); A.P(140, { angle: 0.2, spread: FULL, speed: 9, shape: 'spark' }); A.F(0.55); A.K(560); },
        // 神速：加速压缩到极限，几乎不可见，只留青白直线与音爆环，起步地面踩出裂坑
        (A, b) => { A.S({ a: 0, bend: 0, len: 1.75, width: 7, dur: 120, color: '#e6faff', color2: '#8fe6ff' }); A.A({ r: 190, a0: -0.22, a1: 0.22, width: 7, dur: 220, color: '#c9f5ff' }); A.R({ r: 18, dx: -90, dur: 560, color: '#d9f7ff' }); A.R({ r: 42, dx: -130, dur: 640, delay: 70, color: '#8fe6ff' }); A.S({ a: -0.6, bend: 0.1, len: 0.45, width: 5, dx: -120, dy: 80, delay: 40, color: '#9fb6c4' }); A.S({ a: -2.4, bend: -0.1, len: 0.4, width: 5, dx: -120, dy: 80, delay: 40, color: '#9fb6c4' }); A.P(35, { angle: 1.57, spread: 2.6, speed: 2, shape: 'debris', dx: -120, dy: 80, gravity: 0.15 }); A.F(0.55); A.K(300); },
        // 稻魂：一口气连挥五刀，五道弧形电光叠成扇面，边缘带分枝状小电弧
        (A, b) => { [0, 1, 2, 3, 4].forEach((i) => { const ang = -0.66 + i * 0.33; A.S({ a: ang, bend: 0.1, len: 1.05, width: 13 - i, dur: 240, delay: i * 28, color: '#ffe14a', color2: '#ffb347' }); A.P(14, { angle: ang, spread: 0.3, speed: 5.5, shape: 'spark', scale: 0.65, life: 420, dx: Math.cos(ang) * 70, dy: -Math.sin(ang) * 70 }); }); A.X({ dx: 50, delay: 180, color: '#fff3b0' }); A.F(0.34); },
        // 聚蚊成雷：绕对手高速回旋，一圈圈黄色残影围住中央，边缘不断放出细碎电弧
        (A, b) => { [0, 1, 2, 3].forEach((i) => A.A({ r: 135 + i * 8, a0: i * 1.25, a1: i * 1.25 + 2.4, width: 7, delay: i * 90, dur: 620, color: i % 2 ? '#ffe14a' : '#fffbe0' })); [0, 1, 2, 3, 4, 5, 6, 7].forEach((i) => A.S({ a: i * Math.PI / 4 + 0.15, bend: 0.1, len: 0.8, width: 7, delay: i * 65, dur: 220, dx: Math.cos(i * 0.8) * 26, dy: Math.sin(i * 1.3) * 22 })); A.P(95, { angle: 0.4, spread: FULL, speed: 5.2, shape: 'spark', scale: 0.6 }); A.K(380); },
        // 远雷：高速突进后一刀，斩击不止一道，数条远程雷柱命中点冒白烟留焦痕
        (A, b) => { A.S({ a: 0.06, bend: 0.02, len: 1.45, width: 14 }); [0, 1, 2, 3].forEach((i) => A.B({ a: -0.06 + i * 0.045, len: 0.95 + (i % 2) * 0.12, width: 7, lightning: true, delay: 70 + i * 60, dy: (i - 1.5) * 14, color: '#ffe14a', color2: '#ffb347' })); A.P(40, { angle: 0.1, spread: 0.3, speed: 1.4, shape: 'smoke', dx: 170, life: 900 }); A.P(45, { angle: -1.57, spread: 1.6, speed: 2.4, shape: 'spark', dx: 150, dy: 10, gravity: 0.1 }); A.F(0.28); A.K(360); },
        // 热界雷：由下向上撩斩，地面电弧向上灼烧，被击处斩开并冒焦烟
        (A, b) => { A.S({ a: 1.1, bend: 0.4, len: 1.2, width: 18, dy: 40 }); A.B({ a: 1.45, len: 0.95, width: 10, lightning: true, dy: 80, delay: 60, color: '#ffe14a', color2: '#ff7a2f' }); A.S({ a: 0.45, bend: 0.1, len: 1.2, width: 6, dy: 90, delay: 80, color: '#ff7a2f' }); [0, 1, 2].forEach((i) => A.A({ r: 90 + i * 30, a0: -0.4 + i * 0.2, a1: 0.4 + i * 0.2, width: 6, dy: 90, delay: 60 + i * 80, color: '#ffb347' })); A.P(70, { angle: 0.2, spread: 1.5, speed: 3, shape: 'spark', dy: 40 }); A.P(40, { angle: 1.57, spread: 1.2, speed: 2, shape: 'smoke', life: 900 }); A.F(0.34); A.K(320); },
        // 电轰雷轰：一记横扫，数十道雷柱呈扇形铺开覆盖整条通道，雷柱间细弧相连
        (A, b) => { A.S({ a: 0, bend: 0.02, len: 1.5, width: 18 }); [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].forEach((i) => A.B({ a: -0.5 + i * 0.11, len: 0.85 + (i % 3) * 0.12, width: 6, lightning: true, delay: i * 35, dur: 260, color: i % 2 ? '#ffe14a' : '#fffbe0' })); [0, 1, 2, 3].forEach((i) => A.S({ a: -0.35 + i * 0.25, bend: 0.06, len: 1.2, width: 4, delay: 180 + i * 70, color: '#fffbe0' })); A.P(160, { angle: 0.2, spread: FULL, speed: 8, shape: 'spark' }); A.F(0.42); A.K(560); },
        // 火雷神：低姿态突进后一记低横斩，蓝黄渐变雷龙贴地窜出，龙鳞处不断爆出电火花
        (A, b) => { A.S({ a: 0.02, bend: 0.25, len: 1.45, width: 22, dy: 40, color: '#ffd84a', color2: '#4fc3ff' }); [0, 1, 2, 3, 4, 5].forEach((i) => A.S({ a: (i % 2 ? 1 : -1) * 0.36, bend: (i % 2 ? -1 : 1) * 0.5, len: 0.85, width: 12 - i * 0.8, delay: 60 + i * 70, dx: -100 + i * 42, dy: 60 + Math.sin(i) * 18, color: i % 2 ? '#ffd84a' : '#4fc3ff', color2: i % 2 ? '#4fc3ff' : '#ffd84a' })); A.X({ dx: 150, dy: 58, delay: 520, color: '#e8f6ff' }); A.P(140, { angle: 0.25, spread: 1.2, speed: 7, shape: 'spark', dy: 50 }); A.A({ r: 140, a0: -0.3, a1: 1.0, width: 8, dy: 40, delay: 400, color: '#4fc3ff' }); A.F(0.5); A.K(560); },
      ],
      wind: [
        // 尘旋风·削：突进时身体旋转，横向连续斩击像横放的钻头，聚成锥形龙卷并留下螺旋削痕
        (A, b) => { [0, 1, 2, 3].forEach((i) => A.A({ r: 170 - i * 34, a0: i * 1.4, a1: i * 1.4 + 2.2, width: 8, dx: -60 + i * 45, dy: i * 4, delay: i * 70, color: i % 2 ? b.c1 : b.c3 })); A.S({ a: 0.02, bend: 0.1, len: 1.35, width: 12, dur: 340 }); [0, 1, 2].forEach((i) => A.S({ a: 0, bend: 0.05, len: 0.75, width: 5, dx: (i - 1) * 35, dy: 76, delay: 80 + i * 50, color: '#d6e2de' })); A.P(60, { angle: 0.05, spread: 1.2, speed: 5, shape: 'debris', gravity: 0.1, dy: 50 }); A.P(35, { angle: 0, spread: 0.8, speed: 2.4, shape: 'dust', dy: 50 }); A.K(300); },
        // 爪爪·科户风：刀举右上一次挥落，四道平行纵向风刃一起抓下，裂口边缘泛淡绿光
        (A, b) => { [0, 1, 2, 3].forEach((i) => A.S({ a: 0.62, bend: 0.2, len: 1.3, width: 11 - i * 0.5, delay: i * 40, dx: (i - 1.5) * 38, dy: (i - 1.5) * 8, color: i % 2 ? b.c1 : b.c3, color2: b.c2 })); A.P(70, { angle: 0.4, spread: 1.2, speed: 4.2, shape: 'claw', scale: 0.7 }); A.P(45, { angle: 1.57, spread: 1.5, speed: 2, shape: 'debris', gravity: 0.12 }); A.F(0.2); A.K(220); },
        // 晴岚风树：绕身一周环形旋风屏障，来袭物在接触面被切碎后短暂悬浮
        (A, b) => { A.A({ r: 175, a0: 0, a1: FULL, width: 12 }); A.A({ r: 150, a0: FULL, a1: 0, width: 7, delay: 90, color: b.c3 }); [0, 1, 2, 3].forEach((i) => A.S({ a: i * 1.57 + 0.6, bend: 0.2, len: 0.85, width: 7, delay: i * 70, dx: Math.cos(i * 1.57) * 120, dy: Math.sin(i * 1.57) * 90 })); A.P(55, { angle: 0.4, spread: FULL, speed: 3.4, shape: 'debris', gravity: 0, life: 1150, scale: 0.8 }); A.P(25, { angle: 0.3, spread: FULL, speed: 1.8, shape: 'dust', life: 1000, gravity: 0 }); A.K(260); },
        // 升上沙尘岚：环形风刃自下而上抬升，卷起地面砂石一并带走
        (A, b) => { [0, 1, 2, 3].forEach((i) => A.A({ r: 100 + i * 38, a0: i * 0.9, a1: i * 0.9 + 3.2, width: 8, delay: i * 80, color: i % 2 ? b.c1 : b.c3 })); A.S({ a: 1.1, bend: 0.25, len: 1.0, width: 11, delay: 150, dy: 20 }); A.P(85, { angle: 1.4, spread: 1.6, speed: 3.8, shape: 'debris', gravity: -0.02, dy: 50 }); A.P(45, { angle: 1.57, spread: 1.5, speed: 2.0, shape: 'dust', gravity: -0.04, dy: 60 }); A.K(320); },
        // 寒风下山：跃起后螺旋突进自上而下，斩击圈随下落逐层扩大，落地扬起尘环
        (A, b) => { [0, 1, 2, 3].forEach((i) => A.A({ r: 150 - i * 22, a0: i * 1.3, a1: i * 1.3 + 2.6, width: 8, dy: -80 + i * 30, delay: i * 90, color: i % 2 ? b.c1 : b.c3 })); A.S({ a: -1.35, bend: 0.25, len: 1.1, width: 14, dy: -20, delay: 80 }); A.S({ a: -1.57, bend: 0.05, len: 1.15, width: 12, dy: -60, delay: 300, color: b.c3 }); A.R({ r: 34, dy: 110, delay: 380, color: b.c1, dur: 680 }); A.R({ r: 18, dy: 110, delay: 420, color: b.c3, dur: 700 }); A.P(65, { angle: 1.57, spread: 1.8, speed: 3.8, shape: 'debris', dy: 80, gravity: 0.13 }); A.P(40, { angle: 0.2, spread: FULL, speed: 3, shape: 'dust', dy: 90, gravity: 0.02 }); A.K(380); },
        // 黑风·烟岚：拧身自下撩起深青近黑大弧度风刃，尾迹带烟状气流，掀开整片防线
        (A, b) => { A.S({ a: 0.45, bend: 0.25, len: 1.45, width: 21, color: '#2e6b5a', color2: '#0f3d2e', dur: 520 }); A.S({ a: 0.42, bend: 0.25, len: 1.2, width: 9, delay: 90, color: '#c9d9d2', color2: '#4d7f70' }); A.A({ r: 210, a0: 0.3, a1: 1.2, width: 9, delay: 60, color: '#9ab3aa' }); A.P(55, { angle: 0.35, spread: 0.9, speed: 3.2, shape: 'smoke', life: 1000, dy: 20 }); A.P(65, { angle: 0.35, spread: 1.0, speed: 5.5, shape: 'debris', gravity: 0.12 }); A.P(35, { angle: 0.2, spread: 1.2, speed: 2.4, shape: 'dust' }); A.K(380); A.F(0.24); },
        // 劲风·天狗风：跃空倒悬向下挥刀，自上而下压出强风锥，地面被吹出放射状尘纹
        (A, b) => { [0, 1, 2, 3].forEach((i) => A.S({ a: -1.57 + (i - 1.5) * 0.18, bend: 0.05, len: 1.1, width: 11 - i, delay: i * 40, dy: -80, color: i % 2 ? b.c1 : b.c3 })); A.A({ r: 170, a0: 0.3, a1: 2.8, width: 8, dy: 80, delay: 120, color: b.c3 }); [0, 1, 2, 3, 4, 5].forEach((k) => A.P(10, { angle: k * Math.PI / 3, spread: 0.1, speed: 4, shape: 'dust', dy: 90, life: 850, scale: 1.2 })); A.P(55, { angle: 1.57, spread: 2.2, speed: 4, shape: 'debris', dy: 60, gravity: 0.12 }); A.K(340); },
        // 初烈风斩：跃起挥刀，刀路画成平面圆，空中绽开圆形风爆，范围内目标同时被切断
        (A, b) => { A.A({ r: 185, a0: 0, a1: FULL, width: 15, dur: 420, dy: -20 }); A.A({ r: 135, a0: FULL, a1: 0, width: 9, delay: 70, color: b.c3, dy: -20 }); [0, 1, 2, 3, 4, 5, 6, 7].forEach((i) => A.S({ a: i * Math.PI / 4 + 0.2, bend: 0.05, len: 0.7, width: 7, delay: i * 28, dy: -20, color: i % 2 ? b.c1 : b.c3 })); A.P(75, { angle: 0.4, spread: FULL, speed: 4.6, shape: 'debris', gravity: 0.09 }); A.F(0.3); A.K(360); },
        // 韦驮天台风：后空翻倒悬向正下方放出环形风暴，平顶风压环从空中砸下，爆成尘暴压平切断一切
        (A, b) => { A.A({ r: 230, a0: 0, a1: FULL, width: 18, dy: -70, dur: 540, inward: true, color: b.c1 }); A.A({ r: 180, a0: FULL, a1: 0, width: 12, dy: -40, delay: 120, color: b.c3, inward: true, dur: 520 }); A.B({ a: -1.57, len: 0.75, width: 24, dy: -130, color: '#d9fff0', color2: b.c2, dur: 420 }); A.R({ r: 26, dy: 100, delay: 320, dur: 900, color: b.c3 }); A.R({ r: 50, dy: 100, delay: 400, dur: 950, color: b.c1 }); A.P(150, { angle: 0.2, spread: FULL, speed: 5.5, shape: 'debris', dy: 70, gravity: 0.1 }); A.P(80, { angle: 0.2, spread: FULL, speed: 3.2, shape: 'dust', dy: 80, life: 1100 }); A.W({ dur: 1500, delay: 200 }); A.F(0.42); A.K(680); },
      ],
      mist: [
        // 垂天远霞：低身突进正面强力突刺，身影切入雾中只留白虹状刺痕，人已穿到雾另一侧
        (A, b) => { A.B({ a: 0, len: 1.05, width: 7, dur: 320, color: '#ffffff', color2: b.c2 }); A.S({ a: 0, bend: 0.04, len: 1.2, width: 7, dur: 360, color: '#f3f0fa', color2: b.c2 }); A.P(45, { angle: 0, spread: 1.4, speed: 3.2, shape: 'mist', dx: -80, life: 1000 }); A.P(30, { angle: 0, spread: 0.9, speed: 2.4, shape: 'mist', dx: 100, life: 950 }); A.F(0.08); },
        // 八重霞：一瞬叠出八道斩击落点几乎重合，雾里前后错位看不清刀位，只有最后一刀清晰
        (A, b) => { [0, 1, 2, 3, 4, 5, 6, 7].forEach((i) => A.S({ a: 0.5 + (i % 2 ? 1 : -1) * 0.12, bend: 0.18 * (i % 2 ? 1 : -1), len: 1.05, width: i === 7 ? 11 : 5, dur: 260, delay: i * 55, dx: (i - 3.5) * 12, dy: (i % 2 ? 1 : -1) * 8, color: i === 7 ? '#ffffff' : b.c1, color2: b.c2 })); A.P(70, { angle: 0.3, spread: FULL, speed: 2.8, shape: 'mist', life: 1100 }); A.K(260); },
        // 霞散飞沫：快速圆周斩画出一轮白色圆环，把飞行物切成碎屑后一并吹散
        (A, b) => { A.A({ r: 175, a0: -0.4, a1: -0.4 + FULL, width: 12, dur: 460, color: '#ffffff', color2: b.c2 }); A.A({ r: 150, a0: 1.2, a1: 4.4, width: 6, delay: 80, color: b.c1 }); A.S({ a: 0.35, bend: 0.1, len: 1.2, width: 9, delay: 20 }); A.P(70, { angle: 0, spread: FULL, speed: 4, shape: 'mist', life: 1000 }); A.P(30, { angle: 0, spread: FULL, speed: 4.5, shape: 'debris', scale: 0.7, gravity: 0.05 }); A.K(240); },
        // 移流斩：压低姿态贴地突进，穿过防线后斩击才在身后显现，前段无光效
        (A, b) => { A.S({ a: 0.02, bend: 0.06, len: 1.25, width: 10, dy: 44, dur: 300, delay: 280, color: '#ffffff', color2: b.c2 }); A.P(55, { angle: 0, spread: 1.2, speed: 3.4, shape: 'mist', dy: 50, life: 1000, dx: -40 }); A.P(20, { angle: 0.2, spread: 0.9, speed: 2.8, shape: 'dust', dy: 62, life: 700 }); A.F(0.05); },
        // 霞云之海：之字形高速冲刺边冲边乱斩，折返残影在雾里连成一片，斩痕如乱麻铺满视野
        (A, b) => { [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].forEach((i) => A.S({ a: [-0.75, 0.45, -0.25, 0.8, -0.55, 0.3, -0.9, 0.65, -0.35, 0.1][i], bend: 0.25 * (i % 2 ? 1 : -1), len: 0.95, width: 7 + (i % 2) * 2, dur: 260, delay: i * 42, dx: (i - 4.5) * 35 + (i % 2 ? 18 : -18), dy: (i % 2 ? 1 : -1) * 20, color: i % 3 ? b.c1 : '#ffffff', color2: b.c2 })); A.P(80, { angle: 0.3, spread: FULL, speed: 3.2, shape: 'mist', life: 1150 }); A.P(30, { angle: 0, spread: FULL, speed: 4, shape: 'debris', scale: 0.65, gravity: 0.07 }); A.K(280); },
        // 月之霞消：跃起前冲多段斩，空中炸开大片雾，最后竖直圆斩把雾层劈成两半
        (A, b) => { [0, 1, 2, 3].forEach((i) => A.S({ a: 0.7 - i * 0.38, bend: 0.25 * (i % 2 ? 1 : -1), len: 0.95, width: 8, delay: i * 70, dx: -60 + i * 35, dy: -80 + i * 30, color: b.c1 })); A.P(70, { angle: 1.3, spread: 1.8, speed: 4, shape: 'mist', dy: -30, life: 1100 }); A.S({ a: -1.55, bend: 0.08, len: 1.25, width: 14, delay: 360, dy: -20, color: '#ffffff', color2: b.c2 }); A.A({ r: 160, a0: 1.6, a1: 4.7, width: 8, delay: 400, dy: -20, color: b.c3 }); A.P(60, { angle: 0, spread: 0.5, speed: 4.4, shape: 'mist', dx: 80, life: 1000 }); A.P(50, { angle: 3.14, spread: 0.5, speed: 4.4, shape: 'mist', dx: -80, life: 1000 }); A.K(320); A.F(0.16); },
        // 胧：极慢动作现身，节奏一顿后被一冲加速，清晰身影断成数段残影，雾被拉长，空气出现折射波纹
        (A, b) => { A.S({ a: 0.3, bend: 0.35, len: 1.05, width: 7, dur: 1300, color: '#ffffff', color2: b.c2 }); A.R({ r: 26, dur: 1500, color: b.c2 }); A.S({ a: 0.18, bend: 0.25, len: 1.1, width: 10, dur: 170, delay: 720, dx: -20, color: b.c1 }); A.S({ a: -0.3, bend: -0.25, len: 1.1, width: 12, dur: 170, delay: 820, dx: 10, color: '#ffffff' }); A.S({ a: 0.55, bend: 0.3, len: 1.15, width: 13, dur: 180, delay: 910, dx: 20, color: b.c3 }); [0, 1, 2].forEach((k) => A.R({ r: 14 + k * 12, dur: 500, delay: 720 + k * 70, color: b.c2 })); A.P(65, { angle: 0.2, spread: 2.4, speed: 2.8, shape: 'mist', life: 1100 }); A.K(240); },
        // 胧·蜿蜒：胧的节奏中连续多角度斩击，最后一道横斩把整片雾横向劈开
        (A, b) => { A.S({ a: 0.3, bend: 0.3, len: 1.0, width: 6, dur: 900, color: b.c3, color2: b.c2 }); [0, 1, 2, 3, 4].forEach((i) => A.S({ a: [-0.5, 0.55, -0.2, 0.4, -0.35][i], bend: 0.25 * (i % 2 ? 1 : -1), len: 1.0, width: 8, dur: 170, delay: 520 + i * 85, dx: (i - 2) * 22, color: b.c1, color2: b.c2 })); A.S({ a: 0, bend: 0, len: 1.5, width: 14, dur: 260, delay: 980, color: '#ffffff', color2: b.c2 }); A.P(50, { angle: 0, spread: 0.5, speed: 4, shape: 'mist', dy: -40, dx: 70, life: 1000 }); A.P(50, { angle: 3.14, spread: 0.5, speed: 4, shape: 'mist', dy: 40, dx: -70, life: 1000 }); A.P(80, { angle: 0.3, spread: FULL, speed: 2.6, shape: 'mist', life: 1200 }); A.K(260); A.F(0.14); },
      ],
      insect: [
        // 蝶之舞·戏弄：看似一击、实则同瞬连刺数处，一次蝶翼闪光，空中绽开数个针孔紫点，鳞粉飘落
        (A, b) => { A.A({ r: 95, a0: -0.6, a1: 0.9, width: 7, dx: -40, dy: -20, color: b.c1, color2: b.c2 }); A.A({ r: 95, a0: Math.PI - 0.9, a1: Math.PI + 0.6, width: 7, dx: 40, dy: -20, delay: 60, color: b.c1, color2: b.c2 }); [0, 1, 2, 3, 4].forEach((i) => A.R({ r: 4, dx: (i - 2) * 45, dy: -30 + (i % 2) * 40, delay: 70 + i * 20, dur: 520, color: '#d8b4ff' })); A.P(55, { angle: 1.3, spread: 2.2, speed: 0.9, shape: 'scale', gravity: 0.025, life: 1400 }); A.F(0.12); A.K(220); },
        // 蜂牙之舞·真靡：极速突进后单点重刺，全身重量压上刀尖，针形紫光贯入，命中扩散蜂刺状毒纹
        (A, b) => { A.B({ a: 0, len: 1.3, width: 9, color: '#f3e6ff', color2: '#9463e8', dur: 220 }); A.S({ a: 0, bend: 0, len: 1.1, width: 6, dur: 240, color: '#ffffff', color2: b.c2 }); A.X({ dx: 180, delay: 130, color: '#e2ccff' }); A.R({ r: 8, dx: 180, delay: 130, dur: 640, color: '#d8b4ff' }); A.P(60, { angle: 0, spread: 0.35, speed: 6, shape: 'scale', life: 1100 }); A.P(25, { angle: 0, spread: 0.5, speed: 1.4, shape: 'mist', dx: 150, life: 1000 }); A.K(240); A.F(0.18); },
        // 蜻蛉之舞·复眼六角：六连突刺直取要害，六个六边形光点同时亮起连成蜂巢纹，随后紫毒雾填满
        (A, b) => { const angs = [-0.5, 0.5, -1.0, 1.0, -0.17, 0.17]; [0, 1, 2, 3, 4, 5].forEach((i) => A.B({ a: angs[i], len: 0.95, width: 6, delay: i * 55, dur: 220, color: '#f3e6ff', color2: '#9463e8' })); [0, 1, 2, 3, 4, 5].forEach((i) => A.R({ r: 5, dx: Math.cos(i * Math.PI / 3) * 70, dy: Math.sin(i * Math.PI / 3) * 70, delay: 300, dur: 900, color: '#e2ccff' })); [0, 1, 2, 3, 4, 5].forEach((i) => A.A({ r: 70, a0: i * Math.PI / 3, a1: (i + 1) * Math.PI / 3, width: 4, delay: 340 + i * 40, dur: 700, color: '#d8b4ff' })); A.P(110, { angle: 0.2, spread: FULL, speed: 2.0, shape: 'mist', life: 1400, scale: 1.2 }); A.P(55, { angle: 1.3, spread: 2.0, speed: 0.8, shape: 'scale', gravity: 0.02, life: 1400 }); A.K(260); A.F(0.2); },
        // 蜈蚣之舞·百足蛇腹：之字形全速冲刺留下折线残影，末步直刺颈部炸开毒雾环
        (A, b) => { [0, 1, 2, 3, 4, 5, 6, 7, 8].forEach((i) => A.S({ a: i % 2 ? 0.9 : -0.9, bend: i % 2 ? -0.45 : 0.45, len: 0.7, width: 6 - i * 0.3, dur: 180, delay: i * 48, dx: (i - 4) * 26, dy: i % 2 ? -18 : 18, color: b.c1, color2: b.c2 })); A.V({ dur: 720, dy: 30 }); A.B({ a: 0, len: 1.15, width: 8, delay: 450, dur: 200, color: '#ffffff', color2: '#9463e8' }); A.R({ r: 14, dx: 150, delay: 520, dur: 820, color: '#d8b4ff' }); A.R({ r: 38, dx: 150, delay: 600, dur: 880, color: b.c1 }); A.P(80, { angle: 0, spread: FULL, speed: 2.2, shape: 'mist', dx: 120, life: 1300 }); A.P(70, { angle: 1.3, spread: 2.2, speed: 0.8, shape: 'scale', gravity: 0.02, life: 1400 }); A.K(320); A.F(0.2); },
      ],
      flower: [
        // 御影梅：数道旋转斩绕身成护面弹开来袭，梅瓣状淡朱刀光在边缘弹开物体
        (A, b) => { [0, 1, 2, 3, 4].forEach((i) => A.A({ r: 150, a0: i * 1.25, a1: i * 1.25 + 1.7, width: 9, delay: i * 65, dur: 700, color: i % 2 ? b.c1 : b.c2 })); [0, 1, 2, 3].forEach((i) => A.S({ a: i * 1.4 + 0.4, bend: 0.3, len: 0.75, width: 7, delay: i * 70, dx: Math.cos(i * 1.57) * 105, dy: Math.sin(i * 1.57) * 75, color: b.c1, color2: b.c2 })); [0, 1, 2].forEach((i) => A.R({ r: 30, dur: 900, delay: i * 110, color: b.c3 })); A.P(85, { angle: 0.3, spread: FULL, speed: 3.4, shape: 'petal', gravity: 0.02, life: 1300 }); A.P(25, { angle: 0, spread: FULL, speed: 2.4, shape: 'mist', life: 1000, scale: 0.7 }); A.K(200); },
        // 红花衣：先扬后收的优雅弯折单斩，像飘起的和服长袖，弯折处泛深红花色
        (A, b) => { A.S({ a: 0.9, bend: 1.15, len: 1.3, width: 15, dur: 620, color: b.c1, color2: b.c2 }); A.A({ r: 170, a0: 0.2, a1: 2.4, width: 8, delay: 100, dur: 600, color: '#c9566e' }); A.S({ a: 0.4, bend: -0.35, len: 0.95, width: 8, delay: 220, dur: 520, color: b.c3 }); A.P(75, { angle: 1.4, spread: 1.8, speed: 2.3, shape: 'petal', gravity: 0.015, life: 1400 }); A.P(20, { angle: 0, spread: 1.4, speed: 1.2, shape: 'mist', life: 1000, scale: 0.6 }); },
        // 无果芍药：九连击每击向内缠卷收束到同一点，九道花瓣弧光聚拢，最后一击合成瞬时绽放的花
        (A, b) => { [0, 1, 2, 3, 4, 5, 6, 7, 8].forEach((i) => { A.A({ r: 220, a0: i * FULL / 9, a1: i * FULL / 9 + 1.2, width: 7, delay: i * 55, dur: 560, inward: true, color: i % 2 ? b.c1 : b.c2 }); A.S({ a: i * 0.7 + 0.2, bend: 0.25, len: 0.55, dur: 300, delay: i * 55, color: b.c1 }); }); A.X({ dx: 0, dy: 0, delay: 540, color: b.c3 }); A.R({ r: 12, delay: 540, dur: 760, color: b.c1 }); A.R({ r: 26, delay: 600, dur: 800, color: b.c3 }); A.P(110, { angle: 0.2, spread: FULL, speed: 2.8, shape: 'petal', gravity: 0.03, life: 1400 }); A.F(0.22); A.K(260); },
        // 涡桃：借身体重量回旋挥斩，粉色漩涡自旋心甩出
        (A, b) => { A.A({ r: 150, a0: 0.2, a1: FULL * 1.5, width: 10, dur: 620, inward: true, color: b.c1, color2: b.c2 }); A.S({ a: 0, bend: 0.18, len: 1.4, width: 15, delay: 170, dur: 420, color: b.c1, color2: b.c2 }); A.S({ a: 0.5, bend: 0.5, len: 1.0, width: 8, delay: 260, dur: 380, color: b.c3 }); A.P(95, { angle: 0.2, spread: FULL, speed: 3, shape: 'petal', gravity: 0.025, life: 1300 }); A.P(25, { angle: 0, spread: FULL, speed: 2, shape: 'mist', life: 900, scale: 0.6 }); A.K(240); },
        // 终之型·彼岸朱眼：时间近乎静止，饱和度骤降只留血红，唯一在动的是刀尖与悬停的血珠
        (A, b) => { A.S({ a: -0.06, bend: 0.02, len: 1.15, width: 5, dur: 1900, color: '#8e0f22', color2: '#c2182f' }); A.S({ a: 0.03, bend: 0.01, len: 0.55, width: 4, dur: 1800, delay: 200, color: '#d1223a', color2: '#8e0f22' }); A.R({ r: 16, dur: 1900, color: '#a11328' }); A.R({ r: 30, dur: 2200, delay: 240, color: '#c2182f' }); A.P(16, { angle: 0.2, spread: FULL, speed: 0.16, shape: 'blood', gravity: 0, scale: 1.5, life: 1800 }); A.P(6, { angle: 0.1, spread: 0.2, speed: 0.25, shape: 'blood', dx: 50, dy: -10, gravity: 0.01, scale: 2.2, life: 1600 }); A.F(0.06); },
      ],
      stone: [
        // 蛇纹岩·双极：锤与斧同时旋成钻头状气旋，锁链拉出螺旋光轨，命中处岩屑四散
        (A, b) => { A.A({ r: 120, a0: 0.2, a1: 4.0, width: 5, dx: -70, dy: -10, color: '#d9c7a3' }); A.A({ r: 120, a0: 2.4, a1: FULL + 0.2, width: 5, dx: 70, dy: -10, delay: 80, color: '#efe6d2' }); A.A({ r: 165, a0: 1.4, a1: 3.6, width: 4, dx: -70, delay: 50, color: '#ffe2a8' }); A.A({ r: 165, a0: -0.2, a1: 1.9, width: 4, dx: 70, delay: 130, color: '#ffe2a8' }); A.X({ dx: -80, dy: 10, delay: 220, color: '#f1dfbd' }); A.X({ dx: 80, dy: 10, delay: 250, color: '#f1dfbd' }); A.R({ r: 24, dx: -80, delay: 230, color: '#b9a483' }); A.R({ r: 24, dx: 80, delay: 260, color: '#b9a483' }); A.P(75, { angle: 0.3, spread: FULL, speed: 4.4, shape: 'shard', gravity: 0.16, life: 900 }); A.P(65, { angle: 1.57, spread: 2.0, speed: 3.8, shape: 'debris', gravity: 0.14, life: 850, scale: 0.9 }); A.P(35, { angle: 0.2, spread: FULL, speed: 2, shape: 'dust', life: 1000 }); A.K(460); A.F(0.12); },
        // 天面碎：斧与锤左右夹击，被踩锁链绷直反光，锤从高处砸下形成凹坑
        (A, b) => { A.A({ r: 170, a0: 0.5, a1: 1.6, width: 6, dx: -80, dy: -20 }); A.A({ r: 170, a0: 1.5, a1: 2.6, width: 6, dx: 80, dy: -20, delay: 70, color: '#efe6d2' }); A.S({ a: 1.25, bend: 0.1, len: 1.0, width: 5, dx: -90, dy: -10, color: '#f0dfb9' }); A.S({ a: 2.9, bend: -0.1, len: 1.0, width: 5, dx: 90, dy: -10, delay: 60, color: '#efe6d2' }); A.B({ a: -1.57, len: 0.55, width: 12, dy: -150, delay: 220, dur: 260, color: '#e8d2a3', color2: '#9c8a6e' }); A.X({ dy: 130, delay: 300, color: '#f6ead2' }); A.R({ r: 28, dy: 130, delay: 310, dur: 760, color: '#c9b696' }); A.R({ r: 50, dy: 130, delay: 420, dur: 800, color: '#a3927b' }); A.P(95, { angle: 1.57, spread: 2.2, speed: 4.6, shape: 'shard', dy: 90, gravity: 0.18 }); A.P(70, { angle: 1.57, spread: 2.0, speed: 2.4, shape: 'debris', dy: 100, gravity: 0.15 }); A.P(40, { angle: 0.1, spread: FULL, speed: 2, shape: 'dust', dy: 110, life: 1000 }); A.K(620); A.F(0.2); },
        // 岩躯之肤：高速旋转锁链，身周双层旋转岩石环，碎石与金属反光交错
        (A, b) => { [0, 1, 2, 3].forEach((i) => { A.A({ r: 175, a0: i * 1.57, a1: i * 1.57 + 0.8, width: 6, delay: i * 80, dur: 820, color: '#c7b28f' }); A.A({ r: 135, a0: i * 1.57 + 0.4, a1: i * 1.57 + 1.2, width: 5, delay: i * 80 + 40, dur: 780, color: '#f2e3c1' }); }); A.R({ r: 30, dur: 1200, color: '#bca98c' }); A.P(70, { angle: 0.4, spread: FULL, speed: 3.6, shape: 'debris', gravity: 0.06, life: 1000 }); A.P(30, { angle: 0.2, spread: FULL, speed: 3, shape: 'spark', scale: 0.5 }); A.K(240); },
        // 流纹岩·速征：身体两侧锁链两端武器广域二段攻击，两道土黄冲击波左右并进，地面犁出平行沟槽
        (A, b) => { A.B({ a: 0, len: 0.95, width: 10, dx: 20, dy: -38, color: '#e8c98f', color2: '#b99f7b', dur: 380 }); A.B({ a: 0, len: 0.95, width: 10, dx: 20, dy: 38, delay: 80, color: '#e8c98f', color2: '#b99f7b', dur: 380 }); A.R({ r: 16, dx: 170, dy: -38, delay: 200, dur: 740 }); A.R({ r: 36, dx: 170, dy: 38, delay: 280, dur: 780 }); A.S({ a: 0, bend: 0.03, len: 1.0, width: 5, dy: 76, delay: 100, color: '#d9c4a1' }); A.S({ a: 0, bend: 0.03, len: 1.0, width: 5, dy: -76, delay: 40, color: '#d9c4a1' }); A.P(60, { angle: 0.1, spread: 0.6, speed: 4, shape: 'debris', dy: 38, gravity: 0.12 }); A.P(60, { angle: -0.1, spread: 0.6, speed: 4, shape: 'debris', dy: -38, gravity: 0.12 }); A.P(35, { angle: 0, spread: 0.6, speed: 2.4, shape: 'dust', dy: 40, life: 900 }); A.K(420); A.F(0.16); },
        // 瓦轮刑部：斧先至，锤自反方向追上交替砸落，先竖直斧痕再由反方向锤击，交汇处炸开碎石与尘土
        (A, b) => { A.S({ a: -1.57, bend: 0.02, len: 1.15, width: 5, dy: -70, color: '#f4e6c6' }); A.P(30, { angle: -1.57, spread: 0.2, speed: 2.6, shape: 'spark', scale: 0.5, dy: -40 }); A.S({ a: -1.57, bend: -0.1, len: 1.2, width: 7, dy: 0, delay: 180, dx: 20, color: '#dcc69f' }); A.A({ r: 160, a0: 2.4, a1: 4.0, width: 6, delay: 200, color: '#e8d5ad' }); A.X({ dy: 100, delay: 300, color: '#f5e7ca' }); A.R({ r: 26, dx: 20, dy: 100, delay: 310, dur: 820 }); A.R({ r: 50, dx: 20, dy: 100, delay: 420, dur: 880, color: '#cdb58d' }); A.P(100, { angle: 1.57, spread: 2.0, speed: 4.8, shape: 'shard', dy: 80, gravity: 0.19 }); A.P(70, { angle: 1.4, spread: 2.2, speed: 2.8, shape: 'debris', dy: 95, gravity: 0.15 }); A.P(45, { angle: 0.2, spread: FULL, speed: 2, shape: 'dust', dy: 100, life: 1100 }); A.F(0.22); A.K(680); },
      ],
      serpent: [
        // 委蛇斩：刀沿 S 形曲线横向挥出，一条曲折紫光贴面滑行像蛇身游过，边缘带细雾
        (A, b) => { A.S({ a: 0.05, bend: 0.95, len: 1.2, width: 10, dx: -55, color: b.c1 }); A.S({ a: -0.05, bend: -0.95, len: 1.2, width: 10, dx: 55, delay: 70, color: b.c1 }); A.S({ a: 0, bend: 0.03, len: 1.15, width: 5, delay: 40, color: b.c3 }); A.P(55, { angle: 0.1, spread: 1.4, speed: 2.6, shape: 'venom', dx: 120, dy: 10, life: 1100 }); A.P(35, { angle: 3.14, spread: 1.2, speed: 2.0, shape: 'venom', dx: -110, life: 1000 }); A.K(180); },
        // 狭头之毒牙：绕到对手背后横向斩首，紫色人影线绕后，斩击处分叉喷出细长毒雾如獠牙咬合
        (A, b) => { A.A({ r: 165, a0: -1.2, a1: 1.2, width: 6, dur: 320, color: '#9a6cff' }); A.S({ a: 0, bend: 0.05, len: 1.25, width: 12, delay: 220, dur: 240, color: b.c1 }); A.S({ a: 0.14, bend: 0.14, len: 0.95, width: 6, delay: 240, color: b.c3 }); A.S({ a: -0.14, bend: -0.14, len: 0.95, width: 6, delay: 240, color: b.c3 }); A.P(65, { angle: 0.05, spread: 0.35, speed: 5.5, shape: 'venom', dx: 150, life: 1100 }); A.P(35, { angle: 0, spread: 0.4, speed: 2.2, shape: 'mist', dx: 150, life: 1100 }); A.K(240); A.F(0.14); },
        // 盘绕绞：绕对手转圈连续斩切，残影围成一圈，紫色斩痕从四面八方朝圆心收拢像蛇身收紧
        (A, b) => { [0, 1, 2, 3, 4, 5].forEach((i) => { A.A({ r: 220 - i * 22, a0: i * 1.2, a1: i * 1.2 + 2.4, width: 8 - i * 0.5, dur: 620, delay: i * 80, inward: true, color: i % 2 ? b.c1 : b.c2 }); A.S({ a: i * 1.05 + 0.2, bend: 0.15, len: 0.65, width: 7, delay: i * 80, dur: 220, dx: Math.cos(i * 1.05) * 70, dy: Math.sin(i * 1.05) * 50, color: b.c1 }); }); A.R({ r: 12, dur: 1100, delay: 380, color: b.c3 }); A.P(65, { angle: 0.3, spread: FULL, speed: 2.4, shape: 'venom', life: 1150 }); A.K(300); },
        // 颈蛇双生：向前跃出横斩，刀路在中段一分为二像两个蛇头同时咬下，两道紫痕末端各带一团雾
        (A, b) => { A.S({ a: 0.02, bend: 0.03, len: 1.05, width: 13, dx: -30, dur: 300, color: b.c1 }); A.S({ a: 0.16, bend: 0.28, len: 1.05, width: 12, dx: 35, delay: 90, color: b.c1 }); A.S({ a: -0.16, bend: -0.28, len: 1.05, width: 12, dx: 35, delay: 90, color: b.c1 }); A.P(40, { angle: 0.28, spread: 0.4, speed: 3, shape: 'venom', dx: 150, dy: -25, life: 1000 }); A.P(40, { angle: -0.28, spread: 0.4, speed: 3, shape: 'venom', dx: 150, dy: 25, life: 1000 }); A.P(35, { angle: 0, spread: 0.5, speed: 1.8, shape: 'mist', dx: 160, life: 1000 }); A.K(220); A.F(0.14); },
        // 蜿蜿长蛇：粗长紫蛇状光带贴地窜行，沿途不断分叉咬合，一次可斩落数个首级
        (A, b) => { [0, 1, 2, 3, 4, 5].forEach((i) => { const dx = -120 + i * 44, dy = [95, 80, 88, 64, 72, 52][i]; A.S({ a: i % 2 ? 0.3 : -0.3, bend: i % 2 ? -0.65 : 0.65, len: 1.05, width: 12 - i * 0.7, delay: i * 95, dur: 360, dx, dy, color: i % 2 ? b.c1 : '#a77dff', color2: b.c2 }); if (i === 1 || i === 4) { A.S({ a: i === 1 ? 0.7 : -0.7, bend: 0.3, len: 0.72, width: 7, delay: i * 95 + 70, dx: dx + 22, dy: dy - 4, color: b.c3 }); A.P(22, { angle: i === 1 ? -0.2 : 0.4, spread: 0.4, speed: 3.4, shape: 'venom', dx: dx + 60, dy, life: 1000 }); } }); A.P(85, { angle: 0, spread: 1.6, speed: 2.8, shape: 'venom', dy: 70, life: 1200 }); A.A({ r: 185, a0: 0.2, a1: 2.7, width: 7, delay: 200, dy: 60, color: b.c2, inward: true }); A.K(420); A.F(0.22); },
      ],
      beast: [
        // 穿刺：双刀同时向前刺入，两道灰白刺痕并排贯入，边缘是粗粝的撕裂口
        (A, b) => { A.B({ a: 0, len: 1.1, width: 9, dy: -12, color: '#eef3f6', color2: '#a9c7d9' }); A.B({ a: 0, len: 1.1, width: 9, dy: 12, delay: 30, color: '#eef3f6', color2: '#a9c7d9' }); A.S({ a: 0.02, bend: 0.02, len: 0.95, width: 10, dy: -10, delay: 20, color: '#dfe9ef', color2: '#637b8c' }); A.X({ dx: 120, dy: 0, delay: 140, color: '#dfe9ef' }); A.P(55, { angle: 0.1, spread: 0.9, speed: 4, shape: 'debris', gravity: 0.14 }); A.P(45, { angle: 1.57, spread: 1.4, speed: 2.2, shape: 'dust', dy: 40, life: 800 }); A.K(260); },
        // 切裂：双刀交叉斩出 X 形，巨大 X 形爪痕在空中定格，边缘毛糙并带碎屑
        (A, b) => { A.S({ a: 0.72, bend: 0.18, len: 1.3, width: 15 }); A.S({ a: -0.72, bend: -0.18, len: 1.3, width: 15, delay: 60 }); A.X({ dy: 0, delay: 180, color: '#eef3f6' }); A.P(60, { angle: 0.5, spread: FULL, speed: 4, shape: 'debris', gravity: 0.12 }); A.P(50, { angle: 1.57, spread: 1.6, speed: 2.4, shape: 'dust', dy: 40, gravity: 0.03 }); A.K(300); A.F(0.14); },
        // 噬裂：双刀同向横扫切向喉咙，一道横向兽爪痕末端分成三道浅痕像被咬过
        (A, b) => { A.S({ a: 0.02, bend: 0.1, len: 1.3, width: 16, dy: -10 }); A.S({ a: 0.16, bend: 0.2, len: 0.55, width: 8, delay: 80, dx: 140, dy: -14, color: '#eef3f6' }); A.S({ a: 0, bend: 0, len: 0.5, width: 8, delay: 110, dx: 150, dy: -10, color: '#eef3f6' }); A.S({ a: -0.16, bend: -0.2, len: 0.55, width: 8, delay: 140, dx: 140, dy: -6, color: '#eef3f6' }); A.P(55, { angle: 0.2, spread: 1.2, speed: 3.4, shape: 'debris', gravity: 0.14 }); A.P(35, { angle: 1.57, spread: 1.2, speed: 1.8, shape: 'dust', dy: 30 }); A.K(240); },
        // 切细裂：密集细碎连续斩，目标表面密网状细线，碎块延迟一瞬才散开
        (A, b) => { [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].forEach((i) => A.S({ a: i % 2 ? 0.6 : -0.6, bend: 0.08 * (i % 2 ? 1 : -1), len: 0.4 + (i % 3) * 0.08, width: 5, dur: 200, delay: i * 28, dx: (i % 4 - 1.5) * 26, dy: (Math.floor(i / 4) - 1) * 26, color: i % 2 ? '#eef3f6' : '#a9c7d9', color2: '#637b8c' })); A.X({ dx: 0, dy: 0, delay: 250, color: '#dfe9ef' }); A.X({ dx: 40, delay: 340, color: '#a9c7d9' }); A.X({ dx: -40, delay: 380, color: '#dfe9ef' }); A.P(70, { angle: 0.4, spread: FULL, speed: 4.2, shape: 'debris', gravity: 0.15, life: 900 }); A.P(45, { angle: 1.57, spread: 2.0, speed: 2, shape: 'dust', life: 950 }); A.K(260); },
        // 狂裂：腾空向四面八方乱斩，空中绽开放射状杂乱爪痕，方向各异长短不齐
        (A, b) => { const as = [-0.9, -0.3, 0.2, 0.75, 1.4, -1.5, 2.4, -2.2, 0.55, -0.65, 1.0]; [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].forEach((i) => A.S({ a: as[i], bend: 0.1 * (i % 2 ? 1 : -1), len: 0.55 + (i % 3) * 0.2, width: 10 - (i % 3), dur: 260, delay: i * 42, dx: Math.sin(i * 1.7) * 24, dy: Math.cos(i * 1.3) * 20, color: i % 2 ? '#eef3f6' : '#a9c7d9', color2: '#637b8c' })); A.P(85, { angle: 0.4, spread: FULL, speed: 4.8, shape: 'debris', gravity: 0.13 }); A.P(55, { angle: 1.57, spread: 2.2, speed: 2.4, shape: 'dust', life: 1000 }); A.K(420); A.F(0.14); },
        // 乱桩咬：双刀从两侧交错像锯子来回切割，锯齿状咬合光痕沿表面来回，每次溅出火花
        (A, b) => { [0, 1, 2, 3, 4, 5, 6].forEach((i) => { const side = i % 2 ? 1 : -1; A.S({ a: side * 0.55, bend: 0.12 * side, len: 0.78, width: 9 - i * 0.4, dur: 220, delay: i * 60, dx: side * 40, dy: (i < 3 ? -1 : 1) * 10, color: side > 0 ? '#eef3f6' : '#a9c7d9', color2: '#637b8c' }); A.P(12, { angle: side > 0 ? 2.2 : 0.8, spread: 0.5, speed: 3.6, shape: 'spark', scale: 0.5, dx: side * 30, life: 380 }); }); A.P(55, { angle: 0.3, spread: FULL, speed: 4, shape: 'debris', gravity: 0.14 }); A.P(35, { angle: 1.57, spread: 1.4, speed: 2, shape: 'dust', life: 900 }); A.K(300); },
        // 空间识觉：低伏张开双臂保持静止，以自身为中心荡开极淡空气波纹，黑暗中敌人位置被波纹勾出轮廓
        (A, b) => { [0, 1, 2].forEach((i) => A.R({ r: 14 + i * 10, delay: i * 160, dur: 1500, color: i % 2 ? b.c3 : b.c1 })); A.A({ r: 120, a0: 0, a1: FULL, width: 4, dur: 1300, color: b.c3 }); A.P(30, { angle: 0.3, spread: FULL, speed: 0.5, shape: 'dust', gravity: 0, life: 1350, scale: 0.6 }); A.F(0.04); A.K(80); },
        // 爆裂猛进：无视攻击以最高速直线冲锋，笔直扬尘轨迹穿过攻击，撞击处爆开尘环
        (A, b) => { A.V({ dur: 560, dy: 20, color: '#eef3f6' }); [0, 1, 2, 3, 4, 5].forEach((i) => A.P(16, { angle: i % 2 ? Math.PI + 0.25 : -0.25, spread: 0.3, speed: 3.4, shape: 'dust', dx: (i - 2.5) * 32, dy: 50, life: 650, scale: 1.0 })); A.S({ a: 0.04, bend: 0.02, len: 1.15, width: 9, dy: 46, dur: 260, color: '#eef3f6' }); A.R({ r: 18, dy: 20, delay: 160, dur: 720, color: b.c1 }); A.R({ r: 38, dy: 20, delay: 240, dur: 780, color: b.c3 }); A.P(65, { angle: 0.2, spread: FULL, speed: 4, shape: 'debris', gravity: 0.12, dy: 20 }); A.P(55, { angle: 0.2, spread: FULL, speed: 2.4, shape: 'dust', dy: 40, life: 900 }); A.K(360); A.F(0.14); },
        // 伸·蜿蜒裂：自行卸开肩关节把手臂拉长后挥斩，斩痕比刀身实际长度多出一段
        (A, b) => { A.S({ a: 0.3, bend: 0.8, len: 1.0, width: 13, dx: -20 }); A.S({ a: 0.05, bend: 0.45, len: 0.85, width: 9, delay: 110, dx: 150, dy: -4 }); A.S({ a: -0.3, bend: -0.4, len: 0.55, width: 7, delay: 190, dx: 110, dy: 24, color: '#eef3f6' }); A.P(55, { angle: 0.3, spread: 1.4, speed: 3.6, shape: 'debris', dx: 60, gravity: 0.14 }); A.P(35, { angle: 1.57, spread: 1.4, speed: 2, shape: 'dust', dy: 50 }); A.K(280); },
        // 圆转旋牙：双刀高速旋转成粗糙刃盘挡在身前，飞行物被弹飞并溅出火花
        (A, b) => { [0, 1, 2, 3, 4].forEach((i) => A.A({ r: 105, a0: i * 1.25, a1: i * 1.25 + 1.3, width: 10, dx: 55, delay: i * 55, dur: 620, color: i % 2 ? b.c1 : b.c3 })); A.A({ r: 80, a0: 0, a1: FULL * 1.5, width: 7, dx: 55, delay: 100, dur: 620, color: '#eef3f6' }); [0, 1, 2].forEach((i) => A.S({ a: 0.2 + i * 0.5, len: 0.5, width: 7, dx: 65, delay: i * 90, dur: 260, color: '#dfe9ef' })); A.P(45, { angle: 0, spread: FULL, speed: 4.2, shape: 'spark', scale: 0.5, dx: 60 }); A.P(40, { angle: 0.4, spread: FULL, speed: 3, shape: 'debris', gravity: 0.1 }); A.K(240); },
        // 突然投掷裂：双刀带旋转掷出补足距离，两片锯齿刀光打旋飞出，回旋轨迹画出两道弧
        (A, b) => { A.S({ a: 0.35, bend: 0.9, len: 1.0, width: 11, delay: 40, dx: -40, dur: 520 }); A.S({ a: -0.35, bend: -0.9, len: 1.0, width: 11, delay: 100, dx: 40, dur: 520 }); A.S({ a: 0.55, bend: 0.5, len: 0.7, width: 8, delay: 300, dx: -90, dy: -10, color: b.c3 }); A.S({ a: -0.55, bend: -0.5, len: 0.7, width: 8, delay: 360, dx: 90, dy: -10, color: b.c3 }); A.X({ dx: 110, dy: -10, delay: 420, color: '#dfe9ef' }); A.X({ dx: -110, dy: -10, delay: 480, color: '#dfe9ef' }); A.P(65, { angle: 0.4, spread: FULL, speed: 4.2, shape: 'debris', gravity: 0.14 }); A.P(45, { angle: 1.57, spread: 1.8, speed: 2.2, shape: 'dust', life: 900 }); A.K(380); A.F(0.14); },
      ],
      moon: [
        // 暗月·宵之宫：居合横薙，极细紫白横线，随后沿轨迹炸出大量大小不一的三日月刃，悬停一瞬同时射向四周
        (A, b) => { A.S({ a: 0, bend: 0, len: 1.5, width: 6, dur: 260, color: '#ffffff', color2: '#cfd8ff' }); A.P(90, { angle: 0, spread: FULL, speed: 5.0, shape: 'moonblade', scale: 2.0, gravity: 0.005, life: 1200, dx: -60 }); A.P(70, { angle: 0, spread: FULL, speed: 4.2, shape: 'moonblade', scale: 1.4, gravity: 0.005, life: 1150, dx: 50 }); A.P(55, { angle: 0, spread: FULL, speed: 5.8, shape: 'crescent', scale: 1.2, gravity: 0, life: 1000 }); A.A({ r: 170, a0: 0.9, a1: 2.3, width: 7, delay: 110, color: b.c2 }); A.F(0.28); A.K(360); },
        // 珠华弄月：连续大范围挥刀，巨大紫月牙在身后成形后向前推进，前方数十枚小月刃追打
        (A, b) => { A.A({ r: 245, a0: 1.7, a1: 3.6, width: 22, dur: 900, dx: -80, dy: -10, color: '#b9a8ff', color2: '#6a4bd0' }); A.S({ a: 0.1, bend: 0.55, len: 1.4, width: 18, delay: 150, dur: 600 }); A.S({ a: -0.1, bend: -0.35, len: 1.2, width: 12, delay: 250, dur: 600, color: b.c3 }); A.P(85, { angle: 0.1, spread: 0.9, speed: 5.2, shape: 'moonblade', scale: 1.1, dx: 40, life: 1000 }); A.P(45, { angle: 0, spread: 1.0, speed: 6.5, shape: 'crescent', dx: 70 }); A.F(0.32); A.K(420); },
        // 厌忌月·销：前方两道交叉大斩撕裂空间，缝隙里涌出成片小月刃
        (A, b) => { A.S({ a: 0.72, bend: 0.55, len: 1.4, width: 20, color: '#b9a8ff', color2: '#6a4bd0' }); A.S({ a: -0.72, bend: -0.55, len: 1.4, width: 20, delay: 70, color: '#b9a8ff', color2: '#6a4bd0' }); A.S({ a: 0, bend: 0.02, len: 1.05, width: 6, delay: 130, color: '#e3dcff' }); A.P(80, { angle: 0.7, spread: 1.0, speed: 5.6, shape: 'moonblade', scale: 1.2, dx: -40, life: 1000 }); A.P(80, { angle: -0.7, spread: 1.0, speed: 5.6, shape: 'moonblade', scale: 1.2, dx: -40, life: 1000 }); A.P(60, { angle: 0, spread: FULL, speed: 4.4, shape: 'crescent', life: 900 }); A.K(380); A.F(0.34); },
        // 月魄灾涡：不挥刀仅握紧刀柄，身周凭空生成三层旋转月牙涡，外围挂满细月刃
        (A, b) => { [0, 1, 2].forEach((i) => A.A({ r: 110 + i * 55, a0: i * 1.4, a1: i * 1.4 + FULL * 1.6, width: 12 - i * 2, dur: 1100, delay: i * 110, color: i % 2 ? b.c1 : b.c3, color2: b.c2 })); [0, 1, 2, 3, 4, 5].forEach((i) => A.S({ a: i * 1.05 + 0.2, bend: 0.2, len: 0.95, width: 8, delay: i * 130, dur: 420, dx: Math.cos(i * 1.05) * 80, dy: Math.sin(i * 1.05) * 60, color: b.c2 })); A.P(95, { angle: 0, spread: FULL, speed: 3.8, shape: 'moonblade', scale: 1.2, gravity: 0, life: 1200 }); A.P(65, { angle: 0, spread: FULL, speed: 2.6, shape: 'crescent', gravity: 0, life: 1100 }); A.F(0.26); A.K(480); },
        // 常夜孤月·无间：大幅纵向弧线斩击层层叠压连挥不停，竖直方向叠出多道月牙斩痕
        (A, b) => { [0, 1, 2, 3, 4, 5, 6, 7].forEach((i) => A.S({ a: 1.52, bend: 0.06 * (i % 2 ? 1 : -1), len: 1.05 + (i % 3) * 0.08, width: 15 - (i % 3), dur: 340, delay: i * 80, dx: (i - 3.5) * 26, dy: 40 - i * 12, color: i % 2 ? b.c1 : b.c3, color2: b.c2 })); [0, 1, 2, 3].forEach((i) => A.A({ r: 170 + i * 14, a0: 1.35 + i * 0.18, a1: 1.85 + i * 0.18, width: 6, delay: 200 + i * 90, dur: 700, color: b.c2 })); A.P(85, { angle: 0, spread: FULL, speed: 4.4, shape: 'crescent', life: 950 }); A.K(460); A.F(0.34); },
        // 厄镜·月映：长刀向前薙斩，五道冲击波贴地疾走，沿地面犁开，侧面挂着半圆形小刃
        (A, b) => { const dys = [58, 44, 30, 16, 0]; [0, 1, 2, 3, 4].forEach((i) => { A.S({ a: 0.02, bend: 0.02, len: 1.1 + i * 0.04, width: 11 - i, delay: i * 85, dur: 420, dy: dys[i], color: i % 2 ? b.c1 : b.c3, color2: b.c2 }); A.R({ r: 5, dx: 150 + i * 8, dy: dys[i] + 10, delay: 150 + i * 85, dur: 650, color: '#b9a8ff' }); A.P(10, { angle: 0.2, spread: 0.4, speed: 4, shape: 'crescent', dx: 90 + i * 10, dy: dys[i], life: 700, scale: 0.9 }); }); A.P(40, { angle: 1.57, spread: 0.8, speed: 2.2, shape: 'dust', dx: 120, dy: 50, life: 800 }); A.K(360); },
        // 月龙轮尾：以怪力横挥极粗斩击，龙尾状巨大弯月横飞，尾端拖出成串月牙
        (A, b) => { A.S({ a: 0.05, bend: 0.95, len: 1.55, width: 24, color: '#b9a8ff', color2: '#6a4bd0' }); A.S({ a: -0.18, bend: 0.55, len: 1.35, width: 15, delay: 90, color: b.c3 }); [0, 1, 2, 3, 4].forEach((i) => A.A({ r: 150 - i * 18, a0: -0.5 + i * 0.2, a1: 0.15 + i * 0.2, width: 10 - i, delay: 80 + i * 80, dx: 40 - i * 24, dy: -8 + i * 10, color: b.c1 })); A.P(70, { angle: 0.2, spread: 0.7, speed: 5.2, shape: 'moonblade', scale: 1.3, dx: 60, life: 950 }); A.P(45, { angle: 0, spread: 0.9, speed: 4.4, shape: 'crescent', dx: 100 }); A.K(420); A.F(0.34); },
        // 降月·连面：自背后向前挥刀，天顶降下密集月牙雨像雷落竖起一片刀幕
        (A, b) => { [0, 1, 2, 3, 4, 5, 6].forEach((i) => A.S({ a: -1.5, bend: 0.05 * (i % 2 ? 1 : -1), len: 0.85, width: 12 - (i % 2) * 3, delay: i * 65, dur: 260, dx: (i - 3) * 42, dy: -80, color: i % 2 ? b.c1 : b.c3, color2: b.c2 })); [0, 1, 2, 3, 4, 5].forEach((i) => A.B({ a: -1.57, len: 0.55, width: 7, delay: 120 + i * 55, dur: 300, dx: (i - 2.5) * 46, dy: -120, color: '#d9ddff', color2: '#6a4bd0' })); A.P(95, { angle: -1.57, spread: 1.0, speed: 5, shape: 'moonblade', scale: 1.0, dy: -90, gravity: 0.05, life: 1000 }); A.P(55, { angle: 0, spread: FULL, speed: 4, shape: 'crescent' }); A.K(460); A.F(0.3); },
        // 穿面斩·萝月：三重旋转锯齿环叠加推进，接触面被磨成粉末
        (A, b) => { [0, 1, 2].forEach((i) => A.A({ r: 150 + i * 28, a0: i * 0.5, a1: i * 0.5 + 3.4, width: 14 - i * 2, dx: -30 + i * 30, delay: i * 90, dur: 760, color: i % 2 ? b.c1 : b.c3, color2: b.c2 })); [0, 1, 2, 3, 4, 5].forEach((i) => A.S({ a: i * 0.7 + 0.2, bend: 0.15, len: 0.82, width: 8, delay: i * 70 + 60, dur: 420, dx: -20 + i * 18, dy: (i % 2 ? 1 : -1) * 8, color: b.c2 })); A.S({ a: 0.02, bend: 0.05, len: 1.3, width: 11, delay: 220, dur: 520, dx: -20 }); A.P(70, { angle: 0.05, spread: 0.7, speed: 4.8, shape: 'crescent', dx: -30, life: 900 }); A.P(30, { angle: 0, spread: 1.1, speed: 2.6, shape: 'dust', dx: 40, life: 900 }); A.K(520); A.F(0.36); },
        // 凶变·天满纤月：身周卷出斩击涡潮，刀连续画圈，铺满画面的巨大月牙漩涡缓慢旋转逐层增大
        (A, b) => { [0, 1, 2, 3, 4].forEach((i) => A.A({ r: 130 + i * 30, a0: i * 1.1, a1: i * 1.1 + FULL * 1.4, width: 14 - i * 1.5, dur: 1300, delay: i * 130, color: i % 2 ? b.c1 : b.c3, color2: b.c2 })); [0, 1, 2, 3, 4, 5].forEach((i) => A.S({ a: i * 1.05, bend: 0.38, len: 1.0, width: 10, delay: i * 120, dur: 460, color: b.c2 })); A.P(120, { angle: 0, spread: FULL, speed: 3.4, shape: 'moonblade', scale: 1.3, gravity: 0, life: 1300 }); A.P(85, { angle: 0, spread: FULL, speed: 2.8, shape: 'crescent', gravity: 0, life: 1250 }); A.W({ dur: 1700 }); A.F(0.44); A.K(680); },
        // 月虹·碎月：六道超大月刃如冰柱自头顶砸落同一片区域，落地炸出坑洞，残余月牙插地继续发光
        (A, b) => { [0, 1, 2, 3, 4, 5].forEach((i) => A.S({ a: -1.5 + (i - 2.5) * 0.045, bend: 0.04 * (i % 2 ? 1 : -1), len: 1.1, width: 22 - (i % 3) * 4, delay: i * 95, dur: 320, dx: (i - 2.5) * 34, dy: -90, color: i % 2 ? b.c1 : '#e3e8ff', color2: b.c2 })); [0, 1, 2, 3, 4, 5].forEach((i) => A.X({ dx: (i - 2.5) * 34, dy: 150, delay: 260 + i * 95, dur: 600, color: '#e3e8ff' })); A.R({ r: 26, dx: 0, dy: 150, delay: 480, dur: 900, color: b.c1 }); A.R({ r: 48, dx: 0, dy: 150, delay: 560, dur: 950, color: b.c2 }); A.P(120, { angle: 1.57, spread: 1.4, speed: 5.6, shape: 'moonblade', scale: 1.4, dy: -60, gravity: 0.14, life: 1250 }); A.P(70, { angle: 0.4, spread: FULL, speed: 3.2, shape: 'crescent', dy: 110, gravity: 0.1, life: 1300 }); A.P(40, { angle: 1.57, spread: 1.8, speed: 2.4, shape: 'debris', dy: 120, gravity: 0.16 }); A.P(30, { angle: 1.57, spread: 1.8, speed: 1.8, shape: 'dust', dy: 120, life: 1000 }); A.F(0.5); A.K(760); },
      ],
      sound: [
        // 轰：双刀高举同时砸地，落地炸出球形爆闪与环形声波，画面瞬间过曝，耳鸣波纹一圈圈外扩
        (A, b) => { A.S({ a: -1.57, bend: 0.02, len: 1.15, width: 20, dy: -30, color: '#ffd76a', color2: '#f2a53a', dur: 240 }); A.X({ dy: 95, delay: 110, color: '#ffffff', dur: 680 }); [0, 1, 2, 3].forEach((i) => A.R({ r: 20 + i * 18, dy: 95, delay: 140 + i * 75, dur: 900 + i * 140, color: i % 2 ? '#ffffff' : b.c1 })); A.A({ r: 150, a0: 0, a1: FULL, width: 9, delay: 140, dur: 760, color: '#fff3c4' }); A.P(95, { angle: 0, spread: FULL, speed: 5.8, shape: 'debris', dy: 70, gravity: 0.12 }); A.P(55, { angle: 1.57, spread: 1.8, speed: 2.6, shape: 'smoke', dy: 80, life: 1000 }); A.P(35, { angle: 0.2, spread: FULL, speed: 3.2, shape: 'spark', scale: 0.6 }); A.F(0.72); A.K(620); },
        // 响斩无间：双刀分置身体两侧高速旋转，金白色旋转刃环切碎接触物并抛出火花
        (A, b) => { [0, 1, 2, 3].forEach((i) => A.A({ r: 160, a0: i * 1.57, a1: i * 1.57 + 1.25, width: 13, delay: i * 70, dur: 720, color: i % 2 ? '#ffffff' : b.c1 })); A.A({ r: 115, a0: 1.2, a1: 1.2 + FULL * 1.6, width: 7, delay: 120, dur: 780, color: b.c1 }); A.R({ r: 24, dur: 1000, color: b.c3 }); A.R({ r: 40, dur: 1050, delay: 160, color: b.c2 }); A.P(80, { angle: 0, spread: FULL, speed: 5, shape: 'spark', scale: 0.6 }); A.P(55, { angle: 0.4, spread: FULL, speed: 4.2, shape: 'debris', gravity: 0.1 }); A.P(30, { angle: 0, spread: FULL, speed: 2, shape: 'smoke', life: 900 }); A.K(360); A.F(0.24); },
        // 鸣弦奏奏：锁链双刀高速旋转并向前突进，人和刀合成旋转金色锯轮，尾迹是火星与碎屑
        (A, b) => { [0, 1, 2, 3, 4, 5, 6].forEach((i) => { A.A({ r: 95 + (i % 2) * 36, a0: i * 0.9, a1: i * 0.9 + 2.4, width: 11 - i * 0.8, dur: 520, delay: i * 75, dx: -100 + i * 40, dy: 40 }); A.S({ a: 0.2 + i * 0.35, bend: 0.1, len: 0.7, width: 8, dur: 280, delay: i * 80, dx: -60 + i * 28, dy: 50, color: i % 2 ? b.c1 : b.c3 }); A.P(12, { angle: Math.PI + 0.2, spread: 0.4, speed: 3.4, shape: 'spark', dy: 52, dx: 100 - i * 36, life: 520, scale: 0.6 }); }); A.S({ a: 0, bend: 0.02, len: 1.15, width: 9, dy: 52, delay: 60, dur: 520, color: '#fff3c4' }); A.P(60, { angle: 0.1, spread: 1.0, speed: 4.2, shape: 'debris', dy: 60, gravity: 0.12 }); A.P(30, { angle: 0.2, spread: 1.0, speed: 2.2, shape: 'smoke', dy: 60, life: 850 }); A.K(460); A.F(0.3); },
      ],
      love: [
        // 初恋的战栗：突进一斩，柔软刀身如水蛇蜿蜒缠过目标，一刀之下多点同时绽开樱色切口
        (A, b) => { A.S({ a: 0.12, bend: 1.55, len: 1.35, width: 16, dur: 520, color: '#ff9ec4', color2: '#ff3f7f' }); A.A({ r: 135, a0: 0.1, a1: 1.5, width: 7, delay: 90, color: b.c3 }); [0, 1, 2, 3].forEach((i) => A.S({ a: 0.7 - i * 0.45, bend: 0.25, len: 0.6, width: 8, dur: 220, delay: 360 + i * 30, dx: (i - 1.5) * 38, dy: (i % 2 ? 1 : -1) * 30, color: '#ffc2d6', color2: '#ff3f7f' })); A.P(90, { angle: 0.2, spread: 1.8, speed: 3.2, shape: 'petal', gravity: 0.025, life: 1400 }); A.P(40, { angle: 0.2, spread: FULL, speed: 2.2, shape: 'heart', scale: 0.7, life: 1000 }); A.K(260); A.F(0.2); },
        // 懊恼回旋之恋：超长鞭状挥斩先甩远再回抽，柔软光带绕过目标收紧，留数道弧形粉痕
        (A, b) => { A.S({ a: 0.12, bend: 1.15, len: 1.55, width: 14, dur: 560, color: b.c1, color2: b.c2 }); A.S({ a: -0.1, bend: -0.95, len: 1.35, width: 12, delay: 240, dur: 460, color: b.c3, color2: b.c2 }); [0, 1, 2].forEach((i) => A.A({ r: 160 - i * 24, a0: 0.2 + i * 0.7, a1: 1.4 + i * 0.7, width: 7, delay: 300 + i * 70, dur: 620, inward: true, color: b.c1 })); A.P(95, { angle: 0.3, spread: 1.9, speed: 2.8, shape: 'petal', gravity: 0.02, life: 1400 }); A.P(30, { angle: 0, spread: FULL, speed: 2.0, shape: 'heart', scale: 0.65, life: 950 }); A.K(260); },
        // 恋猫时雨：跃起后连续弧形斩击如雨点落下，刃过处飘散花瓣
        (A, b) => { [0, 1, 2, 3, 4, 5, 6].forEach((i) => A.S({ a: [1.2, 0.45, 0.95, 0.2, 0.7, -0.1, 0.35][i], bend: 0.35 * (i % 2 ? 1 : -1), len: 0.95, width: 11 - (i % 2) * 2, dur: 320, delay: i * 90, dx: (i - 3) * 34, dy: -90 + i * 26, color: i % 2 ? b.c1 : b.c3, color2: b.c2 })); A.P(105, { angle: -1.2, spread: 1.4, speed: 3.4, shape: 'petal', dy: -30, gravity: 0.08, life: 1400 }); A.P(35, { angle: 0.2, spread: FULL, speed: 2, shape: 'heart', scale: 0.65, life: 950 }); A.K(260); },
        // 摇曳恋情·乱爪：跃起空翻从远处放出数十道蜿蜒斩击，远处聚起粉色斩击龙卷，末端花瓣漩涡
        (A, b) => { [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].forEach((i) => A.S({ a: i * 0.82 + 0.2, bend: 0.42 * (i % 2 ? 1 : -1), len: 0.62 + (i % 3) * 0.1, width: 7, dur: 300, delay: i * 45, dx: 90 + Math.cos(i * 0.9) * 30, dy: -40 + Math.sin(i * 0.9) * 26, color: i % 2 ? b.c1 : b.c3, color2: b.c2 })); A.A({ r: 85, a0: 0, a1: FULL * 2.2, width: 9, dx: 120, dy: -20, delay: 160, dur: 820, inward: true, color: b.c2 }); A.P(110, { angle: 0.3, spread: FULL, speed: 3, shape: 'petal', dx: 120, dy: -10, gravity: 0.01, life: 1300 }); A.P(40, { angle: 0, spread: FULL, speed: 2, shape: 'heart', dx: 110, scale: 0.6, life: 900 }); A.K(320); A.F(0.22); },
        // 猫足恋风：把刀完全伸展放一记弧斩，收刀立刻再伸展叠层，最后一层把前几层余晖一并推出
        (A, b) => { [0, 1, 2, 3].forEach((i) => A.A({ r: 205 - i * 18, a0: -0.85 + i * 0.06, a1: 0.85 - i * 0.06, width: 12 - i, dur: 460, delay: i * 130, color: i % 2 ? b.c1 : b.c3, color2: b.c2 })); A.S({ a: 0.05, bend: 0.25, len: 1.35, width: 15, dur: 420, delay: 520, color: '#ffd0e0', color2: b.c2 }); A.W({ dur: 1300, delay: 420, style: 'love' }); A.P(130, { angle: 0, spread: 1.4, speed: 4.6, shape: 'petal', gravity: 0.025, life: 1400 }); A.P(45, { angle: 0, spread: FULL, speed: 2.4, shape: 'heart', scale: 0.7, life: 950 }); A.K(300); A.F(0.22); },
      ],
    };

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
      slash(breath, phase, formIdx) {
        const f = this.focus();
        const ph = Math.max(1, phase || 1);
        const style = breath.style || breath.key;
        const list = MOTIONS[breath.key];
        if (list && formIdx != null && list[formIdx]) {
          // 招式专属编排：粒子基数也随招式形态走
          this.spawn(breath, ph === 1 ? 36 : ph === 2 ? 70 : 120, f.x, f.y, 1 + ph * 0.25);
          list[formIdx](mkFxApi(this, breath, f, ph), breath, f, ph);
        } else {
          // 备用随机刀痕（未指定招式时，用于连携副呼吸法）
          const layers = this.reduce ? 1 : 1 + Math.floor(Math.random() * (ph + 1));
          const flip = Math.random() < 0.5 ? 1 : -1;
          const base = (-1.15 + Math.random() * 2.3) * flip;
          for (let i = 0; i < layers; i++) {
            this.add({ kind: 'slash', style, seed: Math.random() * 1000, dur: 380 + ph * 80 + i * 90,
              color: i % 2 ? breath.c3 : breath.c1, color2: breath.c2, width: (this.reduce ? 5 : 11 - i * 2) + ph,
              a: base + i * (0.06 + Math.random() * 0.12) * flip, bend: (Math.random() - 0.5) * 0.9,
              jx: (Math.random() - 0.5) * 60, jy: (Math.random() - 0.5) * 60, x: f.x, y: f.y });
          }
          this.spawn(breath, ph === 1 ? 36 : ph === 2 ? 70 : 120, f.x, f.y, 1 + ph * 0.25);
        }
        this.add({ kind: 'wave', style: breath.key, dur: 900 + ph * 220, color: breath.c1, color2: breath.c2, x: f.x, y: f.y, phase: ph });
        this.add({ kind: 'ring', dur: 640 + ph * 100, color: breath.c2, x: f.x, y: f.y, r: 34 + ph * 22 });
        if (ph >= 2) this.add({ kind: 'ring', dur: 780 + ph * 100, color: breath.c3, x: f.x, y: f.y, r: 12 + ph * 10, delay: 90 });
        if (ph >= 3 && !this.reduce) this.add({ kind: 'speed', dur: 520, color: breath.c1, seed: Math.random() * 1000 });
        this.flash = Math.max(this.flash, 0.18 + ph * 0.07);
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
        this.spawn(breath, this.reduce ? 30 : 220, f.x, f.y, 1.9);
      }
      spawn(breath, n, x, y, power = 1, dark = false, opts) {
        // 特效规模滑杆：按 cfg.fxScale 缩放粒子数（降档时 prefers-reduced-motion 仍硬封顶）
        const cap = Math.max(1, Math.round((this.reduce ? Math.min(n, 24) : n) * cfg.fxScale));
        const o = opts || {};
        for (let i = 0; i < cap; i++) {
          // 定向粒子：给了 angle 就沿该方向扇形喷射；否则四散
          const ang = o.angle != null ? o.angle + (Math.random() - 0.5) * (o.spread ?? 0.9) : Math.random() * Math.PI * 2;
          const sp = (o.speed || 1) * (1.4 + Math.random() * 5.2) * power;
          this.particles.push({
            style: breath.key, shape: o.shape, dark, x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 0.8 * power,
            life: o.life || 520 + Math.random() * (760 + power * 280), age: 0,
            size: (2.5 + Math.random() * 5.5) * (0.8 + power * 0.2) * (o.scale || 1),
            rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.22, hue: Math.random(), grav: o.gravity,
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
          pt.x += pt.vx; pt.y += pt.vy; pt.vx *= 0.985; pt.vy = pt.vy * 0.985 + (pt.grav != null ? pt.grav : (pt.style === 'flame' ? -0.075 : pt.style === 'stone' ? 0.11 : 0.025));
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
        } else if (e.kind === 'arc') {
          const grow = 0.42 + 0.58 * Math.min(1, p * 1.9);
          const r = e.inward ? e.r * (1.14 - 0.72 * Math.min(1, p * 1.5)) : e.r * grow;
          const end = e.a0 + (e.a1 - e.a0) * Math.min(1, p * 2.3);
          ctx.shadowColor = e.color; ctx.shadowBlur = 26;
          const pass = (col, wd) => { ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, wd); ctx.beginPath(); ctx.arc(e.x, e.y, r, e.a0, end); ctx.stroke(); };
          pass(e.color, e.width); pass(e.color2, e.width * 0.45); pass('#ffffff', Math.max(1.2, e.width * 0.22));
          ctx.shadowBlur = 0;
        } else if (e.kind === 'beam') {
          const L = e.len * Math.min(1, p * 2.5);
          const tx = e.x + Math.cos(e.a) * L, ty = e.y - Math.sin(e.a) * L;
          ctx.lineCap = 'round'; ctx.shadowColor = e.color; ctx.shadowBlur = 24;
          const pass = (col, wd) => {
            ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, wd); ctx.beginPath();
            if (e.lightning) {
              const seg = 8; ctx.moveTo(e.x, e.y);
              for (let i = 1; i <= seg; i++) {
                const t = i / seg; const j = i === seg ? 0 : (Math.random() - 0.5) * 26;
                ctx.lineTo(e.x + Math.cos(e.a) * L * t - Math.sin(e.a) * j, e.y - Math.sin(e.a) * L * t - Math.cos(e.a) * j);
              }
            } else { ctx.moveTo(e.x, e.y); ctx.lineTo(tx, ty); }
            ctx.stroke();
          };
          pass(e.color, e.width); pass(e.color2, e.width * 0.5); pass('#ffffff', Math.max(1, e.width * 0.25));
          ctx.fillStyle = e.color2; ctx.globalAlpha *= 0.8; ctx.beginPath(); ctx.arc(tx, ty, 4 + e.width * 0.5 * (1 - p), 0, Math.PI * 2); ctx.fill();
          ctx.shadowBlur = 0;
        } else if (e.kind === 'wave') this.drawWave(ctx, e, p, w, h);
        else if (e.kind === 'ultimate') this.drawUltimate(ctx, e, p, w, h);
      }
      drawSlash(ctx, e, p, w, h) {
        const len = Math.min(w, h) * 1.2 * (e.len || 1);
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
        if (pt.shape === 'debris') {
          // 碎屑：风为青灰、岩为土黄、兽为蓝灰、雷为焦灰
          const dc = pt.style === 'stone' ? (pt.hue > 0.5 ? '#d9cdb8' : '#a89880') : pt.style === 'beast' ? (pt.hue > 0.5 ? '#eef3f6' : '#a9c7d9') : pt.style === 'thunder' ? (pt.hue > 0.5 ? '#b9c4c6' : '#8d9c9f') : (pt.hue > 0.5 ? '#cfe0d8' : '#8eab9d');
          ctx.fillStyle = dc; ctx.save(); ctx.translate(pt.x, pt.y); ctx.rotate(pt.rot);
          ctx.beginPath(); ctx.moveTo(-s, -s * 0.45); ctx.lineTo(s * 0.7, -s * 0.7); ctx.lineTo(s, s * 0.35); ctx.lineTo(-s * 0.5, s * 0.7); ctx.closePath(); ctx.fill(); ctx.restore();
        } else if (pt.shape === 'dust') {
          ctx.fillStyle = pt.hue > 0.5 ? 'rgba(232,226,214,0.34)' : 'rgba(196,188,176,0.28)';
          ctx.beginPath(); ctx.arc(pt.x, pt.y, s * 2.2 * fade, 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = fade * 0.22; ctx.beginPath(); ctx.arc(pt.x, pt.y, s * 3.2 * fade, 0, Math.PI * 2); ctx.fill();
        } else if (pt.shape === 'smoke') {
          ctx.fillStyle = pt.hue > 0.5 ? 'rgba(48,60,68,0.5)' : 'rgba(84,92,96,0.42)';
          ctx.beginPath(); ctx.arc(pt.x, pt.y, s * 2.4 * fade, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(pt.x - pt.vx * 1.6, pt.y - pt.vy * 1.6 - s, s * 1.8 * fade, 0, Math.PI * 2); ctx.fill();
        } else if (pt.shape === 'scale') {
          ctx.fillStyle = pt.hue > 0.5 ? '#ffd0e8' : '#c39df5';
          ctx.save(); ctx.translate(pt.x, pt.y); ctx.rotate(pt.rot);
          ctx.beginPath(); ctx.ellipse(-s * 0.45, 0, s * 0.75, s * 0.3, 0.5, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.ellipse(s * 0.45, 0, s * 0.75, s * 0.3, -0.5, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        } else if (pt.shape === 'venom') {
          ctx.strokeStyle = pt.hue > 0.5 ? '#b58cff' : '#7b46d9'; ctx.lineWidth = Math.max(1.2, s * 0.85); ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(pt.x - pt.vx * 2.6, pt.y - pt.vy * 2.6);
          ctx.quadraticCurveTo(pt.x + Math.sin(pt.rot) * s * 2.4, pt.y - Math.cos(pt.rot) * s * 2.4, pt.x, pt.y); ctx.stroke();
        } else if (pt.shape === 'blood') {
          ctx.fillStyle = pt.hue > 0.5 ? '#c2182f' : '#8e0f22';
          ctx.beginPath(); ctx.ellipse(pt.x, pt.y, s * 0.55, s * 1.0, Math.atan2(pt.vy, pt.vx) - 1.57, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = 'rgba(255,190,196,0.55)'; ctx.beginPath(); ctx.arc(pt.x - s * 0.16, pt.y - s * 0.32, s * 0.2, 0, Math.PI * 2); ctx.fill();
        } else if (pt.shape === 'moonblade') {
          ctx.save(); ctx.shadowColor = '#a98cff'; ctx.shadowBlur = 14;
          ctx.strokeStyle = pt.hue > 0.5 ? '#efebff' : '#b9a4ff'; ctx.lineWidth = Math.max(2, s * 1.05);
          ctx.beginPath(); ctx.arc(pt.x, pt.y, s * 2.4, pt.rot, pt.rot + 3.3); ctx.stroke();
          ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = Math.max(1, s * 0.3);
          ctx.beginPath(); ctx.arc(pt.x, pt.y, s * 2.15, pt.rot + 0.25, pt.rot + 3.05); ctx.stroke(); ctx.restore();
        } else if (pt.shape === 'drop') {
          ctx.fillStyle = pt.hue > 0.5 ? '#bfeeff' : '#66d4ff'; ctx.beginPath(); ctx.ellipse(pt.x, pt.y, s * 0.55, s * 1.05, Math.atan2(pt.vy, pt.vx) - 1.57, 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = fade * 0.3; ctx.beginPath(); ctx.arc(pt.x, pt.y, s * 1.5, 0, Math.PI * 2); ctx.fill();
        } else if (pt.shape === 'spark') {
          ctx.strokeStyle = pt.hue > 0.5 ? '#fff3b0' : '#ffe14a'; ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.moveTo(pt.x - s, pt.y); ctx.lineTo(pt.x + s, pt.y); ctx.moveTo(pt.x, pt.y - s); ctx.lineTo(pt.x, pt.y + s); ctx.stroke();
          ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(pt.x, pt.y, s * 0.32, 0, Math.PI * 2); ctx.fill();
        } else if (pt.shape === 'ember') {
          ctx.fillStyle = pt.hue > 0.5 ? '#ffd27a' : '#ff7a2f'; ctx.beginPath(); ctx.arc(pt.x, pt.y, s * 0.62, 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = fade * 0.3; ctx.beginPath(); ctx.arc(pt.x, pt.y, s * 1.7, 0, Math.PI * 2); ctx.fill();
        } else if (pt.shape === 'shard') {
          ctx.fillStyle = pt.hue > 0.5 ? '#ffc76b' : '#c87628'; ctx.save(); ctx.translate(pt.x, pt.y); ctx.rotate(pt.rot);
          ctx.beginPath(); ctx.moveTo(-s, -s * 0.5); ctx.lineTo(s * 0.8, -s * 0.7); ctx.lineTo(s, s * 0.5); ctx.lineTo(-s * 0.6, s * 0.7); ctx.closePath(); ctx.fill(); ctx.restore();
        } else if (pt.shape === 'petal') {
          ctx.fillStyle = pt.hue > 0.5 ? '#ffc2d6' : '#ff7fa8'; ctx.save(); ctx.translate(pt.x, pt.y); ctx.rotate(pt.rot);
          ctx.beginPath(); ctx.ellipse(0, 0, s * 0.95, s * 0.42, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        } else if (pt.shape === 'heart') {
          ctx.fillStyle = pt.hue > 0.5 ? '#ff8fb6' : '#ff3f7f'; heartPath(pt.x, pt.y, s * 0.85);
        } else if (pt.shape === 'butterfly') {
          ctx.fillStyle = pt.hue > 0.5 ? '#ffd0e8' : '#c39df5'; ctx.save(); ctx.translate(pt.x, pt.y); ctx.rotate(pt.rot);
          ctx.beginPath(); ctx.ellipse(-s * 0.6, 0, s * 0.85, s * 0.42, 0.5, 0, Math.PI * 2); ctx.ellipse(s * 0.6, 0, s * 0.85, s * 0.42, -0.5, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        } else if (pt.shape === 'note') {
          ctx.strokeStyle = pt.hue > 0.5 ? '#fff3c4' : '#ffd76a'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(pt.x, pt.y, s * 0.75, 0, Math.PI * 2); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(pt.x + s * 0.75, pt.y); ctx.lineTo(pt.x + s * 0.75, pt.y - s * 1.4); ctx.stroke();
        } else if (pt.shape === 'leaf') {
          ctx.fillStyle = pt.hue > 0.5 ? '#bff5d0' : '#4fd08a'; ctx.save(); ctx.translate(pt.x, pt.y); ctx.rotate(pt.rot);
          ctx.beginPath(); ctx.ellipse(0, 0, s * 0.95, s * 0.4, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        } else if (pt.shape === 'claw') {
          ctx.strokeStyle = pt.style === 'beast' ? (pt.hue > 0.5 ? '#eef3f6' : '#a9c7d9') : pt.style === 'wind' ? (pt.hue > 0.5 ? '#e6fff2' : '#7dffb0') : (pt.hue > 0.5 ? '#ffe0b0' : '#ffb36b'); ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(pt.x - s * 0.8, pt.y + s * 0.5); ctx.lineTo(pt.x + s * 0.4, pt.y - s * 0.8);
          ctx.moveTo(pt.x - s * 0.1, pt.y + s * 0.5); ctx.lineTo(pt.x + s, pt.y - s * 0.5); ctx.stroke();
        } else if (pt.shape === 'serpent') {
          ctx.strokeStyle = pt.hue > 0.5 ? '#d8b8ff' : '#9a6cff'; ctx.lineWidth = s * 0.6; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(pt.x - s * 1.4, pt.y + s * 0.6); ctx.quadraticCurveTo(pt.x, pt.y - s * 1.3, pt.x + s * 1.4, pt.y + s * 0.5); ctx.stroke();
        } else if (pt.shape === 'crescent') {
          ctx.strokeStyle = pt.hue > 0.5 ? '#f0ecff' : '#c9d8ff'; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.arc(pt.x, pt.y, s * 1.05, pt.rot, pt.rot + 3.6); ctx.stroke();
        } else if (pt.shape === 'mist') {
          ctx.fillStyle = pt.style === 'mist' ? (pt.hue > 0.5 ? 'rgba(244,240,250,0.34)' : 'rgba(196,184,214,0.26)') : pt.style === 'water' ? (pt.hue > 0.5 ? 'rgba(225,246,255,0.30)' : 'rgba(150,214,255,0.24)') : (pt.hue > 0.5 ? 'rgba(214,180,255,0.36)' : 'rgba(154,108,255,0.30)');
          ctx.beginPath(); ctx.arc(pt.x, pt.y, s * 2.8 * fade, 0, Math.PI * 2); ctx.fill();
        } else if (pt.style === 'flame') {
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
        loadCfg();
        this.soundOn = cfg.sound;
        this.sound.on = cfg.sound;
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
.dshb-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;z-index:8;pointer-events:none}
.dshb-ultra{position:absolute;inset:0;opacity:0;z-index:7;pointer-events:none;background:radial-gradient(circle at 50% 48%, color-mix(in srgb, var(--b1) 22%, transparent), transparent 58%), linear-gradient(transparent 0 49.6%, rgba(255,255,255,.18) 50%, transparent 50.4%);transition:opacity .12s}
.dshb-shell.ult .dshb-ultra{opacity:1}
.dshb-shell.ult .dshb-ultra{animation:dshbUltra 2.5s ease-out both}
@keyframes dshbUltra{0%{opacity:0}8%{opacity:1}45%{opacity:.55}100%{opacity:0}}
.dshb-title{position:absolute;z-index:9;right:4vw;top:12vh;max-width:min(46vw,680px);text-align:right;opacity:0;pointer-events:none;color:var(--b3);transform-origin:100% 50%;filter:drop-shadow(0 2px 4px rgba(0,0,0,.85)) drop-shadow(0 0 18px var(--b1));}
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
.dshb-speech{position:absolute;z-index:9;left:5vw;top:14vh;max-width:min(40vw,480px);padding:9px 14px 10px;background:linear-gradient(180deg,rgba(16,10,22,var(--ui-a,.9)),rgba(10,7,16,calc(var(--ui-a,.9) * .9)));border-left:3px solid var(--b1);border-radius:0 6px 6px 0;color:#f4f0ff;font-family:"Noto Serif SC","Songti SC",serif;font-size:15px;line-height:1.5;letter-spacing:.03em;opacity:0;transform:translateX(-12px);transition:opacity var(--fade) ease,transform var(--fade) ease;box-shadow:0 8px 30px rgba(0,0,0,.35);pointer-events:none}
.dshb-speech.show{opacity:1;transform:none}
.dshb-speech b{color:var(--b1);font-weight:700}
.dshb-result{position:absolute;z-index:9;left:50%;top:64vh;transform:translate(-50%,8px) skewX(-6deg);padding:7px 20px 8px;background:linear-gradient(90deg,transparent,rgba(10,6,18,var(--ui-a,.84)) 12% 88%,transparent);border-top:1px solid var(--b1);border-bottom:1px solid var(--b1);text-align:center;color:#fff;opacity:0;transition:opacity .22s,transform .22s;pointer-events:none;max-width:min(64vw,720px)}
.dshb-result.show{opacity:1;transform:translate(-50%,0) skewX(-6deg)}
.dshb-result b{font-family:"Noto Serif SC","Songti SC",serif;font-size:17px;letter-spacing:.1em;color:var(--b1)}
.dshb-result.ok b{color:#9cffb8}.dshb-result.bad b{color:#ff7474}
.dshb-result p{margin:3px 0 0;font-size:12px;opacity:.78;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dshb-hud{position:absolute;right:18px;bottom:18px;display:flex;flex-direction:column;align-items:flex-end;gap:8px;pointer-events:auto;z-index:2}
.dshb-pill{display:flex;align-items:center;gap:8px;max-width:min(70vw,340px);padding:7px 12px 7px 10px;border:1px solid color-mix(in srgb,var(--b1) 45%,rgba(255,255,255,.15));border-radius:999px;background:rgba(14,9,22,var(--ui-a,.78));color:#f4f0ff;font:inherit;font-size:12px;letter-spacing:.03em;cursor:pointer;backdrop-filter:blur(10px);box-shadow:0 6px 22px rgba(0,0,0,.28);transition:border-color .2s,transform .2s}
.dshb-pill:hover{border-color:var(--b1);transform:translateY(-1px)}
.dshb-orb{width:9px;height:9px;flex:none;border-radius:50%;background:var(--b1);box-shadow:0 0 0 0 var(--b1);animation:dshbOrb 2.6s ease-out infinite}
@keyframes dshbOrb{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--b1) 55%,transparent)}70%,100%{box-shadow:0 0 0 8px transparent}}
.dshb-pill span:nth-child(2){font-family:"Noto Serif SC","Songti SC",serif;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dshb-pill small{opacity:.6;flex:none}
.dshb-panel{display:none;flex-direction:column;width:min(90vw,380px);max-height:62vh;overflow:hidden;background:rgba(12,8,20,var(--ui-a,.94));border:1px solid color-mix(in srgb,var(--b1) 35%,rgba(255,255,255,.12));border-radius:10px;padding:12px 12px 8px;color:#f4f0ff;box-shadow:0 16px 50px rgba(0,0,0,.45);backdrop-filter:blur(14px)}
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
.dshb-test{display:inline-flex}
.dshb-tests button{padding:3px 7px;border:1px solid rgba(255,255,255,.14);border-radius:4px;background:rgba(255,255,255,.04);color:#e8e2f5;font:inherit;font-size:10px;cursor:pointer;transition:border-color .15s,background .15s}
.dshb-tests button:hover,.dshb-tests button:focus-visible,.dshb-tests button.open{border-color:var(--b1);background:color-mix(in srgb,var(--b1) 14%,transparent);outline:none}
.dshb-tests button b{font-family:"Noto Serif SC","Songti SC",serif;font-size:12px;margin-right:3px}
.dshb-fly{position:absolute;z-index:6;width:272px;max-height:min(66vh,540px);overflow:auto;padding:6px;border-radius:10px;border:1px solid color-mix(in srgb,var(--fc) 48%,rgba(255,255,255,.12));background:linear-gradient(180deg,rgba(17,11,27,var(--ui-a,.98)),rgba(8,6,14,var(--ui-a,.98)));color:#efe8ff;box-shadow:0 18px 48px rgba(0,0,0,.62),0 0 0 1px rgba(0,0,0,.45),inset 0 0 30px color-mix(in srgb,var(--fc) 7%,transparent);backdrop-filter:blur(16px);pointer-events:auto;scrollbar-width:thin;scrollbar-color:color-mix(in srgb,var(--fc) 55%,#2a2140) transparent;color-scheme:dark}
.dshb-fly[hidden]{display:none}
.dshb-fly::-webkit-scrollbar{width:6px}
.dshb-fly::-webkit-scrollbar-thumb{background:color-mix(in srgb,var(--fc) 45%,#2a2140);border-radius:3px}
.dshb-fly::-webkit-scrollbar-track{background:transparent}
.dshb-fly-head{display:flex;align-items:center;gap:9px;padding:5px 6px 8px;border-bottom:1px solid color-mix(in srgb,var(--fc) 22%,transparent);margin-bottom:4px}
.dshb-fly-k{width:34px;height:34px;flex:none;display:flex;align-items:center;justify-content:center;border-radius:8px;font-family:"Noto Serif SC","Songti SC",serif;font-size:21px;font-weight:900;color:var(--fc);background:color-mix(in srgb,var(--fc) 12%,transparent);border:1px solid color-mix(in srgb,var(--fc) 38%,transparent);text-shadow:0 0 14px color-mix(in srgb,var(--fc) 55%,transparent)}
.dshb-fly-head strong{display:block;font-size:13px;font-family:"Noto Serif SC","Songti SC",serif;letter-spacing:.05em;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dshb-fly-head small{display:block;font-size:11px;opacity:.62;margin-top:2px}
.dshb-fly-list{display:flex;flex-direction:column;gap:1px}
.dshb-fly button{display:flex;align-items:center;gap:8px;width:100%;padding:7px 8px;border:0;border-radius:6px;background:transparent;color:#e4dcf5;font:inherit;font-size:12px;line-height:1.35;text-align:left;cursor:pointer;transition:background .12s,color .12s,transform .12s}
.dshb-fly button:hover,.dshb-fly button:focus-visible{background:color-mix(in srgb,var(--fc) 17%,rgba(255,255,255,.04));color:#fff;transform:translateX(2px);outline:none}
.dshb-fly button.cur{background:color-mix(in srgb,var(--fc) 22%,rgba(255,255,255,.04));color:#fff;box-shadow:inset 2px 0 0 var(--fc)}
.dshb-fly button.cur .go{opacity:.95}
.dshb-fly button .no{flex:none;min-width:20px;font-size:11px;font-weight:700;color:var(--fc);opacity:.9;font-variant-numeric:tabular-nums}
.dshb-fly button .nm{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dshb-fly button .go{flex:none;font-size:10px;opacity:.42;letter-spacing:.08em}
.dshb-fly button:hover .go,.dshb-fly button:focus-visible .go{opacity:.9}
.dshb-fly button.ult{margin-top:3px;border-top:1px solid color-mix(in srgb,var(--fc) 24%,transparent);border-radius:0 0 6px 6px;padding-top:9px;background:linear-gradient(90deg,color-mix(in srgb,var(--fc) 11%,transparent),transparent 72%);font-family:"Noto Serif SC","Songti SC",serif;font-weight:700;color:#fff}
.dshb-fly button.ult .go{color:var(--fc);opacity:.85;font-family:inherit}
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
                  <div class="dshb-cap" style="margin-top:9px">招式演示 · 点击呼吸法展开招式列表，点选任意一招（或奥义）单独演示</div>
                  <div class="dshb-tests"></div>
                </div>
                <div class="dshb-set">
                  <div class="dshb-scope-wrap"><span>生效范围</span><div class="dshb-scope">
                    <button type="button" data-scope="thirdparty">仅第三方插件</button>
                    <button type="button" data-scope="all">所有工具<br><small>含 DSH 核心工具</small></button>
                  </div></div>
                  <label><span>特效停留</span><input type="range" class="dshb-dfx" min="600" max="5000" step="100"><b class="dshb-dfxv"></b></label>
                  <label><span>台词停留</span><input type="range" class="dshb-dsp" min="800" max="8000" step="200"><b class="dshb-dspv"></b></label>
                  <label><span>界面透明度</span><input type="range" class="dshb-alpha" min="0" max="70" step="5"><b class="dshb-alphav"></b></label>
                  <label><span>特效规模</span><input type="range" class="dshb-fxscale" min="40" max="200" step="10"><b class="dshb-fxscalev"></b></label>
                  <p class="dshb-note">停留时间到后自动淡出；特效规模按百分比缩放粒子数，低配可调低。悬浮球可拖动，位置自动记住。</p>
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
          </div>
          <div class="dshb-fly" role="menu" aria-label="招式列表" hidden></div>`;
        this.root.appendChild(this.shell);
        this.canvas = this.shell.querySelector('.dshb-canvas');
        this.title = this.shell.querySelector('.dshb-title');
        this.speech = this.shell.querySelector('.dshb-speech');
        this.result = this.shell.querySelector('.dshb-result');
        this.sr = this.shell.querySelector('.dshb-sr');
        this.pill = this.shell.querySelector('.dshb-pill');
        this.hud = this.shell.querySelector('.dshb-hud');
        this.panel = this.shell.querySelector('.dshb-panel');
        this.rows = this.shell.querySelector('.dshb-rows');
        this.soundBtn = this.shell.querySelector('.dshb-sound');
        this.grid = this.shell.querySelector('.dshb-grid');
        this.tests = this.shell.querySelector('.dshb-tests');
        this.fly = this.shell.querySelector('.dshb-fly');
        this.scopeBtns = Array.from(this.shell.querySelectorAll('.dshb-scope button'));
        this.dfx = this.shell.querySelector('.dshb-dfx');
        this.dsp = this.shell.querySelector('.dshb-dsp');
        this.alpha = this.shell.querySelector('.dshb-alpha');
        this.dfxv = this.shell.querySelector('.dshb-dfxv');
        this.dspv = this.shell.querySelector('.dshb-dspv');
        this.alphav = this.shell.querySelector('.dshb-alphav');
        this.fxscale = this.shell.querySelector('.dshb-fxscale');
        this.fxscalev = this.shell.querySelector('.dshb-fxscalev');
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
          return `<span class="dshb-test"><button type="button" data-test="${k}" aria-haspopup="menu" aria-expanded="false" title="点击选招 · ${esc(b.cn)}（${esc(CHARS[b.char].name)}）"><b style="color:${b.c1}">${esc(b.kanji)}</b></button></span>`;
        }).join('');
        this.dlgCharSel.innerHTML = BREATH_ORDER.map((k) => {
          const b = BREATHS[k];
          return `<option value="${k}">${esc(b.cn)} · ${esc(CHARS[b.char].name)}</option>`;
        }).join('');
        this.fx = new Fx(this.canvas);
        this.pill.addEventListener('click', () => {
          if (Date.now() - (this._dragAt || 0) < 300) return; // 刚拖完，吞掉 click
          this.panelOpen = !this.panelOpen;
          this.panel.classList.toggle('open', this.panelOpen);
          this.pill.setAttribute('aria-expanded', String(this.panelOpen));
          if (this.panelOpen) this.renderRows(); else this.flyHide(true);
        });
        this.pill.addEventListener('dblclick', () => {
          cfg.pillX = null; cfg.pillY = null;
          saveCfg(); this.applyPillPos();
        });
        // 悬浮球拖拽：按住 pill 超过阈值才移动，位置存进配置（跨设备同步）；轻点仍开面板
        this._pillDrag = (e) => {
          if (e.button !== 0) return;
          const hud = this.hud;
          const startX = e.clientX, startY = e.clientY;
          const rect = hud.getBoundingClientRect();
          const ox = startX - rect.left, oy = startY - rect.top;
          let moved = false;
          const move = (ev) => {
            if (!moved && Math.hypot(ev.clientX - startX, ev.clientY - startY) < 5) return;
            moved = true;
            const x = Math.max(0, Math.min(window.innerWidth - rect.width, ev.clientX - ox));
            const y = Math.max(0, Math.min(window.innerHeight - rect.height, ev.clientY - oy));
            hud.style.right = 'auto'; hud.style.bottom = 'auto';
            hud.style.left = `${x}px`; hud.style.top = `${y}px`;
          };
          const up = () => {
            document.removeEventListener('pointermove', move);
            document.removeEventListener('pointerup', up);
            document.removeEventListener('pointercancel', up);
            if (moved) {
              const r = hud.getBoundingClientRect();
              cfg.pillX = Math.round(r.left); cfg.pillY = Math.round(r.top);
              saveCfg();
              this._dragAt = Date.now();
            }
          };
          document.addEventListener('pointermove', move);
          document.addEventListener('pointerup', up);
          document.addEventListener('pointercancel', up);
        };
        this.pill.addEventListener('pointerdown', this._pillDrag);
        this.applyPillPos();
        // 演示快捷键：面板打开且焦点不在输入控件时，数字 1-9 演示当前呼吸法对应招式，0 = 奥义
        this._hotkey = (e) => {
          if (!this.panelOpen || e.ctrlKey || e.altKey || e.metaKey) return;
          if (!/^[0-9]$/.test(e.key)) return;
          const t = e.target;
          if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
          const key = this.fly.dataset.key || cfg.picked[0] || BREATH_ORDER[0];
          const breath = BREATHS[key]; if (!breath) return;
          e.preventDefault();
          const n = Number(e.key);
          if (n === 0) this.demoMove(key, breath.forms.length);
          else if (n <= breath.forms.length) this.demoMove(key, n - 1);
        };
        document.addEventListener('keydown', this._hotkey);
        this.soundBtn.addEventListener('click', () => {
          if (!this.sound.enable()) return;
          this.soundOn = !this.soundOn; this.sound.on = this.soundOn;
          cfg.sound = this.soundOn; saveCfg();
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
        // 招式菜单只在点击（或键盘下箭头）后展开，鼠标滑过不会切换；再点同一键、点外面或按 Esc 收起
        this.tests.addEventListener('click', (e) => {
          const btn = e.target.closest('button[data-test]'); if (!btn) return;
          const key = btn.dataset.test;
          if (!this.fly.hidden && this.fly.dataset.key === key && this.flyPinned) { this.flyHide(true); return; }
          this.flyShow(key, btn);
        });
        this.tests.addEventListener('keydown', (e) => {
          if (e.key !== 'ArrowDown') return;
          const btn = e.target.closest('button[data-test]'); if (!btn) return;
          e.preventDefault();
          this.flyShow(btn.dataset.test, btn);
          const first = this.fly.querySelector('button'); if (first) first.focus();
        });
        this.fly.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') { this.flyHide(true); const cur = this.tests.querySelector('button[data-test].open'); if (cur) cur.focus(); }
        });
        this.fly.addEventListener('click', (e) => {
          const item = e.target.closest('button[data-fk]'); if (!item) return;
          const key = item.dataset.fk, fi = item.dataset.fi;
          // 点选招式后菜单保持展开，方便连续演示其它招式；收起由再点字键 / 点外部 / Esc 触发
          this.fly.querySelectorAll('button[data-fk]').forEach((x) => x.classList.toggle('cur', x === item));
          this.demoMove(key, fi === 'ult' ? BREATHS[key].forms.length : Number(fi));
        });
        this._flyOutside = (e) => {
          if (this.fly.hidden || !e.target.closest) return;
          if (e.target.closest('.dshb-fly') || e.target.closest('.dshb-tests')) return;
          this.flyHide(true);
        };
        document.addEventListener('pointerdown', this._flyOutside, true);
        this.scopeBtns.forEach((btn) => btn.addEventListener('click', () => { cfg.scope = btn.dataset.scope; saveCfg(); this.renderScope(); }));
        this.dfx.addEventListener('input', () => { cfg.dwellFx = Number(this.dfx.value); saveCfg(); this.renderDwell(); });
        this.dsp.addEventListener('input', () => { cfg.dwellSpeech = Number(this.dsp.value); saveCfg(); this.renderDwell(); });
        this.alpha.addEventListener('input', () => { cfg.uiAlpha = Number(this.alpha.value); saveCfg(); this.renderDwell(); });
        this.fxscale.addEventListener('input', () => { cfg.fxScale = Number(this.fxscale.value) / 100; saveCfg(); this.renderDwell(); });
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
        if (this.tab !== 'config') this.flyHide(true);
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
        this.alpha.value = String(cfg.uiAlpha); this.alphav.textContent = `${cfg.uiAlpha}%`;
        this.fxscale.value = String(Math.round(cfg.fxScale * 100)); this.fxscalev.textContent = `${Math.round(cfg.fxScale * 100)}%`;
        this.shell.style.setProperty('--ui-a', String((100 - cfg.uiAlpha) / 100));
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
        if (snap.config) this.applyRemoteCfg(snap.config);
        for (const ev of snap.history) this.pushLog(ev, false);
        this.renderRows(); this.renderPill();
      }
      applyRemoteCfg(remote) {
        const next = normCfg(remote);
        const changed = JSON.stringify(next) !== JSON.stringify(cfg);
        cfg = next;
        this.soundOn = cfg.sound; this.sound.on = cfg.sound;
        if (!changed) return;
        this.renderSound(); this.renderChoose(); this.renderDwell(); this.applyPillPos();
      }
      applyPillPos() {
        if (!this.hud) return;
        if (cfg.pillX != null && cfg.pillY != null) {
          this.hud.style.right = 'auto'; this.hud.style.bottom = 'auto';
          this.hud.style.left = `${cfg.pillX}px`; this.hud.style.top = `${cfg.pillY}px`;
        } else {
          this.hud.style.left = ''; this.hud.style.top = '';
          this.hud.style.right = ''; this.hud.style.bottom = '';
        }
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
        if (ev.kind === 'config') { this.applyRemoteCfg(ev.config); return; }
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
        const idx0 = (Math.max(1, ev.turnCount || 1) - 1) % breath.forms.length;
        const move = breath.forms[idx0];
        keys.forEach((k, idx) => {
          const b = BREATHS[k];
          const bi = (Math.max(1, ev.turnCount || 1) - 1) % b.forms.length;
          if (idx === 0) this.fx.slash(b, phase, bi);
          else this.later(() => this.fx.slash(b, Math.max(1, phase - 1), bi), idx * 130);
        });
        this.sound.call(phase, breath);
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
        this.sound.ultimate(breath);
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
      flyShow(key, btn) {
        const breath = BREATHS[key]; if (!breath) return;
        const fl = this.fly;
        if (fl.dataset.key !== key) {
          fl.dataset.key = key;
          fl.style.setProperty('--fc', breath.c1);
          fl.innerHTML =
            `<div class="dshb-fly-head"><span class="dshb-fly-k">${esc(breath.kanji)}</span><div><strong>${esc(breath.cn)} · ${esc(CHARS[breath.char].name)}</strong><small>原作招式 ${breath.forms.length} 项 + 奥义 · 点选即演示</small></div></div><div class="dshb-fly-list">` +
            breath.forms.map((f, i) => `<button type="button" role="menuitem" data-fk="${key}" data-fi="${i}"><span class="no">${String(i + 1).padStart(2, '0')}</span><span class="nm">${esc(f)}</span><span class="go">演示</span></button>`).join('') +
            `<button type="button" role="menuitem" class="ult" data-fk="${key}" data-fi="ult"><span class="no">奥</span><span class="nm">${esc(breath.ult)}</span><span class="go">奥义</span></button></div>`;
        }
        this.flyPinned = true;
        fl.hidden = false;
        // 贴着按键弹出：下方空间不够就翻到上方，并夹在视口内（面板 overflow 不会裁剪这里）
        const r = btn.getBoundingClientRect();
        const pad = 8, vw = window.innerWidth, vh = window.innerHeight, w = Math.min(272, vw - pad * 2);
        fl.style.width = `${w}px`;
        const fh = fl.offsetHeight || 320;
        const left = Math.min(vw - w - pad, Math.max(pad, r.left - 8));
        const below = vh - r.bottom - pad * 2;
        const above = r.top - pad * 2;
        const top = (below < fh && above > fh) ? Math.max(pad, r.top - fh - 8) : Math.min(vh - fh - pad, r.bottom + 8);
        fl.style.left = `${left}px`;
        fl.style.top = `${Math.max(pad, top)}px`;
        this.tests.querySelectorAll('button[data-test]').forEach((x) => {
          const on = x.dataset.test === key;
          x.classList.toggle('open', on); x.setAttribute('aria-expanded', String(on));
        });
      }
      flyHide(force) {
        if (!this.fly || this.fly.hidden) return;
        if (this.flyPinned && !force) return;
        this.fly.hidden = true; this.flyPinned = false; this.fly.dataset.key = '';
        if (this.tests) this.tests.querySelectorAll('button[data-test]').forEach((x) => { x.classList.remove('open'); x.setAttribute('aria-expanded', 'false'); });
      }
      demoMove(key, fi) {
        const breath = BREATHS[key]; if (!breath) return;
        if (fi >= breath.forms.length) { this.playUltimate(breath, 1, '招式演示'); return; }
        const ev = { origin: 'demo', label: '招式演示', actionKind: 'tool', tool: 'demo', arg: '演示', turnCount: fi + 1, phase: 2 };
        this.playAttack(ev, [key], breath, 2);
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
        document.removeEventListener('pointerdown', this._flyOutside, true);
        if (this._pillDrag) this.pill.removeEventListener('pointerdown', this._pillDrag);
        if (this._hotkey) document.removeEventListener('keydown', this._hotkey);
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

export type AvatarStyle = {
  glyph: string;
  background: string;
  color: string;
};

export type Person = {
  name: string;
  handle: string;
  avatar?: AvatarStyle;
  judge?: boolean;
};

export type PhotoItem = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type PhotoReview = {
  photo: number;
  score: number;
  text: string;
};

export type ThreadReply = {
  id: string;
  author: Person;
  text: string;
  nested?: ThreadReply[];
};

export type PhotoPost = {
  id: string;
  author: Person;
  time: string;
  caption: string;
  prompt: string;
  photos: PhotoItem[];
  likes: number;
  replies: number;
  reposts: number;
  reviews: PhotoReview[];
  lesson?: string;
  threadReplies?: ThreadReply[];
};

const siteBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const assetPath = (path: string) => `${siteBasePath}${path}`;

const people = {
  yuting: {
    name: "雨庭",
    handle: "@yuting.studies",
    avatar: {
      glyph: "雨",
      background: "linear-gradient(145deg, #d7e8ed, #8aa8b0)",
      color: "#23434b",
    },
  },
  zhihao: {
    name: "志豪",
    handle: "@zhihao.charcoal",
    avatar: {
      glyph: "志",
      background: "linear-gradient(145deg, #dedede, #8e8e8e)",
      color: "#2b2b2b",
    },
  },
  meiting: {
    name: "美庭",
    handle: "@meiting.washes",
    avatar: {
      glyph: "美",
      background: "linear-gradient(145deg, #f7ddae, #d89669)",
      color: "#5c2d1c",
    },
  },
  kaijie: {
    name: "凱傑",
    handle: "@kaijie.paintlab",
    avatar: {
      glyph: "凱",
      background: "linear-gradient(145deg, #c9e5ed, #7195a9)",
      color: "#19384a",
    },
  },
  yixin: {
    name: "怡欣",
    handle: "@yixin.pastel",
    avatar: {
      glyph: "怡",
      background: "linear-gradient(145deg, #ead7ed, #b189b6)",
      color: "#482f4c",
    },
  },
  jianing: {
    name: "家寧",
    handle: "@jianing.value",
    avatar: {
      glyph: "家",
      background: "linear-gradient(145deg, #e7dec9, #ad9877)",
      color: "#443727",
    },
  },
  wenjie: {
    name: "文潔",
    handle: "@wenjie.inkroom",
    avatar: {
      glyph: "文",
      background: "linear-gradient(145deg, #d5e2de, #82a69c)",
      color: "#24443b",
    },
  },
  haoran: {
    name: "浩然",
    handle: "@haoran.impasto",
    avatar: {
      glyph: "浩",
      background: "linear-gradient(145deg, #e5d3ed, #8b6f9d)",
      color: "#362448",
    },
  },
  yuxuan: {
    name: "雨萱",
    handle: "@yuxuan.forms",
    avatar: {
      glyph: "萱",
      background: "linear-gradient(145deg, #d9e4f2, #8ba2c6)",
      color: "#233752",
    },
  },
  shan: {
    name: "杉杉",
    handle: "@shanshan.mixedmedia",
    avatar: {
      glyph: "杉",
      background: "linear-gradient(145deg, #e9e2c5, #a6ad72)",
      color: "#3a4021",
    },
  },
  judge: {
    name: "靜物裁判",
    handle: "@stilllife.judge",
    judge: true,
  },
} satisfies Record<string, Person>;

const image = (index: number, alt: string, width: number, height: number): PhotoItem => ({
  src: assetPath(`/photos/still-life-${String(index).padStart(2, "0")}.png`),
  alt,
  width,
  height,
});

export const posts: PhotoPost[] = [
  {
    id: "still-life-oil-pitcher",
    author: people.yuting,
    time: "18 分鐘",
    caption: "第一次把梨子和藍布放進同一張油畫裡。我想讓壺是安靜的主角，但畫到後面每個東西都很大聲。",
    prompt: "請從構圖、色彩統整和主次關係評這張，不用客氣。",
    photos: [image(1, "油畫靜物：陶壺、兩顆梨子與藍色布料，左側窗光照亮畫面。", 1536, 1024)],
    likes: 84,
    replies: 7,
    reposts: 4,
    reviews: [
      {
        photo: 1,
        score: 86,
        text: "色調統得住，藍布也確實把梨子的暖色托出來；問題是壺身太接近畫面中心，兩顆梨子又在右下形成第二個重心。把前景那顆梨再往右推一點，壺才會重新成為句子的主詞。",
      },
    ],
    lesson: "靜物不是把東西排好，而是讓每個東西知道自己在畫面裡要說多少話。",
    threadReplies: [
      {
        id: "oil-r1",
        author: people.yuting,
        text: "所以不是梨子畫得太好，是我沒有讓它退後？",
        nested: [
          {
            id: "oil-r2",
            author: people.judge,
            text: "對。材質完成度越高，越要小心它搶走構圖的工作。",
          },
        ],
      },
    ],
  },
  {
    id: "still-life-charcoal",
    author: people.zhihao,
    time: "36 分鐘",
    caption: "炭筆作業交的是明暗，不是物件清單。我自己覺得玻璃杯最像真的，老師可能會說它太黑。",
    prompt: "只看黑白關係與空間，不要被物件本身的故事帶走。",
    photos: [image(2, "炭筆靜物：深色酒瓶、玻璃杯、三顆蘋果與皺紙袋。", 1536, 1024)],
    likes: 127,
    replies: 11,
    reposts: 8,
    reviews: [
      {
        photo: 1,
        score: 78,
        text: "暗部有重量，玻璃杯的留白也有觀察到；但酒瓶和紙袋都落在同一個黑階，物件的材質差異被你自己抹平了。留一塊更乾淨的中灰給紙袋，前景的蘋果才不會像浮在桌上。",
      },
    ],
    threadReplies: [
      {
        id: "charcoal-r1",
        author: people.jianing,
        text: "杯子真的很亮，但我也覺得桌面有點消失。",
        nested: [
          {
            id: "charcoal-r2",
            author: people.judge,
            text: "亮不是問題，沒有讓亮部落地才是。反光邊緣要服務接觸面。",
          },
        ],
      },
    ],
  },
  {
    id: "still-life-watercolor",
    author: people.meiting,
    time: "1 小時",
    caption: "水彩裡最難的是不要把每一格都填滿。花瓶、雛菊和橙子，我想留住早上的空氣感。",
    prompt: "請評透明度、留白和視線動線；如果太甜也請直接說。",
    photos: [image(3, "水彩靜物：透明玻璃花瓶、白色雛菊、切開的橙子與淡色陶碗。", 1024, 1536)],
    likes: 386,
    replies: 24,
    reposts: 31,
    reviews: [
      {
        photo: 1,
        score: 91,
        text: "透明度成立，尤其瓶身裡的莖讓空間有了前後；花的白不是空白，而是被淡藍和黃托出來。下方橙子的橘色稍重，視線會在桌面停住，若把切面邊緣再收淡一點，整張會更輕。",
      },
    ],
    lesson: "留白不是沒有畫，而是讓顏色有機會呼吸。",
    threadReplies: [
      {
        id: "watercolor-r1",
        author: people.meiting,
        text: "我一直怕橙子不夠像，所以越疊越厚。",
        nested: [
          {
            id: "watercolor-r2",
            author: people.judge,
            text: "像不像已經夠了，現在要問它在整張紙裡是不是還有同樣的音量。",
          },
        ],
      },
    ],
  },
  {
    id: "still-life-acrylic",
    author: people.kaijie,
    time: "2 小時",
    caption: "我故意把銅壺畫得很厚，想讓它像一個有脾氣的角色。紅蘋果和條紋布是拿來壓住它的。",
    prompt: "請評材質、冷暖對比和邊緣；哪裡像只是炫技？",
    photos: [image(4, "壓克力靜物：拋光銅壺、紅蘋果、白碗與條紋布。", 1536, 1024)],
    likes: 219,
    replies: 13,
    reposts: 15,
    reviews: [
      {
        photo: 1,
        score: 88,
        text: "銅的反光不是靠一條白線，而是靠周圍的藍灰、紅和暗部互相反射；這點你做到了。比較可惜的是壺把在右上碰到背景的亮區，切線太接近，讓輪廓鬆掉。把背景再壓一階，厚塗就會變成結構而不只是表面。",
      },
    ],
  },
  {
    id: "still-life-pastel",
    author: people.yixin,
    time: "3 小時",
    caption: "粉彩畫桃子很容易變成漂亮的甜點廣告。我想把貝殼放進來，讓畫面有一點不舒服的硬度。",
    prompt: "請不要只評『好看』，我要知道觸感和構圖哪裡還不夠。",
    photos: [image(5, "粉彩靜物：一盤桃子、白色海螺、乾草與薰衣草色布料。", 1536, 1024)],
    likes: 71,
    replies: 6,
    reposts: 3,
    reviews: [
      {
        photo: 1,
        score: 82,
        text: "桃子的絨毛感很準，布料也有粉彩特有的粉霧；貝殼卻被畫成一個孤立的白色標本，和盤子的柔軟關係沒有接上。讓貝殼底部吃進一點紫色反光，硬度會留下，但它會回到同一個空間。",
      },
    ],
  },
  {
    id: "still-life-grisaille",
    author: people.jianing,
    time: "4 小時",
    caption: "灰階練習只留杯子、書、玻璃罐和石榴。我想知道沒有顏色之後，還能不能讓它們各自有性格。",
    prompt: "請把重點放在明度階層與物件接觸，不要稱讚氣氛。",
    photos: [image(6, "灰階油畫靜物：茶杯與碟、舊書、玻璃罐和石榴。", 1536, 1024)],
    likes: 96,
    replies: 10,
    reposts: 6,
    reviews: [
      {
        photo: 1,
        score: 89,
        text: "明度階層很穩，杯子的亮面、書的粗糙和石榴的皮都能分開；真正需要補的是書和桌面之間那條接觸線。現在書像一塊漂浮的深色幾何形，讓它的下緣再壓實，整張的重量會落下來。",
      },
    ],
  },
  {
    id: "still-life-ink",
    author: people.wenjie,
    time: "昨天",
    caption: "第一次把靜物畫成接近水墨的構成。故意留很多紙，怕老師說我畫不滿。",
    prompt: "請評空白、筆墨速度和竹盤的斜線，直接判斷這是不是完整作品。",
    photos: [image(7, "水墨設色靜物：青瓷碗、兩顆柿子、竹盤與落葉。", 1024, 1536)],
    likes: 608,
    replies: 38,
    reposts: 76,
    reviews: [
      {
        photo: 1,
        score: 94,
        text: "完整，而且完整性來自你敢讓左上空著。竹盤的斜線把柿子、青瓷和落葉串成一個落地的節奏，濕墨與乾筆也有層次。可挑的是最右下那片葉子稍微太完整，若再斷一點，空白會更有回聲。",
      },
    ],
    lesson: "畫面不必填滿；它只需要把視線送到應該停下來的地方。",
    threadReplies: [
      {
        id: "ink-r1",
        author: people.yuxuan,
        text: "所以留白不是偷懶，是構圖的一部分？",
        nested: [
          {
            id: "ink-r2",
            author: people.judge,
            text: "前提是空白的形狀也被你安排過。沒有安排的空白才叫沒畫完。",
          },
        ],
      },
    ],
  },
  {
    id: "still-life-impasto",
    author: people.haoran,
    time: "昨天",
    caption: "厚塗練習。我喜歡紫色背景把綠瓶子推出來的效果，但葡萄畫到最後有點像珠寶。",
    prompt: "請評筆觸是不是有功能，還有前後空間是否真的成立。",
    photos: [image(8, "厚塗油畫靜物：綠玻璃瓶、紅葡萄、奶油色餐巾與黃銅燭台。", 1536, 1024)],
    likes: 127,
    replies: 11,
    reposts: 8,
    reviews: [
      {
        photo: 1,
        score: 87,
        text: "筆觸大多有方向：瓶身往下，葡萄往外滾，餐巾往前折，這是有效的厚度。葡萄像珠寶的原因不是太亮，而是每顆都被同樣完整地交代；刪掉幾顆高光，群組才會重新變成一個形。",
      },
    ],
  },
  {
    id: "still-life-forms",
    author: people.yuxuan,
    time: "2 天",
    caption: "我把白瓶、藍碗、檸檬、赭色布和金屬湯匙拆成比較硬的形。想畫的是形體關係，不是漂亮靜物。",
    prompt: "請評抽象化有沒有真的改變觀看，還是只是把寫實畫得不完整。",
    photos: [image(9, "半抽象油畫靜物：白瓶、檸檬、藍碗、赭色布與鏡面湯匙。", 1536, 1536)],
    likes: 386,
    replies: 24,
    reposts: 31,
    reviews: [
      {
        photo: 1,
        score: 80,
        text: "抽象化有改變觀看，因為背景和物件開始共享同一種角度；湯匙卻突然回到很寫實的反光，變成另一套語言。要嘛把湯匙再拆成幾個面，要嘛讓它退到次要位置，現在它把畫面的語法切斷了。",
      },
    ],
  },
  {
    id: "still-life-mixed-media",
    author: people.shan,
    time: "2 天",
    caption: "最後一張用了墨線、水彩和色鉛筆。壺、杯子、剖開的梨子和皺布都是我在教室裡反覆畫過的東西。",
    prompt: "請評線條、色塊和材質是不是同一個作品裡的語言。",
    photos: [image(10, "混合媒材靜物：紅色茶壺、條紋杯、剖開的梨子與綠色布料。", 1024, 1536)],
    likes: 219,
    replies: 13,
    reposts: 15,
    reviews: [
      {
        photo: 1,
        score: 90,
        text: "線條、透明色塊和鉛筆的乾擦沒有互相打架，反而把茶壺的硬、梨子的濕和布的軟分開了。下方布料的面積略大，若裁掉一點，視線會更快回到壺與梨子的互動；但整體已經有清楚的作者選擇。",
      },
    ],
    threadReplies: [
      {
        id: "mixed-r1",
        author: people.shan,
        text: "我最怕別人說混合媒材只是把不會畫的地方遮住。",
        nested: [
          {
            id: "mixed-r2",
            author: people.judge,
            text: "遮住不是問題，沒有決定為什麼要遮才是。這張的媒材變化有在分辨觸感。",
          },
        ],
      },
    ],
  },
];

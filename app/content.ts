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
  /** Legacy fallback for reviews that have not yet been moved into Markdown. */
  text?: string;
  sections?: ReviewSection[];
  focus?: ReviewFocus;
  references?: ReviewReference[];
};

export type ReviewSection = {
  heading: string;
  paragraphs: string[];
  bullets: string[];
};

export type ReviewFocus = {
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
};

export type ReviewReference = {
  kind: "artist" | "material";
  src: string;
  alt: string;
  title: string;
  caption: string;
  sourceLabel: string;
  sourceUrl: string;
  brandPhoto?: boolean;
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
const materialAsset = (name: string) => assetPath(`/references/materials/${name}.png`);
const commonsImage = (fileName: string) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(fileName)}?width=900`;

const sources = {
  morandi: "https://commons.wikimedia.org/wiki/File:Natura_morta_di_Giorgio_Morandi.jpg",
  heda: "https://commons.wikimedia.org/wiki/File:Willem_Claesz._Heda_-_Still_Life_-_WGA11250.jpg",
  cezanne:
    "https://commons.wikimedia.org/wiki/File:Paul_C%C3%A9zanne_-_Still_Life_with_Apples_and_a_Glass_of_Wine.jpg",
  chardin:
    "https://commons.wikimedia.org/wiki/File:Still_Life_with_Peaches,_a_Silver_Goblet,_Grapes,_and_Walnuts_by_Jean-Baptiste_Sim%C3%A9on_Chardin.JPG",
  bada: "https://commons.wikimedia.org/wiki/File:%E5%85%AB%E5%A4%A7%E5%B1%B1%E4%BA%BA_%E5%8D%97%E9%AD%9A.jpg",
  turner:
    "https://commons.wikimedia.org/wiki/File:Joseph_Mallord_William_Turner_-_Kirkby_Lonsdale_Churchyard_(c.1818).jpg",
  vangogh: "https://commons.wikimedia.org/wiki/File:Still_Life_by_Vincent_van_Gogh.jpg",
  nitram: "https://nitramcharcoal.com/",
  arches:
    "https://arches-papers.com/arches-range-of-papers/watercolor-and-wet-techniques/arches-aquarelle/",
  golden: "https://goldenartistcolors.com/products/golden-artist-acrylics",
  schmincke:
    "https://www.schmincke.de/fileadmin/schmincke_input/produkte/17_Pastell/brosch%C3%BCren/95417097_Pastell_DE_EN.pdf",
  michaelHarding: "https://www.michaelharding.co.uk/",
  faberCastell:
    "https://fabercastell.com/products/pitt-artist-pen-black-wallet-of-4-567100",
} as const;

const brandImages = {
  nitram:
    "https://nitramcharcoal.com/cdn/shop/files/Shopify_Social_Sharing_Image_v1_0b59d193-d23d-47dd-ab14-63691e65c66b_1200x1200.jpg?v=1615985226",
  arches: "https://arches-papers.com/wp-content/uploads/2019/11/papier-arches-aquarelle-web.jpg",
  golden: "https://goldenartistcolors.com/static/b98edb20a2153687e3536ba8837c8bc9/c17f2/acrylic.jpg",
  faberCastell:
    "https://fabercastell.com/cdn/shop/files/uehtkrttspeasvjp8h77_a52ff6be-3e5c-4bf9-bb33-ef759fcd5cc5_large.jpg?v=1765914052",
} as const;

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
    caption: "這張是我第一次把壺、梨子和藍布當成同一個色彩系統來畫。起稿時我把壺放在正中，原本想讓它成為安靜的主角；後來梨子的暖色越畫越完整，視線反而一直往右下跑。我想知道這是物件畫得太搶，還是我一開始就沒有把構圖的主次安排好。",
    prompt: "請先用縮圖觀看，再從構圖重心、冷暖色的重量、邊緣軟硬與主次關係分析。希望你指出一個最值得重畫的地方，也說明如果只改一處，應該改哪裡。",
    photos: [image(1, "油畫靜物：陶壺、兩顆梨子與藍色布料，左側窗光照亮畫面。", 1536, 1024)],
    likes: 84,
    replies: 7,
    reposts: 4,
    reviews: [
      {
        photo: 1,
        score: 86,
        text: "先看縮圖，這張的色彩統整其實已經成立：藍布的冷色把梨子的黃綠暖色托出來，壺身也有一組偏灰的中間色，所以畫面沒有散掉。但構圖上有兩個重心：正中的壺以垂直輪廓吸引視線，右下兩顆梨又以高彩度和完整的邊緣形成第二個焦點。這也是為什麼你會覺得『每個東西都很大聲』。莫蘭迪的靜物常把物件之間的距離、色差和輪廓壓得很小，讓觀看停留在關係而不是單一物件上；你可以借用這個方法，把前景梨子的邊緣放軟、彩度降半階，再把壺向左移一點或裁掉右側空間。若要重畫，先做三張只用三個明度的大色稿，確認主次後再進入細節。",
        focus: { x: 72, y: 67, width: 23, height: 25, label: "右下第二重心" },
        references: [
          {
            kind: "artist",
            src: commonsImage("Natura morta di Giorgio Morandi.jpg"),
            alt: "Giorgio Morandi 的靜物畫 Natura morta",
            title: "莫蘭迪｜Natura morta",
            caption: "參照重點：壓低物件之間的色差與輪廓音量，讓觀看停留在關係。",
            sourceLabel: "Wikimedia Commons · 查看原作",
            sourceUrl: sources.morandi,
          },
        ],
      },
    ],
    lesson: "先把作品縮成手機縮圖或三公分色稿：如果三秒內看不出主角，問題通常不在細節，而在重心、明度或彩度的分配。",
    threadReplies: [
      {
        id: "oil-r1",
        author: people.yuting,
        text: "所以不是梨子畫得太好，而是它的完整邊緣和暖色讓它在縮圖裡先被看見？如果我只把梨子畫糊，會不會反而變成逃避構圖問題？",
        nested: [
          {
            id: "oil-r2",
            author: people.judge,
            text: "對，不能只靠把它畫模糊來補救。先做裁切和移位的簡單測試，再用降彩度、減少高光與放軟邊緣控制它的音量；材質細節應該服從重心，而不是替重心做決定。",
          },
        ],
      },
    ],
  },
  {
    id: "still-life-charcoal",
    author: people.zhihao,
    time: "36 分鐘",
    caption: "這張炭筆練習我先把酒瓶、紙袋和蘋果壓成大暗面，再用橡皮把玻璃杯和蘋果的亮部擦出來。完成後玻璃杯看起來最像真的，但整張也變得很重；我不確定這是黑白對比有效，還是暗部沒有分層。想請大家把它當成五階灰階練習來看，不要先猜物件的故事。",
    prompt: "請用五階明度分析：最黑、暗灰、中灰、亮灰與紙白各自落在哪裡？也請指出接觸陰影、投影和材質反光是否有被混在一起，最後給一個不靠增加細節的修改方法。",
    photos: [image(2, "炭筆靜物：深色酒瓶、玻璃杯、三顆蘋果與皺紙袋。", 1536, 1024)],
    likes: 127,
    replies: 11,
    reposts: 8,
    reviews: [
      {
        photo: 1,
        score: 78,
        text: "這張的問題不是黑，而是黑的功能沒有分開。酒瓶需要較深、較連續的暗面來表現圓柱體；紙袋則應該保留中灰與不規則的轉折，才能讓紙的粗糙度和瓶子的光滑度不同。現在兩者同樣黑，眼睛只收到『一大塊重量』，材質就被抹平了。玻璃杯的白線觀察得不錯，但玻璃的亮邊不等於所有輪廓都要亮；真正重要的是它與桌面接觸的位置。可以用可塑橡皮輕拍出紙袋的中灰，再用較硬的炭筆只補酒瓶最深的核心暗部。若想換材料，Nitram 木炭條的硬度分級比較容易做出穩定的五階明度；不過材料不能代替分組，先把照片轉黑白、瞇眼檢查大關係，效果會比補更多紋理更直接。",
        focus: { x: 70, y: 42, width: 25, height: 32, label: "紙袋的中灰層" },
        references: [
          {
            kind: "material",
            src: brandImages.nitram,
            alt: "Nitram Fine Art Charcoal 官方產品圖",
            title: "Nitram Fine Art Charcoal",
            caption: "品牌原圖：硬度分級可用來建立較穩定的五階明度；仍需先分大明度，再處理紋理。",
            sourceLabel: "Nitram 官方頁面",
            sourceUrl: sources.nitram,
            brandPhoto: true,
          },
        ],
      },
    ],
    threadReplies: [
      {
        id: "charcoal-r1",
        author: people.jianing,
        text: "我一眼也被杯子的白邊吸走，後來才發現桌面和紙袋幾乎沒有中灰過渡。這種情況是先壓暗桌面，還是先把杯子的亮邊減少？",
        nested: [
          {
            id: "charcoal-r2",
            author: people.judge,
            text: "先保留杯口和受光面最有用的兩三段亮邊，其餘亮線減弱；再在杯底和桌面交界補一條很克制的接觸陰影。亮部是描述玻璃的證據，接觸陰影則是描述它存在於空間的證據，兩者不能混成同一種線。",
          },
        ],
      },
    ],
  },
  {
    id: "still-life-watercolor",
    author: people.meiting,
    time: "1 小時",
    caption: "我把透明花瓶裡的莖和水面留在紙白裡，只在花瓣和橙子附近加一點暖色，希望畫面像早上窗邊的光，而不是把每個物件都描清楚。可是橙子的切面越疊越厚，整張紙的空氣感好像在底部停住了。我想知道水彩的透明不是顏色淡而已，那些留白是否真的有在組織空間。",
    prompt: "請從紙白、透明疊色、邊緣控制與視線路徑來看。請分辨哪些地方是有意義的留白，哪些地方只是還沒畫；如果要保留清晨的空氣感，請給一個具體的減法。",
    photos: [image(3, "水彩靜物：透明玻璃花瓶、白色雛菊、切開的橙子與淡色陶碗。", 1024, 1536)],
    likes: 386,
    replies: 24,
    reposts: 31,
    reviews: [
      {
        photo: 1,
        score: 91,
        text: "這張的透明感不是因為顏色變淡，而是因為你讓紙白、淡色洗和少量深色各自有工作：瓶身裡的莖沒有被白顏料封死，花瓣的白也由周圍淡藍與黃綠襯出，所以空間是透的。問題集中在下方橙子：切面橘色的彩度、紋理密度和硬邊同時偏高，視線走到這裡就停住，花瓶與雛菊建立的輕盈被截斷。透納的水彩常用未完成的邊緣讓光穿過畫面，但那不是任意留白，而是把最亮、最濕的空間留給視線需要通過的地方。你可以先用乾淨的清水把橙子下緣輕提，吸掉一點顏料，再用很薄的互補藍灰把桌面接回來。若紙張容易在反覆提洗後起毛，可試 Arches 300g 冷壓棉紙；它不會自動讓水彩變好，但比較能容許這種『提亮—再連接』的修改。",
        focus: { x: 49, y: 74, width: 28, height: 21, label: "橙子切面與硬邊" },
        references: [
          {
            kind: "artist",
            src: commonsImage("Joseph Mallord William Turner - Kirkby Lonsdale Churchyard (c.1818).jpg"),
            alt: "J. M. W. Turner 的水彩作品 Kirkby Lonsdale Churchyard",
            title: "透納｜Kirkby Lonsdale Churchyard",
            caption: "參照重點：讓未完成的邊緣保留光的通道，而不是把每個輪廓都封死。",
            sourceLabel: "Wikimedia Commons · 查看原作",
            sourceUrl: sources.turner,
          },
          {
            kind: "material",
            src: brandImages.arches,
            alt: "ARCHES Aquarelle 水彩紙官方產品圖",
            title: "ARCHES® Aquarelle｜300 gsm 冷壓",
            caption: "品牌原圖：100% 棉、冷壓表面，適合反覆疊洗與保留紙白；選紙仍要配合自己的水量。",
            sourceLabel: "Arches 官方產品頁",
            sourceUrl: sources.arches,
            brandPhoto: true,
          },
        ],
      },
    ],
    lesson: "水彩的白通常先由紙張保留；上色前先問『這塊白要表現光、空氣，還是物件的亮面？』，留白才會從空著變成有功能的形。",
    threadReplies: [
      {
        id: "watercolor-r1",
        author: people.meiting,
        text: "我一直怕橙子不夠像，所以越疊越厚。現在看起來它確實最像橙子，卻也最不像這張畫的早晨；我該怎麼判斷細節已經足夠？",
        nested: [
          {
            id: "watercolor-r2",
            author: people.judge,
            text: "把作品倒過來或瞇眼看：如果只剩一團橘色仍然最先跳出來，就不是細節不足，而是音量過大。水彩完成度不是每個物件都同樣清楚，而是清楚與模糊共同把視線送完一圈。",
          },
        ],
      },
    ],
  },
  {
    id: "still-life-acrylic",
    author: people.kaijie,
    time: "2 小時",
    caption: "這次壓克力我想練的是金屬反射，不把銅壺只畫成橘色的壺。我用藍灰、紅和黃赭互相疊進壺身，讓紅蘋果與條紋布成為它的反光來源；厚塗則是想保留畫面像物件一樣有重量。現在最不確定的是：壺的質感真的建立了，還是厚顏料只是在替我掩飾輪廓問題。",
    prompt: "請從金屬反射的色彩邏輯、冷暖關係、輪廓切線與筆觸功能來評。希望你區分『有厚度』和『有結構』的差別，並指出一個最值得在下一層修改的邊緣。",
    photos: [image(4, "壓克力靜物：拋光銅壺、紅蘋果、白碗與條紋布。", 1536, 1024)],
    likes: 219,
    replies: 13,
    reposts: 15,
    reviews: [
      {
        photo: 1,
        score: 88,
        text: "銅壺成立的地方，在於你沒有把金屬理解成單一橘色，而是讓藍灰背景、紅蘋果和暗部互相反射進壺身；金屬的顏色本來就包含周圍環境。荷蘭靜物畫家赫達處理金屬器皿時，常讓高光只是整個反射節奏中的一小段，而不是用白線把輪廓描一圈。你右上壺把的問題正好相反：把手碰到背景亮區，前後明度太接近，切線消失，厚塗也救不了形。請先把那一小塊背景壓暗，再用較薄的顏料重新建立把手內外的邊緣；壺身可以厚，輪廓轉折反而要有快慢。若使用壓克力，Golden Heavy Body 適合保留筆觸與堆疊，但在邊緣處可用流動壓克力或加水媒介薄薄拉開，不要整張都用同一種厚度。",
        focus: { x: 71, y: 19, width: 24, height: 22, label: "壺把與背景切線" },
        references: [
          {
            kind: "artist",
            src: commonsImage("Willem Claesz. Heda - Still Life - WGA11250.jpg"),
            alt: "Willem Claesz. Heda 的靜物畫",
            title: "赫達｜Still Life",
            caption: "參照重點：金屬高光只是環境反射的一段，不用白線把輪廓描滿。",
            sourceLabel: "Wikimedia Commons · 公版原作",
            sourceUrl: sources.heda,
          },
          {
            kind: "material",
            src: brandImages.golden,
            alt: "GOLDEN Artist Acrylics 官方產品圖",
            title: "GOLDEN Heavy Body Acrylics",
            caption: "品牌資料：厚身壓克力可保留筆觸與調色刀痕，但輪廓處仍應用薄厚變化控制結構。",
            sourceLabel: "GOLDEN 官方產品頁",
            sourceUrl: sources.golden,
            brandPhoto: true,
          },
        ],
      },
    ],
    lesson: "厚塗不是越厚越有力量；筆觸的方向、厚薄與邊緣速度要共同描述形體，否則顏料只會變成表面裝飾。",
  },
  {
    id: "still-life-pastel",
    author: people.yixin,
    time: "3 小時",
    caption: "我想用粉彩畫一張不只是『好吃』的桃子靜物，所以放進白色海螺和乾草，讓柔軟、硬脆與刺感同時出現。桃子的絨毛我用軟粉彩反覆疊，貝殼則用較硬的筆尖刻線；但兩邊現在像是各自被放進畫面，還沒有共享同一個光線。我想請評審特別看觸感如何透過邊緣和粉末建立，而不是只看顏色漂亮不漂亮。",
    prompt: "請分析桃子、海螺、乾草三種觸感是否由不同的筆觸和邊緣支持，也請看盤子與布的橢圓是否把視線穩定住。最後請給一個能讓海螺回到同一個空間的色彩或材料練習。",
    photos: [image(5, "粉彩靜物：一盤桃子、白色海螺、乾草與薰衣草色布料。", 1536, 1024)],
    likes: 71,
    replies: 6,
    reposts: 3,
    reviews: [
      {
        photo: 1,
        score: 82,
        text: "桃子的觸感是成功的：你用破碎、方向不完全一致的粉末邊緣讓表面有絨毛，而不是用一圈線把它包起來；布也用較寬的粉霧保留了柔軟。海螺目前卻像一個獨立的白色標本，因為它的亮面太乾淨、底部沒有承接盤子與薰衣草色布的反光。硬物不必靠純白來變硬，反而要讓它接受環境色。把海螺底部輕輕帶入紫灰與一點桃色，保留一小段最亮的脊線，再用紙擦或軟橡皮減掉幾條過度完整的刻紋，空間會接起來。若粉末容易髒成一片，可用 Schmincke Soft Pastel 做大面積柔和層，再用 Caran d’Ache Pastel Pencil 收局部硬邊；重點仍是軟硬比例，而不是把每種材料都用一遍。",
        focus: { x: 68, y: 48, width: 24, height: 25, label: "海螺底部反光" },
        references: [
          {
            kind: "material",
            src: materialAsset("pastel-tools"),
            alt: "軟粉彩、粉彩鉛筆與紙筆的去背材料示意圖",
            title: "軟粉彩與粉彩鉛筆｜類型示意",
            caption: "去背圖是材料類型示意，不是 Schmincke 或 Caran d’Ache 的品牌包裝；品牌資料請由來源頁核對。",
            sourceLabel: "Schmincke Soft Pastel 品牌資料",
            sourceUrl: sources.schmincke,
          },
        ],
      },
    ],
    lesson: "材質不是靠物件名稱告訴讀者，而是靠邊緣、反光、筆觸方向和細節密度的差異讓手感被看見。",
  },
  {
    id: "still-life-grisaille",
    author: people.jianing,
    time: "4 小時",
    caption: "這張刻意不使用色彩，只用杯子、舊書、玻璃罐和石榴練習明度。我先做了一張五階小稿，再把深色往正式畫面裡推；完成後物件都能辨認，但書像貼在桌面上方，杯子和碟子也有點靠輪廓線在撐。我想知道灰階靜物要怎麼讓物件既有性格，又共同落在同一個光源裡。",
    prompt: "請把這張當成明度與接觸關係的課堂示範來評：指出大、中、小明度群組，分辨形體暗面、投影與接觸陰影，並說明哪一個邊緣該硬、哪一個邊緣該消失。不要只談氣氛。",
    photos: [image(6, "灰階油畫靜物：茶杯與碟、舊書、玻璃罐和石榴。", 1536, 1024)],
    likes: 96,
    replies: 10,
    reposts: 6,
    reviews: [
      {
        photo: 1,
        score: 89,
        text: "這張的五階明度分組很穩：背景與桌面是大中灰，書與瓶子提供暗群，杯面和石榴受光處成為亮群，所以即使沒有色彩，物件仍然有性格。書漂浮的原因不是下緣不夠黑，而是接觸陰影、投影方向和書本自身的暗面目前混成同一條帶狀黑。夏爾丹的靜物常讓器物在半明半暗中互相吸附，重量來自接觸關係，不是輪廓描得更重。建議把書下方的接觸陰影縮窄、壓深，向右拉出一點符合光源的投影，再把書面暗部留一階亮於陰影。你可以先用手機拍黑白照，將書與桌面的交界放大檢查；修正時只動三個明度，不要趁機增加紙張紋理。",
        focus: { x: 31, y: 70, width: 39, height: 16, label: "書與桌面的接觸線" },
        references: [
          {
            kind: "artist",
            src: commonsImage("Still Life with Peaches, a Silver Goblet, Grapes, and Walnuts by Jean-Baptiste Siméon Chardin.JPG"),
            alt: "Jean-Baptiste-Siméon Chardin 的靜物畫",
            title: "夏爾丹｜Still Life with Peaches, a Silver Goblet, Grapes, and Walnuts",
            caption: "參照重點：物件的重量來自明度、接觸與柔和邊緣的互相吸附。",
            sourceLabel: "Wikimedia Commons · 公版原作",
            sourceUrl: sources.chardin,
          },
        ],
      },
    ],
    lesson: "先分大明度，再談局部明暗：形體暗面描述物件轉向，投影描述光線方向，接觸陰影描述物件落地，三者不能用同一種黑取代。",
  },
  {
    id: "still-life-ink",
    author: people.wenjie,
    time: "昨天",
    caption: "這是我第一次把青瓷碗、柿子、竹盤和落葉放進接近水墨的構成裡。我沒有先畫滿背景，而是先決定左上要留一塊安靜的紙白，再用竹盤的斜線把視線帶向柿子。畫到右下時我又捨不得那片葉子，結果它可能比其他筆墨更完整；我想知道留白如何從『沒有畫』變成作品裡的主動形狀。",
    prompt: "請從空白的形狀、濕墨與乾筆的節奏、物件之間的呼吸，以及竹盤斜線是否造成穩定的視線路徑來評。也請指出一處可以刪掉或中斷的筆墨，讓我理解水墨的完整不等於細節完整。",
    photos: [image(7, "水墨設色靜物：青瓷碗、兩顆柿子、竹盤與落葉。", 1024, 1536)],
    likes: 608,
    replies: 38,
    reposts: 76,
    reviews: [
      {
        photo: 1,
        score: 94,
        text: "這張是完整的，而且完整性確實來自左上那塊被安排過的空白。空白不是背景，而是一個不規則的形；它和右下墨色互相咬合，讓竹盤的斜線有地方可以停。濕墨在青瓷和柿子附近形成重量，乾筆落葉則提供速度，這種濃淡與枯潤的差異比把每個物件描清楚更重要。八大山人的花鳥與器物常用極少的形留下很大的觀看空間，重點不在模仿他的筆法，而在理解『少畫一筆，整體是否反而更有力』。右下葉片目前太完整，葉脈和外輪廓都交代得像標本，會把觀者從主體拉走；可以用清水破開一小段墨線，或直接讓下一片乾筆擦過它。若生宣吸墨太快造成邊緣失控，可試半生熟宣或選擇濃度標示清楚的墨汁，讓你保留水分變化又能控制斷筆。",
        focus: { x: 74, y: 78, width: 19, height: 17, label: "右下完整葉片" },
        references: [
          {
            kind: "artist",
            src: commonsImage("八大山人 南魚.jpg"),
            alt: "八大山人的水墨作品 南魚",
            title: "八大山人｜南魚",
            caption: "參照重點：少量形體與大片空間如何共同形成觀看的回聲。",
            sourceLabel: "Wikimedia Commons · 公版原作",
            sourceUrl: sources.bada,
          },
          {
            kind: "material",
            src: materialAsset("ink-tools"),
            alt: "毛筆、墨條、硯台與宣紙的去背材料示意圖",
            title: "筆、墨、硯、紙｜材料示意",
            caption: "去背圖是一般筆墨材料示意；重點是控制含水量、紙性與濃淡，不代表特定品牌。",
            sourceLabel: "Wikimedia Commons · 中國水墨材料類別",
            sourceUrl: "https://commons.wikimedia.org/wiki/Category:Chinese_ink",
          },
        ],
      },
    ],
    lesson: "把空白當成和物件一樣的形來設計：先看空白的輪廓是否有方向、大小和節奏，再決定哪些筆墨必須留下。",
    threadReplies: [
      {
        id: "ink-r1",
        author: people.yuxuan,
        text: "所以留白不是偷懶，而是要像物件一樣被安排？如果我把左上空白裁掉一半，畫面是不是會立刻變得太滿？",
        nested: [
          {
            id: "ink-r2",
            author: people.judge,
            text: "對。可以做一張裁切測試：遮掉左上四分之一，看竹盤斜線是否失去伸展的空間；再遮掉右下葉子，看主體是否更集中。留白不是面積越大越好，而是它要和墨色形成可讀的形狀關係。",
          },
        ],
      },
    ],
  },
  {
    id: "still-life-impasto",
    author: people.haoran,
    time: "昨天",
    caption: "這張厚塗油畫我想練習讓筆觸直接參與形體：瓶身的筆觸往下走，餐巾向前折，葡萄則應該形成一個有重量的群組。可是我為了讓每顆葡萄發亮，最後把它們畫得像珠寶，顆粒很多，群組反而散掉。我想請評審不要只說筆觸漂亮，請看每一筆是否真的在建立前後、重量和光線。",
    prompt: "請從筆觸方向、大小明度群組、葡萄的集體形狀與瓶子和燭台的前後遮擋來評。若要保留厚塗的能量，請提出一個刪除高光或合併筆觸的具體練習。",
    photos: [image(8, "厚塗油畫靜物：綠玻璃瓶、紅葡萄、奶油色餐巾與黃銅燭台。", 1536, 1024)],
    likes: 127,
    replies: 11,
    reposts: 8,
    reviews: [
      {
        photo: 1,
        score: 87,
        text: "這張的筆觸有功能的地方很清楚：瓶身垂直向下的筆觸幫助圓柱體立住，餐巾向前的折線把空間推出來，燭台的橫向亮部也讓它沉在背景前。葡萄散掉則不是因為高光太多，而是每一顆都被用相同大小、相同完整度交代，眼睛會逐顆點名，讀不到一整串的重量。梵谷的筆觸也很強烈，但筆觸通常服從形體方向和光的流動，不是每個局部都爭取同樣的注意力。下一步可把葡萄先視為一個暗紫色的大形，只保留三顆亮部、兩顆半亮，其餘用相鄰顏色連回群組；瓶口和燭台的高光也要避免平均分布。若油畫顏料太軟、厚塗容易被後續筆觸拖走，可選用較硬身的顏料，例如 Michael Harding 或 Gamblin 1980 系列，再用調色刀保留少數真正需要凸起的地方。",
        focus: { x: 46, y: 46, width: 31, height: 26, label: "葡萄高光群" },
        references: [
          {
            kind: "artist",
            src: commonsImage("Still Life by Vincent van Gogh.jpg"),
            alt: "Vincent van Gogh 的靜物畫 Chestnuts and Pears",
            title: "梵谷｜Chestnuts and Pears",
            caption: "參照重點：強烈筆觸仍然服從形體方向與光的流動，不是每個局部都同樣完整。",
            sourceLabel: "Wikimedia Commons · 公版原作",
            sourceUrl: sources.vangogh,
          },
          {
            kind: "material",
            src: materialAsset("paint-tools"),
            alt: "油畫與壓克力顏料、調色刀和畫筆的去背材料示意圖",
            title: "厚身顏料與調色刀｜類型示意",
            caption: "去背圖是材料類型示意，不是 Michael Harding 或 Gamblin 的品牌包裝；可由來源頁核對品牌資料。",
            sourceLabel: "Michael Harding 品牌資料",
            sourceUrl: sources.michaelHarding,
          },
        ],
      },
    ],
    lesson: "筆觸的價值不在於看得出『我用了某種技法』，而在於它是否同時說明形體方向、空間深度與光線運動。",
  },
  {
    id: "still-life-forms",
    author: people.yuxuan,
    time: "2 天",
    caption: "這張我先把白瓶、藍碗、檸檬、赭色布和湯匙拆成幾個硬的色面，刻意不追每個物件的圓滑轉折。我想知道抽象化能不能讓觀看從『這是什麼』轉向『這個形和旁邊的形如何互相推拉』。完成後我最喜歡背景與藍碗的角度，但湯匙的反光又畫得太像真的，像是從另一張畫裡闖進來。",
    prompt: "請用『色面、角度、比例、邊緣語法』來評，不要把抽象化當成畫不像。請判斷哪些簡化真正改變了觀看，並給我一個讓湯匙不再破壞整體語言的重畫方案。",
    photos: [image(9, "半抽象油畫靜物：白瓶、檸檬、藍碗、赭色布與鏡面湯匙。", 1536, 1536)],
    likes: 386,
    replies: 24,
    reposts: 31,
    reviews: [
      {
        photo: 1,
        score: 80,
        text: "抽象化在這張確實有發生，因為背景、藍碗和赭布共享斜向色面，物件不再只是被輪廓分隔，而是互相推擠、咬合。這讓我想到塞尚的靜物：他不是把器物簡化成裝飾圖形，而是用色彩平面重新建構重量、傾斜與空間；所以簡化之後仍然要保留觀看的結構。你的湯匙目前回到寫實的鏡面反光，亮暗細節太連續，和其他物件的塊面語法不同，於是它成為一條視線捷徑。請把湯匙先轉成三到四個不規則色面，只保留一個最亮的折角，並讓它的邊緣部分被藍碗或背景吃掉；如果仍然太搶，再把它縮小或降低對比。可先用五色限制調色盤做小稿，規定每個物件只能用同一套顏色，這會比完成後再把湯匙畫模糊更能真正改變語言。",
        focus: { x: 66, y: 70, width: 23, height: 20, label: "湯匙的鏡面反光" },
        references: [
          {
            kind: "artist",
            src: commonsImage("Paul Cézanne - Still Life with Apples and a Glass of Wine.jpg"),
            alt: "Paul Cézanne 的靜物畫 Still Life with Apples and a Glass of Wine",
            title: "塞尚｜Still Life with Apples and a Glass of Wine",
            caption: "參照重點：以色彩平面重新建構重量、傾斜與空間，而不是把簡化當成少畫細節。",
            sourceLabel: "Wikimedia Commons · 公版原作",
            sourceUrl: sources.cezanne,
          },
        ],
      },
    ],
    lesson: "抽象化不是刪掉細節就完成，而是用新的規則重新分配形、色與邊緣；規則越清楚，簡化才越像選擇，而不是未完成。",
  },
  {
    id: "still-life-mixed-media",
    author: people.shan,
    time: "2 天",
    caption: "最後一張我把墨線、水彩和色鉛筆放在同一張靜物裡：墨線負責壺和杯子的結構，水彩負責布與背景的透明色塊，色鉛筆則補梨子的果肉和局部觸感。我不想讓混合媒材只是『哪裡不會就蓋哪裡』，而是希望不同材料各自說明一種材質。現在下方綠布的面積有點大，可能讓壺與梨子的關係被切斷；請從整體觀看順序和媒材分工來看。",
    prompt: "請分析線條、透明色塊、乾筆觸與留白是否遵守同一個構圖節奏，也請分辨哪些媒材變化真的在描述觸感，哪些只是增加表面。若要只改一處，請給我一個裁切或減法方案。",
    photos: [image(10, "混合媒材靜物：紅色茶壺、條紋杯、剖開的梨子與綠色布料。", 1024, 1536)],
    likes: 219,
    replies: 13,
    reposts: 15,
    reviews: [
      {
        photo: 1,
        score: 90,
        text: "這張混合媒材成功的地方，是材料差異有對應到觀看任務：墨線給茶壺與杯子一個明確的結構骨架，水彩的透明層讓布和背景保持空氣，色鉛筆的乾擦則把梨子的濕潤果肉與籽的細節拉近。它們沒有互相打架，是因為你沒有讓三種材料在每個地方平均出現。下方綠布的問題不在畫得不好，而在面積與對比都偏大，視線先被布的斜折帶走，再回不到壺與梨子的互動。可以先用白紙遮住畫面下方做裁切測試；若裁掉約一小段布，主體會更集中。不要急著用更多色鉛筆把布的皺褶補滿，必要時反而用水把一小段顏色提淡，讓媒材的『退場』也成為構圖。若想讓線條更穩又不過黑，可用 Faber-Castell Pitt Artist Pen 的灰階代替全黑墨線，保留硬度但降低輪廓對水彩色塊的壓迫。",
        focus: { x: 22, y: 79, width: 65, height: 19, label: "下方綠布面積" },
        references: [
          {
            kind: "material",
            src: brandImages.faberCastell,
            alt: "Faber-Castell Pitt Artist Pen 官方產品圖",
            title: "Faber-Castell Pitt Artist Pen",
            caption: "品牌原圖：灰階 Pitt Artist Pen 可降低純黑輪廓對透明色塊的壓迫；筆尖尺寸要依線條任務選擇。",
            sourceLabel: "Faber-Castell 官方產品頁",
            sourceUrl: sources.faberCastell,
            brandPhoto: true,
          },
        ],
      },
    ],
    lesson: "混合媒材的統一不是讓所有材料看起來一樣，而是讓每種材料只在它最能解決問題的地方出現，並用留白與重複色把它們縫在一起。",
    threadReplies: [
      {
        id: "mixed-r1",
        author: people.shan,
        text: "我最怕別人說混合媒材只是把不會畫的地方遮住。看起來下方的布確實有點像我捨不得刪，所以用很多皺褶把空間填滿；如果裁掉它，會不會反而更能證明材料分工？",
        nested: [
          {
            id: "mixed-r2",
            author: people.judge,
            text: "裁掉是一種很好的驗證：如果裁切後壺、梨和杯子的關係更清楚，代表原本的布不只是被畫多，而是佔用了不該佔的構圖時間。混合媒材不是不能遮，而是每次覆蓋都要回答『我在改變哪一種觀看』；有意識的遮蔽是編輯，無意識的遮蔽才像補洞。",
          },
        ],
      },
    ],
  },
];

import type { CSSProperties, ReactNode } from 'react';
import { type DesignSystem, type Page, type SlideMeta, useSlidePageNumber } from '@open-slide/core';

import xiaoAe1 from "./assets/xiao-ae1.png";
import xiaoPoloTang from "./assets/xiao-polo-tang.png";
import xiaoPoloFacsimile from "./assets/xiao-polo-facsimile.png";
import xiaoClassReview from "./assets/xiao-class-review.jpg";
import xiaoGugongArch from "./assets/xiao-gugong-arch.jpg";
import xiaoGugongCrowd from "./assets/xiao-gugong-crowd.jpg";
import baoBichenCalligraphy from "./assets/bao-bichen-calligraphy.png";
import songHuizongAutumn from "./assets/song-huizong-autumn.png";
import linYurenArtifact from "./assets/lin-yuren-artifact.jpg";
import linYurenFacsimile from "./assets/lin-yuren-facsimile.jpg";
import keWunv from "./assets/ke-wunv.jpg";
import keWunvFacsimile from "./assets/ke-wunv-facsimile.jpg";
import keGugong1 from "./assets/ke-gugong-01.jpg";
import keGugong3 from "./assets/ke-gugong-03.jpg";
import keGugong4 from "./assets/ke-gugong-04.jpg";
import keGugong5 from "./assets/ke-gugong-05.jpg";
import keVase from "./assets/ke-vase.jpg";
import keBaobichen from "./assets/ke-baobichen.jpg";
import keMonet from "./assets/ke-monet.jpg";
import guo3 from "./assets/guo-03.jpg";
import guo5 from "./assets/guo-05.jpg";
import guo6 from "./assets/guo-06.jpg";
import guo7 from "./assets/guo-gugong.jpg";
import guo8 from "./assets/guo-08.jpg";
import guoBaobichen from "./assets/guo-baobichen.jpg";
import guoBaobichenBook from "./assets/guo-baobichen-book.jpg";
import xuCoin from "./assets/xu-coin.png";
import xuMuralMaids from "./assets/xu-mural-maids.png";
import liJadeBeast from "./assets/li-jade-beast.png";
import liDancerMural from "./assets/li-dancer-mural.jpg";
import liDancerSketch from "./assets/li-dancer-sketch.jpg";
import linYikuanMarble from "./assets/lin-yikuan-marble.png";
import linYikuanCopy from "./assets/lin-yikuan-copy.jpg";
import linYikuanGugong from "./assets/lin-yikuan-gugong.png";
import linYikuanBaobichen from "./assets/lin-yikuan-baobichen.png";
import linYikuanVangogh from "./assets/lin-yikuan-vangogh.png";
import liCezanne from "./assets/li-cezanne.png";

export const design: DesignSystem = {
  palette: { bg: '#fbf8f2', text: '#2b2622', accent: '#7b3f2e' },
  fonts: {
    display:
      '"Noto Sans CJK TC", "Noto Sans TC", "Source Han Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif',
    body:
      '"Noto Sans CJK TC", "Noto Sans TC", "Source Han Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif',
  },
  typeScale: { hero: 104, body: 32 },
  radius: 6,
};

// 原 Marp 主題的延伸色（DesignSystem 只放 bg / text / accent）
const ink = {
  soft: '#5b524a',
  muted: '#9a8d82',
  rule: '#e7ddcc',
  panel: '#f1e7d6',
};

const fill: CSSProperties = {
  width: '100%',
  height: '100%',
  position: 'relative',
  overflow: 'hidden',
  background: 'var(--osd-bg)',
  color: 'var(--osd-text)',
  fontFamily: 'var(--osd-font-body)',
  WebkitFontSmoothing: 'antialiased',
};

const pad2 = (n: number) => String(n).padStart(2, '0');

const PageNo = () => {
  const { current, total } = useSlidePageNumber();
  return (
    <div
      style={{
        position: 'absolute',
        right: 120,
        bottom: 46,
        fontSize: 20,
        letterSpacing: '0.14em',
        color: ink.muted,
      }}
    >
      {pad2(current)} / {pad2(total)}
    </div>
  );
};

const Frame = ({ title, titleSize = 46, children }: { title: string; titleSize?: number; children?: ReactNode }) => (
  <div style={fill}>
    <div
      style={{
        position: 'absolute',
        left: 120,
        top: 54,
        fontSize: 22,
        letterSpacing: '0.12em',
        color: 'var(--osd-accent)',
        opacity: 0.72,
      }}
    >
      藝術與美感 期末成果報告
    </div>
    <div
      style={{
        position: 'absolute',
        left: 120,
        right: 120,
        top: 100,
        paddingLeft: 24,
        borderLeft: '8px solid var(--osd-accent)',
        fontSize: titleSize,
        fontWeight: 700,
        lineHeight: 1.32,
        letterSpacing: '0.02em',
        color: 'var(--osd-accent)',
      }}
    >
      {title}
    </div>
    <div style={{ position: 'absolute', left: 120, right: 120, top: 232, height: 700 }}>
      {children}
    </div>
    <div
      style={{
        position: 'absolute',
        left: 120,
        right: 120,
        bottom: 92,
        height: 1,
        background: ink.rule,
      }}
    />
    <PageNo />
  </div>
);

const Shot = ({
  src,
  alt,
  maxHeight = '100%',
}: {
  src: string;
  alt: string;
  maxHeight?: number | string;
}) => (
  <img
    src={src}
    alt={alt}
    style={{
      display: 'block',
      width: 'auto',
      height: 'auto',
      maxWidth: '100%',
      maxHeight,
      objectFit: 'contain',
      borderRadius: 4,
      boxShadow: '0 18px 44px -20px rgba(60, 40, 25, 0.55)',
    }}
  />
);

const Two = ({ media, children }: { media: ReactNode; children: ReactNode }) => (
  <div
    style={{
      height: '100%',
      display: 'grid',
      gridTemplateColumns: '600px 1fr',
      gap: 64,
      alignItems: 'center',
    }}
  >
    <div style={{ height: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {media}
    </div>
    <div>{children}</div>
  </div>
);

const Crop = ({
  src,
  alt,
  region,
  width,
  height,
}: {
  src: string;
  alt: string;
  region: { x: number; y: number; w: number; h: number };
  width: number;
  height: number;
}) => {
  // 來源圖皆為 1920×1080，用固定倍率放大後以負偏移裁出需要的區塊。
  const k = Math.max(width / region.w, height / region.h);
  const left = -(region.x + (region.w - width / k) / 2) * k;
  const top = -(region.y + (region.h - height / k) / 2) * k;
  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        overflow: 'hidden',
        borderRadius: 4,
        boxShadow: '0 18px 44px -20px rgba(60, 40, 25, 0.55)',
        background: ink.panel,
      }}
    >
      <img
        src={src}
        alt={alt}
        style={{
          position: 'absolute',
          left,
          top,
          width: 1920 * k,
          height: 1080 * k,
          maxWidth: 'none',
          maxHeight: 'none',
        }}
      />
    </div>
  );
};

const Note = ({ heading, body }: { heading: string; body: string }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
    <div
      style={{
        fontSize: 28,
        fontWeight: 700,
        letterSpacing: '0.02em',
        color: 'var(--osd-accent)',
      }}
    >
      {heading}
    </div>
    <p style={{ margin: 0, fontSize: 26, lineHeight: 1.6, color: ink.soft }}>{body}</p>
  </div>
);

const P01Cover: Page = () => (
  <div
    style={{
      ...fill,
      background: 'var(--osd-accent)',
      color: '#fdf8ef',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: '0 140px',
    }}
  >
    <div style={{ fontSize: 24, letterSpacing: '0.18em', opacity: 0.85 }}>
      許美玲老師 · 期末成果報告
    </div>
    <h1
      style={{
        margin: '40px 0 0',
        fontFamily: 'var(--osd-font-display)',
        fontSize: 'var(--osd-size-hero)',
        fontWeight: 800,
        lineHeight: 1.18,
        letterSpacing: '0.02em',
      }}
    >
      藝術與美感
      <br />
      期末成果報告
    </h1>
    <div style={{ width: 160, height: 6, background: '#fdf8ef', borderRadius: 3, margin: '44px 0 40px' }} />
    <div style={{ fontSize: 26, opacity: 0.9 }}>授課教師：許美玲老師　·　學生：</div>
    <div
      style={{
        marginTop: 26,
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        columnGap: 64,
        rowGap: 14,
        fontSize: 25,
        letterSpacing: '0.02em',
      }}
    >
          <span>{"資工四甲 12363033 蕭宏均"}</span>
          <span>{"犯防四乙 12380240 林昱任"}</span>
          <span>{"生科四乙 12390721 柯姵綺"}</span>
          <span>{"犯防四乙 12380461 徐尚恩"}</span>
          <span>{"應英四甲 12423033 李凱程"}</span>
          <span>{"應英四甲 12423051 郭哲旭"}</span>
          <span>{"應英四甲 12423113 林宜寬"}</span>
    </div>
  </div>
);

const P02Intro: Page = () => (
  <Frame title={"02 前言與動機"}>
    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center' }}>
      <div
        style={{
          maxWidth: 1500,
          display: 'flex',
          flexDirection: 'column',
          gap: 28,
          fontSize: 34,
          lineHeight: 1.75,
          color: ink.soft,
        }}
      >
          <p style={{ margin: 0 }}>{"AI 時代，只要幾句提示詞，幾秒鐘就能生成一張看起來還不錯的圖。但看久了會發現，它們驚人地相似：同樣的光線、同樣的構圖、同樣完美卻空洞的表情，網路上把這種大量生產、彼此複製的作品稱為 AI Slop。"}</p>
          <p style={{ margin: 0 }}>{"上這堂課之前，我們對「美」的想像很模糊：知道什麼好看，卻說不出為什麼好看。從拍賣模擬、文物溯源、仿古臨摹，到故宮走讀與自主學習，我們練習把眼睛放慢，看一筆線條怎麼轉折、一塊顏色怎麼過渡。原來美不是靈感忽然降臨，而是可以被觀察、被分析、被練習的。"}</p>
          <p style={{ margin: 0 }}>{"臨摹也不是抄襲，而是把前人的判斷力借來用一次。手真的跟著筆走過一遍，才明白風格是無數次取捨留下的痕跡。在 AI 隨手可得的時代，這堂課想做的事很簡單：學會發現美，長出自己的樣子。"}</p>
      </div>
    </div>
  </Frame>
);

const P03Divider: Page = () => (
  <div
    style={{
      ...fill,
      background: ink.panel,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: '0 140px',
    }}
  >
    <div style={{ fontSize: 24, letterSpacing: '0.18em', color: 'var(--osd-accent)', opacity: 0.85 }}>
      資工四甲 12363033
    </div>
    <h2
      style={{
        margin: '30px 0 0',
        fontFamily: 'var(--osd-font-display)',
        fontSize: 124,
        fontWeight: 800,
        letterSpacing: '0.04em',
        lineHeight: 1.1,
        color: 'var(--osd-accent)',
      }}
    >
      蕭宏均
    </h2>
    <div style={{ width: 140, height: 8, background: 'var(--osd-accent)', borderRadius: 4, marginTop: 36 }} />
  </div>
);

const P04: Page = () => (
  <Frame title={"03 拍賣模擬／Canon AE-1"}>
    <Two media={<Shot src={xiaoAe1} alt={"Canon AE-1"} maxHeight={700} />}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
          fontSize: 34,
          lineHeight: 1.7,
          whiteSpace: 'pre-line',
        }}
      >
          <p style={{ margin: 0 }}>{"生產年份： 1976-1980\n商品狀況：功能正常、已做過保養"}</p>
          <p style={{ margin: 0 }}>{"起標價： 1000$\n估價： 4500$"}</p>
      </div>
    </Two>
  </Frame>
);

const P05: Page = () => (
  <Frame title={"04 文物溯源／唐代李賢墓壁畫《馬球圖》"}>
    <Two media={<Shot src={xiaoPoloTang} alt={"唐章懷太子 馬球圖"} maxHeight={700} />}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
          fontSize: 28,
          lineHeight: 1.7,
          whiteSpace: 'pre-line',
        }}
      >
          <p style={{ margin: 0 }}>{"《馬球圖》是唐代墓室壁畫，繪於章懷太子李賢墓墓道西壁。畫面描繪二十餘名騎手策馬活動，其中五名手持偃月形球杖的騎手正追逐、爭擊球。最前方的騎手側身回望，作反手擊球狀；其餘騎手則縱馬迎上，姿態各異。人物身穿窄袖長袍、頭戴幞頭、腳穿黑靴，馬匹奔馳的動勢與疏落的山巒、古樹相映，使畫面既有競賽的緊張感，也呈現開闊的空間。這幅壁畫以生動寫實的方式，留下唐代馬球活動與服飾、馬具等生活風貌的形象記錄，是研究唐代體育及社會生活的重要資料。作品展現了唐代畫師描繪人物動態與駿馬姿態的技巧，也讓後人得以想像當時馬球盛行的景象。"}</p>
          <p style={{ fontSize: 20, lineHeight: 1.6, color: ink.muted }}>{"參考資料：陝西歷史博物館藏品介紹：〈馬球圖（五幅）〉。"}</p>
          <p style={{ fontSize: 20, lineHeight: 1.6, color: ink.muted }}><>{"典藏者：陝西歷史博物館。創用 CC 姓名標示 - 非商業性 - 禁止改作 3.0 台灣（ CC BY-NC-ND 3.0 TW ）。發佈於《開放博物館．參與》 ["}<a href="https://plaza.openmuseum.tw/muse/digi_object/9044e579051c787a356b070e95608945#6651" style={{ color: 'var(--osd-accent)', textUnderlineOffset: 3, wordBreak: 'break-all' }}>{"https://plaza.openmuseum.tw/muse/digi_object/9044e579051c787a356b070e95608945#6651"}</a>{"]"}{" （ 2026/10/12 瀏覽）。"}</></p>
      </div>
    </Two>
  </Frame>
);

const P06: Page = () => (
  <Frame title={"05 仿古說明"}>
    <Two media={<Shot src={xiaoPoloFacsimile} alt={"仿古 馬球圖"} maxHeight={660} />}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 30,
          fontSize: 28,
          lineHeight: 1.62,
          whiteSpace: 'pre-line',
        }}
      >
          <p style={{ margin: 0 }}>{"這次仿古用補漆筆。筆頭硬、出水量大，用力一點就是又黑又粗的線，想畫細得把筆提得很高，粗細幾乎沒辦法像毛筆那樣隨力道變化。原本想做出帶書法筆意的效果，結果只得到一堆硬邊線條，才體會到媒材會限制也形塑表現方式。"}</p>
          <p style={{ margin: 0 }}>{"下筆前先用鉛筆打底稿，反覆調整馬的比例與四肢姿態，也修人的關節角度和扭轉，想留住馬蓄力待發的強壯感與人輕快的動作。底稿比上色更花時間，但比例對了，後面才不會補救得很突兀。"}</p>
          <p style={{ margin: 0 }}>{"補漆筆幾乎沒有深淺，一筆下去就是實心的黑。既然「畫了就是畫了」，就先決定哪些細節要留、哪些要捨：用疏密、留白和線條方向代替明暗。這和書法很像——好字不是把每一筆寫滿，而是懂得在哪裡收、在哪裡放。"}</p>
      </div>
    </Two>
  </Frame>
);

const P07: Page = () => (
  <Frame title={"06 故宮走讀"}>
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '600px 1fr',
        gap: 64,
        height: '100%',
        alignItems: 'center',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'center' }}>
        <Shot src={xiaoGugongArch} alt={"DSCF3459 故宮「天下為公」牌樓"} maxHeight={330} />
        <Shot src={xiaoGugongCrowd} alt={"DSCF3492 展櫃前的觀眾"} maxHeight={330} />
        <p style={{ margin: 0, fontSize: 18, lineHeight: 1.5, color: ink.muted, textAlign: 'center' }}>{'上：「天下為公」牌樓與背後的故宮；下：展櫃前欣賞翠玉白菜的民眾。'}</p>
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          fontSize: 25,
          lineHeight: 1.55,
          whiteSpace: 'pre-line',
        }}
      >
          <p style={{ margin: 0 }}>{"以前都是看西洋美術和當代藝術居多，從來沒有接觸過中國美術，去參觀故宮博物院是一個重要的起點。"}</p>
          <p style={{ margin: 0 }}>{"參訪後，我發現故宮和其他美術館有巨大的差異，有三點特別的意義："}</p>
          <ol style={{ margin: 0, paddingLeft: 40, listStyleType: 'decimal', listStylePosition: 'outside', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <li>{"自己國家的藝術文化：之前看到的西洋美術都來自世界各地，唯有故宮收藏的是自己國家五千年的藝術文化。"}</li>
            <li>{"代表國家的歷史：文物反映中華民族的一切，如山水景色、娛樂與祭祀活動等。西周毛公鼎象徵統治的正當性；南北宋畫風的差異可以隱約看出國難對人民心中的轉變。"}</li>
            <li>{"從宮廷中解放出來：以前這些文物都是供皇帝欣賞。滿清被推翻後，宮殿已成過去式，所有文物變成人類資產，不論男女老少都可以欣賞，是國家走入共和的象徵。"}</li>
          </ol>
          <p style={{ margin: 0 }}>{"況且這些文物歷經八國聯軍、日軍侵華等災難，是前人很努力保護下來的，輾轉來到台北故宮，實屬特別珍貴。"}</p>
      </div>
    </div>
  </Frame>
);

const P08: Page = () => (
  <Frame title={"07 課程回顧／I wish I like"}>
    <Two media={<Shot src={xiaoClassReview} alt={"IMG_20261130_020048_571"} maxHeight={700} />}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 26,
          fontSize: 27,
          lineHeight: 1.6,
          whiteSpace: 'pre-line',
        }}
      >
          <p style={{ margin: 0 }}>{"這是老師送我的書法。剛拿到時，紙上只有一個字、大部分是留白，我一直在找它「想表達什麼」，反而覺得單調。過了一段時間再看，把它擺在其他印刷字體旁邊比較，才發現線條有一種安靜的力量，比例也很舒服，那種美感是慢慢浮現的。"}</p>
          <p style={{ margin: 0 }}>{"後來注意到這個字是「草」，想像就停不下來：是「疾風知勁草」的堅韌，還是「草書」的奔放？同一個字放在不同語境裡，氣質就完全不同，這個空間其實是留給觀者自己填的。"}</p>
          <p style={{ margin: 0 }}>{"所以只要有心，處處都能欣賞、培養美感。"}</p>
      </div>
    </Two>
  </Frame>
);

const P09: Page = () => (
  <Frame title={"08 自主學習／包弼臣"}>
    <Two media={<Shot src={baoBichenCalligraphy} alt={"file-20261130015351910"} maxHeight={660} />}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 26,
          fontSize: 27,
          lineHeight: 1.6,
          whiteSpace: 'pre-line',
        }}
      >
          <p style={{ margin: 0 }}>{"同樣都是「歪」，卻可以歪得完全不一樣。平常寫的字是控制不住的歪，該收的沒收、該正的地方軟掉，整排看下來頭重腳輕，只是一種還沒練好的鬆散。"}</p>
          <p style={{ margin: 0 }}>{"可是他的每一筆都不在格子中間，有的往左斜、有的往右倒，湊在一起卻有一種穩定感，像是每個字都在撐著旁邊那個字，留白和筆畫剛剛好。他的歪不是隨機的，而是順著筆勢走，實處和大留白交替，整張紙才有呼吸。"}</p>
          <p style={{ margin: 0 }}>{"真正難的不是寫得正、像印刷體，而是知道什麼時候歪、歪多少才好看，什麼時候該收、該放。這種「剛剛好的不整齊」，就是我在欣賞作品時學到最重要的一件事。"}</p>
      </div>
    </Two>
  </Frame>
);

const P10: Page = () => (
  <Frame title={"09 自主學習／畫家、作品／宋徽宗 溪山秋色圖"}>
    <Two media={<Shot src={songHuizongAutumn} alt={"file-20261109105459544"} maxHeight={700} />}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
          fontSize: 34,
          lineHeight: 1.7,
          whiteSpace: 'pre-line',
        }}
      >
          <ul style={{ margin: 0, paddingLeft: 52, listStyleType: 'disc', listStylePosition: 'outside', display: 'flex', flexDirection: 'column', gap: 18 }}>
            <li><><strong>{"構圖"}</strong>{"：三角構圖集中在右邊，顯得不呆板，略帶動態感"}</></li>
            <li><><strong>{"對比"}</strong>{"：上面的山頭呈現團狀，與下面地景的細節形成對比"}</></li>
            <li><><strong>{"層次"}</strong>{"：景物集中在左邊，右邊呈現留白"}</></li>
            <li><><strong>{"平衡"}</strong>{"：下半部的細節較多，看起來比較繁重，放在下面達到平衡。"}</></li>
          </ul>
      </div>
    </Two>
  </Frame>
);

const P11Divider: Page = () => (
  <div
    style={{
      ...fill,
      background: ink.panel,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: '0 140px',
    }}
  >
    <div style={{ fontSize: 24, letterSpacing: '0.18em', color: 'var(--osd-accent)', opacity: 0.85 }}>
      犯防四乙 12380240
    </div>
    <h2
      style={{
        margin: '30px 0 0',
        fontFamily: 'var(--osd-font-display)',
        fontSize: 124,
        fontWeight: 800,
        letterSpacing: '0.04em',
        lineHeight: 1.1,
        color: 'var(--osd-accent)',
      }}
    >
      林昱任
    </h2>
    <div style={{ width: 140, height: 8, background: 'var(--osd-accent)', borderRadius: 4, marginTop: 36 }} />
  </div>
);

const P12: Page = () => (
  <Frame title={"03 拍賣模擬"}>
    <div
      aria-hidden
      style={{
        position: 'absolute',
        right: -20,
        bottom: -80,
        fontSize: 420,
        fontWeight: 800,
        lineHeight: 1,
        letterSpacing: '-0.04em',
        color: '#f1e9da',
      }}
    >
      03
    </div>
  </Frame>
);

const P13: Page = () => (
  <Frame title={"04 文物溯源"}>
    <Two media={<Shot src={linYurenArtifact} alt={"唐代墓室壁畫 樹下仕女圖"} maxHeight={700} />}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          fontSize: 25,
          lineHeight: 1.7,
          color: ink.soft,
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: 30,
            fontWeight: 700,
            lineHeight: 1.4,
            color: 'var(--osd-accent)',
          }}
        >
          {"唐代墓室壁畫〈樹下仕女圖〉"}
        </p>
        <p style={{ margin: 0 }}>
          {
            "畫面中央是一株小樹和一方石頭，左右各站一位盛裝仕女，是唐代墓室壁畫常見的「樹下仕女」構圖。這類壁畫畫在墓室或墓道的牆面上，用來重現墓主人生前的生活場景。"
          }
        </p>
        <p style={{ margin: 0 }}>
          {
            "左側仕女梳高髻，穿紅色窄袖長裙、外罩綠色半臂，肩披帔帛，手握長柄扇；右側仕女同樣梳高髻，著紅衣綠裙，舉起一把長柄團扇。兩人的衣紋以流暢的長線條勾出，裙襬垂墜、帔帛飄動。"
          }
        </p>
        <p style={{ margin: 0 }}>
          {
            "唐代女性流行高腰長裙、窄袖短襦與披帛，配色常以紅、綠大面積對比；畫工先以墨線定形再上礦物顏料，因此歷經千年仍看得到清楚的線條與色塊，也成為研究唐代服飾與貴族生活的重要材料。"
          }
        </p>
        <p style={{ margin: 0, fontSize: 20, color: ink.muted }}>
          {"＊名稱與墓別待補：目前依畫面內容暫稱〈樹下仕女圖〉。"}
        </p>
      </div>
    </Two>
  </Frame>
);

const P14: Page = () => (
  <Frame title={"05 仿古說明"}>
    <Two media={<Shot src={linYurenFacsimile} alt={"樹下仕女圖 鉛筆臨摹"} maxHeight={700} />}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          fontSize: 25,
          lineHeight: 1.7,
          color: ink.soft,
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: 30,
            fontWeight: 700,
            lineHeight: 1.4,
            color: 'var(--osd-accent)',
          }}
        >
          {"臨摹做法與心得"}
        </p>
        <p style={{ margin: 0 }}>
          {
            "我臨摹 04 的〈樹下仕女圖〉：先在紙上抓出整體構圖，兩個人物一左一右，中間留給小樹與石頭，再依比例定出頭身與長裙的長度。"
          }
        </p>
        <p style={{ margin: 0 }}>
          {
            "原作以毛筆線條與礦物顏料完成，我只有鉛筆，所以把重點放在線條與姿態：臉部簡化成橢圓，高髻幾筆帶過，長裙用長線條一路拉到地面，試著做出裙襬垂墜的重量感；原本的紅綠對比只能用深淺區分前後。"
          }
        </p>
        <p style={{ margin: 0 }}>
          {
            "畫完才發現最難的是比例與衣紋。原畫線條一筆到底、粗細有變化，我畫的線容易斷，裙褶也偏生硬。這次臨摹讓我更具體看到唐代人物畫「以線造型」的功力。"
          }
        </p>
      </div>
    </Two>
  </Frame>
);

const P15: Page = () => (
  <Frame title={"06 故宮走讀"}>
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        fontSize: 36,
        lineHeight: 1.75,
        whiteSpace: 'pre-line',
      }}
    >
          <p style={{ margin: 0 }}>{"這次是我第一次實際參觀國立故宮博物院，透過欣賞不同時期的文物與書畫作品，讓我對傳統藝術有了更深入的認識。"}</p>
          <p style={{ margin: 0 }}>{"參觀過程中，透過「獨具慧眼」展覽，我了解到繪畫中的對稱、構圖與比例等美感原則，也發現古代繪畫不只是描繪景物，更蘊含許多藝術巧思。"}</p>
          <p style={{ margin: 0 }}>{"這次參訪讓我跳脫課本上的知識，親自感受文物背後的歷史與文化價值，也讓我體會到欣賞藝術需要耐心與觀察，是一次相當有收穫的經驗。"}</p>
    </div>
  </Frame>
);

const P16: Page = () => (
  <Frame title={"07 課程回顧"}>
    <div
      aria-hidden
      style={{
        position: 'absolute',
        right: -20,
        bottom: -80,
        fontSize: 420,
        fontWeight: 800,
        lineHeight: 1,
        letterSpacing: '-0.04em',
        color: '#f1e9da',
      }}
    >
      07
    </div>
  </Frame>
);

const P17: Page = () => (
  <Frame title={"08 自主學習／包弼臣"}>
    <div
      aria-hidden
      style={{
        position: 'absolute',
        right: -20,
        bottom: -80,
        fontSize: 420,
        fontWeight: 800,
        lineHeight: 1,
        letterSpacing: '-0.04em',
        color: '#f1e9da',
      }}
    >
      08
    </div>
  </Frame>
);

const P18: Page = () => (
  <Frame title={"09 自主學習／畫家、作品"}>
    <div
      aria-hidden
      style={{
        position: 'absolute',
        right: -20,
        bottom: -80,
        fontSize: 420,
        fontWeight: 800,
        lineHeight: 1,
        letterSpacing: '-0.04em',
        color: '#f1e9da',
      }}
    >
      09
    </div>
  </Frame>
);

const P19Divider: Page = () => (
  <div
    style={{
      ...fill,
      background: ink.panel,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: '0 140px',
    }}
  >
    <div style={{ fontSize: 24, letterSpacing: '0.18em', color: 'var(--osd-accent)', opacity: 0.85 }}>
      生科四乙 12390721
    </div>
    <h2
      style={{
        margin: '30px 0 0',
        fontFamily: 'var(--osd-font-display)',
        fontSize: 124,
        fontWeight: 800,
        letterSpacing: '0.04em',
        lineHeight: 1.1,
        color: 'var(--osd-accent)',
      }}
    >
      柯姵綺
    </h2>
    <div style={{ width: 140, height: 8, background: 'var(--osd-accent)', borderRadius: 4, marginTop: 36 }} />
  </div>
);

const P20: Page = () => (
  <Frame title={"03 拍賣模擬"}>
    <Two media={<Shot src={keVase} alt={"錦上添花金絲瓶"} maxHeight={700} />}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          fontSize: 34,
          lineHeight: 1.7,
          whiteSpace: 'pre-line',
        }}
      >
          <p style={{ margin: 0 }}>{"拍賣品：錦上添花金絲瓶\n來源：家傳"}</p>
          <p style={{ margin: 0 }}>{"立體粉花盛開在白瓷上（錦上添花），搭配優雅的金色勾邊。"}</p>
          <p style={{ margin: 0 }}>{"起標價：1000\n估價：NT$ 10,000"}</p>
      </div>
    </Two>
  </Frame>
);

const P21: Page = () => (
  <Frame title={"04 文物溯源"}>
    <Two media={<Shot src={keWunv} alt={"唐代壁畫 李晦墓舞女圖"} maxHeight={700} />}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          fontSize: 25,
          lineHeight: 1.7,
          whiteSpace: 'pre-line',
        }}
      >
          <p style={{ margin: 0, fontSize: 30, fontWeight: 700, color: 'var(--osd-accent)' }}>{"唐代壁畫／李晦墓舞女圖"}</p>
          <p style={{ margin: 0 }}>{"李晦墓舞女圖不僅呈現唐代舞女的外貌與服飾，也反映當時貴族社會對樂舞文化的重視。圖中舞女頭梳小髻，身穿紅色窄袖長衫、桔黃色半臂與白色長裙，肩披綠色帔帛，整體色彩鮮明，展現唐代服飾的華麗與多樣性。從姿態來看，舞女身體微傾、腰肢輕扭，雙臂上舉，並利用袖子與帔帛的飄動呈現舞蹈的節奏與動感，顯示唐代藝術家對人物動態與身體線條的細緻描繪。"}</p>
          <p style={{ margin: 0 }}>{"此外，舞女圖位於貴族墓葬之中，與侍女、內侍、牽馬及列戟等圖像共同構成墓主人的地下生活空間。這些圖像不只是裝飾，也可能象徵墓主人生前的身份、生活與死後仍享有侍從與娛樂的願望。因此，舞女圖除了具有藝術價值，也能作為研究唐代貴族生活、服飾文化、樂舞藝術及社會階層的重要資料。"}</p>
      </div>
    </Two>
  </Frame>
);

const P22: Page = () => (
  <Frame title={"05 仿古說明"}>
    <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Shot src={keWunvFacsimile} alt={"舞女圖 仿古"} maxHeight={700} />
    </div>
  </Frame>
);

const P23: Page = () => (
  <Frame title={"06 故宮走讀"}>
    <div
      style={{
        height: '100%',
        display: 'grid',
        gridTemplateColumns: '1fr 720px',
        gap: 56,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
          justifyContent: 'center',
        }}
      >
        <Note
          heading={"展場怎麼帶我看畫"}
          body={
            "展場把畫作局部放大，旁邊標出「對比」與「均衡」。順著標示看回原作，才發現第一眼看到哪裡，和畫家怎麼安排畫面有關。"
          }
        />
        <Note
          heading={"山水長卷裡的留白"}
          body={
            "樹林和山石畫得很密，旁邊卻留了大片水面；目光到了空白處就慢下來，才注意到岸邊那個小小的釣魚人。"
          }
        />
        <Note
          heading={"《寫生冊》與《養心》"}
          body={
            "蔬果一大一小、一紅一綠，視線會在兩邊來回；文殊像的大小和位置，決定我先看哪一幅、在哪一幅停得比較久。"
          }
        />
        <div
          style={{
            borderLeft: '6px solid var(--osd-accent)',
            background: ink.panel,
            borderRadius: 4,
            padding: '18px 24px',
            fontSize: 26,
            lineHeight: 1.6,
            color: ink.soft,
          }}
        >
          {
            "留白和小細節會改變我看畫的速度。下次看一幅畫，我會先留意視線落在哪裡，再回頭找是什麼把它帶過去。"
          }
        </div>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '352px 352px',
          gridTemplateRows: '340px 340px',
          gap: 16,
          alignContent: 'center',
        }}
      >
        <Crop
          src={keGugong1}
          alt={"故宮展場看畫"}
          region={{ x: 824, y: 59, w: 1035, h: 962 }}
          width={352}
          height={340}
        />
        <Crop
          src={keGugong3}
          alt={"山水長卷裡的留白"}
          region={{ x: 108, y: 239, w: 1703, h: 539 }}
          width={352}
          height={340}
        />
        <Crop
          src={keGugong4}
          alt={"寫生冊裡的蔬果"}
          region={{ x: 107, y: 265, w: 1021, h: 652 }}
          width={352}
          height={340}
        />
        <Crop
          src={keGugong5}
          alt={"養心展場裡的文殊像"}
          region={{ x: 108, y: 267, w: 864, h: 656 }}
          width={352}
          height={340}
        />
      </div>
    </div>
  </Frame>
);

const P24: Page = () => (
  <Frame title={"07 課程回顧"}>
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        fontSize: 36,
        lineHeight: 1.75,
        whiteSpace: 'pre-line',
      }}
    >
          <p style={{ margin: 0 }}>{"這學期的藝術與美感課程讓我了解到，藝術不只是繪畫或欣賞作品，也存在於日常生活中的各個角落。透過課程中的分享與活動，我學會從不同角度觀察事物，發現生活中的美感。也讓我了解到每個人對美的感受都不一樣，藝術不一定有標準答案，而是能夠表達自己的想法與感受。整體而言，這堂課讓我對藝術有了更多認識，也學會用不同的眼光欣賞生活。"}</p>
    </div>
  </Frame>
);

const P25: Page = () => (
  <Frame title={"08 自主學習／包弼臣"}>
    <Two media={<Shot src={keBaobichen} alt={"包弼臣書法作品"} maxHeight={700} />}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          fontSize: 26,
          lineHeight: 1.7,
          whiteSpace: 'pre-line',
        }}
      >
          <p style={{ margin: 0 }}>{"欣賞包弼臣的書法作品後，我覺得他的字給人一種非常有力量的感覺。與一般比較工整、秀氣的書法不同，他的筆畫看起來厚重有力，字體結構也很有特色，讓人能感受到書法藝術的獨特魅力。一開始看到他的作品時，可能會覺得字體比較奔放，不像平常看到的文字那麼容易閱讀，但仔細觀察後，會發現每一筆都有自己的特色，整體看起來也有一種特別的美感。"}</p>
          <p style={{ margin: 0 }}>{"我認為書法不只是把文字寫得漂亮，更重要的是透過筆畫表現出個人的風格與情感。包弼臣的作品讓我了解到，即使是相同的文字，不同的書法家也能寫出完全不同的感覺。從他的作品中，我也看見傳統書法不只是單純的文字紀錄，而是一種需要長時間練習與累積的藝術。"}</p>
          <p style={{ margin: 0 }}>{"透過這次欣賞，我發現自己以前對書法的認識比較有限，通常只會注意字寫得漂不漂亮，卻很少去觀察筆畫的粗細、力道和整體結構。這次讓我學會用不同的角度欣賞書法，也讓我體會到藝術不一定要符合大眾認為的標準，每個人都可以透過自己的方式展現特色。我覺得這也是傳統藝術值得被保存和傳承的原因。"}</p>
      </div>
    </Two>
  </Frame>
);

const P26: Page = () => (
  <Frame title={"09 自主學習／畫家、作品／莫內《日出印象》"}>
    <Two media={<Shot src={keMonet} alt={"莫內 日出印象"} maxHeight={700} />}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
          fontSize: 30,
          lineHeight: 1.7,
          whiteSpace: 'pre-line',
        }}
      >
          <p style={{ margin: 0 }}>{"Claude Monet《Impression, soleil levant／日出印象》"}</p>
          <p style={{ margin: 0 }}>{"欣賞莫內的《日出印象》後，我覺得這幅畫給人一種很舒服、平靜的感覺。畫中描繪太陽從海面升起，橘紅色的太陽與周圍藍灰色的景色形成鮮明對比，讓整幅畫看起來很有層次。雖然畫中的船隻、海面和天空沒有非常清楚的輪廓，但反而讓人感受到清晨光線和水面波動的變化。"}</p>
          <p style={{ margin: 0 }}>{"我認為這幅畫最特別的地方，就是畫家沒有追求每個細節都十分精確，而是透過色彩和筆觸呈現當下的景象。透過這幅作品，我了解到藝術不一定要畫得很寫實，也能帶給觀賞者不同的感受，讓我對印象派有更深的認識。"}</p>
      </div>
    </Two>
  </Frame>
);

const P27Divider: Page = () => (
  <div
    style={{
      ...fill,
      background: ink.panel,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: '0 140px',
    }}
  >
    <div style={{ fontSize: 24, letterSpacing: '0.18em', color: 'var(--osd-accent)', opacity: 0.85 }}>
      犯防四乙 12380461
    </div>
    <h2
      style={{
        margin: '30px 0 0',
        fontFamily: 'var(--osd-font-display)',
        fontSize: 124,
        fontWeight: 800,
        letterSpacing: '0.04em',
        lineHeight: 1.1,
        color: 'var(--osd-accent)',
      }}
    >
      徐尚恩
    </h2>
    <div style={{ width: 140, height: 8, background: 'var(--osd-accent)', borderRadius: 4, marginTop: 36 }} />
  </div>
);

const P28: Page = () => (
  <Frame title={"03 拍賣模擬"}>
    <Two media={<Shot src={xuCoin} alt={"file-20261130015132754"} maxHeight={700} />}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
          fontSize: 34,
          lineHeight: 1.7,
          whiteSpace: 'pre-line',
        }}
      >
          <p style={{ margin: 0 }}>{"騰雲號火車紀念幣"}</p>
          <p style={{ margin: 0 }}>{"騰雲號是台灣第一部蒸汽火車，為 1888 年清朝台灣巡撫劉銘傳向德國霍亨索機車製造廠購入的兩部蒸汽火車之一，當時正式名稱為【騰雲一號】"}</p>
      </div>
    </Two>
  </Frame>
);

const P29: Page = () => (
  <Frame title={"04 文物溯源"}>
    <Two media={<Shot src={xuMuralMaids} alt={"file-20261130015143481"} maxHeight={700} />}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
          fontSize: 26,
          lineHeight: 1.7,
          whiteSpace: 'pre-line',
        }}
      >
          <p style={{ margin: 0 }}>{"侍女圖"}</p>
          <p style={{ margin: 0 }}>{"於陝西省富平縣呂村李鳳墓揭取"}</p>
          <p style={{ margin: 0 }}>{"圖中三位侍女依高矮排列。前二女頭梳單刀半翻髻，上穿袒胸白色短襦，下繫紅色條紋長裙，腳穿尖頭履。最後那位頭戴襆頭，身著紅色圓領袍衫，下穿紅色條紋緊口褲，腳穿線鞋。雙臂抱一方盒於胸前，回首顧盼，似乎正被側後方的什麼事情吸引著注意力。"}</p>
          <p style={{ margin: 0 }}>{"李鳳為唐高祖李淵第十五子，上元元年（674 年）薨，享年 52 歲，與妻劉氏合葬，陪葬高祖獻陵。"}</p>
          <p style={{ margin: 0 }}>{"唐代女性髮髻紛繁，最有代表的就是前面兩位侍女所梳的單刀半翻髻。這種髮髻是將頭髮由下而上梳挽，至頂部時突然翻轉。半翻髻因其形態高峨險峻，成為唐代女性最為喜愛的髮髻之一，因而也是唐代使用得最久也最為普遍的髮髻之一。另外，從圖中前兩位侍女所著的袒領襦衫，以及後一位侍女所著的男裝，也可一窺唐代早期的質樸簡約風尚正向盛唐的豔麗華美而發展的絲許端倪。"}</p>
      </div>
    </Two>
  </Frame>
);

const P30: Page = () => (
  <Frame title={"05 仿古說明"}>
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        fontSize: 36,
        lineHeight: 1.75,
        whiteSpace: 'pre-line',
      }}
    >
          <p style={{ margin: 0 }}>{"由於壁畫作其年代久遠，畫作上某位女性的臉上已看不清輪廓，因此臉上的輪廓需重新建構。除此之外，畫中三位人物的角色輪廓都較為鮮明，其主體均以紅色為主要顏色，在基本的輪廓打底之後可上顏色增加對比， 礙於時間的原因只完成輪廓部分。"}</p>
    </div>
  </Frame>
);

const P31: Page = () => (
  <Frame title={"06 故宮走讀"}>
    <div
      aria-hidden
      style={{
        position: 'absolute',
        right: -20,
        bottom: -80,
        fontSize: 420,
        fontWeight: 800,
        lineHeight: 1,
        letterSpacing: '-0.04em',
        color: '#f1e9da',
      }}
    >
      06
    </div>
  </Frame>
);

const P32: Page = () => (
  <Frame title={"07 課程回顧"}>
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        fontSize: 36,
        lineHeight: 1.75,
        whiteSpace: 'pre-line',
      }}
    >
          <p style={{ margin: 0 }}>{"在參與此課程以前，我不是一個經常會欣賞藝術的人。藝術基本不常出現在我的生活中，此次課程我最大的收穫，就是老師帶我介紹各種藝術之美，讓我體會從中的美感。"}</p>
          <p style={{ margin: 0 }}>{"每一堂課程都介紹不同時代的藝術作品，除了作品的介紹以外，老師也帶我了解當時時代的文化以及風俗習慣。讓我們不只是認識了作品本身，其作品背後的時代背景，以及當時作者的心境，透過老師的講解傳達給我們。"}</p>
          <p style={{ margin: 0 }}>{"感謝老師為此課程的準備，該門課使我受益良多。"}</p>
    </div>
  </Frame>
);

const P33: Page = () => (
  <Frame title={"08 自主學習／包弼臣"}>
    <div
      aria-hidden
      style={{
        position: 'absolute',
        right: -20,
        bottom: -80,
        fontSize: 420,
        fontWeight: 800,
        lineHeight: 1,
        letterSpacing: '-0.04em',
        color: '#f1e9da',
      }}
    >
      08
    </div>
  </Frame>
);

const P34: Page = () => (
  <Frame title={"09 自主學習／畫家、作品"}>
    <div
      aria-hidden
      style={{
        position: 'absolute',
        right: -20,
        bottom: -80,
        fontSize: 420,
        fontWeight: 800,
        lineHeight: 1,
        letterSpacing: '-0.04em',
        color: '#f1e9da',
      }}
    >
      09
    </div>
  </Frame>
);

const P35Divider: Page = () => (
  <div
    style={{
      ...fill,
      background: ink.panel,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: '0 140px',
    }}
  >
    <div style={{ fontSize: 24, letterSpacing: '0.18em', color: 'var(--osd-accent)', opacity: 0.85 }}>
      應英四甲 12423033
    </div>
    <h2
      style={{
        margin: '30px 0 0',
        fontFamily: 'var(--osd-font-display)',
        fontSize: 124,
        fontWeight: 800,
        letterSpacing: '0.04em',
        lineHeight: 1.1,
        color: 'var(--osd-accent)',
      }}
    >
      李凱程
    </h2>
    <div style={{ width: 140, height: 8, background: 'var(--osd-accent)', borderRadius: 4, marginTop: 36 }} />
  </div>
);

const P36: Page = () => (
  <Frame title={"03 拍賣模擬"}>
    <Two media={<Shot src={liJadeBeast} alt={"file-20261130021531684"} maxHeight={700} />}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
          fontSize: 34,
          lineHeight: 1.7,
          whiteSpace: 'pre-line',
        }}
      >
          <p style={{ margin: 0 }}>{"黃玉瑞獸\n來源：懷源閣中國藝術珍藏\n黃玉質，色澤溫潤雅致，凝光內斂。瑞獸呈伏臥\n之姿，扭首回望。濃眉大眼，凸吻，闊鼻大嘴，\n露尖牙，下顎有鬚。頭頂獨角，鬃髮順著長頸披\n覆，絲絲分明。身軀肌肉飽滿健壯，臀後長尾上\n仰，姿態靈動。整體造形飽滿，打磨潤滑，雕琢\n刀法精緻細膩，瑞獸指爪、鬃毛、肢體語言表達\n清楚，凸顯出靈敏神態，頗為討喜。\n起標價10000\n估價：340000"}</p>
      </div>
    </Two>
  </Frame>
);

const P37: Page = () => (
  <Frame title={"04 文物溯源"}>
    <Two media={<Shot src={liDancerMural} alt={"1795972400750"} maxHeight={700} />}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
          fontSize: 34,
          lineHeight: 1.7,
          whiteSpace: 'pre-line',
        }}
      >
          <p style={{ margin: 0 }}>{"唐代壁畫-舞女圖 朔源"}</p>
          <p style={{ margin: 0 }}>{"這幅唐代《舞女圖》於1995年出土於陝西西安唐太宗堂侄李晦墓（永昌元年，公元689年），現藏於陝西考古博物館，是初唐高規格墓葬壁畫的代表作。"}</p>
          <p style={{ margin: 0 }}>{"其圖像位於西側室東壁中部，畫面中舞女頭梳小髻、細眉鳳目，身體微傾、腰肢輕扭，雙臂上舉並慢甩小袖，雙手呈宛如「比心」的獨特姿態，生動展現出舞興正酣的動態感。在服飾搭配上，她內著紅色窄袖長衫、外罩橘黃半臂，下繫白色長裙，肩部斜搭一條自右腰部上搭於左肩的綠色長帔帛隨風輕拂，不僅豐富了視覺層次，也完美體現了初唐宮廷女性的審美風貌與服飾工藝。"}</p>
      </div>
    </Two>
  </Frame>
);

const P38: Page = () => (
  <Frame title={"05 仿古說明"}>
    <Two media={<Shot src={liDancerSketch} alt={"1795972400849"} maxHeight={700} />}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
          fontSize: 34,
          lineHeight: 1.7,
          whiteSpace: 'pre-line',
        }}
      >
          <p style={{ margin: 0 }}>{"創作理念"}</p>
          <p style={{ margin: 0 }}>{"原作中舞女那種「舞興正酣」的動態感是我這次創作的核心捕捉點。畫面中的舞女梳著高聳的小髻、細眉鳳目，身體微傾且腰肢輕扭，展現出流暢而富有張力的身體曲線。特別是雙臂微曲、雙手呈宛如現代「比心」般獨特且巧合的萌趣姿態，跨越時空展現了古今審美的奇妙共鳴。在線條處理上，筆觸既保留了唐代壁畫流暢的勾勒感，也融入了當代手繪線條的率性與溫度"}</p>
      </div>
    </Two>
  </Frame>
);

const P39: Page = () => (
  <Frame title={"06 故宮走讀"}>
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        fontSize: 36,
        lineHeight: 1.75,
        whiteSpace: 'pre-line',
      }}
    >
          <p style={{ margin: 0 }}>{"這次去故宮我們有看丁觀鵬摹的《洛神圖》，現場看真的有很不一樣的感覺，我還一度以為是工作人員畫的。以前覺得古畫很難懂，但跟著展覽的引導去抓主角、看人物跟樹石的對比，才發現畫面其實超有動感。像是洛神跟曹植隔著水面遙遙相望，那種動態跟靜止的對比感很微妙。而且雖然是摹本，但畫裡的細節和色彩配置真的很講究，看完這幅畫後，突然覺得自己好像稍微抓到一點怎麼欣賞古畫的門道了。希望這對我往後畫畫上面，還有筆法能夠有幫助"}</p>
    </div>
  </Frame>
);

const P40: Page = () => (
  <Frame title={"07 課程回顧"}>
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        fontSize: 32,
        lineHeight: 1.75,
        whiteSpace: 'pre-line',
      }}
    >
          <p style={{ margin: 0 }}>{"I wish I like"}</p>
          <p style={{ margin: 0 }}>{"這學期修完這堂課，老實說收穫比我原本預期的還要多很多。以前對藝術或古董的印象，大多停留在課本上那些距離生活很遙遠的歷史名詞，但老師這學期的課程安排真的很用心，把原本偏靜態的知識變得很立體。"}</p>
          <p style={{ margin: 0 }}>{"印象最深刻的是老師特別安排我們實地去故宮參觀，親眼看到那些課本裡的真跡和文物，跟平常滑手機看圖片的震撼感完全不一樣，也能更直接感受到作品本身的細節跟氣場。除此之外，課堂上的臨摹體驗也讓我很有感，本來以為只是照著畫或照著寫，實際動手後才發現，要抓到原作的筆觸、結構和神韻其實非常講究，也透過這個過程更懂得怎麼去欣賞一件作品背後的功夫。"}</p>
          <p style={{ margin: 0 }}>{"另外，課程中帶我們了解古董拍賣的運作方式也讓我覺得很酷、很實用。從作品的時代背景、藝術價值到市場怎麼評估與競標，原來背後有一整套專業的邏輯跟眉角，不再只是單純看「這東西看起來很老」而已。整體來說，這堂課不只是讓我學會怎麼看懂藝術，更培養了平常觀察生活細節的美感，是一門內容紮實又很有趣的通識課。"}</p>
          <p style={{ margin: 0 }}>{"12423033"}</p>
    </div>
  </Frame>
);

const P41: Page = () => (
  <Frame title={"08 自主學習／包弼臣"}>
    <Two media={<Shot src={baoBichenCalligraphy} alt={"file-20261130015351910"} maxHeight={700} />}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
          fontSize: 26,
          lineHeight: 1.7,
          whiteSpace: 'pre-line',
        }}
      >
          <p style={{ margin: 0 }}>{"包粥臣書法之美"}</p>
          <p style={{ margin: 0 }}>{"12423033"}</p>
          <p style={{ margin: 0 }}>{"老實說，看到這幅書法對聯，第一眼真的會覺得線條超有個性，甚至有點「不按牌理出牌」的感覺。仔細看它的筆畫，雖然乍看很狂放、結構也跟一般規矩寫法不太一樣，但其實藏著一股很強的張力和節奏感，就像看球賽或聽節奏很重的歌一樣，看似隨性其實很有力道，不是那種隨便亂來的感覺。"}</p>
          <p style={{ margin: 0 }}>{"我平常還滿喜歡那種「不走尋常路，但又很有自己一套邏輯」的東西，所以看到這幅字其實還滿有共鳴的。很多時候大家覺得穩穩照著原本的路走就好，但偶爾換個角度、打破一點框架，反而能看到不一樣的風景。"}</p>
          <p style={{ margin: 0 }}>{"這幅字給我的感覺就是這樣，帶著一點傲氣跟自由度，又融合了底子，越看越耐看，不會是一看就膩的那種。如果把這種「敢玩、敢變，但心裡有底」的態度放進生活跟之後的各種挑戰裡，應該會是一件滿酷的事，也能讓自己在面對未知的時候更有底氣。"}</p>
      </div>
    </Two>
  </Frame>
);

const P42: Page = () => (
  <Frame title={"09 自主學習／畫家、作品"}>
    <Two media={<Shot src={liCezanne} alt={"file-20261130015336680"} maxHeight={700} />}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
          fontSize: 30,
          lineHeight: 1.7,
          whiteSpace: 'pre-line',
        }}
      >
          <p style={{ margin: 0 }}>{"Woman in a Green Hat (Madame Cezanne)\n塞尚"}</p>
          <p style={{ margin: 0 }}>{"這幅塞尚的《戴綠帽子的女人》看久了其實滿有意思的，畫裡的人雖然坐得端正，表情卻很平靜、甚至有點疏離，不會讓人覺得在討好誰。頭上那頂帽子跟葉子飾品搭上背景的青綠調子，整張畫有一種很安靜、很穩重的感覺，沒有太多花俏的裝飾。"}</p>
          <p style={{ margin: 0 }}>{"塞尚的筆觸不像那種把細節畫得很滿的寫實派，反而像一塊一塊拼起來的量感，連人的坐姿、深色衣服的摺痕跟椅子的線條都帶著一種結實的力量。有時候看人物畫會覺得很像在偷看別人的故事，但這張給我的感覺比較像是，她就安安靜靜地待在那個空間裡，不急著解釋什麼，也不在乎觀眾怎麼看。越看越覺得畫面有一種很耐看的重量，不是一眼驚豔那種，而是會慢慢留在腦海裡的安靜。"}</p>
          <p style={{ margin: 0 }}>{"12423033 李凱程"}</p>
      </div>
    </Two>
  </Frame>
);

const P43Divider: Page = () => (
  <div
    style={{
      ...fill,
      background: ink.panel,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: '0 140px',
    }}
  >
    <div style={{ fontSize: 24, letterSpacing: '0.18em', color: 'var(--osd-accent)', opacity: 0.85 }}>
      應英四甲12423051
    </div>
    <h2
      style={{
        margin: '30px 0 0',
        fontFamily: 'var(--osd-font-display)',
        fontSize: 124,
        fontWeight: 800,
        letterSpacing: '0.04em',
        lineHeight: 1.1,
        color: 'var(--osd-accent)',
      }}
    >
      郭哲旭
    </h2>
    <div style={{ width: 140, height: 8, background: 'var(--osd-accent)', borderRadius: 4, marginTop: 36 }} />
  </div>
);

const FullImg = ({ src, alt = '期末報告' }: { src: string; alt?: string }) => (
  <div style={fill}>
    <img
      src={src}
      alt={alt}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
      }}
    />
  </div>
);

const P44: Page = () => (
  <Frame title={"03 拍賣模擬"}>
    <div
      style={{
        height: '100%',
        display: 'grid',
        gridTemplateColumns: '600px 1fr',
        gap: 64,
        alignItems: 'center',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Crop
          src={guo3}
          alt={"ROLEX COSMOGRAPH DAYTONA 陶瓷計速外圈錶面"}
          region={{ x: 1058, y: 236, w: 640, h: 620 }}
          width={600}
          height={600}
        />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ fontSize: 24, letterSpacing: '0.16em', color: ink.muted }}>
          拍賣品・LOT 888
        </div>
        <div
          style={{
            fontSize: 44,
            fontWeight: 800,
            lineHeight: 1.18,
            letterSpacing: '0.01em',
            color: 'var(--osd-accent)',
          }}
        >
          ROLEX
          <br />
          COSMOGRAPH DAYTONA
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 18 }}>
          <span style={{ fontSize: 68, fontWeight: 800, color: 'var(--osd-accent)' }}>
            US$17.8M
          </span>
          <span style={{ fontSize: 23, color: ink.muted }}>Paul Newman 藏錶拍賣成交價</span>
        </div>
        <p style={{ margin: 0, fontSize: 26, lineHeight: 1.6, color: ink.soft }}>
          {"起標價 US$100,000。Cerachrom 陶瓷計速外圈可精準測算最高時速 400 公里，高對比三眼計時盤讓讀時更清楚。"}
        </p>
        <div
          style={{
            borderLeft: '6px solid var(--osd-accent)',
            background: ink.panel,
            borderRadius: 4,
            padding: '16px 24px',
            fontSize: 26,
            lineHeight: 1.6,
            color: ink.soft,
          }}
        >
          {"收藏價值：極致稀缺、名人傳奇光環，加上超卓的精密工藝。"}
        </div>
      </div>
    </div>
  </Frame>
);

const G5: Page = () => <FullImg src={guo5} />;

/* 05 之後其實是「04 文物溯源」（趙逸公墓壁畫）：左邊放仿作與原作對照，右邊說明 */
const G4: Page = () => (
  <Frame title={"04 文物溯源"}>
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'center' }}>
      <div style={{ display: 'flex', justifyContent: 'center' }}><Shot src={guo6} alt={"趙逸公墓壁畫與時世妝說明"} maxHeight={700} /></div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          fontSize: 23,
          lineHeight: 1.6,
          whiteSpace: 'pre-line',
        }}
      >
        <div style={{ fontSize: 21, letterSpacing: '0.12em', color: ink.muted }}>
          {"唐代 趙逸公墓壁畫・時世妝"}
        </div>
        <p style={{ margin: 0 }}>
          {"壁畫出土於河南安陽唐代趙逸公墓（大和三年，公元 829 年），出土後送往洛陽古墓博物館修復十餘年，現主要展出於安陽博物館與洛陽古墓博物館。"}
        </p>
        <p style={{ margin: 0 }}>
          {"圖中女子呈晚唐極具代表性的「時世妝」：八字眉（啼眉）眉尖上翹、眉梢下撇，形似悲泣；面頰上的紅色斜線（斜紅）與赭面，受吐蕃風俗影響，體現華夏與邊疆文化的交流；烏唇以膏注唇，呈現灰暗的色澤；頭頂則是樸素的圓髻椎髻、不施朱粉，刻意營造出帶有憂愁感的面容。"}
        </p>
        <p style={{ margin: 0, color: ink.muted, fontSize: 21 }}>
          {"白居易《時世妝》：「雙眉畫作八字低……妝成盡似含悲啼。」"}
        </p>
      </div>
    </div>
  </Frame>
);

const G7: Page = () => (
  <Frame title={"07 課程回顧"}>
    <Two media={<Shot src={guoBaobichenBook} alt={"《北魏石門銘》石刻拓片書"} maxHeight={560} />}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          fontSize: 21,
          lineHeight: 1.5,
          whiteSpace: 'pre-line',
        }}
      >
        <p style={{ margin: 0 }}>
          {"這學期的「藝術與美感」課，帶我看了好多以前沒碰過、也沒想到會覺得有趣的東西，從古畫、書法一路看到名錶。最大的改變是，我不再覺得藝術只是課本上的死知識，而是開始會去注意作品裡藏的細節，還有它們跟我們日常生活的連結。"}
        </p>
        <p style={{ margin: 0 }}>
          {"看古畫的時候，宋徽宗的《溪山秋色圖》最讓我改觀。以前只覺得他是個愛寫字、把國家搞砸的皇帝，結果看到他像「天下一人」的花押跟印章，突然覺得這個人還滿有個性、甚至有點在耍帥。而且畫的右邊淡淡的、空空的，有種很安靜的感覺。平常每天被考試跟作業追著跑，看著那片留白，真的會覺得心裡安靜一下——原來幾百年前古人想放空、想偷懶的心情，跟我們現在想放假一模一樣。後來看丁觀鵬摹顧愷之的《洛神圖》，也學到看畫可以先找主角，再看大小、顏色跟位置，慢慢看出構圖的平衡跟舒服的配色。"}
        </p>
        <p style={{ margin: 0 }}>
          {"除了看畫，我也去研究了晚清書法家包弼臣，還自己拿毛筆試著寫寫看。以前總覺得書法就是把字寫得很整齊，但包弼臣的字把北碑那種很硬、很有力的感覺，跟南帖比較順的感覺合在一起，線條很有力量又不會太死板。自己磨墨、拿毛筆的時候，才發現要控制力道其實沒那麼容易；不過在一直滑手機、趕進度的生活裡，靜下來專心寫字真的會讓腦袋比較沉澱，也想到學東西要先打好底子，再慢慢找出自己的樣子。"}
        </p>
        <p style={{ margin: 0 }}>
          {"這門課不只聊古人，也聊到像勞力士迪通拿（Rolex Daytona）這種現代名錶。聽完才知道，它不只是好看或很貴而已：外圈可以算賽車速度，錶盤黑白對比也很清楚，再加上機芯厲害、數量少又有傳奇故事，才會變成大家搶著收藏的經典。"}
        </p>
        <p style={{ margin: 0, color: ink.muted }}>
          {"總結來說，這學期上完這門課，我發現美不一定都很複雜，有時候是一幅安靜的畫、一筆認真的字，或是一只做得很精細的手錶。最重要的是，在忙碌的日子裡，我多了一種可以讓自己慢下來、好好看東西的方式。"}
        </p>
      </div>
    </Two>
  </Frame>
);

/* 08 包弼臣：放大的行草卷（素材取自 `包弼臣.pdf` 的石刻／行書局部） */
const G8New: Page = () => (
  <Frame title={"08 自主學習／包弼臣"}>
    <div
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 30,
      }}
    >
      <div style={{ display: 'grid', gridTemplateColumns: '760px 1fr', gap: 56, alignItems: 'center' }}>
        <Shot src={guoBaobichen} alt={"包弼臣 行書卷（局部）與文房用具"} maxHeight={470} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ fontSize: 23, letterSpacing: '0.16em', color: ink.muted }}>
            包弼臣（1831—1917）· 晚清三大碑派名家
          </div>
          <p style={{ margin: 0, fontSize: 26, lineHeight: 1.55, color: ink.soft }}>
            {"世稱「包體」：以魏碑的方折骨架起筆，再摻入南帖的流暢氣韻，北碑的「硬」與南帖的「順」合成一路，成就「剛柔並濟」。"}
          </p>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32 }}>
        {[
          {
            h: '學習心得（一）：剛柔並濟',
            b: '北碑的雄強骨架，加上南帖的血肉韻味，讓我徹底改變了對傳統書法「只是工整寫字」的刻板印象。字既能刻，也能流動。',
          },
          {
            h: '學習心得（二）：靜心與創新',
            b: '親手研墨、抄起毛筆寫字，在求快求複製的時代裡，反而體會到「慢下來」的珍貴。包體師古而不泥古，提醒我先打好基礎，再長出自己。',
          },
          {
            h: '從金石到筆墨',
            b: '臨摹時一再提醒自己「領會白黑」，讓線條不必完全對稱，留白處的呼吸感與實處同樣重要。',
          },
        ].map((c) => (
          <div
            key={c.h}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              padding: '22px 26px',
              background: ink.panel,
              borderLeft: '6px solid var(--osd-accent)',
              borderRadius: 4,
            }}
          >
            <div style={{ fontSize: 25, fontWeight: 700, color: 'var(--osd-accent)' }}>{c.h}</div>
            <p style={{ margin: 0, fontSize: 21, lineHeight: 1.55, color: ink.soft }}>{c.b}</p>
          </div>
        ))}
      </div>
    </div>
  </Frame>
);

const G8: Page = () => (
  <Frame title={"06 故宮走讀"}>
    <Two media={<Shot src={guo7} alt={"故宮走讀：溪山秋色圖展示"} maxHeight={640} />}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          fontSize: 23,
          lineHeight: 1.55,
          whiteSpace: 'pre-line',
        }}
      >
        <p style={{ margin: 0, color: ink.muted, fontSize: 19, letterSpacing: '0.04em' }}>
          {"書法展區「武將宣威」／宋人《平疇呼犢》特展／山水畫大圖與數位展屏"}
        </p>
        <p style={{ margin: 0 }}>
          {"這次參訪國立故宮博物院是一趟充滿文化與美學洗禮的旅程。走進展覽廳，近距離欣賞歷史悠久的珍貴文物與名家書畫，讓我深刻感受到古代藝術家極致的工藝與情懷。在書法展區中，看到了氣勢磅礴的筆墨線條，文字間洋溢著強烈的生命力與節奏感；而在宋人《平疇呼犢》等經典畫作前，細膩的筆觸描繪出田園鄉野間溫馨動人的母子情深，讓人彷彿穿越時空，親臨古人的生活場景。"}
        </p>
        <p style={{ margin: 0 }}>
          {"除了傳統卷軸展出外，展覽結合了現代照明與大螢幕數位展示，使山水畫的層次與墨色變化表現得更加生動清晰。這次參觀不僅拓展了我的文化視野，也讓我體會到古人如何將自然體悟與個人情感融於筆墨之中。這是一次非常難得且收穫豐富的觀展體驗，未來也希望有更多機會深度探索故宮的豐富藏品。"}
        </p>
        <p style={{ margin: 0, color: ink.muted }}>
          {"觀展總結：透過親身走訪故宮展廳，近距離觀賞書法與宋代墨寶，深刻體驗古典藝術的韻味與歷史沉澱，獲益良多。"}
        </p>
      </div>
    </Two>
  </Frame>
);

const P51Divider: Page = () => (
  <div
    style={{
      ...fill,
      background: ink.panel,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: '0 140px',
    }}
  >
    <div style={{ fontSize: 24, letterSpacing: '0.18em', color: 'var(--osd-accent)', opacity: 0.85 }}>
      應英四甲 12423113
    </div>
    <h2
      style={{
        margin: '30px 0 0',
        fontFamily: 'var(--osd-font-display)',
        fontSize: 124,
        fontWeight: 800,
        letterSpacing: '0.04em',
        lineHeight: 1.1,
        color: 'var(--osd-accent)',
      }}
    >
      林宜寬
    </h2>
    <div style={{ width: 140, height: 8, background: 'var(--osd-accent)', borderRadius: 4, marginTop: 36 }} />
  </div>
);

const P52: Page = () => (
  <Frame title={"03 拍賣模擬"}>
    <Two media={<Shot src={linYikuanMarble} alt={"file-20261130020412693"} maxHeight={700} />}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
          fontSize: 34,
          lineHeight: 1.7,
          whiteSpace: 'pre-line',
        }}
      >
          <p style={{ margin: 0 }}>{"Cesare Fantacchiotti (1844-1922) Attribuita - 塑像, Faust e\nMargherita (Gretchen) - 大理石"}</p>
          <p style={{ margin: 0 }}>{"來源:義大利\n作品描繪 Margherita 坐在花園中，雙手捧著一朵花，專注地注視著花瓣。\n這個場景呈現少女摘取雛菊花瓣、玩經典「我愛你、不愛你」遊戲的時刻，同時\n也巧妙呼應她的名字 Margherita。\n在她身後，Faust 站立著，並輕輕向她靠近。兩人的姿態呈現出成熟世故的男\n性，試圖吸引年輕、天真且微微低頭的女性，突顯作品中浪漫與誘惑的氛圍\n起標價:€ 1,000\n價:€ 15,000 - € 20,000"}</p>
      </div>
    </Two>
  </Frame>
);

const P53: Page = () => (
  <Frame title={"04 05 文物溯源&仿古說明"}>
    <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Shot src={linYikuanCopy} alt={"唐代彩繪仕女俑溯源；左為林宜寬臨摹、右為原件圖像"} maxHeight={700} />
    </div>
  </Frame>
);

const P54: Page = () => (
  <Frame title={"06 故宮走讀"}>
    <Two media={<Shot src={linYikuanGugong} alt={"file-20261130015723252"} maxHeight={700} />}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
          fontSize: 24,
          lineHeight: 1.7,
          whiteSpace: 'pre-line',
        }}
      >
          <p style={{ margin: 0 }}>{"國立故宮博物院參觀心得"}</p>
          <p style={{ margin: 0 }}>{"書法展區「武將宣威」作品前／宋人《平疇呼犢》特展區／山水畫大圖與數位展屏前"}</p>
          <p style={{ margin: 0 }}>{"探索古典書畫藝術與文化沉澱之美"}</p>
          <p style={{ margin: 0 }}>{"這次參訪國立故宮博物院是一趟充滿文化與美學洗禮的旅程。走進展覽廳，近距離欣賞歷史悠久的珍貴文物與名家書畫，讓我深刻感受到古代藝術家極致的工藝與情懷。在書法展區中，看到了氣勢磅礴的筆墨線條，文字間洋溢著強烈的生命力與節奏感；而在宋人《平疇呼犢》等經典畫作前，細膩的筆觸描繪出田園鄉野間溫馨動人的母子情深，讓人彷彿穿越時空，親臨古人的生活場景。"}</p>
          <p style={{ margin: 0 }}>{"除了傳統卷軸展出外，展覽結合了現代照明與大螢幕數位展示，使山水畫的層次與墨色變化表現得更加生動清晰。這次參觀不僅拓展了我的文化視野，也讓我體會到古人如何將自然體悟與個人情感融於筆墨之中。這是一次非常難得且收穫豐富的觀展體驗，未來也希望能有更多機會深度探索故宮的豐富藏品。"}</p>
          <p style={{ margin: 0 }}>{"觀展總結：透過親身走訪故宮展廳，近距離觀賞書法與宋代墨寶，深刻體驗古典藝術的韻味與歷史沉澱，獲益良多。"}</p>
      </div>
    </Two>
  </Frame>
);

const P55Review: Page = () => (
  <Frame title={"07 課程回顧"}>
    <div
      style={{
        height: 490,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 40,
        position: 'relative',
        // Frame 內容區實際只佔 100% 的 70%，放大到 1/0.7 讓 34px 字與其他頁一致
        transform: 'scale(1.4286)',
        transformOrigin: 'top left',
        width: '70%',
      }}
    >
      <div
        aria-hidden
        style={{
          position: 'absolute',
          right: -20,
          bottom: -20,
          fontSize: 300,
          fontWeight: 800,
          lineHeight: 1,
          letterSpacing: '-0.04em',
          color: '#f1e9da',
          zIndex: 0,
        }}
      >
        07
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          gap: 28,
          paddingBottom: 18,
          borderBottom: `1px solid ${ink.rule}`,
          position: 'relative',
          zIndex: 1,
        }}
      >
        <span style={{ fontSize: 26, letterSpacing: '0.18em', color: 'var(--osd-accent)', opacity: 0.8 }}>
          藝術美感課程心得
        </span>
        <span style={{ fontSize: 22, letterSpacing: '0.08em', color: ink.muted }}>12423113 林宜寬</span>
      </div>
      <p style={{ margin: 0, fontSize: 34, lineHeight: 1.9, color: ink.soft, textAlign: 'justify', position: 'relative', zIndex: 1 }}>
        {"透過這堂藝術美感課，我學會用更慢、更細膩的方式觀察生活。從色彩、線條、形狀到構圖，我發現美感不只存在於畫作或展覽，也藏在教室的光影、街道的招牌與日常物件之中。課程讓我明白，美不是固定的標準，而是每個人與世界互動時產生的感受。未來我會保留好奇心，練習看見平凡事物中的獨特與美好。"}
      </p>
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
        {['色彩', '線條', '形狀', '構圖', '觀察'].map((t) => (
          <span
            key={t}
            style={{
              fontSize: 24,
              padding: '8px 22px',
              borderRadius: 999,
              background: ink.panel,
              color: 'var(--osd-accent)',
              letterSpacing: '0.08em',
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  </Frame>
);

const P56: Page = () => (
  <Frame title={"08 自主學習／包弼臣"}>
    <Two media={<Shot src={linYikuanBaobichen} alt={"file-20261130015703069"} maxHeight={700} />}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
          fontSize: 24,
          lineHeight: 1.7,
          whiteSpace: 'pre-line',
        }}
      >
          <p style={{ margin: 0 }}>{"包弼臣《書法之美》心得"}</p>
          <p style={{ margin: 0 }}>{"欣賞包弼臣的書法作品，首先感受到的是一種沉著而有力的氣息。作品以直幅形式呈現，字體看似奔放率意，實際上每一筆都經過深思熟慮。墨色有濃有淡，筆畫有粗有細，轉折處時而剛勁，時而圓潤，形成豐富的變化。尤其是大字部分，結構疏密相間，重心穩定中又帶有動感，讓畫面不會顯得呆板。小字則像流水般穿插其中，與大字互相呼應，展現出書寫者自由而瀟灑的個性。"}</p>
          <p style={{ margin: 0 }}>{"我特別喜歡作品中「留白」所帶來的安靜感。空白並不是空無一物，而是讓筆墨有了呼吸的空間，也使觀者能夠慢慢感受每個字的姿態。印章的朱紅色點綴在墨色之間，顯得古雅而醒目，增添作品的完整性。"}</p>
          <p style={{ margin: 0 }}>{"從這幅作品中，我體會到書法不只是把字寫得端正漂亮，更是線條、節奏、情感與氣韻的綜合表現。好的書法能將書寫者的心境化成看得見的痕跡，而包弼臣的作品正展現了筆墨之間的生命力。它讓我明白，欣賞書法需要耐心，也需要用心觀察，才能真正看見文字背後的美與精神。"}</p>
          <p style={{ margin: 0 }}>{"12423113 林宜寬"}</p>
      </div>
    </Two>
  </Frame>
);

const P57: Page = () => (
  <Frame title={"09 自主學習／畫家、作品"}>
    <Two media={<Shot src={linYikuanVangogh} alt={"file-20261130015644177"} maxHeight={700} />}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
          fontSize: 34,
          lineHeight: 1.7,
          whiteSpace: 'pre-line',
        }}
      >
          <p style={{ margin: 0 }}>{"畫家與作品心得"}</p>
          <p style={{ margin: 0 }}>{"我最喜歡的畫家是梵谷，他的作品《星夜》給我非常深刻的感受。畫面中的天空以旋轉的線條和強烈的藍、黃色彩描繪，彷彿充滿生命力，也表現出畫家內心的情緒。雖然梵谷一生中遭遇許多困難與孤獨，卻仍然持續創作，將自己的感受融入畫布之中。欣賞《星夜》時，我不只看到美麗的景色，也感受到他對生命的熱情與渴望。這幅作品讓我明白，藝術不只是模仿眼前的事物，更是表達內心想法的一種方式。即使身處黑暗，只要願意堅持，也能創造出屬於自己的光芒。"}</p>
          <p style={{ margin: 0 }}>{"12423113 林宜寬"}</p>
      </div>
    </Two>
  </Frame>
);

const P58: Page = () => (
  <Frame title={"10 工作分配表"} titleSize={88}>
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        fontSize: 36,
        lineHeight: 1.75,
        whiteSpace: 'pre-line',
      }}
    >
          <ul style={{ margin: 0, paddingLeft: 52, listStyleType: 'disc', listStylePosition: 'outside', display: 'flex', flexDirection: 'column', gap: 18 }}>
            <li>{"資工四甲 12363033 蕭宏均：前言與簡報製作"}</li>
            <li>{"All：完成個別報告"}</li>
          </ul>
    </div>
  </Frame>
);
export const meta: SlideMeta = {
  title: '藝術與美感 期末成果報告',
  createdAt: '2026-11-30T02:57:16.357Z',
};

export default [
  P01Cover,
  P02Intro,
  P03Divider,
  P04,
  P05,
  P06,
  P07,
  P08,
  P09,
  P10,
  P11Divider,
  P12,
  P13,
  P14,
  P15,
  P16,
  P17,
  P18,
  P19Divider,
  P20,
  P21,
  P22,
  P23,
  P24,
  P25,
  P26,
  P27Divider,
  P28,
  P29,
  P30,
  P31,
  P32,
  P33,
  P34,
  P35Divider,
  P36,
  P37,
  P38,
  P39,
  P40,
  P41,
  P42,
  P43Divider,
  P44,
  G5,
  G4,
  G8,
  G7,
  G8New,
  P51Divider,
  P52,
  P53,
  P54,
  P55Review,
  P56,
  P57,
  P58
] satisfies Page[];

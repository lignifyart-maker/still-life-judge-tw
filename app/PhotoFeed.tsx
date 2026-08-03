"use client";

/* eslint-disable @next/next/no-img-element -- generated WebP assets are already size-optimized and preserve mixed photo ratios */

import {
  ArrowLeft,
  BadgeCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  Home,
  Info,
  Menu,
  MessageCircle,
  Moon,
  MoreHorizontal,
  Palette,
  PenLine,
  Repeat2,
  Search,
  Share2,
  Sparkles,
  Sun,
  UserRound,
  X,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  type Person,
  type PhotoPost,
  type PhotoReview,
  type ReviewSection,
  type ReviewReference,
  type ThreadReply,
} from "./content";

type Reactions = Record<
  string,
  {
    liked?: boolean;
    reposted?: boolean;
  }
>;

type LightboxState = {
  postId: string;
  index: number;
} | null;

const REACTION_KEY = "stilllifejudge-reactions-v1";
const THEME_KEY = "stilllifejudge-theme-v1";
const SITE_BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function compactNumber(value: number) {
  return new Intl.NumberFormat("zh-Hant", {
    notation: value >= 1000 ? "compact" : "standard",
    maximumFractionDigits: 1,
  }).format(value);
}

function Avatar({ person, small = false }: { person: Person; small?: boolean }) {
  if (person.judge) {
    return (
      <img
        className={`avatar avatar-image${small ? " avatar-small" : ""}`}
        src={`${SITE_BASE_PATH}/avatars/framejudge.webp`}
        alt="靜物裁判的森林光圈頭像"
        width={480}
        height={480}
      />
    );
  }

  return (
    <span
      className={`avatar avatar-glyph${small ? " avatar-small" : ""}`}
      aria-hidden="true"
      style={{
        background: person.avatar?.background,
        color: person.avatar?.color,
      }}
    >
      {person.avatar?.glyph ?? person.name.slice(0, 1)}
    </span>
  );
}

function LogoMark() {
  return (
    <span className="logo-mark" aria-hidden="true">
      <Palette size={27} strokeWidth={2.2} />
      <span className="logo-dot" />
    </span>
  );
}

function Identity({ person, compact = false }: { person: Person; compact?: boolean }) {
  return (
    <span className={`identity${compact ? " identity-compact" : ""}`}>
      <span className="identity-name">
        {person.name}
        {person.judge && (
          <BadgeCheck className="verified" size={15} aria-label="AI 評審帳號" />
        )}
      </span>
      <span className="identity-handle">{person.handle}</span>
    </span>
  );
}

function ReplyBranch({ reply }: { reply: ThreadReply }) {
  return (
    <div className="comment-branch">
      <div className="comment-row">
        <Avatar person={reply.author} small />
        <div className="comment-copy">
          <Identity person={reply.author} compact />
          <p>{reply.text}</p>
        </div>
      </div>
      {reply.nested?.map((child) => (
        <div className="comment-nested" key={child.id}>
          <ReplyBranch reply={child} />
        </div>
      ))}
    </div>
  );
}

function ReferenceCard({ reference }: { reference: ReviewReference }) {
  const kindLabel = reference.kind === "artist" ? "大師參照" : "畫材參照";

  return (
    <article className={`review-reference${reference.brandPhoto ? " is-brand" : ""}`}>
      <a
        className="reference-image"
        href={reference.sourceUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`${reference.title}，開啟來源頁`}
      >
        <img src={reference.src} alt={reference.alt} loading="lazy" draggable="false" />
      </a>
      <div className="reference-copy">
        <span className="reference-kicker">
          {reference.brandPhoto ? "品牌原圖" : kindLabel}
        </span>
        <strong>{reference.title}</strong>
        <p>{reference.caption}</p>
        <a className="reference-source" href={reference.sourceUrl} target="_blank" rel="noreferrer">
          {reference.sourceLabel} ↗
        </a>
      </div>
    </article>
  );
}

function ReviewEvidence({ post, review }: { post: PhotoPost; review: PhotoReview }) {
  const work = post.photos[review.photo - 1];

  if (!work && !review.references?.length) {
    return null;
  }

  return (
    <div className="review-evidence">
      {work && (
        <figure className="review-evidence-work">
          <div className="evidence-image-wrap">
            <img src={work.src} alt={work.alt} loading="lazy" draggable="false" />
            {review.focus && (
              <span
                className="focus-ring"
                style={{
                  left: `${review.focus.x}%`,
                  top: `${review.focus.y}%`,
                  width: `${review.focus.width}%`,
                  height: `${review.focus.height}%`,
                }}
              >
                <span>{review.focus.label}</span>
              </span>
            )}
          </div>
          <figcaption>
            作者原圖
            {review.focus ? ` · 圈選：${review.focus.label}` : " · 評語對照"}
          </figcaption>
        </figure>
      )}
      {review.references && review.references.length > 0 && (
        <div className="review-reference-list">
          {review.references.map((reference) => (
            <ReferenceCard reference={reference} key={`${reference.title}-${reference.src}`} />
          ))}
        </div>
      )}
    </div>
  );
}

function InlineMarkdown({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/gu);
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return <strong key={`${part}-${index}`}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith("*") && part.endsWith("*")) {
          return <em key={`${part}-${index}`}>{part.slice(1, -1)}</em>;
        }
        return <span key={`${part}-${index}`}>{part}</span>;
      })}
    </>
  );
}

function ReviewMarkdown({ review }: { review: PhotoReview }) {
  const sections: ReviewSection[] = review.sections?.length
    ? review.sections
    : review.text
      ? [{ heading: "評語", paragraphs: [review.text], bullets: [] }]
      : [];

  if (sections.length === 0) return null;

  return (
    <div className="review-markdown">
      {sections.map((section, index) => (
        <section
          className={`review-section${index === 0 ? " is-lead" : ""}`}
          key={`${section.heading}-${index}`}
        >
          <h4>{section.heading}</h4>
          {section.paragraphs.map((paragraph, paragraphIndex) => (
            <p key={`${section.heading}-p-${paragraphIndex}`}>
              <InlineMarkdown text={paragraph} />
            </p>
          ))}
          {section.bullets.length > 0 && (
            <ul>
              {section.bullets.map((bullet, bulletIndex) => (
                <li key={`${section.heading}-b-${bulletIndex}`}>
                  <InlineMarkdown text={bullet} />
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}

function PhotoGallery({
  post,
  eager,
  onOpen,
}: {
  post: PhotoPost;
  eager: boolean;
  onOpen: (index: number) => void;
}) {
  const multiple = post.photos.length > 1;

  return (
    <div className={`photo-strip${multiple ? " photo-strip-multiple" : ""}`}>
      {post.photos.map((photo, index) => (
        <button
          className="photo-button"
          type="button"
          onClick={() => onOpen(index)}
          aria-label={`放大查看${multiple ? `第 ${index + 1} 幅` : "作品"}`}
          key={photo.src}
        >
          <img
            className="post-photo"
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            loading={eager ? "eager" : "lazy"}
            draggable="false"
          />
          {multiple && <span className="photo-index">{index + 1}/{post.photos.length}</span>}
        </button>
      ))}
      {multiple && (
        <span className="swipe-cue" aria-hidden="true">
          左右滑看 {post.photos.length} 幅
        </span>
      )}
    </div>
  );
}

function JudgePanel({
  post,
  open,
  commentsOpen,
  onToggleComments,
}: {
  post: PhotoPost;
  open: boolean;
  commentsOpen: boolean;
  onToggleComments: () => void;
}) {
  const replyCount = post.threadReplies?.length ?? 0;

  return (
    <div
      className={`judge-collapse${open ? " is-open" : ""}`}
      aria-hidden={!open}
      inert={!open}
    >
      <div className="judge-collapse-inner">
        <div className="judge-row">
          <div className="reply-avatar-lane">
            <Avatar person={{ name: "靜物裁判", handle: "@stilllife.judge", judge: true }} />
            {replyCount > 0 && <span className="reply-line" aria-hidden="true" />}
          </div>
          <div className="judge-content">
            <div className="judge-header">
              <Identity
                person={{ name: "靜物裁判", handle: "@stilllife.judge", judge: true }}
              />
              <span className="ai-label">AI 評審</span>
            </div>

            <div className="review-list">
              {post.reviews.map((review) => (
                <section className="review-card" key={review.photo}>
                  <div className="review-heading">
                    <span className="photo-label">
                      {post.photos.length > 1 ? `第 ${review.photo} 幅` : "本幅"}
                    </span>
                    <span className={`score${review.score >= 90 ? " score-high" : ""}`}>
                      <strong>{review.score}</strong>
                      <span>/ 100</span>
                    </span>
                  </div>
                  <ReviewEvidence post={post} review={review} />
                  <ReviewMarkdown review={review} />
                </section>
              ))}
            </div>

            {post.lesson && (
              <blockquote className="lesson">
                <span>畫室筆記</span>
                {post.lesson}
              </blockquote>
            )}

            {replyCount > 0 && (
              <div className="comment-section">
                <button
                  type="button"
                  className="comments-toggle"
                  onClick={onToggleComments}
                  aria-expanded={commentsOpen}
                >
                  {commentsOpen ? "收起" : "查看"} {replyCount} 則回覆
                  <ChevronDown
                    size={15}
                    className={commentsOpen ? "rotate" : undefined}
                  />
                </button>
                <div
                  className={`comments-collapse${commentsOpen ? " is-open" : ""}`}
                  aria-hidden={!commentsOpen}
                  inert={!commentsOpen}
                >
                  <div className="comments-collapse-inner">
                    {post.threadReplies?.map((reply) => (
                      <ReplyBranch reply={reply} key={reply.id} />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Lightbox({
  state,
  post,
  onClose,
  onMove,
}: {
  state: NonNullable<LightboxState>;
  post: PhotoPost;
  onClose: () => void;
  onMove: (delta: number) => void;
}) {
  const photo = post.photos[state.index];
  const multiple = post.photos.length > 1;

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="作品放大檢視">
      <button className="lightbox-backdrop" onClick={onClose} aria-label="關閉作品" />
      <div className="lightbox-stage">
        <button className="lightbox-close" onClick={onClose} aria-label="關閉">
          <X size={23} />
        </button>
        {multiple && (
          <button
            className="lightbox-arrow lightbox-prev"
            onClick={() => onMove(-1)}
            aria-label="上一幅"
          >
            <ChevronLeft size={28} />
          </button>
        )}
        <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} />
        {multiple && (
          <button
            className="lightbox-arrow lightbox-next"
            onClick={() => onMove(1)}
            aria-label="下一幅"
          >
            <ChevronRight size={28} />
          </button>
        )}
        <div className="lightbox-caption">
          <span>{post.author.name} · {post.author.handle}</span>
          {multiple && <strong>{state.index + 1} / {post.photos.length}</strong>}
        </div>
      </div>
    </div>
  );
}

export default function PhotoFeed({ posts }: { posts: PhotoPost[] }) {
  const [expandedJudges, setExpandedJudges] = useState<Set<string>>(new Set());
  const [expandedComments, setExpandedComments] = useState<Set<string>>(new Set());
  const [reactions, setReactions] = useState<Reactions>({});
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [lightbox, setLightbox] = useState<LightboxState>(null);
  const [toast, setToast] = useState("");
  const [aboutOpen, setAboutOpen] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeLightboxPost = useMemo(
    () => (lightbox ? posts.find((post) => post.id === lightbox.postId) : undefined),
    [lightbox, posts],
  );

  const notify = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2200);
  }, []);

  useEffect(() => {
    let restoredReactions: Reactions | null = null;
    try {
      const savedReactions = window.localStorage.getItem(REACTION_KEY);
      if (savedReactions) restoredReactions = JSON.parse(savedReactions) as Reactions;
    } catch {
      // Local-only reactions are optional; the page still works when storage is blocked.
    }

    const savedTheme = window.localStorage.getItem(THEME_KEY);
    const initialTheme =
      savedTheme === "dark" || savedTheme === "light"
        ? savedTheme
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
    document.documentElement.dataset.theme = initialTheme;
    const restoreFrame = window.requestAnimationFrame(() => {
      if (restoredReactions) setReactions(restoredReactions);
      setTheme(initialTheme);
    });
    return () => window.cancelAnimationFrame(restoreFrame);
  }, []);

  useEffect(() => {
    let revealTimers: number[] = [];
    const revealHash = () => {
      revealTimers.forEach((timer) => window.clearTimeout(timer));
      const id = window.location.hash.slice(1);
      if (!id) return;
      revealTimers = [80, 550, 1300].map((delay, index) =>
        window.setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({
            behavior: index === 0 ? "smooth" : "auto",
            block: "start",
          });
        }, delay),
      );
    };
    revealHash();
    window.addEventListener("hashchange", revealHash);
    return () => {
      revealTimers.forEach((timer) => window.clearTimeout(timer));
      window.removeEventListener("hashchange", revealHash);
    };
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(null);
      if (event.key === "ArrowLeft") moveLightbox(-1);
      if (event.key === "ArrowRight") moveLightbox(1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  });

  useEffect(
    () => () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    },
    [],
  );

  const toggleSet = (
    setter: React.Dispatch<React.SetStateAction<Set<string>>>,
    id: string,
  ) => {
    setter((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleReaction = (postId: string, key: "liked" | "reposted") => {
    setReactions((current) => {
      const next = {
        ...current,
        [postId]: {
          ...current[postId],
          [key]: !current[postId]?.[key],
        },
      };
      try {
        window.localStorage.setItem(REACTION_KEY, JSON.stringify(next));
      } catch {
        // Keep the in-memory state even if storage is unavailable.
      }
      return next;
    });
  };

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem(THEME_KEY, next);
  };

  const copyUrl = async (postId?: string) => {
    const url = `${window.location.origin}${window.location.pathname}${postId ? `#${postId}` : ""}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const input = document.createElement("textarea");
      input.value = url;
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }
    notify(postId ? "已複製這篇投稿的連結" : "已複製評圖串連結");
  };

  function moveLightbox(delta: number) {
    setLightbox((current) => {
      if (!current) return current;
      const post = posts.find((item) => item.id === current.postId);
      if (!post) return current;
      const index = (current.index + delta + post.photos.length) % post.photos.length;
      return { ...current, index };
    });
  }

  const goHome = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div className="site-shell">
      <aside className="desktop-rail" aria-label="主要導覽">
        <button className="rail-logo" onClick={goHome} aria-label="回到評圖串頂端">
          <LogoMark />
        </button>
        <nav className="rail-nav">
          <button className="rail-button is-active" onClick={goHome} aria-label="首頁">
            <Home size={25} />
          </button>
          <button
            className="rail-button"
            onClick={() => notify("目前只有這一條靜物評圖串")}
            aria-label="搜尋"
          >
            <Search size={25} />
          </button>
          <button
            className="rail-button"
            onClick={() => notify("這是虛構評圖，暫不開放投稿")}
            aria-label="新增投稿"
          >
            <PenLine size={25} />
          </button>
          <button
            className="rail-button"
            onClick={() => notify("你的喜歡只保存在這台裝置")}
            aria-label="動態"
          >
            <Heart size={25} />
          </button>
          <button
            className="rail-button"
            onClick={() => setAboutOpen(true)}
            aria-label="關於這個網站"
          >
            <UserRound size={25} />
          </button>
        </nav>
        <div className="rail-bottom">
          <button className="rail-button" onClick={toggleTheme} aria-label="切換明暗模式">
            {theme === "light" ? <Moon size={23} /> : <Sun size={23} />}
          </button>
          <button className="rail-button" onClick={() => setAboutOpen(true)} aria-label="更多">
            <Menu size={24} />
          </button>
        </div>
      </aside>

      <header className="mobile-topbar">
        <button
          className="icon-button"
          onClick={() => (window.history.length > 1 ? window.history.back() : goHome())}
          aria-label="返回"
        >
          <ArrowLeft size={22} />
        </button>
        <span className="mobile-title"><LogoMark />靜物評圖</span>
        <button className="icon-button" onClick={() => copyUrl()} aria-label="分享整條評圖串">
          <Share2 size={21} />
        </button>
      </header>

      <main className="feed-column">
        <header className="thread-header">
          <button
            className="icon-button"
            onClick={() => (window.history.length > 1 ? window.history.back() : goHome())}
            aria-label="返回"
          >
            <ArrowLeft size={21} />
          </button>
          <div className="thread-heading">
            <h1>靜物評圖串</h1>
            <span>第 01 集</span>
          </div>
          <div className="thread-actions">
            <button className="icon-button" onClick={() => copyUrl()} aria-label="分享整條評圖串">
              <Share2 size={20} />
            </button>
            <button className="icon-button" onClick={() => setAboutOpen(true)} aria-label="更多資訊">
              <MoreHorizontal size={22} />
            </button>
          </div>
        </header>

        <section className="show-intro" aria-labelledby="show-title">
          <div className="intro-mark"><LogoMark /></div>
          <div>
            <p className="eyebrow">美術教室盲評 · 10 幅作品</p>
            <h2 id="show-title">靜物評圖</h2>
            <p>物件不會說話，構圖會替它們分配音量。</p>
          </div>
        </section>
        <p className="fiction-note">虛構美術教室評圖 · 人物、對話與作品皆為 AI 創作</p>

        <section className="post-list" aria-label="靜物畫投稿">
          {posts.map((post, postIndex) => {
            const judgeOpen = expandedJudges.has(post.id);
            const commentsOpen = expandedComments.has(post.id);
            const reaction = reactions[post.id] ?? {};
            return (
              <article className="post" id={post.id} key={post.id}>
                <div className="post-grid">
                  <div className="avatar-lane">
                    <Avatar person={post.author} />
                    <span className="thread-line" aria-hidden="true" />
                  </div>

                  <div className="post-content">
                    <header className="post-author-row">
                      <Identity person={post.author} />
                      <span className="post-time">{post.time}</span>
                      <button className="post-menu" aria-label={`${post.author.name} 投稿的更多選項`}>
                        <MoreHorizontal size={19} />
                      </button>
                    </header>

                    <p className="post-caption">{post.caption}</p>
                    <div className="prompt-card">
                      <span className="prompt-label"><Sparkles size={13} /> 問評審</span>
                      <p>{post.prompt}</p>
                    </div>

                    <PhotoGallery
                      post={post}
                      eager={postIndex < 2}
                      onOpen={(index) => setLightbox({ postId: post.id, index })}
                    />

                    <div className="interaction-row" aria-label="貼文互動">
                      <button
                        className={reaction.liked ? "is-liked" : undefined}
                        onClick={() => toggleReaction(post.id, "liked")}
                        aria-label={reaction.liked ? "收回喜歡" : "喜歡"}
                        aria-pressed={Boolean(reaction.liked)}
                      >
                        <Heart size={20} fill={reaction.liked ? "currentColor" : "none"} />
                        <span>{compactNumber(post.likes + (reaction.liked ? 1 : 0))}</span>
                      </button>
                      <button
                        onClick={() => {
                          if (!judgeOpen) toggleSet(setExpandedJudges, post.id);
                          window.setTimeout(
                            () => document.getElementById(`${post.id}-judge`)?.focus(),
                            180,
                          );
                        }}
                        aria-label="查看回覆"
                      >
                        <MessageCircle size={20} />
                        <span>{compactNumber(post.replies)}</span>
                      </button>
                      <button
                        className={reaction.reposted ? "is-reposted" : undefined}
                        onClick={() => toggleReaction(post.id, "reposted")}
                        aria-label={reaction.reposted ? "收回轉發" : "轉發"}
                        aria-pressed={Boolean(reaction.reposted)}
                      >
                        <Repeat2 size={21} />
                        <span>{compactNumber(post.reposts + (reaction.reposted ? 1 : 0))}</span>
                      </button>
                      <button onClick={() => copyUrl(post.id)} aria-label="複製這篇投稿連結">
                        <Share2 size={19} />
                      </button>
                    </div>

                    <button
                      id={`${post.id}-judge`}
                      type="button"
                      className="judge-toggle"
                      onClick={() => toggleSet(setExpandedJudges, post.id)}
                      aria-expanded={judgeOpen}
                      aria-controls={`${post.id}-review`}
                    >
                      <span><Sparkles size={15} />{judgeOpen ? "收起 AI 評審" : "查看 AI 評審"}</span>
                      <span className="judge-preview">
                        {post.reviews.length > 1 ? `${post.reviews.length} 幅逐幅評` : "已評分"}
                        <ChevronDown size={16} className={judgeOpen ? "rotate" : undefined} />
                      </span>
                    </button>
                  </div>
                </div>

                <div id={`${post.id}-review`}>
                  <JudgePanel
                    post={post}
                    open={judgeOpen}
                    commentsOpen={commentsOpen}
                    onToggleComments={() => toggleSet(setExpandedComments, post.id)}
                  />
                </div>
              </article>
            );
          })}
        </section>

        <footer className="feed-footer">
          <LogoMark />
          <p>本集到此。好作品不一定漂亮，但一定知道自己為什麼存在。</p>
          <span>靜物評圖 · 首集封存</span>
        </footer>
      </main>

      <nav className="mobile-bottom" aria-label="行動版導覽">
        <button onClick={goHome} className="is-active" aria-label="首頁"><Home size={23} /></button>
        <button onClick={() => notify("目前只有這一條靜物評圖串")} aria-label="搜尋"><Search size={23} /></button>
        <button onClick={() => notify("這是虛構評圖，暫不開放投稿")} aria-label="新增投稿"><PenLine size={23} /></button>
        <button onClick={toggleTheme} aria-label="切換明暗模式">
          {theme === "light" ? <Moon size={22} /> : <Sun size={22} />}
        </button>
        <button onClick={() => setAboutOpen(true)} aria-label="關於"><Info size={23} /></button>
      </nav>

      {lightbox && activeLightboxPost && (
        <Lightbox
          state={lightbox}
          post={activeLightboxPost}
          onClose={() => setLightbox(null)}
          onMove={moveLightbox}
        />
      )}

      {aboutOpen && (
        <div className="about-overlay" role="dialog" aria-modal="true" aria-labelledby="about-title">
          <button className="about-backdrop" onClick={() => setAboutOpen(false)} aria-label="關閉說明" />
          <section className="about-sheet">
            <button className="about-close" onClick={() => setAboutOpen(false)} aria-label="關閉">
              <X size={21} />
            </button>
            <LogoMark />
            <h2 id="about-title">關於靜物評圖</h2>
            <p>這是一場虛構美術教室評圖。投稿者、作品、對話與 AI 評審皆為原創設定，不對應任何真實人物。</p>
            <p>喜歡與轉發只儲存在你的裝置；分享按鈕會複製可直接定位到該投稿的網址。</p>
          </section>
        </div>
      )}

      <div className={`toast${toast ? " is-visible" : ""}`} role="status" aria-live="polite">
        {toast}
      </div>
    </div>
  );
}

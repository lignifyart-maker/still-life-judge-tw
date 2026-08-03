# 靜物評圖

一個受串文型社群閱讀節奏啟發的虛構美術教室評圖網站。首集包含 10 篇投稿、10 幅 AI 創作靜物畫、逐幅 AI 評審與少量巢狀回覆；公開頁面為純靜態網站，不會在瀏覽時呼叫 AI。

- 公開網站：https://lignifyart-maker.github.io/still-life-judge-tw/
- [製作日誌與重作檢討](./PROJECT_LOG.md)

## 評論 Markdown 內容系統

評審的長文不再寫死在 React 元件裡，而是放在 `content/reviews/`。每個檔案以投稿 ID 和作品序號命名，例如：

```text
content/reviews/still-life-oil-pitcher-1.md
```

Markdown 只需要用 `##` 標題分出評論面向，段落與 `-` 無序清單會在評語卡中轉成可讀的分面內容。靜物可以使用「核心判斷、構圖與觀看動線、色彩與邊緣、下一步練習」；攝影主題則可以改成「敘事、光線、鏡頭語言、編輯決策」。

```markdown
## 核心判斷

先說作品最重要的成立處，以及目前最影響觀看的問題。

## 面向一｜光線與空間

用畫面中看得見的證據說明判斷，不只給形容詞。

## 下一步練習

- 給一個可以在下一張作品實際驗證的修改。
- 必要時說明先做什麼、暫時不要做什麼。
```

`app/review-loader.ts` 會在建置時讀取 Markdown，前端只收到已整理好的靜態內容；作品圈選、藝術家參照圖與品牌原圖仍由 `app/content.ts` 管理，作為評論的證據層。

## 原始 Vinext 腳手架說明

A clean full-stack starter running on
[vinext](https://github.com/cloudflare/vinext), with optional Cloudflare D1 and
Drizzle support.

## Prerequisites

- Node.js `>=22.13.0`

## Quick Start

```bash
npm install
npm run dev
npm run build
```

This starter does not use `wrangler.jsonc`.

## Included Shape

- edit site code under `app/`
- `.openai/hosting.json` declares optional Sites D1 and R2 bindings
- `vite.config.ts` simulates declared bindings for local development
- `db/schema.ts` starts intentionally empty
- `examples/d1/` contains an optional D1 example surface
- `drizzle.config.ts` supports local migration generation when needed

## Workspace Auth Headers

OpenAI workspace sites can read the current user's email from
`oai-authenticated-user-email`.

SIWC-authenticated workspace sites may also receive
`oai-authenticated-user-full-name` when the user's SIWC profile has a non-empty
`name` claim. The full-name value is percent-encoded UTF-8 and is accompanied by
`oai-authenticated-user-full-name-encoding: percent-encoded-utf-8`.

Treat the full name as optional and fall back to email when it is absent:

```tsx
import { headers } from "next/headers";

export default async function Home() {
  const requestHeaders = await headers();
  const email = requestHeaders.get("oai-authenticated-user-email");
  const encodedFullName = requestHeaders.get("oai-authenticated-user-full-name");
  const fullName =
    encodedFullName &&
    requestHeaders.get("oai-authenticated-user-full-name-encoding") ===
      "percent-encoded-utf-8"
      ? decodeURIComponent(encodedFullName)
      : null;

  const displayName = fullName ?? email;
  // ...
}
```

## Optional Dispatch-Owned ChatGPT Sign-In

Import the ready-to-use helpers from `app/chatgpt-auth.ts` when the site needs
optional or required ChatGPT sign-in:

- Use `getChatGPTUser()` for optional signed-in UI.
- Use `requireChatGPTUser(returnTo)` for server-rendered pages that should send
  anonymous visitors through Sign in with ChatGPT.
- Use `chatGPTSignInPath(returnTo)` and `chatGPTSignOutPath(returnTo)` for
  browser links or actions.
- Pass a same-origin relative `returnTo` path for the destination after sign-in
  or sign-out. The helper validates and safely encodes it.
- Mark protected pages with `export const dynamic = "force-dynamic"` because
  they depend on per-request identity headers.

Dispatch owns `/signin-with-chatgpt`, `/signout-with-chatgpt`, `/callback`, the
OAuth cookies, and identity header injection. Do not implement app routes for
those reserved paths. Routes that do not import and call the helper remain
anonymous-compatible.

SIWC establishes identity only; it does not prove workspace membership. Use the
Sites hosting platform's access policy controls for workspace-wide restrictions,
or enforce explicit server-side membership or allowlist checks.

Use SIWC for account pages, user-specific dashboards, saved records, and write
actions tied to the current ChatGPT user. Leave public content anonymous.

## Useful Commands

- `npm run dev`: start local development
- `npm run build`: verify the vinext build output
- `npm test`: build the starter and verify its rendered loading skeleton
- `npm run db:generate`: generate Drizzle migrations after schema changes

## Learn More

- [vinext Documentation](https://github.com/cloudflare/vinext)
- [Drizzle D1 Guide](https://orm.drizzle.team/docs/get-started/d1-new)

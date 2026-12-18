# 零工站｜Gig Job Board MVP

行動裝置優先的香港零工招聘平台。求職者可瀏覽／搜尋／篩選職缺並一鍵應徵；雇主可發布職缺並管理應徵狀態。

## 技術棧

- Next.js App Router
- TypeScript
- Tailwind CSS
- Lucide React

## 快速開始

```bash
npm install
npm run dev
```

開啟 [http://localhost:3000](http://localhost:3000)。

## MVP 功能

- 求職者：職缺列表、搜尋篩選、詳情彈窗、一鍵應徵
- 雇主：發布職缺、應徵管理看板、狀態標記（待審核／已錄取／已額滿）
- 角色切換（免登入）：`localStorage` key `gig-board-role`
- 預設資料層：Mock + `localStorage`（`gig-board-jobs`、`gig-board-applications`）

## Supabase（可選）

預設使用 `MockJobRepository`。若要切換：

1. 複製 `.env.example` 為 `.env.local`
2. 設定 `NEXT_PUBLIC_SUPABASE_URL`、`NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. 設定 `NEXT_PUBLIC_USE_SUPABASE=true`
4. 建立 `jobs`、`applications` 資料表（欄位對應 `lib/repositories/supabaseJobRepository.ts`）

> **警告**：MVP 階段 demo RLS 為寬鬆策略，**不可直接用於生產環境**。

## 指令

```bash
npm run dev
npm run build
npm run lint
```

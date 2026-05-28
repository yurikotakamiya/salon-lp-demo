# 凛 整体サロン — LP Demo

30代〜40代女性向け・完全予約制整体サロンのランディングページ（デモ）。

## 技術スタック

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS

## 開発

```bash
npm install
npm run dev
```

[http://localhost:3000](http://localhost:3000) で表示されます。

## カスタマイズ

| 項目 | ファイル |
|------|----------|
| サロン名・コピー | `components/sections/*.tsx` |
| SEO | `app/layout.tsx` |
| LINE予約URL | `components/ui/LineButton.tsx` |
| カラー | `tailwind.config.ts` |
| Google Map | `components/sections/StoreInfo.tsx` |

## 本番ビルド

```bash
npm run build
npm start
```

# shimarisu-dakeapp-site

SHIMARISU brand site for the DAKE ecosystem.

## Position

- PEAKHEADZ is the umbrella.
- SHIMARISU is the practical judgment layer.
- DAKE is the practical tool group.
- SHIMARISU and DAKE are parallel roles, not a vertical chain.
- SHIMARISU judges the next action; DAKE processes the task.

## Site Role

- Keep the SHIMARISU positioning quiet and clear.
- Treat SHIMARISU as DAKE's SPECIAL / flagship that extends the idea from task processing to practical judgment.
- Avoid turning the site into a DAKE app list.
- Avoid AI chatbot framing.
- Do not mix in unrelated real-estate site content.

## Navigation

- The logo returns to `/`.
- The local header uses the existing routes and anchors: `考え方` (`/#concept-title`), `使い方` (`/#flow-title`), `できること` (`/#practical-title`), `このサイトについて` (`/about/`), and the DAKE Store purchase link (`https://store.dakeapp.com/product/?id=SHIMARISU_Pack`).
- BOOTH remains an independent parallel sales channel and is not a primary header item.
- DAKE ecosystem links open in the same tab; external Store / BOOTH links may open in a new tab.
- Public pages use the shared DAKE global footer, where SHIMARISU is shown separately as `SPECIAL`.

## Cloudflare Pages

- Project name: `shimarisu-dakeapp-site`
- Build command: empty
- Build output directory: `public`
- Production domain: `https://shimarisu.dakeapp.com`

This is a static site: there is no package install or build step. A push to `main` is cloned by
Cloudflare Pages and the checked-in `public` directory is deployed as-is. When a Git deployment
fails, distinguish `clone_repo` failures from build failures before changing repository or Pages
settings. A provider-side Git/TLS clone failure has no repository build fix; retry through the Git
integration after connectivity recovers, then confirm that the deployment source is the new commit.

## Current Product State

- 「しまりすくん 実務判断Pack」は有料商品として販売中（DAKE Store：Stripe Payment Link → Cloudflare R2 `desktop/SHIMARISU_Pack/current.zip` 自動配信 ＋ BOOTH 並行販売）。
- このサイトをSHIMARISUの正規商品・ブランドページとし、主な購入導線は DAKE Store（`https://store.dakeapp.com/product/?id=SHIMARISU_Pack`）へ案内する。
- 無料の公開配布枠は `DakePDF結合` のみとし、`shimarisu-pack-release` の GitHub Release には公開 ZIP アセットを置かずタグ・履歴テキストのみ保持する。
- 将来の「不動産売買・契約決済実務パック」は別商品ラインで、現時点では未実装・未販売。

## BOOTH（並行販売）

- BOOTH URL: `https://peakheadz.booth.pm/items/8449321`
- Source: `C:\Users\yukiz\devlop\SHIMARISU\booth_ready\booth_product.txt`
- DAKE Store と並行して継続販売する独立チャネルとして扱う（`booth_ready/` 生成を維持）。


## DAKE_WEB_META

```json
{
    "site_key":  "shimarisu-dakeapp-site",
    "display_name":  "SHIMARISU",
    "repo_name":  "shimarisu-dakeapp-site",
    "domain":  "shimarisu.dakeapp.com",
    "cloudflare_project":  "shimarisu-dakeapp-site",
    "site_type":  "static",
    "has_functions":  false,
    "has_openai_api":  false,
    "health_url":  "",
    "production_url":  "https://shimarisu.dakeapp.com",
    "status":  "active",
    "category":  "SHIMARISU",
    "show_on_dashboard":  true
}
```

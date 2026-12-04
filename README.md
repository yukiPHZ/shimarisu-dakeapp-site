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
- Paid sales are consolidated exclusively on DAKE Store (`store.dakeapp.com`); BOOTH links are not placed on this site.
- DAKE ecosystem links open in the same tab; external Store links may open in a new tab.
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

- 「しまりすくん v2.0」は有料商品（7,980円・税込）として **DAKE Store 一本化** で販売中（Stripe Payment Link → Cloudflare R2 `desktop/SHIMARISU_v2/ShimarisuKun_Setup.exe` 自動配信）。旧版 v1.0（`SHIMARISU_Pack` / 3,000円）は新規販売終了。
- このサイトをSHIMARISUの正規商品・ブランドページとし、購入導線は DAKE Store（`https://store.dakeapp.com/product/?id=SHIMARISU_v2`）へ統一する。
- 無料の公開配布枠は `DakePDF結合` のみとし、`shimarisu-pack-release` の GitHub Release には公開 ZIP アセットを置かずタグ・履歴テキストのみ保持する。
- 公式サポート窓口は `contact@peakheadz.com`。
- 将来の「不動産売買・契約決済実務パック」は別商品ラインで、現時点では未実装・未販売。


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

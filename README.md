# deals — Shopping With Noya

GitHub Pages deal landing site for [t.me/shoppingwithnoya](https://t.me/shoppingwithnoya).

Each Amazon deal gets a branded landing page at:
`https://seg247.github.io/deals/deals/<ASIN>.html`

- Shows deal info + product image
- Auto-redirects to Amazon after 2 seconds (with affiliate tag)
- Clean OG tags for Telegram link previews
- Bot posts the GitHub Pages URL instead of raw Amazon links

## Generate a deal page

```bash
node generateDealPage.js \
  --asin B0CX5NWBJ7 \
  --title "Bounty Paper Towels 8-pack" \
  --price "~$18.XX" \
  --source "@thefreebieguy" \
  --badge "🔥 Hot Deal"
```

## Live site

https://seg247.github.io/deals/

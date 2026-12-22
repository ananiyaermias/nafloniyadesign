# Nafloniya website

## Run the GitHub code in VS Code

1. Download or pull the latest repository version and open its folder in VS Code.
2. Install Bun, then run `bun install` in the VS Code terminal.
3. Run `bun run dev` and open the local URL printed in the terminal.

Use the application server, not the VS Code Live Server extension or an HTML file opened directly. This is a React/TanStack Start application.

## Images, videos and flyers

The logo, portrait, backgrounds and videos are bundled from `src/assets`. Flyer images and PDFs are hosted media: their small `.asset.json` files are pointers, not the images themselves. `mediaUrl` resolves those pointers against the verified public Nafloniya site so they also load on localhost and other hosts. An internet connection is required for hosted flyers and web fonts. Keep the published Nafloniya site and its hosted assets available.

PDF controls prepare a local browser download from the hosted file, rather than navigating away to an external PDF. If preparation fails, an explicit Open PDF link is offered.

The contact form uses EmailJS; delivery also depends on the EmailJS service and any allowed-domain settings on that account.

## Checks

Run `bunx vitest run --maxWorkers=2` for the media-address and offer-selection tests.
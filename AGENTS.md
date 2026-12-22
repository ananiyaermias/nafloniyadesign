<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Render package prices directly from PACKAGES.price; no seasonal arithmetic or alternate price display, so standard pricing has one source of truth.
- Resolve hosted media pointers with src/lib/media-url.ts against the public media origin so GitHub exports work outside Lovable; prepare PDF blob links before download clicks to preserve same-origin saving.

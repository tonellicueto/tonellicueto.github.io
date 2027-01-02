# [Ill-said Thoughts](https://illsaidthoughts.xyz/)

Personal blog of Josué Tonelli Cueto.

Copy the [template](_posts/YYYY-MM-DD-0template.md) to `_posts/YYYY-MM-DD-slug.md`. Put settings between the `---` lines at the top. Set `published: true` when ready.

## Math

MathJax loads automatically. Use `$...$` inline. Leave a blank line above and below a display.

```markdown
For $n \ge 1$ we have

$$
\sum_{k=1}^{n} k = \frac{n(n+1)}{2}.
$$
```

Prefer backslashes? Use `\\(...\\)` and `\\[...\\]` in Markdown, but `\(...\)` and `\[...\]` inside a raw HTML `<div>`. The setting `math: true` forces MathJax to load.

## Alternate readings

Set `interactive_poem: true`. Wrap the clickable words in a `<span>`. The [shared script](assets/js/poems.js) handles clicks, Enter and Space.

**Reveal once** and leave both versions visible, as in [aún te oigo](_posts/2026-05-22-aunteoigo.md).

```html
<p>Envié una <span data-reading="postal">versión postal</span>.</p>
<p id="postal1" data-alternate="postal" hidden>Versión postal.</p>
```

**Switch back and forth** as in [SMS de Año Nuevo para el 2027](_posts/2027-01-01-newyear2027.md).

```html
<p id="original1" data-original="sms">Versión publicada.</p>
<p id="sent1" data-alternate="sms" hidden>Versión enviada.</p>
<p>La <span data-reading="sms">versión enviada</span> era distinta.</p>
```

Use the same group name to change several stanzas together. Use a new name for each independent control. Give each passage a unique `id`. Only alternates start `hidden`.

## Post dates

Keep `date` for publication. Choose at most one override.

| Setting | Effect |
| --- | --- |
| `date: 2026-12-05` | Publication date and default sitemap date. |
| `sitemap_lastmod: "2027-01-02"` | Change only the sitemap date. |
| `modified_date: 2027-01-02` | Update the sitemap and show the revision date beside the publication date. Takes precedence over `sitemap_lastmod`. |

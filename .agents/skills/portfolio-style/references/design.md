# Portfolio design reference

## Color and surfaces

Apply the semantic roles through `--token-*`. The Tailwind theme exposes `bg-bg`, `bg-surface`, `text-fg`, `text-muted`, `border-line`, `text-accent`, and `text-on-accent`. Keep 1px borders in the line color. Use flat fills and square edges for panels, media, and controls.

| Role | Light | Document dark |
| --- | --- | --- |
| Background `bg` | `oklch(98.4% 0.004 250)` | `oklch(17.5% 0.018 258)` |
| Surface `surface` | `oklch(95.6% 0.008 250)` | `oklch(21.5% 0.022 258)` |
| Text `fg` | `oklch(23% 0.02 258)` | `oklch(92% 0.008 250)` |
| Secondary text `muted` | `oklch(47% 0.022 258)` | `oklch(69% 0.018 258)` |
| Divider `line` | `oklch(88% 0.012 250)` | `oklch(30.5% 0.018 258)` |
| Accent `accent` | `oklch(50% 0.19 258)` | `oklch(75% 0.14 252)` |
| Text on accent `on-accent` | `oklch(98.4% 0.004 250)` | `oklch(17.5% 0.018 258)` |

The document follows the system color scheme and honors a saved `color-scheme` override via the root meta tag. The rendered header is `StoryNav`. It contains section navigation and a language disclosure. The home screen sections explicitly scope their palettes so the sequence holds in either document theme:

| Home section | Palette |
| --- | --- |
| Hero and experience | Light roles |
| Selected work and blogs | Dark roles with background `#000` and surface `#141414` |
| Contact | Dark roles with background `#101620`, surface `#18202e`, and divider `#374356` |

The primary wipe action uses the light blue accent as its base fill with white lettering in either theme. Its reveal uses white with blue lettering. Blog row and contact copy reveals use the local accent and on-accent pair.

## Type and spacing

| Role | Current setting |
| --- | --- |
| Typeface | Self-hosted Switzer at 400, 500, 600, and 700 from `public/fonts`. Use the metrics-adjusted Helvetica or Arial fallback and Kantumruy Pro for Khmer. |
| Chapter and hero title | `clamp(2.4rem, 6.2vw + 0.4rem, 5.5rem)` at weight 600, line-height 0.94, and tracking `-0.048em`. |
| Small label | `0.75rem` at weight 600, line-height 1.3, uppercase, and tracking `0.09em`. Use tabular numerals for dates, reading time, and language codes. |
| Row title and summary | `1.25rem` semibold with `-0.025em` tracking. Summaries are `0.875rem`, muted, and loosely leaded. Work summaries cap at 52ch and blog summaries at 58ch. |
| Lead paragraph | `1rem`, rising to `1.125rem` at 40rem, with relaxed leading and muted ink. The hero and blog index cap the lead at 32rem. |
| Article title and prose | Article title is `1.875rem`, rising to `3rem` at 40rem, with weight 600, line-height 1.06, and tracking `-0.035em`. Prose paragraphs use `1.03rem` and line-height 1.75. |
| Section shell | Centered at a max width of `78rem`. Use `1.25rem` inline gutters and `2rem` from 40rem. Block padding is `clamp(4.5rem, 9vw, 8.5rem)`. |
| Header and footer | Same `78rem` maximum. Use `1rem` gutters and `2rem` from 40rem. The sticky header is `3.5rem` high. |

Khmer labels lose uppercase styling and tracking and use line-height 1.5. Khmer chapter titles use `clamp(2rem, 5vw + 0.4rem, 4.25rem)` with line-height 1.32 and zero tracking. Khmer row titles use 1.45 leading and zero tracking. Khmer article prose uses line-height 1.9. Keep `lang` accurate on mixed-language copy and fallback articles so the document uses the right forms and spacing.

## Page and component patterns

| Pattern | How to reproduce it | Source |
| --- | --- | --- |
| Navigation and footer | Left-align the name. Place muted navigation and the language disclosure on the right with a slim divider. Mark the active item in blue with semibold weight. Use a native sections disclosure below 64rem. Language options pair two-letter codes with native names and use flags under a readable scrim. Finish with a ruled footer, muted copyright, and a top link. | `app/components/StoryNav.tsx`, `app/components/LanguageSwitcher.tsx`, `app/components/SiteFooter.tsx` |
| Hero | Use a left-aligned role headline, short lead, and a solid primary action beside a quiet text link. An availability link can use a small accent square. Set minimum height to `clamp(28rem, 64svh, 42rem)`. Place the fine technical grid behind the copy. | `app/components/HeroBrief.tsx`, `app/components/HeroGridBackdrop.tsx` |
| Selected work | Use a top-ruled ledger with a single column up to 48rem, then two columns with a 4rem gap. Pair a 3.5rem square logo or initials with a title, short summary, and compact stack icons. Give optional project imagery a ruled 16:9 frame. | `app/components/WorkLedger.tsx` |
| Experience | Use a ruled chronological list with a left title and date aligned on the baseline when space allows. Place role and summary below. Education, skills, and the résumé action form a side column at 64rem and stack below the list on narrower screens. Use a 1.6-to-1 column ratio and 4rem gap on wide screens. | `app/components/ExperienceSection.tsx` |
| Blog index | Use ruled title rows with a right-aligned cluster of language codes, date, reading time, and an accent arrow at 48rem and above. Let the metadata wrap beneath the title on narrow screens. Include summaries in the full index. Upcoming entries display a status label and render as plain rows. | `app/components/BlogIndexList.tsx`, `app/routes/blogs.tsx`, `app/components/BlogsSection.tsx` |
| Blog article | Align the header and body to the same shell edge and cap the reading column at 44rem. Use a back link, compact date and reading time, display title, muted summary, and a joined row of square language links. Style code and figures with line-color borders and surface fills. Give blockquotes a 2px accent rule and give prose links a visible underline. Published articles place a fixed 2px accent reading-progress rule above the header. | `app/routes/blog-post.tsx`, `app/components/MarkdownContent.tsx` |
| Contact | Place email and phone links in a ruled block with a blue top hairline. Align a 2.75rem square icon-only copy button at the end of each row. Place muted location and availability text and labeled outbound links below. Announce copy success and failure through a live status region. | `app/components/ContactSection.tsx` |

Use Carbon icons at 16px for most actions. The contact copy icons use 20px. Primary actions use `0.75rem` uppercase labels, a 2.75rem minimum height, and `1.25rem` inline padding. Quiet actions use the `.u-link` 1px underline reveal.

## Motion and interaction

- Use ease-out-quint `cubic-bezier(0.22, 1, 0.36, 1)` as the shared curve. Color and border feedback generally takes 150–200ms. The upward wipe takes 280ms on entry and 200ms on exit. A wipe on a ruled list or ledger can bleed by `0.75rem` past the inner content edge.
- Keep the row and reveal text fixed in place during the wipe. Work uses a clipped overlay and project-colored fill. Experience and blog rows counter-translate the inner copy as the fill lifts. Mark duplicated content `aria-hidden` and `inert`. Keep the actual link or button in the base layer.
- Chapter titles rise 1rem over 650ms. Work entries use 600ms with a 120ms offset between desktop columns. Blog rows rise `0.875rem` over 560ms with a 120ms stagger. The contact hairline draws across over 700ms. Use visibility-triggered entrances for these patterns.
- The hero backdrop uses a faint 4.5rem square mesh, muted skill marks, sparse blue cells and traces, and a pointer crosshair. Use a paper-colored veil to keep the text area clear. Lower mark opacity from 0.23 to 0.15 below 48rem. Keep it decorative and provide the lower-right pause control for ambient motion.
- The homepage hero, standalone blog index title, and article title use `HeadingGradientText`. Its palette is `#005ccc` followed by two stops of `--token-gradient-ink`, which resolves to foreground on light paper and white in dark contexts. Use a 0-degree linear gradient with a 7.5-second sweep in each direction and a glow of 0.1. Other home chapter titles use solid ink.
- Keep the skip link and a 2px accent focus outline with a 3px offset wherever the control does not have an inset treatment. Gate decorative transitions and scroll animation on motion preferences. Keep hover decoration out of the touch and forced-color layouts. Use plain heading ink in forced colors and print, and hide the decorative hero grid in both.

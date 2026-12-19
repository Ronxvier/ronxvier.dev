# Vertical portfolio redesign

Status: approved and built (branch `vertical`)

## Intent
Peers and recruiters for SWE, ML and ML research roles should see quickly how
technical Ronel is. The bloglike sections stay, because they show personality
and he likes having them.

- Goals: conventional, professional, single-column page in the spirit of
  karpathy.ai; strongest technical evidence near the top.
- Non-goals: a Research section (added later, once there is published work);
  a CMS or blog engine; new dependencies.
- Anti-goals: losing the personality; looking like a stock template; making
  claims the site's existing content doesn't support.

## Approaches
- A. One long page (picked by Ronel): everything in one scroll. Personality
  sits lower down.
- B. Short home plus Projects and Archive pages: more room for writing, but
  recruiters must click to see the work.
- C. A with a sticky sidebar: links always visible, but more template-like.

## Front page, top to bottom
Column about 700px, centered. Cream paper, Newsreader prose, Libre Franklin
labels. Blackletter is reserved for the RonXvier
nameplate, at the right of the title row and in the footer.

1. Intro: name as h1, intro text, links (GitHub, LinkedIn, Medium). Photo to
   the left, stacked above on phones. No photo is in the repo, so the intro is
   text-only until one is supplied; no placeholder. Same for resume and email.

   Draft copy:
   > I'm a student at NC State working across software engineering, machine
   > learning, and physics-based modeling. I currently do research on PUF-based
   > authentication and counterfeit detection at the Wong Research Group.
   >
   > Outside of research, I enjoy contributing to open source, reading about
   > topics in human behavior and math, and rock climbing.

2. Selected work (id `projects`): name, stack, short paragraph. In order:
   Open source, nanograd, VimMotions, CatFish, Shali.
3. More projects: one compact line each, for all remaining projects.
4. GitHub activity: the existing build-time graph, restyled without the
   matplotlib look. Scrolls sideways on phones so it stays legible.
5. Writing & archive (id `archive`): Medium, then Podcasts, Music, Books with
   their current descriptions. "Old Man Yells at Cloud" becomes the section's
   tagline. (Changed at Ronel's request after the first build: the order
   is now intro, paintings, GitHub activity, Selected work; CatFish and Shali
   are under More projects, and Algorithms is in Selected work. The
   graph is larger, with no month or day labels.)
6. Footer: all socials, including Strava and Ultra Running Magazine.

## Copy edits
- "Contributions" becomes "Open source" and leads with the repos:
  "I've contributed to `llvm/llvm-project` and `neuralinkcorp/datarepo`."
  The "terrorizing maintainers" joke follows as the second sentence.
  Links go to the repos until PR links are supplied.
- Other project and archive text is unchanged.

## Other pages
FEDD, Podcasts, Music and Books use the same column, with a small header
linking home, a title, and the content. No prompts or code cells.

## Code
- `src/data/site.ts` stays the single content source; projects gain a
  `featured` flag, and Medium moves from projects to the archive section.
- One shared layout replaces `Notebook.astro`. Remove `Cell`, `Output` and
  `NotebookHead` once nothing uses them.
- `/projects` and `/archive` redirects stay; `/about` goes to `/`.

## Verification
`astro build` passes; every page checked in a browser at desktop and phone
widths; redirects and anchors work; no leftover notebook styles.

## Left to the builder
Exact spacing, type sizes and image sizes.

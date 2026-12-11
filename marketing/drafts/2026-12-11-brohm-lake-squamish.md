# Draft batch — 2026-12-11

**Topic:** Brohm Lake Interpretive Forest, Squamish — a quiet, flat-ish loop trail around a small lake just north of Squamish on Highway 99, framed as the easy winter walk alternative to Alice Lake and the swimming-hole posts (which are summer-only payoffs) and to Elfin Lakes/Joffre Lakes (which are closed or hazardous in winter).

**Why this topic fits the rotation:** The last three posts were Whistler (Olympic Plaza skating, 12-01), the drive itself (Highway 99 pullouts Horseshoe Bay–Squamish, 12-04), and Britannia Beach/Furry Creek (the troll viewpoint, 12-08) — so Squamish is due. The most recent Squamish-specific post was Brackendale eagle viewing (11-06), over a month ago, and it's a seasonal/wildlife angle rather than a trail. Brohm Lake itself has never been covered — Alice Lake (winter, 11-27), Murrin Park (10-09), and the swimming-hole roundup (08-25) are all nearby but distinct locations, and none of them address what's actually walkable and safe right now, in December, without alpine gear. That's the gap this fills: a real, low-effort, snow-season-appropriate loop that most Highway 99 drivers pass the sign for without knowing it's there.

---

## Blog Post (SQL)

```sql
-- Best Sea to Sky — new blog post
-- Paste into Supabase SQL Editor. Does NOT set status to 'published' —
-- left as 'draft' so Rick reviews and flips status before it goes live.
-- featured_image left NULL: Rick needs a real photo of the actual Brohm
-- Lake Interpretive Forest trail and lake, shot on site, no stock.

INSERT INTO blog_posts (
  slug,
  title,
  meta_description,
  featured_image,
  excerpt,
  content,
  author,
  status,
  faq_json
) VALUES (
  'brohm-lake-squamish',
  'Brohm Lake Interpretive Forest: Squamish''s Easiest Winter Walk',
  'A flat, forested loop around a small lake just north of Squamish on Highway 99 — one of the few trails on the corridor that still makes sense to walk in December. Here''s what to expect and how to find the trailhead.',
  NULL, -- TODO(Rick): real photo of the actual Brohm Lake trail/lake, shot on site, no stock
  'Most of our favourite Squamish trails either close for the season or turn into a different kind of hike once the snow shows up. Brohm Lake doesn''t. It''s flat, it''s forested, and it''s one of the few loops on this stretch of Highway 99 that still makes sense in a toque and good boots.',
  '<p>Drive north out of Squamish on Highway 99 toward Whistler and you''ll pass a small, easy-to-miss pullout with a sign for Brohm Lake. Most people keep driving &mdash; it''s not a waterfall, it''s not a viewpoint, and from the highway it doesn''t look like much. What''s actually back there is a small lake ringed by old-growth-adjacent forest and a loop trail gentle enough to walk through most of the winter without needing spikes or poles, depending on conditions. [VERIFY: confirm current trail conditions, any seasonal closures, and whether winter traction gear is recommended before publishing.]</p>

<h2>Where it is and how to get there</h2>

<p>The Brohm Lake Interpretive Forest sits just north of Squamish on Highway 99, between the Alice Lake turnoff and the Whistler side of the corridor. There''s a designated pullout and trailhead sign right off the highway. [VERIFY: confirm exact kilometre marker, which side of the highway the main pullout is on, and current parking capacity before publishing.]</p>

<h2>What the trail is actually like</h2>

<p>This isn''t a summit hike. The main loop around the lake is mostly flat, with a few short, gentle grades where the trail climbs slightly above the shoreline through the trees. It''s the kind of walk where you can bring a coffee and actually drink it while you''re moving, which is more than can be said for most of what we cover in the Play category. The forest itself is the draw as much as the lake &mdash; big-trunked conifers, moss-heavy understory, the kind of quiet that's hard to get at Alice Lake or Shannon Falls in peak season because fewer people know this one exists. [VERIFY: confirm total loop distance and typical walking time before publishing.]</p>

<h2>Why it works in December when so much else doesn''t</h2>

<p>Half our usual Squamish recommendations are built around summer swimming or alpine scrambles that are either closed, icy, or genuinely unsafe this time of year. Brohm Lake''s low elevation and mostly flat profile mean it holds up through the shoulder season better than almost anywhere else on this list. The lake itself takes on a flat, still, grey-green colour in winter light that summer''s crowds and glare never let you see. Bring layers, because the forest canopy keeps the trail shaded and noticeably colder than the highway pullout.</p>

<h2>What to know before you go</h2>

<p>There''s no coffee shop or washroom at the trailhead &mdash; this is a forest walk, not a visitor centre. [VERIFY: confirm whether there is a pit toilet or any facilities at the Brohm Lake pullout before publishing.] After a cold snap or fresh snowfall, sections of the trail near the lake can get slick, so bring footwear with real tread and watch your footing on any boardwalk or root sections. [VERIFY: confirm whether the trail has boardwalk sections and their current winter condition before publishing.] Cell service on this stretch of highway is inconsistent, so let someone know your plan if you''re walking alone.</p>

<p>It won''t replace Joffre Lakes or Elfin Lakes as the big-payoff hike people drive the corridor for. But on a grey Tuesday in December, when half our other recommendations are either closed or a bad idea without crampons, Brohm Lake is the one that''s actually still open, actually still pleasant, and actually still quiet.</p>',
  'Best Sea to Sky Team',
  'draft',
  '[{"question":"Where is Brohm Lake Interpretive Forest?","answer":"It''s just north of Squamish on Highway 99, between the Alice Lake turnoff and the Whistler side of the corridor, with a marked pullout and trailhead sign. [VERIFY: confirm exact kilometre marker before publishing.]"},{"question":"Is the Brohm Lake trail open in winter?","answer":"The main loop is low-elevation and mostly flat, so it generally stays walkable later into the season than alpine trails like Elfin Lakes or Joffre Lakes &mdash; but [VERIFY: confirm current winter trail conditions and any seasonal closures before publishing]."},{"question":"How long is the Brohm Lake loop trail?","answer":"It''s a short, gentle loop around the lake suitable for most fitness levels. [VERIFY: confirm exact loop distance and typical walking time before publishing.]"},{"question":"Is there parking at Brohm Lake?","answer":"There''s a designated highway pullout with trailhead signage. [VERIFY: confirm current parking capacity and whether it fills up on weekends before publishing.]"},{"question":"Do I need winter gear to hike Brohm Lake?","answer":"The trail is mostly flat and low-elevation, but shaded sections near the lake can get slick after snow or a cold snap, so footwear with good tread is recommended. [VERIFY: confirm whether spikes/poles are advisable in current conditions before publishing.]"}]'::jsonb
);
```

---

## Facebook Post

**Format:** Carousel (5–6 photos: trailhead sign, forest canopy shot, lake shoreline, boardwalk/trail detail, one wide shot of the lake) — content-strategy.md ranks carousels second priority, and this is a "save this for later" winter-walk list the format suits well.

**Location tag:** Brohm Lake, Squamish, BC

**Post text:**

Half our favourite Squamish trails are either closed or a bad idea right now without spikes. This one isn't.

Brohm Lake Interpretive Forest, just north of town on the 99 — flat-ish loop, big old trees, a small lake that goes still and grey-green in winter light. No summit, no swimming, just a genuinely pleasant walk you can do in boots and a toque.

Most people drive right past the sign. We'd stop.

How to find the trailhead in the first comment.

**First comment (link):**
Full guide here → bestseatosky.com/play/brohm-lake-squamish [VERIFY: confirm correct live URL path/category for this guide before posting]

**Hashtags (~10):**
#brohmlake #squamish #seatosky #hikesquamish #squamishbc #explorebc #britishcolumbia #hellobc #bctravel #wintertrails

---

## Instagram Post

**Format:** Reel (10–15 sec) — a slow walk-through of the forest ending at the lake, since content-strategy.md wants roughly half of any batch leading with Reels, and the quiet-forest-reveal is a stronger non-follower hook than a static carousel here.

**Caption:**

The Squamish trail you've driven past a hundred times and never stopped for. 🌲

Brohm Lake Interpretive Forest — just off Highway 99 north of town. Flat, forested loop, small lake, genuinely walkable right now in December when half our other go-tos are closed or need spikes.

No summit, no crowds, no swimming payoff needed. Just big trees and a quiet lake going still and grey in winter light.

Trailhead details in the first comment 👇

**First comment (link):**
bestseatosky.com/play/brohm-lake-squamish [VERIFY: confirm correct live URL before posting]

**Location tag:** Brohm Lake, Squamish, BC

**Hashtags (~10):**
#brohmlake #squamish #seatosky #hikesquamish #squamishbc #explorebc #britishcolumbia #hellobc #bctravel #wintertrails

---

## Media Notes

**Check `carousel-photos/chief/` and any Squamish-labelled folder in `carousel-photos/` locally first** — Brohm Lake is a few minutes north of the Chief/Squamish area, and content-strategy.md flags checking Rick's existing library before assuming nothing usable exists.

If nothing usable turns up, this is a **"Your media"** post — the forest-and-lake quiet is the whole appeal and a generated clip would undercut that:

- One walking POV clip (8–10 sec), phone handheld at a natural walking pace, moving through the forest toward the lake — this is the Reel's main beat
- One static or slow-pan wide shot of the lake itself (8 sec), vertical orientation, ideally on a still/grey day so the water reads flat and calm
- One close detail shot of the trailhead sign (3 sec) — orients viewers and doubles as a carousel slide
- One detail shot of moss/bark/forest floor texture (3–5 sec) for the carousel
- No voiceover needed; quiet ambient forest audio or a low trending sound works, with on-screen text carrying the "you've driven past this a hundred times" hook
- Shoot on an overcast day if possible to match the "still, grey-green" description in the caption and avoid harsh dappled light through the canopy

**Fallback if no fresh footage is realistic soon:** Stock — search "Brohm Lake Squamish" specifically, not a generic forest-lake stock image. Per the brand book, stock is only acceptable if it's genuinely this specific lake and trail — never a lookalike standing in for it.

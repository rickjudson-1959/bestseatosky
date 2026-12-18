# Draft batch — 2026-12-18

**Topic:** The Squamish Lil'wat Cultural Centre in Whistler Village — an indoor, year-round stop that tells the actual history of this corridor through the two Nations whose territories meet here, instead of another trail or viewpoint post.

**Why this topic fits the rotation:** Every post in this folder so far is outdoor recreation — a trail, a lake, a falls, a highway pullout — rotated across towns but never off that one axis. This is the first post about a cultural/indoor attraction, which both broadens what the guide covers and lands at the right time of year: mid-December is peak "what do we do when it's grey/icy/dark by 4:30" season, and this is a genuinely strong answer that doesn't involve standing outside. It's also overdue on the Whistler side specifically — Whistler's last few posts (Olympic Plaza skating, Function Junction, Lost Lake) have all been recreation or food, and this fills a gap this guide hasn't touched: the corridor's history before it was a ski town.

---

## Blog Post (SQL)

```sql
-- Best Sea to Sky — new blog post
-- Paste into Supabase SQL Editor. Does NOT set status to 'published' —
-- left as 'draft' so Rick reviews and flips status before it goes live.
-- featured_image left NULL: this needs a real photo of the Centre itself
-- (the Great Hall, the longhouse/istken exterior, or a carved canoe) —
-- brand book rule is no stock standing in for a specific corridor location,
-- and generic "Indigenous art" stock would actively misrepresent a specific,
-- real building with two specific Nations behind it.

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
  'squamish-lilwat-cultural-centre-whistler',
  'The Squamish Lil''wat Cultural Centre: Whistler''s Best Indoor Stop',
  'Whistler Village has one stop that tells the real story of this corridor, rain or shine. Here''s what the Squamish Lil''wat Cultural Centre actually is, and why it''s worth an hour of your trip.',
  NULL, -- TODO(Rick): real photo of the Centre — exterior (longhouse/istken architecture) or Great Hall interior, no stock
  'Most of Whistler Village is built around one story: the mountain, the lifts, the après. A five-minute walk from the gondola base is a building telling a much older one — and it''s one of the only things in the village that''s just as good on a dark, rainy December afternoon as it is in July.',
  '<p>Most first-time visitors walk straight past it on the way to the gondola. The Squamish Lil''wat Cultural Centre sits right at the edge of Whistler''s Upper Village, and unlike almost everything else in walking distance, it has nothing to do with skiing. It''s the one place in the village built specifically to tell you whose land you''re actually standing on.</p>

<h2>Two Nations, one building, on purpose</h2>

<p>The Centre is jointly owned and operated by the Squamish Nation and the Lil''wat Nation — two distinct Nations whose traditional territories meet in the area now called Whistler. The building itself makes that partnership visible rather than just stating it: one half is built in the style of a Squamish longhouse, cedar-plank construction; the other half echoes the Lil''wat istken, a traditional earthen pit-house. It opened in 2008, built in part as a legacy project ahead of the 2010 Olympic and Paralympic Games, and it''s stayed a working cultural centre long after the Games left town &mdash; not a one-off Olympic showpiece.</p>

<h2>What''s actually inside</h2>

<p>The Great Hall is the centrepiece &mdash; a carved dugout canoe, welcome figures, and changing exhibits of both Nations'' art and belongings, with guided tours available that go well beyond what a plaque can tell you. There''s also a gift shop carrying genuinely made-here Indigenous art and crafts (worth a browse even if the museum itself isn''t on your list), a café, and a short forest walk trail outside that''s part of the same site. [VERIFY: confirm current admission pricing, hours, and whether guided tours run on a fixed schedule or by request before publishing &mdash; these shift seasonally and the Centre''s own site is the source of truth].</p>

<h2>Why December specifically</h2>

<p>This corridor''s outdoor stops &mdash; and most of what we''ve written up so far is outdoor stops &mdash; depend on daylight and dry ground, and this time of year has short supplies of both. The Cultural Centre doesn''t care. It''s indoors, it''s open through the winter season, and an hour here is a genuinely different kind of corridor experience than another viewpoint photo &mdash; the kind of stop that actually changes how you see the rest of the drive, Squamish and Lil''wat place names and all.</p>

<h2>Pair it with</h2>

<p>It''s a five-minute walk from the Whistler gondola base and sits naturally alongside a Whistler Village day &mdash; before or after a walk through Function Junction, or as the one thing you do indoors before the weather clears enough for Lost Lake or the Village Stroll. [VERIFY: confirm current parking situation and whether there''s a discount or combo ticket with anything else in the village before publishing].</p>

<h2>The honest version</h2>

<p>We''ve written this corridor up mostly through its trails, lakes, and patios. This one''s different on purpose: the Squamish Lil''wat Cultural Centre is the rare Whistler stop that''s educational without being dry, indoors without being a consolation prize for bad weather, and worth going to on its own, not just as a backup plan.</p>',
  'Best Sea to Sky Team',
  'draft',
  '[{"question":"What is the Squamish Lil''wat Cultural Centre?","answer":"It''s a cultural centre in Whistler Village jointly owned and operated by the Squamish Nation and the Lil''wat Nation, the two Nations whose traditional territories meet in the Whistler area. It opened in 2008 and features a Great Hall, exhibits, guided tours, a gift shop, and a short forest walk."},{"question":"Is the Squamish Lil''wat Cultural Centre open in winter?","answer":"It generally operates year-round, though hours and tour schedules can shift seasonally. [VERIFY: confirm current winter hours and admission pricing before publishing]."},{"question":"How far is the Cultural Centre from the Whistler gondola?","answer":"It''s about a five-minute walk from the Whistler gondola base in the Upper Village, making it easy to pair with a Village day."},{"question":"Is the Cultural Centre a good rainy-day or winter activity in Whistler?","answer":"Yes — it''s entirely indoors (aside from an optional forest walk trail outside), which makes it one of the few Whistler stops that works just as well on a dark or wet December day as it does in summer."}]'::jsonb
);
```

---

## Facebook Post

**Format:** Reel (10–15 sec) — a short walk-through from the gondola base to the Centre entrance, ending on the Great Hall, works as a "you've walked past this" hook that favours Reels' non-follower reach over a static photo.

**Location tag:** Squamish Lil'wat Cultural Centre, Whistler, BC

**Post text:**

Most people walk straight past this on the way to the gondola.

The Squamish Lil'wat Cultural Centre is five minutes from the lift base in Whistler Village — jointly run by the Squamish Nation and the Lil'wat Nation, the two Nations whose territory actually meets here. Longhouse on one side, istken pit-house on the other. A carved canoe, real exhibits, a forest walk out back.

It's also one of the only village stops that's just as good on a grey December afternoon as it is in July.

Full write-up in the first comment.

Ever been in, or always walked past it too? 👇

**First comment (link):**
Full guide here → bestseatosky.com/blog/squamish-lilwat-cultural-centre-whistler [VERIFY: confirm correct live URL path for this post before posting]

**Hashtags (~10):**
#whistler #whistlervillage #squamishnation #lilwatnation #indigenoustourism #seatosky #explorebc #britishcolumbia #hellobc #bctravel

---

## Instagram Post

**Format:** Reel (10–15 sec), same cut as the Facebook Reel — vertical crop, text overlay carrying the hook since audio may be off.

**Caption:**

The building most people walk past on the way to the gondola. 🪶

The Squamish Lil'wat Cultural Centre sits five minutes from the Whistler lift base — built and run jointly by the Squamish Nation and the Lil'wat Nation, longhouse architecture on one side, istken pit-house style on the other. A carved canoe, real exhibits, a forest walk out back. And it doesn't care what the sky's doing, which makes it one of our favourite December-in-Whistler answers.

Full guide linked in the first comment 👇

**First comment (link):**
bestseatosky.com/blog/squamish-lilwat-cultural-centre-whistler [VERIFY: confirm correct live URL path before posting]

**Location tag:** Squamish Lil'wat Cultural Centre, Whistler, BC

**Hashtags (~10):**
#whistler #whistlervillage #squamishnation #lilwatnation #indigenoustourism #seatosky #explorebc #britishcolumbia #hellobc #bctravel

---

## Media Notes

**Check `carousel-photos/whistler/` locally first** — Rick's photo library is gitignored and not visible to this routine, but per content-strategy.md this is exactly the town folder likely to already have usable shots from a past village walk. Look there before shooting anything new, specifically for any existing exterior shots of the Centre building.

If nothing covers this specific building, this is a **"Your media"** post, with one wrinkle: check the Centre's photography policy before filming anything indoors — some cultural centres restrict photography around ceremonial items or specific exhibits, and getting this wrong would cut against the brand's own "we don't fake anything, we respect what we're showing" standard.

- Exterior only needs no special clearance: 2–3 vertical clips (8–12 sec each) walking up to the building from the gondola plaza, showing the longhouse/istken architecture split — this alone can carry the Reel if indoor footage isn't cleared in time
- If indoor filming is cleared: 1 short clip of the Great Hall/canoe, wide shot, no close-ups on specific artifacts without confirming they're OK to film
- 1 clip of the gift shop (art/crafts on shelves, no people identifiable without consent) to tie into the "worth a browse" line
- 1 clip of the forest walk trail entrance, for a quieter closing shot
- Natural light, no trending audio needed — text overlay carries the hook; a quiet ambient/no-music track respects the setting's tone better than anything upbeat

**Fallback if filming isn't realistic soon:** Stock — search "Squamish Lil'wat Cultural Centre Whistler" specifically (per brand book: real-place stock only, never generic "Indigenous art" or "totem pole" stock standing in for this specific, real building and its two specific Nations).

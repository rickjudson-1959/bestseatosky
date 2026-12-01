# Draft batch — 2026-12-01

**Topic:** Whistler Olympic Plaza's outdoor ice rink — the free, village-centre
skating rink that opens for the winter season right in the middle of Whistler
Village, a legacy of the 2010 Olympics. A timely topic for the first week of
December, when the rink is freshly open for the season and visitors planning
a Whistler weekend are searching for things to do beyond the lifts.

**Why this topic fits the rotation:** The last eight posts cycled Horseshoe
Bay (highway, 10-23) → Wedge Pond (Whistler, 10-27) → Britannia Beach mine
tour (10-30) → Joffre Lakes day pass (Pemberton-area, 11-03) → Brackendale
eagles (Squamish, 11-06) → winter driving (highway, 11-10) → Minaty Bay
(Britannia Beach, 11-13) → Function Junction (Whistler, 11-17) → Pemberton
Distillery (11-20) → Sea to Sky Gondola winter (Squamish, 11-24) → Alice Lake
winter (Squamish, 11-27). Squamish has had three posts in the last month
against two for Whistler, so Whistler is due, and nothing in the drafts
folder yet covers Whistler Village itself in winter — every existing
Whistler post (Train Wreck, Farmers Market, Lost Lake, Cheakamus Lake, Wedge
Pond, Function Junction) is either summer/fall-oriented or off in the
backcountry. Olympic Plaza's rink is a free, low-effort, village-centre
winter activity that's a natural complement to the gondola and ski-focused
content already out there, and it lands right as the season opens.

---

## Blog Post (SQL)

```sql
-- Best Sea to Sky — new blog post
-- Paste into Supabase SQL Editor. Does NOT set status to 'published' —
-- left as 'draft' so Rick reviews and flips status before it goes live.
-- featured_image left NULL: Rick needs a real photo of the Olympic Plaza
-- rink itself, ideally with the Whistler Village backdrop and the Olympic
-- rings visible — brand book rule is no stock mountain/rink imagery
-- standing in for a specific corridor landmark.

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
  'whistler-olympic-plaza-skating',
  'Whistler Olympic Plaza: Free Outdoor Skating Right in the Village',
  'Whistler Olympic Plaza turns into a free outdoor ice rink for the winter, steps from the gondolas and the village stroll. Here''s what to know before you lace up.',
  NULL, -- TODO(Rick): real photo of the Olympic Plaza rink, ideally with the Olympic rings and village backdrop visible, no stock
  'Most people come to Whistler Village for the lifts, the patios, or the walk between the two. Olympic Plaza, right at the base of the village stroll, has a quieter winter job: once the weather turns, the plaza''s fountain and lawn become a free outdoor ice rink, open to anyone with skates or a willingness to rent a pair. It''s one of the easiest, lowest-cost things to do on a Whistler trip, and it''s easy to walk straight past without realizing it''s there.',
  '<p>Whistler Village in winter is built around getting people up the mountain, so it''s easy to miss what''s happening at ground level. Olympic Plaza &mdash; the open square near the base of Blackcomb, with the Olympic rings sculpture most visitors photograph without quite knowing why &mdash; is a legacy site from the 2010 Winter Games, and every winter it does double duty as a free outdoor skating rink.</p>

<h2>What it actually is</h2>

<p>The plaza''s central fountain area is flooded and frozen for the season, turning into a modest, village-scale ice surface &mdash; not an NHL-sized rink, but enough room for a family to skate circles or for a couple of kids to wobble around while parents watch from the edge. [VERIFY: confirm current-season opening date, operating hours, and whether the rink closes for resurfacing at set times during the day, before publishing.]</p>

<p>Skating itself is free. [VERIFY: confirm whether skate rental is available on site, where, and current rental pricing, before publishing &mdash; this changes who can show up without planning ahead.] Because it sits right on the main village stroll, it''s one of the only Whistler activities that doesn''t require a lift ticket, a car, or a plan made days in advance.</p>

<h2>What to know before you go</h2>

<p>Bring your own skates if you have them and don''t want to deal with rental lines, and dress like you''re going to be standing still outdoors in Whistler in winter, which is colder than moving around on a run. [VERIFY: confirm whether there''s a bag check or warming area near the rink, and whether there''s a time limit on rentals, before publishing.] Evenings tend to have a different feel than mid-afternoon &mdash; the plaza is lit and it''s a nice stop after dinner in the village, not just a daytime activity. [VERIFY: confirm whether the rink is lit/open in the evening and until what time, before publishing.]</p>

<p>It gets busy on weekends and over the holidays, same as everywhere else in the village, so if the goal is actual skating room rather than shuffling around a crowd, an off-peak weekday morning or late evening is the better bet. [VERIFY: confirm if there are posted quiet hours or a capacity limit before publishing.]</p>

<h2>Who this is actually good for</h2>

<p>This is the rare Whistler activity that works for a family with young kids, a couple on a budget, or anyone who''s not skiing that day and wants something to do that isn''t shopping. It''s also a good low-key stop to bolt onto an evening &mdash; skate for twenty minutes, then walk straight into the village for dinner, since it''s all the same few blocks. If you''ve already done the gondola and the lift lines and want one more thing that doesn''t cost anything beyond a skate rental, this is it.</p>',
  'Best Sea to Sky Team',
  'draft',
  '[{"question":"Is skating at Whistler Olympic Plaza free?","answer":"Yes, skating itself is free. [VERIFY: confirm current-season skate rental availability and pricing before publishing]."},{"question":"Do I need to bring my own skates to Whistler Olympic Plaza?","answer":"[VERIFY: confirm whether on-site skate rental is currently available before publishing] — bringing your own avoids any rental line either way."},{"question":"When is the Olympic Plaza rink open for the season?","answer":"[VERIFY: confirm current-season opening date and daily operating hours before publishing]."},{"question":"Where is Whistler Olympic Plaza located?","answer":"Right on the main village stroll near the base of Blackcomb, marked by the Olympic rings sculpture left over from the 2010 Winter Games."}]'::jsonb
);
```

---

## Facebook Post

**Format:** Reel (15–20 sec) — skates on ice with the village and the Olympic
rings in frame is a simple motion-plus-place clip, the format
content-strategy.md prioritizes first.

**Location tag:** Whistler Olympic Plaza, Whistler Village, BC

**Post text:**

Everyone walks past the Olympic rings in Whistler Village. Fewer people know the plaza behind them turns into a free ice rink every winter.

No lift ticket, no reservation — just skates (bring your own or rent) and twenty minutes to kill before dinner in the village.

Full guide in the first comment.

Have you skated at Olympic Plaza, or did you not know it was there? 👇

**First comment (link):**
Full guide here → bestseatosky.com/play/whistler-olympic-plaza-skating [VERIFY: confirm correct live URL path/category for this guide before posting]

**Hashtags (~10):**
#whistler #whistlervillage #olympicplaza #whistlerbc #seatosky #explorebc #britishcolumbia #hellobc #bctravel #wintervacation

---

## Instagram Post

**Format:** Reel (15–20 sec) — same clip as Facebook: skates gliding past the
Olympic rings, cut to a wider shot of the lit plaza against the village at
dusk. Reels are the priority format per content-strategy.md.

**Caption:**

The Olympic rings everyone photographs. The free rink behind them almost nobody mentions. ⛸️

Every winter, Olympic Plaza in Whistler Village turns into a free outdoor skating rink — no lift ticket, no car, no plan needed. Bring skates or rent a pair and you're set for twenty minutes before dinner.

Full guide linked in the first comment 👇

**First comment (link):**
bestseatosky.com/play/whistler-olympic-plaza-skating [VERIFY: confirm correct live URL path before posting]

**Location tag:** Whistler Olympic Plaza, Whistler Village, BC

**Hashtags (~10):**
#whistler #whistlervillage #olympicplaza #whistlerbc #seatosky #explorebc #britishcolumbia #hellobc #bctravel #wintervacation

---

## Media Notes

**Check `carousel-photos/whistler/` locally first** — Rick's photo library is
gitignored and not visible to this routine, but per content-strategy.md this
folder likely already holds usable shots of Olympic Plaza or the Olympic
rings from past village visits. Look there before shooting anything new.

If nothing in that folder covers the rink itself, this is a **"Your media"**
post:

- One 8–12 second clip of skates on the ice, low angle, with the Olympic rings or the village backdrop visible — vertical, handheld is fine
- One 5–8 second wider shot of the plaza, ideally at dusk/evening when it's lit, panning from the rink to the village stroll
- One still or short clip of people renting/lacing skates at the edge, for context
- Light text overlay ("Free skating in Whistler Village") works well over the wide establishing shot; a calm or upbeat trending audio track fits better than voiceover here

**Fallback if no fresh footage is realistic soon:** Stock — search "Whistler Olympic Plaza" specifically (per brand book: real-place stock only, never a generic outdoor-rink stock photo standing in for this one).

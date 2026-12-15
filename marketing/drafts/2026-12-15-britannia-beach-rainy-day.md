# Draft batch — 2026-12-15

**Topic:** Britannia Beach as a grey-sky / rainy-day stop — what's actually worth pulling off the highway for in mid-December, when the trails are wet or closed and most people just snap a photo of the mill from the parking lot and keep driving.

**Why this topic fits the rotation:** Britannia Beach is the most overdue town in this folder — its last post was Minaty Bay on 11-13, over a month ago, while Squamish has had three posts since (Sea to Sky Gondola winter, Alice Lake winter, Brohm Lake) and the drive itself has had two (Highway 99 pullouts, Furry Creek troll viewpoint). The angle is also seasonally honest: it's mid-December, the coast is in its wettest stretch of the year, and a lot of what this guide has written up for Britannia Beach so far (the Jane Camp trail, the mine tour as a destination) assumes decent weather or a dedicated visit. This post is different — it's a practical "what to do here when it's pouring" roundup, which nobody's covered yet for any town, and it reuses a town that's already well established in the guide instead of introducing a new place from scratch.

---

## Blog Post (SQL)

```sql
-- Best Sea to Sky — new blog post
-- Paste into Supabase SQL Editor. Does NOT set status to 'published' —
-- left as 'draft' so Rick reviews and flips status before it goes live.
-- featured_image left NULL: Rick needs a real photo of Britannia Beach in
-- grey/wet weather — the mill building under cloud, or the townsite street
-- in the rain — brand book rule is no stock standing in for a specific
-- corridor location, and this post's whole point is honest grey-day weather,
-- so a bright sunny stock shot would actively contradict it.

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
  'britannia-beach-rainy-day',
  'Britannia Beach on a Grey Day: What''s Actually Worth the Stop',
  'Highway 99 in December means rain more often than not. Here''s what to actually do in Britannia Beach when the weather''s against you — warm, close to the car, and still worth the detour.',
  NULL, -- TODO(Rick): real photo of Britannia Beach under grey sky/rain, no stock
  'Most people who pull into Britannia Beach in bad weather take one photo of the big rust-red mill from the parking lot and get back in the car. Fair enough — but there''s more here than a photo op, and most of it doesn''t care what the sky''s doing.',
  '<p>December on this corridor means rain at sea level and snow the higher you climb, and most days it''s some combination of both before you''ve even reached Squamish. Britannia Beach usually gets treated as a highway photo stop in that kind of weather &mdash; pull in, shoot the mill building from the car window, keep driving to wherever you''re actually headed. That''s a shame, because a few of the best things about this town don''t need sunshine at all.</p>

<h2>Start underground, literally</h2>

<p>The BC Museum of Mining''s underground train tour takes you into an actual mine tunnel, which means the weather outside stops mattering the second you''re in the dark. It''s the single best weather-proof thing to do in town, and on a wet December day it''s honestly a better experience than it is in August &mdash; no lineup, no crowd funnelling through the gift shop ahead of you. [VERIFY: confirm current winter operating hours, whether the underground tour runs on a reduced winter schedule, and current ticket pricing before publishing &mdash; these shift seasonally and the museum''s own site is the source of truth].</p>

<h2>Warm up before you get back on the highway</h2>

<p>There''s a café/general store in the townsite that''s exactly the kind of stop you want after walking around in the rain &mdash; something hot to drink, somewhere dry to sit for ten minutes before the next leg of the drive. [VERIFY: confirm the current name, hours, and whether it''s open in winter before publishing &mdash; small-town storefronts here change hands, and we don''t want to send someone to a business that''s since closed or gone seasonal]. It''s a small thing, but on a grey December drive, knowing there''s a reliable warm-up stop before Squamish is worth more than it sounds.</p>

<h2>A view that doesn''t need the sun</h2>

<p>If you''ve got ten more minutes, the short walk down to Minaty Bay (just past the museum, through the townsite, toward the water &mdash; we wrote up the full stop a few weeks back) is one of the only "views" on this corridor that genuinely looks better in flat, grey light than in full sun. The old wharf pilings standing out of Howe Sound don''t need a blue sky behind them to be worth a look.</p>

<h2>Getting here safely in this weather</h2>

<p>Highway 99 between Horseshoe Bay and Squamish is coastal and exposed, and December rain at sea level often means snow or black ice higher up toward Squamish and beyond &mdash; we covered the specifics in our winter driving guide, and it''s worth a read before you make this drive for the first time in the season. Slow down through the Britannia Beach curves especially; wet pavement and tour buses pulling in and out of the museum lot are a common combination here.</p>

<h2>The honest version</h2>

<p>Britannia Beach in December isn''t the postcard version of this corridor. But it''s a real stop with a real indoor option, a real warm drink, and a quiet waterfront that doesn''t ask for sunshine &mdash; which, on a lot of Highway 99 days this time of year, is exactly what you need it to be.</p>',
  'Best Sea to Sky Team',
  'draft',
  '[{"question":"Is Britannia Beach worth stopping at in the rain?","answer":"Yes — the BC Museum of Mining''s underground train tour takes you into an actual mine tunnel, so it''s one of the few corridor stops that genuinely doesn''t care what the weather is doing outside."},{"question":"Is the BC Museum of Mining open in winter?","answer":"It generally operates year-round, though hours and tour schedules can shift seasonally. [VERIFY: confirm current winter hours and ticket pricing before publishing]."},{"question":"Is Britannia Beach good for kids on a rainy day?","answer":"The underground train tour is a strong option for families since it''s indoors/underground and hands-on — worth checking the museum''s current age guidelines and tour length before you go."},{"question":"Is Highway 99 safe to drive in December?","answer":"It can be, with care — the route is coastal and exposed near Britannia Beach, and conditions can shift to snow or ice further north. See our winter driving guide for specifics before making the drive."}]'::jsonb
);
```

---

## Facebook Post

**Format:** Carousel (4–5 photos) — this is a "save this for a rainy Sea-to-Sky day" list post, which is exactly the format carousels outperform on; no single shot carries a weather-dependent story like this one.

**Location tag:** Britannia Beach, BC

**Post text:**

Highway 99 in December means rain more often than not — and Britannia Beach usually just gets a photo through the car window before people keep driving.

Here's the thing: the best parts of this town don't care what the sky's doing. An underground mine tour that's literally weather-proof. A warm drink before you get back on the highway. A waterfront that looks better in grey light than in sunshine.

Full write-up — including what to check before you go — in the first comment.

What's your go-to rainy-day stop on this drive? 👇

**First comment (link):**
Full guide here → bestseatosky.com/blog/britannia-beach-rainy-day [VERIFY: confirm correct live URL path for this post before posting]

**Hashtags (~10):**
#britanniabeach #seatosky #seatoskyhighway #highway99 #bcmuseumofmining #explorebc #britishcolumbia #hellobc #bctravel #raindaybc

---

## Instagram Post

**Format:** Carousel (4–5 photos/short clips) — same reasoning as Facebook; this is list/save content, not a single-moment Reel.

**Caption:**

Grey sky, rain on the windshield — and Britannia Beach is still worth the stop. 🌧️

We default to writing this corridor up on its best-weather days. This one's for the other kind. An underground mine tour where the weather stops mattering the second you're in the tunnel. A warm drink before the next leg of the drive. A waterfront that looks better in flat light than full sun.

Full guide linked in the first comment 👇

**First comment (link):**
bestseatosky.com/blog/britannia-beach-rainy-day [VERIFY: confirm correct live URL path before posting]

**Location tag:** Britannia Beach, BC

**Hashtags (~10):**
#britanniabeach #seatosky #seatoskyhighway #highway99 #bcmuseumofmining #explorebc #britishcolumbia #hellobc #bctravel #raindaybc

---

## Media Notes

**Check `carousel-photos/Britannia Beach/` locally first** — Rick's photo library is gitignored and not visible to this routine, but per content-strategy.md this is exactly the town folder likely to already have usable shots (the mill building, the townsite street, maybe wet-weather shots from past visits). Look there before shooting anything new.

If nothing in that folder covers a grey/rainy version of these specific spots, this is a **"Your media"** post — it needs a short shoot next time Rick is through Britannia Beach on an actually grey/rainy day (this is the one post where overcast weather is the asset, not a problem to avoid):

- 2–3 stills or 10-second clips of the mill building and townsite street under grey sky or light rain — the wetter and moodier, the more on-brand for this specific post
- 1–2 shots near/inside the museum entrance or gift shop area suggesting the "duck in out of the rain" option (avoid implying access to areas that need a paid ticket if not actually inside)
- 1 shot of a hot drink / café table, something cozy and dry-feeling
- 1 shot reused or newly taken at Minaty Bay in flat light, to tie back to that earlier post
- Vertical orientation for the Instagram carousel crop; no filter needed — true-to-weather grey tones are the point here

**Fallback if no fresh rainy-day footage is realistic soon:** Stock — search "Britannia Beach BC rain" or "BC Museum of Mining" specifically (per brand book: real-place stock only, never a generic rainy-mountain-town photo standing in for this one). Do not substitute a generic grey-weather stock photo that isn't identifiably Britannia Beach.

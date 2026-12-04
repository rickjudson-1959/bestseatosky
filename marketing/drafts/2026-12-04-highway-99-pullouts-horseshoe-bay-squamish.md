# Draft batch — 2026-12-04

**Topic:** A listicle-style guide to the highway pullouts between Horseshoe Bay and Squamish that most drivers blow past on the way to the "real" destination — the first 35 km of the corridor, reframed as a stop-worthy stretch in its own right rather than just the on-ramp to Squamish/Whistler.

**Why this topic fits the rotation:** The last five posts were Whistler (Function Junction, 11-17) → Pemberton (Distillery, 11-20) → Squamish (Sea to Sky Gondola winter, 11-24) → Squamish (Alice Lake winter, 11-27) → Whistler (Olympic Plaza skating, 12-01). That's two Squamish and two Whistler posts in the last five, and nothing for Britannia Beach or "the drive itself" since winter driving safety on 11-10 — so this batch deliberately goes back to the Highway 99 drive category rather than another town. It's also a genuinely new angle: Horseshoe Bay (start-of-drive, 10-23) and Porteau Cove (camping/diving, 09-15) each cover one specific stop, but nothing yet treats the Horseshoe Bay–to–Squamish stretch as a sequence of quick pullouts worth two minutes each — exactly the "save this" listicle format the content strategy flags as underused relative to single-location posts.

---

## Blog Post (SQL)

```sql
-- Best Sea to Sky — new blog post
-- Paste into Supabase SQL Editor. Does NOT set status to 'published' —
-- left as 'draft' so Rick reviews and flips status before it goes live.
-- featured_image left NULL: Rick needs a real photo shot from one of these
-- pullouts looking out over Howe Sound — brand book rule is no stock
-- imagery of generic mountains/water standing in for a specific corridor spot.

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
  'highway-99-pullouts-horseshoe-bay-squamish',
  'The Pullouts Everyone Skips Between Horseshoe Bay and Squamish',
  'Most people treat the first 35 km of the Sea to Sky Highway as something to get through on the way to Squamish or Whistler. Here''s why it''s worth the two-minute stops, and which pullouts actually deliver the view.',
  NULL, -- TODO(Rick): real photo shot from one of these pullouts, looking out over Howe Sound, no stock
  'The drive from Horseshoe Bay to Squamish gets treated like a hallway &mdash; something you pass through on the way to the trailhead, the gondola, or the village. It isn''t. It''s one of the better stretches of water-and-mountain road on the whole corridor, and most of it is visible from pullouts almost nobody actually uses.',
  '<p>Ask someone what the best view on the Sea to Sky Highway is and they''ll usually name something past Squamish &mdash; the Tantalus Range, the gondola, Whistler itself. Fair enough. But the first 35 kilometres out of Horseshoe Bay run right along H&#257;wlilh&#275;m&#374;sh / &#193;tl''k&#225;7tsem (Howe Sound), and almost all of it is driven at highway speed with eyes on the road, not the water. There are pullouts along this stretch built for exactly the thing nobody stops to do.</p>

<h2>Why this stretch gets skipped</h2>

<p>It''s not that the views aren''t there &mdash; it''s that nothing here has a name people are driving <em>to</em>. Horseshoe Bay is the ferry terminal, a reason to leave your car for ten minutes while you wait for a sailing. Squamish is the first town, the first gas stop, the first "we''re actually in the mountains now" feeling. Everything in between reads as in-transit. That''s exactly why it''s underused &mdash; and why pulling over for two minutes here feels like a small secret rather than a tourist stop.</p>

<h2>The pullouts worth the two minutes</h2>

<p>[VERIFY: confirm exact pullout names, kilometre markers, and whether each has formal highway signage before publishing &mdash; described here by general location along the route, not exact addresses.]</p>

<p>Heading north from Horseshoe Bay, the highway hugs the shoreline past Lions Bay, where a handful of roadside pullouts open up a straight shot across the water toward the Sunshine Coast and Bowen Island &mdash; worth a look especially on a clear winter morning when the light comes in low and flat across the Sound. Further north, past Porteau Cove (its own stop, covered in our post on diving and camping there, and worth the full visit if you have the time), the highway climbs along a cliffside stretch with pullouts that look straight down Howe Sound toward the Gulf Islands on a clear day. And in the last few kilometres before Britannia Beach, there''s a well-known roadside viewpoint where most northbound drivers slow down out of habit &mdash; it''s worth actually stopping instead of just coasting past at 80 km/h.</p>

<h2>Winter is actually the better season for this one</h2>

<p>In July, these same pullouts are competing with ferry traffic, cyclists, and everyone else trying to get to Squamish before the parking lots fill up. In December, the highway is quieter, the light is lower and better for photos for most of the day, and Howe Sound in winter &mdash; grey water, snow dusting the peaks on the far side, maybe a container ship moving through &mdash; has its own look that the brochure shots of July never capture. Grey days are honest here, and this stretch looks genuinely good on one.</p>

<h2>What to know before you pull over</h2>

<p>This is still a highway, not a scenic byway, so treat every stop like one. Signal early, slow down well before the pullout rather than braking hard once you''re on top of it, and check your mirrors &mdash; traffic behind you is moving at highway speed and doesn''t expect a car stopping for a photo. Get all the way into the pullout rather than stopping half on the shoulder, and in winter specifically, assume the gravel or pavement at the pullout itself may be icier than the travel lanes, since it doesn''t get the same traffic to keep it clear. [VERIFY: confirm current winter maintenance/plowing status of these specific pullouts before publishing &mdash; this varies by location and season.] None of this is complicated, but it''s the difference between a nice two-minute stop and the kind of incident that makes the news.</p>

<p>None of these pullouts need a full stop on their own merits the way Porteau Cove or Shannon Falls do. That''s the point &mdash; they''re not destinations, they''re the parts of the drive worth actually looking at instead of driving through.</p>',
  'Best Sea to Sky Team',
  'draft',
  '[{"question":"Are there good viewpoints between Horseshoe Bay and Squamish on Highway 99?","answer":"Yes &mdash; several roadside pullouts along this stretch look out over Howe Sound (H&#257;wlilh&#275;m&#374;sh / &#193;tl''k&#225;7tsem), including spots near Lions Bay and in the few kilometres before Britannia Beach. [VERIFY: confirm exact pullout locations and names before publishing]."},{"question":"Is it safe to stop at highway pullouts on the Sea to Sky Highway?","answer":"Pullouts are there to be used, but treat the stop like any highway manoeuvre &mdash; signal early, slow down before you''re on top of the pullout, and pull all the way in rather than stopping on the shoulder. In winter, assume the pullout surface may be icier than the travel lanes."},{"question":"Is winter a good time to do this stretch of the drive?","answer":"Yes &mdash; traffic is lighter than summer, the low winter light suits photos for more of the day, and Howe Sound has a distinct, less-photographed look in winter conditions."},{"question":"Is this the same as the Porteau Cove stop?","answer":"No. Porteau Cove is its own dedicated stop for diving and camping, covered in a separate guide. This post covers the smaller roadside pullouts along the rest of the Horseshoe Bay–to–Squamish stretch."}]'::jsonb
);
```

---

## Facebook Post

**Format:** Carousel (4–6 photos, one per pullout) — a "save this for your next drive" listicle is exactly the carousel use case content-strategy.md calls out, and no single shot does the stretch justice.

**Location tag:** Howe Sound, BC

**Post text:**

Most people treat Horseshoe Bay to Squamish as the boring part of the drive — the bit before the "real" destination.

It isn't. The first 35 km of Highway 99 runs right along Howe Sound, and there are pullouts the whole way that almost nobody actually uses. December is honestly a better time to stop than July — quieter highway, lower light, and the Sound looks completely different with snow on the far peaks.

Swipe for the spots worth the two-minute stop (and a reminder on how to pull over safely — it's still a highway).

Full list in the first comment. Which one have you actually stopped at? 👇

**First comment (link):**
Full list here → bestseatosky.com/drive/highway-99-pullouts-horseshoe-bay-squamish [VERIFY: confirm correct live URL path/category for this guide before posting]

**Hashtags (~10):**
#howesound #lionsbay #seatosky #seatoskyhighway #horseshoebay #britanniabeach #explorebc #britishcolumbia #hellobc #bctravel

---

## Instagram Post

**Format:** Carousel (5–6 photos, one per pullout plus a map/overview slide) — this is a "save for your next drive" post; a Reel could work later with a moving-car POV cut between pullouts, but the carousel is the lower-effort first version.

**Caption:**

The part of the drive everyone skips. 🌊

Horseshoe Bay to Squamish gets treated like a hallway — something to get through before the "real" stop. But it runs the whole way along Howe Sound, and most of the best lookouts along it are pullouts nobody actually uses.

December is a better time for this than peak summer — quieter highway, better light, and the Sound looks nothing like the July postcard shots.

Swipe through for the spots, and a quick note on pulling over safely — it's still a highway, not a scenic byway.

Full list in the first comment 👇

**First comment (link):**
bestseatosky.com/drive/highway-99-pullouts-horseshoe-bay-squamish [VERIFY: confirm correct live URL path before posting]

**Location tag:** Howe Sound, BC

**Hashtags (~10):**
#howesound #lionsbay #seatosky #seatoskyhighway #horseshoebay #britanniabeach #explorebc #britishcolumbia #hellobc #bctravel

---

## Media Notes

**Check `carousel-photos/horseshoe bay/` locally first**, and also look through any general highway/driving shots Rick may have filed under Squamish or Britannia Beach folders — content-strategy.md flags exactly this scenario (a town/route folder that may already have usable shots). This topic spans several points along the route, so footage may be scattered across more than one folder rather than sitting in one place.

If existing footage doesn't cover enough of the individual pullouts, this is a **"Your media"** post — it needs a short shoot next time Rick drives the stretch:

- 4–6 stills or 5–10 second clips, one per pullout, each framed to show the water/mountain view (not just the pavement or guardrail)
- One wide shot at each stop showing enough context (guardrail, sign, parking area) that a reader could recognize and find it
- Ideally shot in similar flat winter light across all stops so the carousel feels like one continuous drive rather than mismatched seasons
- Vertical orientation for the Instagram carousel crop
- No voiceover needed for the carousel; if this gets reshot as a Reel later, a simple dashboard-mount driving clip cut between 3–4 pullout stops with on-screen text labels (no trending audio required, soft ambient driving audio is fine) would work well

**Fallback if no fresh footage is realistic soon:** Stock — search each specific location by name (e.g. "Lions Bay viewpoint," "Howe Sound highway lookout") rather than generic mountain-highway stock. Per the brand book, stock is only acceptable here if it's genuinely the real location — do not substitute a generic coastal-highway photo for a specific pullout.

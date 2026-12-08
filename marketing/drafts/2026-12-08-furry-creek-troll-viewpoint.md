# Draft batch — 2026-12-08

**Topic:** The Troll of Furry Creek — the large roadside troll sculpture and ocean viewpoint on Highway 99 between Horseshoe Bay and Britannia Beach, framed as the kind of "drive right past" stop most people have seen a photo of but never actually pulled over for.

**Why this topic fits the rotation:** The last several posts were Squamish (Olympic Plaza skating is Whistler, Alice Lake and Sea to Sky Gondola are Squamish), Whistler (Olympic Plaza, 12-01), and the drive itself (Highway 99 pullouts Horseshoe Bay–Squamish, 12-04). Britannia Beach is the least-covered town in the rotation — only four prior posts (mine tour, Jane Camp Trail, Minaty Bay, the general highway-stop post), none of which touch Furry Creek, the stretch just south of Britannia Beach proper. This is also a genuinely new angle rather than another hike or lake: a single, highly photogenic, low-effort roadside landmark — good for a quick seasonal post when winter hiking options are limited, and a strong carousel/Reel subject since it's a static object people already recognize from other people's photos but rarely stop for themselves.

---

## Blog Post (SQL)

```sql
-- Best Sea to Sky — new blog post
-- Paste into Supabase SQL Editor. Does NOT set status to 'published' —
-- left as 'draft' so Rick reviews and flips status before it goes live.
-- featured_image left NULL: Rick needs a real photo of the actual Furry
-- Creek troll sculpture and viewpoint — brand book rule is no stock
-- imagery standing in for a specific corridor landmark.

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
  'furry-creek-troll-viewpoint',
  'The Troll of Furry Creek: Highway 99''s Best-Kept Roadside Secret',
  'You''ve probably seen a photo of the giant troll on the Sea to Sky Highway without knowing where it actually is. Here''s how to find it, what else is at that pullout, and why it''s worth the two-minute stop.',
  NULL, -- TODO(Rick): real photo of the actual troll sculpture and the Furry Creek viewpoint, shot on site, no stock
  'Somewhere between Horseshoe Bay and Britannia Beach, Highway 99 passes a massive wooden troll standing roadside with a view of Howe Sound behind it. Thousands of people have screenshotted a photo of it. Almost nobody we know has actually pulled over.',
  '<p>If you spend any time on BC travel accounts, you''ve seen this one: a huge wooden troll, built into the hillside, looking out over the water somewhere along the Sea to Sky Highway. It gets reshared constantly. What doesn''t get shared nearly as often is where it actually is, or that you can just&hellip; stop there. [VERIFY: confirm current public access status, exact pullout location/kilometre marker, and whether the sculpture is on public right-of-way or private land before publishing &mdash; roadside art installations on this corridor have moved or changed access in the past.]</p>

<h2>Where it actually is</h2>

<p>The troll sits along the Furry Creek stretch of Highway 99 &mdash; the short section between Horseshoe Bay and Britannia Beach that also holds the Furry Creek golf course and one of the better open water views on the whole southern corridor. It''s easy to miss at highway speed, which is exactly why most people only know it from someone else''s photo rather than their own. [VERIFY: confirm exact direction of travel the pullout serves (northbound, southbound, or both) and current signage before publishing.]</p>

<h2>Why it''s worth the stop</h2>

<p>On its own, a roadside sculpture might not earn two minutes of your drive. This one does because of where it''s standing: the same pullout opens up a clean, uncluttered view down Howe Sound (H&#257;wlilh&#275;m&#374;sh / &#193;tl''k&#225;7tsem) toward the Gulf Islands, without the ferry traffic of Horseshoe Bay or the industrial backdrop near Britannia Beach''s old townsite. It''s a photo stop and a view stop in one, and it takes less time than waiting for a light in Squamish.</p>

<h2>Winter actually suits this one</h2>

<p>The troll doesn''t care about the season, and a grey December sky does something a flat summer blue sky doesn''t &mdash; it makes the wood and the water read with more contrast, less glare, better detail. Traffic on this stretch is lighter outside summer weekends too, which makes the pull-in and pull-out easier and less rushed. This is a stop you can do in a toque and gloves in under five minutes, which is more than you can say for most of our Play-category recommendations this time of year.</p>

<h2>What to know before you go</h2>

<p>This is a highway shoulder stop, not a parking lot with amenities &mdash; there''s no washroom, no signage explaining the sculpture''s history, and no guarantee the pullout is plowed first after a snowfall. [VERIFY: confirm current winter maintenance status of this specific pullout, and whether there is an official named parking area versus an informal shoulder stop, before publishing.] Treat it like any other highway pullout: signal early, slow down before you''re on top of it, and get the car all the way off the travel lane before anyone steps out with a phone. Watch your footing near the hillside edge, especially if there''s been rain or frost.</p>

<p>It won''t replace a real stop like Shannon Falls or Porteau Cove on a corridor road trip. But paired with the rest of the Furry Creek&ndash;to&ndash;Britannia Beach stretch, it''s the kind of two-minute detour that makes the drive itself feel like part of the trip instead of just the thing you do to get to the trip.</p>',
  'Best Sea to Sky Team',
  'draft',
  '[{"question":"Where is the troll statue on the Sea to Sky Highway?","answer":"It''s along the Furry Creek stretch of Highway 99, between Horseshoe Bay and Britannia Beach, near the Furry Creek golf course. [VERIFY: confirm exact kilometre marker and pullout access before publishing.]"},{"question":"Is the Furry Creek troll open to visit year-round?","answer":"It''s a roadside sculpture, not a ticketed attraction, so there''s no seasonal closure in the way a trail or tour might have &mdash; but [VERIFY: confirm current public access status and whether the land is public right-of-way, before publishing]."},{"question":"Is there parking at the troll viewpoint?","answer":"It''s a highway pullout rather than a dedicated lot, so treat it like any other roadside stop: signal early, slow down well before you arrive, and pull all the way off the travel lane. [VERIFY: confirm whether there is a formal pullout or only informal shoulder parking.]"},{"question":"Is this the same stop as the Highway 99 pullouts between Horseshoe Bay and Squamish?","answer":"It''s in the same general stretch of highway but is its own specific landmark &mdash; the troll sculpture and the Furry Creek viewpoint &mdash; rather than one of the general unnamed pullouts covered in our broader Horseshoe Bay to Squamish guide."}]'::jsonb
);
```

---

## Facebook Post

**Format:** Static photo or short Reel (single strong shot of the troll with the Sound behind it is enough to carry this — content-strategy.md reserves static for lower-priority posts, but a Reel works even better here since it's a "have you actually stopped here" reveal).

**Location tag:** Furry Creek, BC

**Post text:**

You've seen this troll in someone else's photo. We'd bet money on it.

It's on Highway 99, between Horseshoe Bay and Britannia Beach — standing over one of the cleanest open-water views on the whole corridor, and most people drive right past it without knowing it's an actual stop you can make.

Two minutes, no hike required, no ticket. December's honestly a good time to try it — quiet highway, grey-sky light that suits the wood and the water better than a flat summer sky does.

Full details (and how to pull in safely) in the first comment.

Have you actually stopped here, or just seen the photo? 👇

**First comment (link):**
Full guide here → bestseatosky.com/drive/furry-creek-troll-viewpoint [VERIFY: confirm correct live URL path/category for this guide before posting]

**Hashtags (~10):**
#furrycreek #seatosky #seatoskyhighway #howesound #britanniabeach #horseshoebay #explorebc #britishcolumbia #hellobc #bctravel

---

## Instagram Post

**Format:** Reel (10–15 sec) — the reveal format (approach shot → the troll → the view) is a stronger non-follower hook here than a static photo or carousel, and content-strategy.md wants roughly half of any batch to lead with Reels.

**Caption:**

The troll everyone's seen a photo of. Almost nobody's actual photo. 👀

It's real, it's on Highway 99 between Horseshoe Bay and Britannia Beach, and it takes about two minutes to actually stop and see it yourself instead of just reposting someone else's shot.

December light does something to this spot that summer never quite gets — less glare, more contrast on the wood, the Sound looking grey and moody behind it.

No hike, no ticket, just a pullout and your own two feet.

How to find it (and pull over safely) in the first comment 👇

**First comment (link):**
bestseatosky.com/drive/furry-creek-troll-viewpoint [VERIFY: confirm correct live URL before posting]

**Location tag:** Furry Creek, BC

**Hashtags (~10):**
#furrycreek #seatosky #seatoskyhighway #howesound #britanniabeach #horseshoebay #explorebc #britishcolumbia #hellobc #bctravel

---

## Media Notes

**Check `carousel-photos/Britannia Beach/` and `carousel-photos/horseshoe bay/` locally first** — this stop sits right between those two folders geographically, and content-strategy.md flags exactly this case where existing footage might already cover a spot before assuming a fresh shoot is needed.

If nothing usable turns up, this is a **"Your media"** post — the whole point is that it's Rick's own real stop, not a generated clip:

- One approach clip (5–8 sec), phone mounted or handheld, walking up to the troll from the pullout — this is the "reveal" beat of the Reel
- One static/slow-pan shot of the troll with the Howe Sound view clearly visible behind it (10 sec), vertical orientation
- One close detail shot of the carved wood texture (3–5 sec) — this is the shot that stops the scroll in-feed
- No voiceover required; light ambient audio or a quiet trending sound works, with on-screen text doing the "you've seen this, here's where it is" hook instead of narration
- Shoot on a grey/overcast day if possible — matches the "December light suits this" angle in the caption and avoids the harsh glare of a sunny midday shot

**Fallback if no fresh footage is realistic soon:** Stock — search "Furry Creek troll Highway 99" specifically, not a generic forest-troll or fantasy-creature stock image. Per the brand book, stock is only acceptable if it's genuinely this specific sculpture and location — never a lookalike standing in for it.

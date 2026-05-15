# Exercise Data Sourcing Research — "My Body Click"

**Author:** 데이터 엔지니어
**Date:** 2026-05-15
**Scope:** Find open-source, no-API-key exercise data for SHOULDER and CORE exercises, with usable image/GIF/video asset URLs, mappable to `com.bodycare.domain.Exercise`.

> All URLs in this document were actually fetched and HTTP-verified on 2026-05-15. Where something did not pan out, it is stated plainly.

---

## 1. Source Comparison Table

| Source | License | SHOULDER / CORE coverage | Language | Assets | API key? | Hotlink stable? | Verdict |
|---|---|---|---|---|---|---|---|
| **yuhonas/free-exercise-db** (GitHub) | **Unlicense (public domain)** | Yes — 127 exercises w/ `shoulders` primary, 93 w/ `abdominals` primary | English only | Static `.jpg` photos (2 per exercise: start/end pose). **No GIF/video/animation.** | No | **Yes** — served from `raw.githubusercontent.com`, returns `200 image/jpeg` | **RECOMMENDED.** Public domain = zero legal risk. Stable raw URLs ideal for offline gym use (can be pre-downloaded). Limitation: photos, not animations. |
| **wger.de REST API v2** | Mixed per-record: **CC-BY-SA 3.0 / 4.0** (attribution + share-alike required) | Yes — `count:117` for shoulder muscle filter, `count:85` for abs. But **many records have an empty `images[]` array.** | DB *lists* Korean (`id:27, ko`) BUT `language=27` filter is **broken/ignored** — it returns English/Indonesian/Arabic/etc. records. No meaningful Korean translations exist in practice. | `.webp` / `.png` images on `wger.de/media/...`; `/exercisevideo/` endpoint returns **404 (not available)** | No (read access is open) | Mostly — `wger.de/media/...` returned `200`. Self-hosted, could change. | **Secondary / supplement only.** Usable but: attribution+share-alike burden, spotty image coverage, no real Korean, no video. |
| **hasaneyldrm/exercises-dataset** (GitHub) | **"Educational / non-commercial only"** — media belongs to original copyright holders | Yes — 1,324 exercises, `waist`/`abs`/`shoulders` categories present | English + **Turkish** (no Korean) | **Animation GIFs** (one per exercise) + thumbnail jpg, committed into the repo | No | GIFs live inside the repo (`videos/*.gif`) so raw URLs are stable, BUT the media is **scraped copyrighted content** | **Not recommended.** Real animated GIFs are tempting, but the license explicitly forbids commercial use and disclaims rights to the media. Acceptable *only* because this is a private offline personal app — still legally grey. |
| **azilRababe/Exercises_Dataset** (GitHub) | Repo says **MIT**, but `gif_url` points to **`fitnessprogramer.com`** (a third-party commercial site) | Yes — 193 `shoulders`, 159 `abs` GIF entries | English only | `.gif` URLs — **hotlinked to fitnessprogramer.com**, not hosted in repo | No | **No.** Depends on a third party's CDN; the repo's MIT license cannot grant rights to images it does not own. URL returned `200` today but can break or be blocked anytime. | **Not recommended.** Hotlink-unstable + license is effectively invalid for the assets. The GIFs themselves are fitnessprogramer.com's property. |

### Endpoints checked on wger
- `GET /api/v2/exercise/` and `/exerciseinfo/` — work; `exerciseinfo` is the richer one (bundles muscles, equipment, license, images, translations).
- `GET /api/v2/exerciseimage/` — works; fields include `image`, `license`, `license_author`, `is_ai_generated`.
- `GET /api/v2/exercisevideo/` — **HTTP 404**. No public video data.
- `GET /api/v2/language/` — Korean is listed (`id:27`), but `exercise-translation?language=27` does **not** actually filter to Korean (returns `count:1997` of mixed languages). Conclusion: **wger has no usable Korean exercise text.**

---

## 2. Recommendation

**Primary source: `yuhonas/free-exercise-db` (Unlicense / public domain).**

Reasons:
1. **Public domain** — no attribution, no share-alike, no commercial restriction. Zero legal friction.
2. **Stable, verified asset URLs** on `raw.githubusercontent.com` — every image URL tested returned `200 image/jpeg`.
3. **Offline-friendly** — because the gym is offline, assets should be **pre-downloaded and bundled / cached** at build time. A public-domain repo is the only source where redistributing the downloaded copies is unambiguously fine.
4. Good SHOULDER + CORE coverage including band and bodyweight movements, which maps cleanly to our `BODYWEIGHT_BAND` category.

**Trade-off / honest caveat:** free-exercise-db provides **static photos (start pose + end pose), not animations.** For our `animationType` enum this means:
- Use `animationType = GIF` is **wrong** for these (they are JPGs). Recommend treating them as `GIF` only if you generate a 2-frame GIF, OR — better — add/treat them as static images and rely on the **self-authored built-in `SVG_MOTION`** (`animationKey`) for the actual motion, using the photo as a fallback/reference.
- Practical plan: set `animationType = SVG_MOTION` with a hand-built `animationKey` as the real in-app animation, and store the free-exercise-db photo URL in `animationUrl` as a reference/fallback still.

**Secondary source: wger.de** — use only to fill gaps where free-exercise-db lacks a specific movement, and only for records that actually have an image. Must carry CC-BY-SA attribution if used.

**Korean:** No open source provides Korean exercise text. All Korean `name` / `description` values must be **translated in-house** (Codex/Claude can draft, BOSS reviews). `coachingTip` stays self-authored per spec.

**Animated GIFs:** No *cleanly-licensed* open GIF source was found. `hasaneyldrm` and `azilRababe` have GIFs but the underlying media is copyrighted/scraped. If animated GIFs are truly required, the safe path is commissioning/recording our own or sticking with the built-in `SVG_MOTION` components.

---

## 3. Sample Records (13 real, verified) mapped to our schema

All records below are from **free-exercise-db** (public domain). `animationUrl` was HTTP-verified (`200 image/jpeg`) on 2026-05-15.
Base path: `https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/`

`coachingTip` is intentionally omitted — per spec it must be self-authored, not sourced.
Suggested `animationType` for all = `SVG_MOTION` (build the in-app animation; use the photo URL as reference/fallback still). `animationKey` to be assigned when the SVG component is built.

### SHOULDER (6)

| # | Sourced EN name | Suggested KO name | bodyPart | category | exerciseLevel | equipment | animationUrl (verified) |
|---|---|---|---|---|---|---|---|
| 1 | Band Pull Apart | 밴드 풀 어파트 | SHOULDER | BODYWEIGHT_BAND | STRENGTH | 밴드 (band) | `.../Band_Pull_Apart/0.jpg` |
| 2 | External Rotation with Band | 밴드 외회전 | SHOULDER | BODYWEIGHT_BAND | STRENGTH | 밴드 (band) | `.../External_Rotation_with_Band/0.jpg` |
| 3 | Lateral Raise - With Bands | 밴드 레터럴 레이즈 | SHOULDER | BODYWEIGHT_BAND | STRENGTH | 밴드 (band) | `.../Lateral_Raise_-_With_Bands/0.jpg` |
| 4 | Shoulder Press - With Bands | 밴드 숄더 프레스 | SHOULDER | BODYWEIGHT_BAND | STRENGTH | 밴드 (band) | `.../Shoulder_Press_-_With_Bands/0.jpg` |
| 5 | Front Dumbbell Raise | 덤벨 프론트 레이즈 | SHOULDER | EQUIPMENT | STRENGTH | 덤벨 (dumbbell) | `.../Front_Dumbbell_Raise/0.jpg` |
| 6 | Standing Dumbbell Press | 스탠딩 덤벨 프레스 | SHOULDER | EQUIPMENT | STRENGTH | 덤벨 (dumbbell) | `.../Standing_Dumbbell_Press/0.jpg` |

### CORE (7)

| # | Sourced EN name | Suggested KO name | bodyPart | category | exerciseLevel | equipment | animationUrl (verified) |
|---|---|---|---|---|---|---|---|
| 7 | Plank | 플랭크 | CORE | BODYWEIGHT_BAND | STRENGTH | 맨몸 (body only) | `.../Plank/0.jpg` |
| 8 | Crunches | 크런치 | CORE | BODYWEIGHT_BAND | STRENGTH | 맨몸 (body only) | `.../Crunches/0.jpg` |
| 9 | Russian Twist | 러시안 트위스트 | CORE | BODYWEIGHT_BAND | STRENGTH | 맨몸 (body only) | `.../Russian_Twist/0.jpg` |
| 10 | Dead Bug | 데드 버그 | CORE | BODYWEIGHT_BAND | STRENGTH | 맨몸 (body only) | `.../Dead_Bug/0.jpg` |
| 11 | Bent-Knee Hip Raise | 무릎 굽혀 힙 레이즈 | CORE | BODYWEIGHT_BAND | STRENGTH | 맨몸 (body only) | `.../Bent-Knee_Hip_Raise/0.jpg` |
| 12 | Reverse Crunch | 리버스 크런치 | CORE | BODYWEIGHT_BAND | STRENGTH | 맨몸 (body only) | `.../Reverse_Crunch/0.jpg` |
| 13 | Cable Crunch | 케이블 크런치 | CORE | EQUIPMENT | STRENGTH | 케이블 머신 (cable) | `.../Cable_Crunch/0.jpg` |

> Note on `exerciseLevel`: free-exercise-db's `category` for all of these is `"strength"`, and its `level` field (beginner/intermediate/expert) is a *difficulty* rating, not a stretch-vs-strength flag. None of the 13 are stretches, so all map to `STRENGTH`. For `STRETCHING` entries you would pull from free-exercise-db's 18 `category:"stretching"` shoulder/ab records separately (e.g. shoulder mobility stretches) — not included here since the task asked for representative records and these are the highest-quality verified set.

### Full instruction text (`description` source — translate to Korean for the app)

1. **Band Pull Apart** — "Begin with your arms extended straight out in front of you, holding the band with both hands. Initiate the movement by performing a reverse fly motion, moving your hands out laterally to your sides. Keep your elbows extended as you perform the movement, bringing the band to your chest. Ensure that you keep your shoulders back during the exercise. Pause as you complete the movement, returning to the starting position under control."

2. **External Rotation with Band** — "Choke the band around a post. The band should be at the same height as your elbow. Stand with your left side to the band a couple of feet away. Grasp the end of the band with your right hand, and keep your elbow pressed firmly to your side. With your upper arm in position, your elbow should be flexed to 90 degrees with your hand reaching across the front of your torso. This will be your starting position. Execute the movement by rotating your arm in a backhand motion, keeping your elbow in place. Continue as far as you are able, pause, and then return to the starting position."

3. **Lateral Raise - With Bands** — "Stand on an exercise band so that tension begins at arm's length. Grasp the handles using a pronated grip slightly less than shoulder width, resting on the sides of your thighs. Arms extended with a slight bend at the elbows, back straight. This is your starting position. Use your side shoulders to lift the handles to the sides as you exhale, until they are slightly above parallel. Keep your torso stationary and pause for a second at the top. Lower the handles back down slowly to the starting position while inhaling. Repeat."

4. **Shoulder Press - With Bands** — "Stand on an exercise band so that tension begins at arm's length. Grasp the handles and lift them so the hands are at shoulder height at each side. Rotate the wrists so the palms face forward. Elbows bent, upper arms and forearms in line with the torso. This is your starting position. As you exhale, lift the handles up until your arms are fully extended overhead."

5. **Front Dumbbell Raise** — "Stand with a straight torso and the dumbbells in front of your thighs at arms length, palms facing your thighs. While keeping the torso stationary (no swinging), lift one dumbbell to the front with a slight bend at the elbow, palms facing down, until your arm is slightly above parallel to the floor. Exhale and pause for a second at the top. Lower it back down slowly while simultaneously lifting the other dumbbell. Alternate for the recommended reps per arm."

6. **Standing Dumbbell Press** — "Standing with your feet shoulder width apart, take a dumbbell in each hand. Raise the dumbbells to head height, elbows out at about 90 degrees. This is your starting position. Maintaining strict technique with no leg drive or leaning back, extend through the elbow to raise the weights together directly above your head. Pause, and slowly return the weight to the starting position."

7. **Plank** — "Get into a prone position on the floor, supporting your weight on your toes and your forearms. Your arms are bent and directly below the shoulder. Keep your body straight at all times, and hold this position as long as possible. To increase difficulty, an arm or leg can be raised."

8. **Crunches** — "Lie flat on your back with your feet flat on the ground, knees bent. Place your hands lightly on either side of your head, elbows in (don't lock your fingers behind your head). Pushing the small of your back down into the floor, begin to roll your shoulders off the floor as you contract your abdominals and exhale. Shoulders come up only about four inches; lower back stays on the floor. Contract hard at the top for a second, then come down slowly while inhaling. Repeat."

9. **Russian Twist** — "Lie on the floor with your feet anchored, legs bent at the knees. Elevate your upper body so it makes an imaginary V-shape with your thighs. Arms fully extended in front of you, hands clasped. Twist your torso to the right until your arms are parallel with the floor while breathing out, hold for a second, return to center, then twist to the opposite side. Repeat."

10. **Dead Bug** — "Lie on your back with your hands extended toward the ceiling. Bring your feet, knees, and hips up to 90 degrees. Exhale hard to bring your ribcage down and flatten your back onto the floor, squeezing your glutes. Hold this position throughout. Extend one leg, straightening the knee and hip to bring the leg just above the ground, keeping your lumbar and pelvis position. Return the working leg and repeat on the opposite side, alternating."

11. **Bent-Knee Hip Raise** — "Lie flat on the floor with arms next to your sides. Bend your knees at around a 75 degree angle and lift your feet off the floor by about 2 inches. Using your lower abs, bring your knees in toward you while maintaining the 75 degree bend, continuing until you raise your hips off the floor by rolling your pelvis backward. Exhale during this. Squeeze your abs at the top for a second, then return slowly while inhaling. Repeat."

12. **Reverse Crunch** — "Lie on the floor with legs extended and arms at your sides, palms down (arms stay stationary). Move your legs up so your thighs are perpendicular to the floor, feet together and parallel to the floor. This is the starting position. While inhaling, move your legs toward the torso as you roll your pelvis backward and raise your hips off the floor — knees end up touching your chest. Hold for a second, then return while exhaling. Repeat."

13. **Cable Crunch** — "Kneel below a high pulley with a rope attachment. Lower the rope until your hands are next to your face. Flex your hips slightly and let the weight hyperextend the lower back. This is your starting position. With the hips stationary, flex the waist as you contract the abs so the elbows travel toward the middle of the thighs. Exhale and hold the contraction for a second. Slowly return while inhaling. Keep constant tension on the abs; don't use a weight so heavy the lower back takes over. Repeat."

---

## 4. Limitations & Honest Notes

1. **No animations from open sources.** The recommended source (free-exercise-db) provides only static start/end **photos** (`.jpg`), two per exercise. There is no cleanly-licensed open source of exercise **GIFs or videos**. The two GIF datasets found (`hasaneyldrm`, `azilRababe`) host or hotlink **copyrighted, scraped media** — not safe to rely on. Plan: keep the in-app motion as self-authored `SVG_MOTION` components; use sourced photos as reference/fallback stills.
2. **No Korean exercise text exists in any open source.** wger lists Korean as a language but does not actually have Korean translations (the API's language filter is broken/ignored). All `name` and `description` Korean text must be produced in-house.
3. **wger has spotty image coverage.** Many `exerciseinfo` records returned an empty `images[]` array, so you cannot assume every wger exercise has a usable asset. wger's `/exercisevideo/` endpoint returns **404** — no video data at all.
4. **wger licensing burden.** wger image records are CC-BY-SA 3.0/4.0 — using them requires attribution *and* share-alike. Avoid unless filling a specific gap.
5. **azilRababe is hotlink-unstable.** Its `gif_url`s point to `fitnessprogramer.com`. They resolved `200` today but can break, rate-limit, or block hotlinking at any time, and the repo's MIT license does not actually cover that third party's images.
6. **exerciseLevel mapping is lossy.** free-exercise-db's `level` field (beginner/intermediate/expert) is a difficulty rating, not our STRETCHING/STRENGTH axis. Its `category` field does distinguish `stretching` vs `strength`, so map `exerciseLevel` from `category`, and consider storing the difficulty separately if useful later.
7. **Offline requirement → pre-download assets.** Since the gym is offline, do not depend on live URL fetches at runtime. Download the free-exercise-db images at build time and bundle/cache them. This is only unambiguously legal because the source is public domain — another reason it is the recommendation.
8. **`Side_Plank` / `Side_Bridge` excluded.** `Side_Bridge` exists in free-exercise-db but has an **empty instructions array**, and `Side_Plank` / `Arnold_Press` do not exist in the dataset under those ids — so they were dropped rather than guessed. This is the kind of per-record gap to expect.

## 5. Sources

- yuhonas/free-exercise-db — https://github.com/yuhonas/free-exercise-db — data: https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json
- wger REST API v2 — https://wger.de/api/v2/ (endpoints `/exercise/`, `/exerciseinfo/`, `/exerciseimage/`, `/exercisevideo/`, `/language/`)
- hasaneyldrm/exercises-dataset — https://github.com/hasaneyldrm/exercises-dataset
- azilRababe/Exercises_Dataset — https://github.com/azilRababe/Exercises_Dataset

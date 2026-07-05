# Limba AI — Vertical Ad (9:16, ~30s)

Premium vertical advertising video for the **Limba AI** mobile app (AI photo &
video generation — one selfie into 1,500+ AI looks, portraits, and Reels).
Built for paid social: TikTok, Instagram Reels, YouTube Shorts.

- **Format:** 9:16 vertical, 1080×1920
- **Duration:** ~30s (6 scenes × 5s)
- **Voiceover:** female, premium tech read (Higgsfield `seed_audio`, voice "Quinn")
- **Rendered entirely on Higgsfield** (see "Why not Remotion" below)

## Real Limba AI assets used

The video is built around **real, official Limba AI assets**, pulled server-side
(the session's egress policy hard-blocks `limba.ai`, `apps.apple.com`, and the
CDNs from local tools, so assets could not be downloaded into this repo — they
live in Higgsfield storage and are referenced by media id):

| Asset | Source | Higgsfield media id |
|---|---|---|
| Limba AI logo / app icon | official brand asset | `5601955d-45dc-467e-984a-102ddab3ec32` |
| limba.ai desktop hero | limba.ai (server-side scrape) | `f25cf29b-3b15-4443-9ff3-60955358ca02` |
| limba.ai mobile hero | limba.ai (server-side scrape) | `4fd0b8a4-d588-4743-b509-87bf7fbe1077` |
| Brand metadata | limba.ai webproduct scrape | title "Limba AI"; "transforms selfies into high-resolution, stylistically diverse portraits using AI" |
| App Store listing | `apps.apple.com/us/app/limba-ai/id6753729024` | scrape blocked by Apple; not used |

The recognizable subject is a single generated **base selfie** (`6fb445bf`) saved
as a reusable identity **Element** (`35935050`, "limba-hero-girl") so the *same
person* appears across the before/after and looks scenes — matching the brief's
"same you" requirement. All portrait looks are AI-generated examples of the kind
of output Limba produces (not screen-captures).

## Scene script

| # | 0:00 window | Keyframe job | Clip job | On-screen text | Voiceover |
|---|---|---|---|---|---|
| 1 | 00–05 Hook / logo | `e19a213e` | `dff0b7a7` | "Your selfie. 1,500+ AI looks." | Meet Limba AI — turn one selfie into studio-quality photos. |
| 2 | 05–10 Pick style | `551306b6` | `28b415d9` | "Pick a style" / "Upload one selfie" | Pick a style, upload one selfie, and let AI do the rest. |
| 3 | 10–15 Styles | `a349c92d` | `c7073457` | "1,500+ styles" | Choose from over one thousand five hundred styles. |
| 4 | 15–20 Before/After | `573d8bcb` | `67210b53` | "Before" / "After" / "Studio photos from one selfie" | Headshots, fashion, cinematic, neon, fantasy — dozens of looks, same you. |
| 5 | 20–25 Creative studio | `138743ac` | `b20bdc6a` | "Your AI creative studio" + AI Edit · Photo Restoration · Hair Editor · Change Clothes · Change Background · AI Enhancer | Your full AI creative studio, with photos and ready-to-post Reels. |
| 6 | 25–30 Packshot / CTA | `cdb6bd9c` | `c0b9e125` | "Limba AI" / "One selfie. Endless looks." / "Download on the App Store" | Limba AI. One selfie, endless looks. Download on the App Store. |

## Pipeline

1. `generate_image` (nano_banana_pro, 9:16, 2K) → 6 scene keyframes, each with the
   real logo and/or the identity Element and exact ad copy baked in.
2. `generate_video` (kling3_0_turbo, 9:16, 1080p, 5s) → animate each keyframe with
   subtle, text-safe motion (slow push-ins, float, light sweeps).
3. `generate_audio` (seed_audio, "Quinn") → 6 block-aligned voiceover takes.
4. `explainer_video` → stitch the 6 clips in order, laying each VO take over its
   block. Output 1080×1920.

## Why the video is not rendered locally with Remotion

This repo contains an earlier Remotion promo. For this brief the deliverable is
rendered on Higgsfield instead, because: (a) the brief requires **real Limba
assets** and AI-generated portrait examples, and the session's network policy
blocks downloading any of those bytes into the repo (so a local Remotion render
could not embed them); (b) Higgsfield already holds the real scraped brand assets
server-side. The final MP4 is delivered as a Higgsfield-hosted asset.

**Final stitched video:** Higgsfield job `1aa12e59-d1b7-43a2-a3e8-cee4f3a0126e`
(1080×1920, ~30s, 6×5s blocks with voiceover). Hosted MP4:
`https://d8j0ntlcm91z4.cloudfront.net/user_3FXpbtaGxydTeZcxreBiTMHDOYy/hf_20260705_135407_1aa12e59-d1b7-43a2-a3e8-cee4f3a0126e.mp4`

> The binary is not committed to the repo: the session's egress policy blocks
> downloading the CDN bytes locally. Retrieve the MP4 from the Higgsfield
> workspace (job id above) to archive or upload to ad platforms.

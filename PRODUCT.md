# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Two audiences, weighted equally:
- Newcomers who tap the bio link from TikTok, Facebook or YouTube and want to find Lazu's channels.
- Existing fans (Lazu Nation) coming back for Discord, the donation page or the live schedule.

## Product Purpose
lazunova.com is the link hub for the Vietnamese VTuber Lazunova. It sends visitors to every platform and tells them when Lazu is live. Success: a visitor reaches the platform they came for in one tap and knows the live schedule.

## Operating Context
Visitors arrive mostly on phones from social bios, often late at night around stream time. Streams run Friday and Saturday at 22:00 (GMT+7).

## Capabilities and Constraints
- Static site served by Caddy on Oracle at `lazunova.com`. No build step. Deploy the public static files to Oracle from the oracle-instance workspace. Pushing this repository does not publish the site.
- Six links. The user first asked for equal weight, then chose the "waiting room" structure in which YouTube is the primary button and the other five sit together in one panel: YouTube `https://youtube.com/@Lazunobel`, Facebook `https://facebook.com/lazunobel`, TikTok `https://tiktok.com/@lazunobel`, Discord `https://discord.lazunova.com`, Email `mailto:lazuri.broceliande@gmail.com`, Support `https://donation.lazunova.com`.
- Also shows: the live schedule ("Thứ 6 & Thứ 7 · 22:00", GMT+7) and a short lore line.
- Language: Vietnamese.

## Brand Commitments
- Name: Lazunova; character Lazuri Brocéliande ("Lazu"); handle `@lazunobel`; community "Lazu Nation".
- Lore: Lazu comes from the forest of Brocéliande in north-western France. Greeting voice: "Salut, mình là Lazu…", friendly, with kaomoji.
- Brand system "Hắc Kim · Kiếm Nguyệt" (2nd anniversary, 06/12/2026) is binding: see `lazunova-project/assets/motion-pack/DESIGN-SYSTEM-MOTION.md`.

## Evidence on Hand
- `avatar.png` (current avatar), `lazunova-project/assets/lazu-model.png` (new model art), the emblem "Song Đao Nguyệt Miêu" and poster elements in `lazunova-project/assets/motion-pack/`.
- Channel stats in `lazunova-project/channel-profile.md`. Do not invent follower counts or claims on the page.

## Product Principles
1. One tap to any platform; every link equally easy to reach.
2. Night-friendly: viewers come at stream time in dark rooms.
3. The page is part of the brand: it should match the posters and stream screens.

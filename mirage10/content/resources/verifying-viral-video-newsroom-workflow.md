---
title: "How to Verify a Viral Video: A Newsroom Workflow"
description: "A step-by-step workflow for newsroom and OSINT desks to verify a viral video: provenance, source contact, geolocation, frame checks and AI triage."
slug: verifying-viral-video-newsroom-workflow
segment: newsrooms
date: 2026-12-12
---

# How to Verify a Viral Video: A Newsroom Workflow

Knowing how to verify a viral video quickly is now a core newsroom skill. A clip can circulate for hours before a desk can say whether it is real, recycled from an older event, edited, or AI-generated. And the pressure to publish rises with every share.

This workflow gives newsroom and OSINT desks a repeatable order of operations. It draws on established practice from the [Verification Handbook](https://verificationhandbook.com/), [Bellingcat's guides](https://www.bellingcat.com/resources/how-tos/) and the archived training library of [First Draft](https://firstdraftnews.org/). It adds a step for AI-manipulation triage.

## How to verify a viral video: start with a log

Create one log per clip, in a shared document or your CMS. Record every link, search, contact attempt and finding with a timestamp. The log protects you if the story is challenged and makes handovers between shifts painless.

## Step 1: Provenance — find the earliest version

1. **Save the best copy you can.** Download the highest-resolution version available and archive the post URL before it is deleted.
2. **Trace it back.** Who posted it first? Check timestamps across platforms and look for earlier uploads with different captions.
3. **Run keyframe searches.** Take several distinct frames and run reverse image searches on more than one engine. Many "breaking" videos turn out to be old footage from a different place.
4. **Check for Content Credentials.** Some cameras, editing tools and AI generators attach [C2PA](https://c2pa.org/) provenance data. If present, it can show capture or edit history. If absent, that tells you nothing either way, because most social uploads strip metadata.

## Step 2: Source contact

- Reach the original uploader directly. Ask where they were, what device they used, what happened before and after, and whether they have other footage.
- Ask for the original file. An unprocessed file from the phone is far more useful than the platform copy.
- Assess the source: account history, location consistency, connection to the event.
- Get permission to use the footage and agree on credit. Consider the uploader's safety before naming them.

## Step 3: Geolocation

Confirm *where* the video was filmed.

- List distinctive features: signage, storefronts, road markings, terrain, skyline, architecture.
- Match them using satellite imagery, street-level imagery and mapping tools.
- Note language on signs, licence plates and vehicle types as supporting clues, not proof.
- Record the matched coordinates and screenshots in your log.

## Step 4: Chronolocation

Confirm *when* it was filmed.

- Compare shadows and sun position with the claimed time and location.
- Check weather records for the claimed date.
- Look for time-bound details: events, construction, seasonal foliage, posters.
- Cross-reference with other footage of the same event from independent sources.

## Step 5: Frame and audio checks

Step through the video frame by frame at full resolution.

- Look for cuts, jumps, duplicated frames or sudden changes in compression that suggest editing.
- Check that motion, reflections and shadows behave consistently.
- Listen for audio that does not fit: crowd noise loops, abrupt room-tone changes, voices whose lip movement does not match.
- Compare the audio with other recordings of the same event, where they exist.

## Step 6: AI-manipulation triage

Synthetic video is now realistic enough that a desk needs a specific check for it.

- **Visual tells:** warping at the edges of faces, hands and hair; text that blurs or changes; objects that morph; lighting that does not match.
- **Behavioural tells:** too-perfect framing for a "chaotic" event, no other witnesses filming, an uploader account created recently.
- **Automated triage:** a detector can tell you which clips deserve the most scrutiny. Mirage is one option: it reads a clip and returns AI, partial AI or not AI with a one-line reason. Treat any detector's output as a triage signal, not proof. It never replaces Steps 1 to 5.

If a clip may be AI-generated, say so only when your evidence supports it. "We could not verify this video" is often more accurate than "this video is fake".

## Step 7: The publish or hold decision

Before anything goes live, an editor reviews the log against a short checklist:

- **Verified:** source contacted, location and time confirmed, no signs of manipulation. Publish, with credit.
- **Partially verified:** some elements confirmed. Publish only with clear wording about what is and is not known.
- **Unverified or contradicted:** hold. If the clip is already spreading widely, consider a debunk or explainer instead.

Write the caveats into the copy, not just the internal log. Update or correct publicly if new evidence emerges.

## Common objections

**"We don't have time for all seven steps."** On breaking news you may run Steps 1 and 6 in minutes and the rest in parallel. The log keeps track of what is still open.

**"Our team can already spot AI video by eye."** Often, yes. But generation quality keeps improving, and a second signal helps prioritise when dozens of clips arrive at once.

**"What happens to footage we test?"** Ask every vendor. For example, Mirage pilot clips are processed locally, never sent to a cloud AI service, and deleted within 25 hours.

## Try it on your desk's clips

To see how an AI-triage signal fits Step 6, start a [free 14-day pilot](https://mirage12.vercel.app/pilot) on clips your desk is checking. You can find more on newsroom use cases on our [newsrooms page](https://mirage12.vercel.app/newsrooms).

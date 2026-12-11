---
title: "Synthetic Media Triage for Trust and Safety Teams"
description: "A five-stage triage workflow for moderation queues handling AI-generated video and images: intake, prioritisation, signal review, decision and appeals."
slug: synthetic-media-trust-and-safety-triage
segment: trust-safety
date: 2026-12-12
---

# Synthetic Media Triage for Trust and Safety Teams

Synthetic media triage for trust and safety is now part of everyday queue work. A reported video might be an AI-generated impersonation, a face-swapped profile clip, a manipulated "evidence" video in a harassment case, or a perfectly real clip that a user simply dislikes. Moderators can spend minutes on one item and still escalate it.

This guide sets out a five-stage workflow you can adapt to your own policies and tooling: intake, prioritisation, signal review, human decision, and logging and appeals. It is tool-agnostic. The goal is consistent, explainable decisions at queue speed.

## Stage 1: Intake

Good triage starts with good intake data. For every report involving possibly synthetic media, capture:

- **The original file**, not a screenshot or screen recording, where your systems allow it. Re-encoding destroys detail that both humans and tools rely on.
- **Report reason and reporter type** (user, trusted flagger, automated system, law enforcement).
- **Context:** uploader account age, prior strikes, where the media appeared (profile, live stream, message, ad).
- **Any provenance data** attached to the file, such as [C2PA Content Credentials](https://c2pa.org/). Note that missing credentials prove nothing; most media still carries none.

Add a reporting option such as "This appears to be AI-generated or manipulated" so the queue can be routed early.

## Stage 2: Prioritisation

Not every synthetic clip is a priority. Rank by harm, not by how "fake" something looks.

1. **Immediate:** non-consensual intimate imagery, child safety, credible threats, impersonation used for fraud or extortion. Route to specialist queues under your existing urgent procedures.
2. **High:** impersonation of real people (public figures, other users), deceptive content around elections or emergencies, scams using synthetic endorsements.
3. **Standard:** undisclosed AI content where your policy requires labelling, spammy synthetic profiles.
4. **Low:** clearly labelled parody or creative AI content that fits your rules.

Also factor in reach and velocity. A clip spreading fast in a high-harm category jumps the line.

## Stage 3: Signal review in synthetic media triage for trust and safety

This is where triage differs from ordinary moderation. Give reviewers a short, fixed list of signals to check, in this order:

### Context signals
- Does the account behave like a real user, or like a cluster of new accounts posting similar media?
- Is the same face or voice appearing under different names?
- Has the clip been posted before, elsewhere, with a different caption? A reverse image or keyframe search often answers this quickly.

### Visual and audio signals
- Warping or blurring around faces, hands, hair, text and jewellery.
- Lighting and shadows that do not match the scene.
- Lips that drift out of sync with speech, or a voice with flat breathing and room tone.
- Background objects that morph between frames.

### Automated signals
An automated detector can help sort the queue so humans look at the riskiest items first. Mirage is one option: it reads a clip and returns AI, partial AI or not AI with a one-line reason. Whatever tool you use, treat its output as a triage signal, not proof. It should change the *order* of the queue and the *questions* a reviewer asks, not the outcome on its own.

## Stage 4: Human decision

Every enforcement action on suspected synthetic media should have a human decision behind it, especially where accounts are removed or users are penalised.

- **Decide on policy, not on the label.** "AI-generated" is rarely a violation by itself. Ask what your policy actually prohibits: impersonation, deception, non-consensual imagery, undisclosed synthetic content.
- **Use graded outcomes:** label, reduce distribution, remove, suspend, refer to law enforcement.
- **Escalate uncertainty.** If signals conflict (for example a detector says "partial AI" but context looks genuine), send it to a senior reviewer rather than guessing.
- **Protect reviewers.** Synthetic abuse material is still harmful to view. Apply your usual wellness controls, such as blurring and greyscale defaults.

## Stage 5: Logging and appeals

Your decisions need to stand up to users, auditors and regulators.

- **Log** the media hash, signals reviewed, any tool outputs and versions, the policy applied, the reviewer and the timestamp.
- **Tell the user why.** The [Santa Clara Principles](https://santaclaraprinciples.org/) call for clear notice to affected users and a meaningful, timely opportunity to appeal. In the EU, the [Digital Services Act](https://digital-strategy.ec.europa.eu/en/policies/digital-services-act-package) requires platforms to explain why content was removed and gives users options to appeal moderation decisions.
- **Route appeals to a different reviewer**, with access to the original media and the first decision.
- **Close the loop.** Track overturned decisions by category and by signal so you can see which signals mislead your team.

## Common objections

**"We can't add another step to a queue already over SLA."** Signal review should *save* time by sending clear cases through fast and focusing effort on ambiguous ones. Start with only your high-harm categories.

**"Detectors make mistakes."** They do. That is why the workflow treats every automated output as one input among several, and why a human makes the call.

**"What about user privacy when we test a tool?"** Ask how test media is handled. For example, Mirage pilot clips are processed locally, never sent to a cloud AI service, and deleted within 25 hours.

## Test the workflow on your own queue

To see how an automated signal fits Stage 3, start a [free 14-day pilot](https://mirage12.vercel.app/pilot) on clips from your own queue. You can find more on moderation use cases on our [trust and safety page](https://mirage12.vercel.app/trust-safety).

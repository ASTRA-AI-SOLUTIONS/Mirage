---
title: "Deepfake Detection for KYC Onboarding: A Practical Checklist"
description: "Where deepfake selfie, video and injection risk enters KYC onboarding, which checks to add at each step, and when to escalate to a human reviewer."
slug: deepfake-kyc-onboarding-checks
segment: kyc-fraud
date: 2026-12-12
---

# Deepfake Detection for KYC Onboarding: A Practical Checklist

Deepfake detection for KYC onboarding is no longer a niche concern. Face-swapped selfies, replayed video and synthetic streams injected straight into the capture pipeline can all reach a liveness step that was built for printed photos and masks. This checklist walks fraud and KYC teams through each stage of a typical remote onboarding flow, shows where synthetic-media risk enters, and suggests which checks to add and when a human should take over.

You do not need any particular vendor to use it. Most of the controls below are process and configuration changes.

## Why regulators now name deepfakes in onboarding

In November 2024 the US Financial Crimes Enforcement Network issued an alert (FIN-2024-Alert004) on fraud schemes that use deepfake media to target financial institutions ([FinCEN press release](https://www.fincen.gov/news/news-releases/fincen-issues-alert-fraud-schemes-involving-deepfake-media-targeting-financial)). If you file suspicious activity reports, read the alert itself for its red flags and filing instructions.

NIST's revised digital identity guidelines, [SP 800-63A-4](https://pages.nist.gov/800-63-4/sp800-63a.html), cover presentation attack detection and add controls against digital injection and forged media in remote identity proofing. Even if you are not bound by NIST, it is a useful reference model for your own controls.

## Where deepfake risk enters onboarding

Map your flow against these four entry points:

1. **Document capture.** A forged or AI-edited ID image, or a genuine document paired with someone else's face.
2. **Selfie capture.** A face-swapped or fully generated still image shown to the camera or uploaded.
3. **Video or liveness capture.** A pre-recorded or real-time face-swap video played to the camera (a presentation attack).
4. **The capture channel itself.** A virtual camera, emulator or hooked app that feeds synthetic frames into your SDK without any physical camera (an injection attack).

The first three can often be caught by examining the media. The fourth needs device- and session-level signals as well, because the frames may look perfect.

## Deepfake detection for KYC onboarding, step by step

### Step 1: Before capture (device and session)

- Record device, OS, app version and SDK version for every session.
- Flag virtual cameras, emulators, rooted or jailbroken devices and debugging tools where your SDK supports it.
- Watch velocity: many applications from one device, IP range or payment instrument.
- Prefer native-app capture over browser upload for higher-risk products, because it gives you more control of the camera path.

### Step 2: Document capture

- Require live capture rather than gallery upload where possible.
- Check document security features and cross-check data fields against issuing-authority or database checks available in your market.
- Compare the document photo with the selfie, and look for the *same* document image reused across different applicants.

### Step 3: Selfie and liveness

- Use active or passive liveness with presentation attack detection, and keep the vendor's raw scores, not just pass/fail.
- Randomise challenges (head turn, timing, prompts) so a pre-recorded clip cannot anticipate them.
- Watch for visual tells: unnatural blinking, warping around the jaw, hairline or glasses, lighting that does not match the background, and lip movement out of sync with prompts.

### Step 4: Synthetic-media triage on the captured media

Add a separate check that asks one narrow question: *does this selfie or video look AI-generated or manipulated?* It can be an in-house model, your liveness vendor's deepfake module, or a dedicated tool. Mirage is one option here: it reads a clip and returns AI, partial AI or not AI with a one-line reason. Use it, or any similar tool, as a triage signal, not proof. A score routes the case; it does not decide it.

### Step 5: Decision rules

Write rules in advance so analysts are not improvising:

- **Auto-pass:** all checks clean, low-risk product.
- **Step-up:** one weak signal (for example a borderline liveness score). Ask for a fresh capture on a different device, or an additional document.
- **Human review:** any synthetic-media flag, any injection or emulator signal, or a document/selfie mismatch.
- **Decline or report:** confirmed manipulation, following your internal fraud and SAR procedures.

## When to escalate to human review

Escalate to a trained analyst, not an automated decline, when:

- An automated detector says "AI" or "partial AI" on a selfie or liveness clip.
- Liveness passes but device signals suggest a virtual camera or emulator.
- The same face appears under different identities, or different faces under one identity.
- The customer refuses or repeatedly fails a step-up request.
- The account is high-value, high-risk or politically exposed.

Human review matters both for fairness and because no detector is right every time. Lighting, compression and cheap front cameras can make real faces look odd. Give analysts the original media, all scores and a short reason code. Then record what they decided and why.

## Logging and feedback

- Keep an audit trail: inputs, model versions, scores, analyst decision and timestamp.
- Feed confirmed outcomes back to tune thresholds.
- Review a sample of auto-passed cases regularly. Missed deepfakes do not raise their hands.
- Check data-retention rules for biometric media in each market before storing clips.

## Common objections

**"Our liveness vendor already handles this."** Possibly. Ask them specifically how they test against injection attacks and face-swap video, not only printed photos and masks. A second, independent signal on high-risk cases is a cheap way to find gaps.

**"Won't this add friction?"** Most of these checks run in the background. Only flagged cases see a step-up or a review.

**"What happens to the clips we test?"** Ask every vendor. For example, Mirage pilot clips are processed locally, never sent to a cloud AI service, and deleted within 25 hours.

## Try it on your own onboarding clips

If you want to see how an independent synthetic-media signal fits into Step 4, start a [free 14-day pilot](https://mirage12.vercel.app/pilot) on your own clips. You can find more on KYC and fraud use cases on our [KYC and fraud page](https://mirage12.vercel.app/kyc-fraud).

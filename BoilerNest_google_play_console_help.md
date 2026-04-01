# Google Play Console Help Answers (BoilerNest)

Use these responses for the form. Each descriptive answer is kept concise.

## 1) Does your app function differently based on a user's geolocation or language? If yes, why?
No. BoilerNest does not access location and does not change core behavior by region. The app currently uses English UI text and provides the same features to all users: service browsing, order drafting, profile entry, and on-device PDF generation/sharing.

## 2) Have you uploaded all Proof of Permission for any intellectual property that appears in your app?
Yes. All branding, app icon/logo, in-app copy, and bundled image assets are owned by us or used with valid rights. We have prepared proof of ownership/license documentation and can provide it to Google Play on request.

## 3) What SDKs does your app use and why?
BoilerNest uses Expo/React Native SDKs for core app functionality only: navigation (`expo-router`, React Navigation), UI/media (`expo-image`, `expo-linear-gradient`, vector icons, reanimated), device UX (`expo-haptics`, splash/status bar), document output (`expo-print`, `expo-sharing`), linking (`expo-linking`), and fonts (`expo-font`, Expo Google Fonts packages). No ads SDK and no analytics SDK are included.

## 4) Explain how you ensure that any 3rd party code and SDKs used in your app comply with our policies.
We limit dependencies to maintained Expo/React Native libraries needed for app features, review package scopes before use, keep versions updated, and verify manifest/config settings (for example Android permissions are set to an empty list). We avoid ad tracking and unnecessary data collection SDKs. Before release we run code/config review to confirm no prohibited behavior, no hidden data collection, and policy alignment.

## 5) Intellectual property
The app content and brand are original to our business. We only use assets we own or are licensed to use. Any required proof documents are maintained and submitted when requested.

## 6) Please select the statement that applies to you
Select the option equivalent to: **I own the intellectual property in this app, or I have authorization/licenses to use all third-party intellectual property included in the app.**

## 7) Please upload a video demo of your app
Upload a short walkthrough (recommended 1-3 minutes) showing: onboarding, Home, Services, adding items to Order, entering service details, Review, generating/sharing PDF, and Privacy/App Info screens. Record on a physical Android device and ensure app name/package are visible.

## 8) Did somebody register this developer account on your behalf? If so, please explain why.
No. The developer account was registered and is controlled directly by our organization.

## 9) Does your app function differently based on a user's geolocation or language? If yes, why?
No. The app does not use geolocation and does not provide region-based feature changes. Current release has a single-language interface and identical functionality for all users.

## 10) Have you uploaded all Proof of Permission for any intellectual property that appears in your app?
Yes. We have ownership/license proof for app branding, visuals, and content used in BoilerNest, and we provide the relevant documentation with the submission as required.

## Extra notes from codebase review
- Login wall: No remote account/login wall is implemented.
- Profile requirement: A local profile is required only before generating the PDF summary.
- Data handling: No analytics or ads SDKs found in dependencies/config.

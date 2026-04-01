# BoilerNest Google Play Data Safety

Use the following declaration for this project based on the current implementation.

## High-level answer

- Data collected: **No**
- Data shared with third parties: **No**
- Data sold: **No**
- Security practices:
  - Data is encrypted in transit: **Not applicable** (no app data transmitted to your servers)
  - You can request data deletion: **Not applicable** (no server-side user account/data storage in app backend)

## Why this applies

- The app does not include analytics SDKs, ads SDKs, or tracking identifiers.
- Profile and order details are used within the app session for on-device PDF generation.
- The app does not upload personal data to a remote backend.
- Sharing a PDF uses the system share sheet and is user-initiated.

## Play Console form guidance

If Play Console asks whether the app collects data, answer **No** for app-controlled collection and sharing.

If your implementation changes later (for example: analytics, crash reporting tied to user/device identifiers, backend sync, push tokens, remote logging), update this declaration before release.

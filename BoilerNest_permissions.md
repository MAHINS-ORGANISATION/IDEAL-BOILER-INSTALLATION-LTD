# BoilerNest Permissions

## Android

- In `app.json`, the app sets:
  - `"permissions": []`

This means no extra dangerous Android runtime permissions are requested by this project configuration.

## iOS

- No sensitive iOS permission usage strings are configured for camera, microphone, photos, contacts, or location for core app behavior.

## Functional summary

Based on current code and configuration:

- Camera: Not used
- Microphone: Not used
- Location: Not used
- Contacts: Not used
- SMS/Call logs: Not used
- Files/media library read access: Not required for normal flow
- Bluetooth/Nearby devices: Not used

The app’s main flow (catalog, order details, review, and PDF generation/sharing) works without requesting sensitive runtime permissions.

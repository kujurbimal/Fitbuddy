# Fitbuddy Android app — Expo starter

The mobile client will be built with React Native and Expo. Android is the first release target; keep the project compatible with iOS where practical.

## Create the app

```bash
npx create-expo-app@latest fitbuddy-mobile
cd fitbuddy-mobile
npx expo start
```

## Planned integrations

- Camera and image selection for meal photos
- Barcode scanning for packaged foods
- Location only when needed for activity features
- Health platform integrations after privacy and permission review
- FastAPI backend for account and tracking data

## Product modules

1. Account and onboarding
2. Daily calorie and macro targets
3. Food diary and meal history
4. Water and weight tracking
5. Activity and workout logging
6. Progress summaries
7. AI meal suggestions (user-confirmed estimates)

Do not store passwords in plaintext or hard-code API secrets in the mobile app. Use secure authentication and a production database before public launch.

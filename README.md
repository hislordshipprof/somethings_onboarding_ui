# Somethings — Onboarding UI

Mobile onboarding flow for a mentor-matching app built with React Native Expo.

## Screens

1. **Matching Animation** — Text cycling animation with progress bar, auto-transitions to mentor profile
2. **Mentor Profile** — Two-stage reveal (heading fade → content slide) with scrollable profile cards, audio player, shared traits, and decorative SVG backgrounds

## Tech Stack

- React Native (Expo SDK 54)
- expo-router (file-based navigation)
- react-native-reanimated v4
- expo-av (audio playback)
- react-native-svg
- TypeScript (strict mode)

## Getting Started

```bash
cd frontend
npm install
npx expo prebuild
npx expo run:android   # or run:ios
```

## Project Structure

```
frontend/
├── app/                    # Expo Router screens
├── components/onboarding/  # UI components
├── constants/              # Tokens, types, mock data
├── hooks/                  # Custom hooks (audio, animations)
└── assets/                 # SVGs, images, audio
```

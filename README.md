# EduVault AI

EduVault AI is a native Android Jetpack Compose prototype for an offline-first AI learning platform.

## What is included

- Animated 2-second splash screen with logo and tagline.
- Login screen with email/mobile, password, remember me, show/hide password, offline continuation, social login buttons, biometric entry point, and professional validation.
- Sign-up flow covering personal, academic, location, contact, security, language, learning-goal, and terms fields.
- Home dashboard with study streak, progress, storage, offline status, exams, recent notes, search, and main feature cards.
- Offline AI Tutor, Digital Library, Practice Tests, and Settings screens.
- Dark mode toggle.
- Offline-ready badges and low-overhead Material 3 UI optimized for modest Android devices.

## Open in Android Studio

1. Open this folder in Android Studio.
2. Let Gradle sync dependencies.
3. Run the `app` configuration on an emulator or Android 8+ device.

The project uses Android Gradle Plugin `8.5.2`, Kotlin `1.9.25`, Compose Material 3, and minSdk `26`.

## Notes

This is a UI and architecture-ready prototype. Real encrypted credential storage, on-device AI model inference, PDF/video indexing, Bluetooth/Wi-Fi Direct transfer, and knowledge-box sync need native service integrations behind these screens.

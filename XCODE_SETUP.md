# Xcode Setup for Contractor Quotes iOS

Project path:
- `/Users/mattstengel/local-contractor-ios/ios/App/App.xcodeproj`

Current defaults already set:
- Display name: `Contractor Quotes`
- Bundle ID: `com.ghstickets.contractorquotes`
- Version: `1.0`
- Build: `1`

## In Xcode
1. Open the project:
   - `cd /Users/mattstengel/local-contractor-ios`
   - `npm run open:ios`
2. Select the `App` target
3. Under `Signing & Capabilities`:
   - choose your Apple Developer Team
   - confirm or change the bundle identifier if needed
   - keep signing set to `Automatically manage signing`
4. Under `General`:
   - confirm app name is `Contractor Quotes`
   - set deployment target for the oldest iPhone/iOS version you want to support
5. Under the asset catalog:
   - replace the default app icon in `Assets.xcassets/AppIcon.appiconset`
   - replace splash artwork in `Assets.xcassets/Splash.imageset`
6. Run on a simulator or attached iPhone

## Before TestFlight
- add app privacy details in App Store Connect
- add screenshots from iPhone
- add app description and keywords
- verify login and quote submission work over production HTTPS
- test `Send To Shopify` from the mobile shell

## Recommended next improvements
- lock orientation to portrait if this app is mostly phone-first
- add a share action for quote text
- add Apple Maps handoff for job addresses
- add Face ID / passcode gate on app open

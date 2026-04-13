# Contractor Quotes iOS Wrapper

This is a separate Capacitor iOS shell for the hosted contractor quote portal.

Hosted app URL:
- https://contractor.ghstickets.com

## Scripts
- `npm run sync` updates the native iOS project from the Capacitor config
- `npm run open:ios` opens the iOS project in Xcode

## Typical workflow
1. `cd /Users/mattstengel/local-contractor-ios`
2. `npm run sync`
3. `npm run open:ios`
4. In Xcode, choose a simulator or connected iPhone and run the app

## Notes
- This wrapper leaves the Shopify app and web app untouched
- The mobile app loads the standalone contractor site, not the embedded Shopify app
- App icon, splash screen, bundle identifier, signing, and TestFlight setup are done in Xcode

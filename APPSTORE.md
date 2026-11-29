# Putting Sam to Air on the App Store

The game is ready to be packaged as an iPhone and iPad app. This guide covers everything still to do, in order. Steps marked **(you)** need your accounts, so only you can do them. When a step says "send me", paste the values into the chat and I'll put them into the game.

## What's already done

- **The app wrapper:** the `ios/` folder holds an Xcode project for an app called "Sam to Air", built with Capacitor.
  - **Bundle ID:** `com.samtoair.flightsim`
  - **Screen:** landscape only, full screen
  - **Devices:** iPhone and iPad
- **Offline play:** `npm run build` copies the game into the app with its 3D library included, so it works without internet. The shared leaderboard still needs internet.
- **Ads:** these appear in the app only; the website stays ad-free.
  - **Continue offer:** after a crash, "CONTINUE?" offers a rewarded ad that puts you back in the air with your score and rank. For the UFO, it gives 30 more seconds. It's offered once per run.
  - **Full-screen ads:** a full-screen ad plays after every third finished run, when you close the leaderboard. Ads never appear during flight.
  - **Child-safe ads:** many players will be under 13, so every player is treated as a child. The app never tracks and never shows Apple's tracking prompt, ads are never personalised, every ad request is tagged child-directed (COPPA) and under the age of consent (GDPR), and only G-rated ads are allowed. Europeans may get Google's consent step where it's required.
  - **Test ads for now:** the game currently uses Google's test ads, which pay nothing (see step 2).
- **App icon and launch screen:** both use the "Sam to Air" badge. The icon is also saved as `appstore/icon-1024.png`.
- **Screenshots:** in `appstore/screenshots/`, at the sizes Apple requires. There are three for iPhone 6.9" (2868 × 1320) and three for iPad 13" (2752 × 2064).
- **Privacy policy:** at <https://logo00.github.io/sam-to-air/privacy.html>.
- **Cloud build:** `codemagic.yaml` builds the app in the cloud and uploads it to TestFlight, so you don't need a Mac.

## 1. Apple Developer account (you)

1. Enrol at <https://developer.apple.com/programs/enroll/> ($99 a year). An individual account shows your own name as the seller. A company needs a D-U-N-S number.
2. Once you're approved, go to **Certificates, Identifiers & Profiles → Identifiers → +**.
3. Choose **App IDs → App**. Register the Bundle ID `com.samtoair.flightsim`, with description "Sam to Air". You don't need any extra capabilities.

## 2. Google AdMob (you, then send me 3 values)

1. Sign up at <https://admob.google.com>. It's free. Fill in the payments profile so you can be paid.
2. Go to **Apps → Add app → iOS**. When asked if it's listed in a store, say **No**; you can link it after launch. Name it "Sam to Air".
3. In that app, go to **Ad units → Add ad unit** and create two:
   - **Rewarded**, named "Continue run". The reward amount doesn't matter.
   - **Interstitial**, named "Between runs".
4. **Send me:**
   - the **App ID**, which looks like `ca-app-pub-1234567890123456~1234567890`,
   - the **Rewarded** ad unit ID, which looks like `ca-app-pub-1234567890123456/1234567890`,
   - the **Interstitial** ad unit ID.

   I'll put them in `index.html` (`AD_IDS`) and in `ios/App/App/Info.plist` (`GADApplicationIdentifier`). `AD_TESTING` stays true (test ads) for TestFlight and is switched off for the build you submit.

   **Done:** App ID `ca-app-pub-6175761832761721~7878757808`, rewarded unit `ca-app-pub-6175761832761721/7738836206` and interstitial unit `ca-app-pub-6175761832761721/6267786520` are in. Still to do here: the GDPR message (step 5) and the child-safe settings (step 6).
5. Under **Privacy & messaging**, create a **European regulations (GDPR)** message for the app. This is the consent form the game shows in Europe.
6. **Child-safe settings** (because many players are under 13):
   - Go to **Blocking controls → Content rating** and set the maximum ad content rating to **G**. The game also asks for G in its code; this makes AdMob enforce it too.
   - Under **Blocking controls → Sensitive categories**, block everything there that isn't suitable for children (for example dating, gambling, and alcohol if it's listed).
   - If the app's settings in AdMob (**Apps → Sam to Air → App settings**) show a child-directed or "designed for families" option, turn it on. The game already tags every request, so this is only a backup.
7. **Optional, but it helps earnings:** an `app-ads.txt` file. It has to sit at the root of the website you list as the developer site. For a GitHub Pages user site, that means creating a repo named `logo00.github.io` containing `app-ads.txt`. I can do this once you've decided on the developer website.

## 3. Create the app in App Store Connect (you)

At <https://appstoreconnect.apple.com>, go to **Apps → + → New App**:

- **Platform:** iOS
- **Name:** "Sam to Air Flight Sim". If that's taken, try "Sam to Air: Flight Sim".
- **Primary language:** English (U.K.) or English (U.S.)
- **Bundle ID:** `com.samtoair.flightsim`
- **SKU:** `samtoair-1`
- **User access:** Full

## 4. Fill in the listing (you; the text is ready to paste)

**Subtitle** (30 characters max): `Dogfights, bombs and a UFO`

**Promotional text:** `Ten aircraft from the Wright Flyer to the F-22 and SR-71. Bomb bases, dodge SAMs, fly co-op online and climb the shared leaderboards.`

**Description:**

```
Take to the skies over an endless low-poly world of hills, lakes, snowy mountains, forests, farmland and towns.

TEN AIRCRAFT
• F-22 Raptor: supersonic and stealthy, with internal bombs and missiles
• F-117 Nighthawk: the black stealth jet, with guided bombs and no gun
• F/A-18 Hornet: gun, Sidewinders and bombs
• A-10 Warthog with its 30 mm cannon, Mk 82 bombs and Sidewinder missiles
• SR-71 Blackbird: Mach 3 spy plane, armed only with a camera
• MiG-21 Fishbed: the classic Soviet delta-wing fighter
• F-82 Twin Mustang: two Mustangs joined at the wing
• Spitfire Mk IX fighter-bomber
• Sopwith Camel, the WWI biplane
• The 1903 Wright Flyer, with a pilot armed with a Colt .45 and dynamite

REAL FLIGHT, ARCADE FUN
Real speeds and gravity, stalls, flaps and air brakes, with easy twin-thumb touch controls.

MISSIONS EVERYWHERE
Destroy bases, radar sites, airstrips, AA guns and SAM sites. Shoot down enemy fighters from your plane's era (squadrons break formation when they spot you), helicopters and zeppelins. Lock on with heat-seeking missiles, and drop flares to beat incoming SAMs.

FIVE MAPS
Continental, desert, high mountains, jungle and islands, each with its own terrain, towns, trees and weather.

WEATHER
Cumulus, stratus and towering storm clouds, with rain squalls that bounce you around.

FOUR DIFFICULTIES
Fun mode (nothing shoots back), Easy (they shoot back, gently), Hard (SAMs and AA guns), and Expert (real ammo loads and fuel: refuel by flying through golden rings).

SCORE BIG
Kill sprees, long-range and sniper shots, upside-down and low-level kills all multiply your points, but only for a short while. Rank up with kills and, on Easy, Hard and Expert, by surviving, and get your initials onto the shared top 10 for each difficulty.

FLY TOGETHER
Online co-op, on by default: up to 8 players per server share the same targets and a team score. No accounts, no chat.

COLOURS FOR SAM
A built-in red-green colour-blind palette.

MARCHING MUSIC
Classic public-domain military marches on the menu, beeped out like an old PC speaker.
```

**Keywords** (100 characters max): `flight,simulator,plane,jet,dogfight,bomber,spitfire,a10,f22,ufo,pilot,missile,arcade,coop`

**Category:** Games, with subcategories **Action** and **Simulation**.

**Support URL:** `https://github.com/logo00/sam-to-air/issues`
**Privacy Policy URL:** `https://logo00.github.io/sam-to-air/privacy.html`

**Age rating:** answer the questionnaire honestly.
- **Violence:** military combat in a cartoon or low-poly style. "Frequent/Intense Cartoon or Fantasy Violence" gives **12+**, and "Infrequent/Mild" gives 9+.
- **Advertising:** yes.
- **User-generated content:** only 3-letter initials, which other players see on the leaderboards and in co-op. Offensive initials are refused at entry and shown as ??? if they get onto the board some other way. There's no chat or messaging.
- **Don't choose the Kids category**, and don't mark the app "Made for Kids". Apple's Kids category bans most third-party ads, AdMob included, so the app would be rejected. The game is listed as a normal game that is safe for children: no tracking, child-directed ads, no chat, and only filtered 3-letter initials. That's what COPPA asks of a game that appeals to children.

**Screenshots:** upload `appstore/screenshots/iphone-*.png` for the 6.9" iPhone size and `appstore/screenshots/ipad-*.png` for the 13" iPad size.

**App Privacy** (the "nutrition label"). Google lists exactly what its ad SDK collects at <https://developers.google.com/admob/ios/privacy/data-disclosure>. With this game's own data added, the answers are:

| Data type | Used for | Linked to the user? | Used for tracking? |
|---|---|---|---|
| Identifiers → Device ID | Third-party advertising | No | No |
| Usage Data → Advertising Data | Third-party advertising, Analytics | No | No |
| Usage Data → Product Interaction | Third-party advertising, Analytics | No | No |
| Location → Coarse Location | Third-party advertising | No | No |

"Used for tracking" is **No** for everything: the app never asks to track, and Google doesn't use the advertising identifier for child-directed requests. The Device ID Google collects here is the per-app vendor ID, which isn't linked across apps.
| Diagnostics → Crash Data, Performance Data | App Functionality, Analytics | No | No |
| User Content → Other User Content (leaderboard initials and scores) | App Functionality | No | No |

Online co-op passes your plane's position, initials and score to the other players live, through Supabase, and nothing is stored. Apple only counts data as "collected" when it's kept longer than needed to handle the request in real time, so co-op adds nothing to the label. The privacy policy describes it anyway.

## 5. Build and upload with Codemagic, no Mac needed (you)

1. In App Store Connect, go to **Users and Access → Integrations → App Store Connect API → +**. Create a key with the **App Manager** role and download the `.p8` file. It can only be downloaded once.
2. Sign up at <https://codemagic.io> with your GitHub account and add the `sam-to-air` repository.
3. In Codemagic, go to **Team settings → Integrations → Developer Portal → Connect**. Enter the Issuer ID, the Key ID and the `.p8` file, and name the key exactly **`SamToAir ASC key`**.
4. Under **Code signing identities**, let Codemagic generate an **Apple Distribution** certificate and fetch an **App Store** profile for `com.samtoair.flightsim`.
5. Start the **iOS release (TestFlight)** workflow. About 10–20 minutes later, the build appears in App Store Connect under **TestFlight**.

If you have a Mac, you can do this instead: run `npm install`, then `npm run ios`. In Xcode, choose your team under **Signing & Capabilities**, then **Product → Archive → Distribute App**.

## 6. Test, then submit (you)

1. Install **TestFlight** on your iPhone or iPad, add yourself as an internal tester, and play the build. While `AD_TESTING` is still true, ads show a "Test Ad" label.
2. When the real AdMob IDs are in (step 2), make a fresh build.
3. In App Store Connect, select that build under the version, answer **Export compliance**: the game uses no non-exempt encryption, and this is already declared in the app. Then click **Submit for Review**.
4. **Notes for the reviewer:** "No login needed. At launch the game asks for 3-letter initials (press OK to accept the suggestion), and goes online for co-op if there's internet; it plays fine offline. Ads: an optional rewarded ad to continue after a crash, and an interstitial after every third run. The app never tracks and never shows the tracking prompt: many players are children, so all ad requests are child-directed (COPPA), non-personalised and limited to G-rated ads."

Review usually takes 1–3 days. If Apple asks questions or rejects the app, paste their message into the chat and I'll handle the fixes.

## Updating the app later

Game changes go live on the website immediately, as they do now. For the app, start the Codemagic workflow again: it builds the latest `main`. Then submit the new build in App Store Connect as a new version, for example 1.1.

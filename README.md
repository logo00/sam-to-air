# Sam to Air Flight Sim

A low-poly flight sim that runs entirely in the browser: one `index.html` file, no build step and no server.
It uses three.js (loaded from a CDN) for the 3D graphics and Web Audio for synthesised sound.

## What's in it

- Twenty-two aircraft, newest to oldest on the menu (keys 1-9 for the first nine, or ← → to cycle through them all): **F-22 Raptor**, **B-1B Lancer** (swing wings that sweep back as you speed up; one nuclear bomb), **AV-8B Harrier II**, **F-117 Nighthawk** (stealth: no gun or missiles, two 2,000 lb guided bombs inside with a big blast, SAMs launch at very short range, and AA guns and enemy fighters only notice it close up), **F/A-18 Hornet**, **A-10 Warthog**, **AU-23 Peacemaker**, **SR-71 Blackbird**, **F-4 Phantom II**, **MiG-21 Fishbed**, **B-52 Stratofortress** (eight engines, 56 m wings; one nuclear bomb), **F-82 Twin Mustang** (two bodies, two props, six .50s), **Me 262** (the first jet fighter: four 30 mm cannon, slow-spooling jets), **P-51 Mustang**, **A6M Zero** (light, agile and fragile), **B-17 Flying Fortress**, **Spitfire Mk IX**, **Ju 87 Stuka**, **Tiger Moth**, **Fokker Dr.I** (the all-red triplane: very nimble, twin guns, no bombs), **Sopwith Camel** and the **Wright Flyer**, with real-world speed envelopes.
- The **Harrier** is a jump jet. Pull the throttle under 20% and its nozzles swing down: it brakes hard to a standstill (about 8 s from 250 kt) and hovers at 0 kt, with the engine holding your height for you, so it can't stall. In the hover, a little throttle (up to 20%) climbs, and holding THR − at 0% sinks gently so you can land on the ground. Tilt it to move about. Push the throttle above 20% and it speeds up with the nozzles half down, then swings them aft once the wings can fly (about 145 kt); from then on it can stall like any other plane. F still puts the nozzles down at any throttle. 25 mm gun, two AIM-9s, four Mk 82s.
- The **B-17 Flying Fortress** is a big, slow four-engined bomber with twelve 500 lb bombs in its bay. You fire the twin .50 chin turret; its gunners fire by themselves at enemy planes within 700 m.
- The **Ju 87 Stuka** is a dive bomber: dive brakes (B), a siren that howls in a steep fast dive, one 500 kg and four 50 kg bombs, two wing machine guns.
- The **AU-23 Peacemaker** is a slow STOL gunship (stalls under 50 kt) with a 20 mm cannon and four 500 lb bombs.
- The **Tiger Moth** is the inter-war RAF biplane trainer: no gun, but eight 20 lb bombs, as fitted in 1940.
- The **SR-71 Blackbird** is unarmed, as in real life (a spy plane: no gun, missiles, bombs or flares; try to use one and a note explains why), and hardly ever gets shot at: SAMs, AA guns and fighters only react when it is very close: Mach 3 but slow to turn. Its fire button takes reconnaissance photos: one every 3 s, recording the 2 nearest enemy sites, vehicles or ships near the middle of the screen within 3 km, with no hill or cloud in the way. Each one's marker goes out. The SR-71 scores no points at all except in Expert, where it burns fuel fast: there each photographed target scores a flat 30% of its points (no sprees or bonuses). Nothing is destroyed.
- The **1903 Wright Flyer**: about 30 kt flat out, with a prone pilot armed with a Colt .45 revolver: one shot per press, 6 rounds, then a reload.
- (Off the menu for now) A special **UFO**: anti-gravity (never stalls), the throttle sets its speed from 10 kt to Mach 2, armed only with a laser beam, and it can only fly for 1 minute per run before it goes home and the run ends.
- Endless procedural terrain at real scale (1 unit = 1 m): hills, lakes, snowy mountain ranges, forests, towns and cities.
- Clouds of three kinds, mixed across the sky: fair-weather cumulus, flat stratus sheets and towering cumulus. Fly into one and the view whites out.
- Rain squalls under most towering cumulus: fly into one for rain, poor visibility and turbulence.
- Era-appropriate bombs: six Mk 82 500 lb bombs (A-10), two 250 lb + one 500 lb (Spitfire Mk IX), four 20 lb Cooper bombs (Camel), eight 250 lb GBU-39 small-diameter bombs in the internal bay (F-22).
  A diamond marker shows where the next bomb will land. Fun mode / Hard re-arm each rack after 6 s; Expert re-arms each rack after 25 s, or all at once at golden hoops.
- Heat-seeking missiles on the A-10 (2 AIM-9) and F-22 (2 AIM-9X): hold any target (aircraft or ground target, in clear view) in front of you until the seeker locks (growl, then a high tone and a solid yellow box), then fire; without a lock a missile flies straight, unguided. Missiles come back one at a time, every 12 s (36 s in Expert), or all at once at golden hoops. Enemy jets and helicopters sometimes answer with flares, decoying about a third of missiles.
- An ENEMY LOCK warning (with a two-tone alarm) whenever an enemy fighter or helicopter has you in its gun sights (Hard / Expert).
- Weather vs heat seekers: infrared doesn't get through cloud and rain soaks it up. Nothing can lock onto a plane or target inside a cloud or behind one, rain cuts lock range by up to 75%, and a missile already in flight (yours or a SAM) loses its lock when its target disappears into cloud or a rain squall. So you can hide from SAMs in the weather, and so can the enemy from your missiles.
- Enemy territory: large areas (about 1/7 of the map) packed with bases and radar stations, around six times as many sites as elsewhere (plus SAM and AA sites in Hard / Expert). A message tells you when you enter and leave.
- Zeppelins take a missile plus any other hit: a missile alone only cripples one ("FINISH IT OFF WITH ANY WEAPON").
- The Wright Flyer's pilot drops dynamite: four sticks on the lower wing, with a small blast.
- Explosions sound big and placed in space: a crack up close, a blast that sweeps down, a sub-bass thump, a long rumble and falling debris, with an echo; far-off ones arrive late, duller and panned to where they are.
- The Wright Flyer starts 100 m up, over the nearest gentle ground.
- Mountains: a belt of conifers climbs the slopes and thins out, stunted, at a treeline around 145 m; above it the rock varies in big patches (grey, brown, dark grey, red-brown) with faint strata, under a ragged snow line where steep faces stay bare.
- Eight maps, picked on the menu (each with a thumbnail rendered in the game): **Continental** (the original: hills, lakes, farmland, forests, snowy mountains), **Desert** (dunes, flat-topped mesas, rare oases with palms, adobe towns, almost no rain), **High mountains** (long winding valleys with a river, towns, fields and roads along each floor, between steep ridges that vary from low wooded hills to snowy peaks of ~2.5 km, with a treeline and snow; low passes break through the ridges so you can fly from valley to valley, and some valleys open out wide with a much bigger river), **Jungle** (rainforest over low hills, sheer limestone towers, winding rivers, wooden villages, frequent storms) and **Islands** (open sea with an archipelago: beaches, palms, green hills, the odd volcano, white villages), **Urban agglomeration** (a sprawling city on a street grid over a river plain with shallow hills, broken up by open green tiles and belts so at least a quarter of the land around you is free of buildings: downtown towers up to ~120 m, industrial zones with refinery tanks and smoking chimneys, small parks; destroying any of it costs points, like any civilian building), **Canyon** (a red-rock plateau in tiers, stepping up in cliffs from ~200 m to ~700 m, cut by a maze of deep winding canyons with stepped cliff walls and a river, green fields and small towns on the canyon floors, and open basins with tall flat-topped buttes; drop into a canyon and its walls hide you from radar and SAMs) and **Island mountains** (Fiji-like: a few big volcanic islands in a wide sea, each with white beaches and a flat coastal plain of palms, cane fields and villages rising into steep, jagged, jungle-covered peaks up to ~1.1 km; turquoise lagoons, a pale broken reef offshore, then deep blue open sea with ships). In co-op you join that map's servers (up to 8 players each).
- Ships on large open water (the islands' sea, big lakes and oases): fast patrol boats with a deck gun (200), civilian cargo ships (sinking one costs 300 points) and destroyers with AA guns (700); in the jet era, missile frigates that also launch SAMs at jets (800). They shoot back like AA and SAM sites (not in Fun mode), steer clear of the shore, leave a foam wake and sink when destroyed.
- Civilians: town buildings, cars and cargo ships can all be hit, but destroying them costs points (building -50, car -100, cargo ship -300) and ends your kill spree. Missiles never lock onto them.
- Damage smoke: anything hit but not yet destroyed (fighters, helicopters, zeppelins, vehicles, ships, bases and sites) starts smoking, thicker and darker the worse it's hurt, with flickers of fire when badly damaged; aircraft trail it as they fly.
- Roads: most towns have a road out to the nearest base or airstrip within 3 km. Roads follow valleys and low ground, and never cross mountains, snow or water. Convoys of tanks (250) and trucks (120) drive along them, and civilian cars too (destroying one costs 100 points).
- Friendly villages under attack: now and then, near a town, a message warns that a friendly village is being attacked. One enemy plane, one helicopter (jet era) or two tanks coming up the town's road head for it, marked with red RAIDER boxes (magenta in Colours for Sam) and worth 3x points. Destroy them all to save the village (+500); leave them too long and the village falls.
- Farm fields: a patchwork of crops (wheat, green crops, yellow rapeseed, ploughed earth) with grass margins and crop rows, on open lowland and most of all on the gentlest ground. Now and then a big, dense, dark forest.
- Enemy aircraft from your plane's era (WWI biplanes, WWII fighters or jets; 5 at a time, rising to 8 as your rank climbs), low-flying helicopter gunships (jet era) and zeppelins, marked with dashed boxes. They patrol in Fun mode and chase and shoot in Easy, Hard and Expert (half as often in Easy). Enemy fighters patrol low as well as high (down to about 110 m over the ground ahead). Enemy aircraft veer off rather than fly into you (keeping a wider berth in Easy). Fighters sometimes come as a squadron of 3-4 in a V formation, which breaks up into individual fighters when the leader spots you, when one of them is hit, or after a while.
- Overspeed: past never-exceed speed the airframe is stressed (buffeting, control flutter, rattling); in Expert, holding it too long breaks the plane up. Crashed and shot-down planes come apart into tumbling pieces.
- Always online: the game goes online when it opens; if there's no internet you just fly on your own (it tries again every 30 s on the menu). Two modes, switched with C (or Mode on the menu, remembered): **Co-op** (the default) and **Combat**. Combat players are on separate servers and can also shoot each other down: other players get a red RIVAL label, a hit takes damage off their hull (each player's own game decides, less in Easy), and shooting someone down is worth 1,000 points. Guns, missiles and bombs all work on rivals: missiles lock onto them like any target (the target gets a MISSILE FROM ... warning, and their flares decoy it 6 times in 10), a missile hit takes 60% of their hull, and a bomb blast hurts anyone flying low through it. Paused or just-spawned players can't be hit. Everything else (enemies, targets, scoring) is the same in both. You're put on a public server with up to 8 players (the next one if it's full). You take off just in front of and below the nearest teammate (150 m ahead, 40 m down, same heading, and collisions are off for your first 5 seconds), see each other's planes, and other players have a green box around them (light blue in Colours for Sam) (the nearest 3 get an arrow at the screen edge when they're out of view). In co-op players can't shoot each other down, but flying into another player is a mid-air collision and both of you crash. Ground targets belong to the map, so everyone sees the same ones; a site destroyed by anyone goes for everyone, and a TEAM score adds everyone up. Enemy aircraft are still separate per player.
- Run ranks: you rank up every 60 rank points (10 per kill, plus 1 per second alive in Easy, Hard and Expert; survival earns nothing in Fun mode). Each rank-up pays a one-off bonus of 250 x the new rank and brings more enemy fighters; there are no permanent multipliers.
- Scoring multipliers that run out: kill sprees (up to x8, reset after 6 s without a kill), long shots (+0.5x) and sniper shots over 1.5 km (+1x), upside-down kills (+1x) and low passes (+0.5x), each lasting 10-15 s. Homing-missile kills score plain points with no bonuses. Active bonuses stack up as glowing coloured pills at the top of the screen, each with a countdown bar (newest at the bottom; the rest slide up as one runs out), with a flickering SPREE xN pill and a chime for each new bonus.
- Fair across aircraft, so scores come from skill:
  - Bombs come back one at a time, and bigger bombs take longer (about 6 s for a 500 lb bomb outside Expert, less for small ones, longer for big ones). A big bomb rack gives a big first salvo, not more bombs per minute.
  - Bomb kills build a kill spree only up to x3; gun kills go up to x8. Missile and nuclear kills score plain points.
  - Using every weapon pays: a kill with a second kind of weapon (gun, bomb, missile) within 30 s of another gives MIXED WEAPONS (+0.5x for 20 s), all three gives ALL WEAPONS (+1x).
  - Enemy fighters fly faster when you do (up to 80% of your top speed), so fast bombers can't just outrun them.
  - SAM reach grows with your height, so flying high doesn't keep you safe; flying very low (under 50 m, below their radar) or stealthy does.
- Revenge: an enemy (plane, AA gun or SAM site) that has hit you is worth double when you destroy it (REVENGE x2, missile kills too).
- Zeppelins' gondola guns only fire to the sides and downward, never forward, back or up: attack from above, head-on or from behind. From rank 2 a **super zeppelin** can turn up (at most one every 2.5 minutes): 1.7x the size, dark grey, five times the armour (a missile takes off only a quarter), the same side/down guns plus rocket pods. Its unguided rockets burst when they pass within 30 m of you (blast damage up to 45 within 60 m): turn hard or change height. Worth 4,000 points (800 in Fun mode, like any zeppelin, where nothing shoots).
- Menu music: each time the menu comes up, the opening few seconds of one of 10 public-domain British and American military marches (The British Grenadiers, The Girl I Left Behind Me, Yankee Doodle, Battle Hymn of the Republic, Anchors Aweigh, and Sousa's Stars and Stripes Forever, Liberty Bell, El Capitan, King Cotton and Hands Across the Sea), played like an old PC speaker (one square-wave voice), a random one each time. Melodies from Wikipedia's scores and the Mutopia Project's public-domain Sousa editions.
- Military targets: small bases, radar installations, AA gun and SAM sites, and rare airstrips (AA and SAM sites shoot back in Easy, Hard and Expert; SAMs only fire at missile-age aircraft, not the WWI and WWII planes or the F-82). Plus golden repair hoops.
- Each session starts by asking for your 3-letter initials (filled in with your last ones, so it's one tap). They're used on the leaderboard and shown to other co-op players.
- **Menu chat** (with online co-op on): a 💬 button at the top left of the menu shows how many players are on the menu and the latest message. Tap it (or press T) for quick chat: 8 preset messages such as "Who wants to fly?", "Join me on Desert 1" (your own map and server are filled in), "Ready!" and "Good game!", shown with initials. There's no typing, by design: the game is made for children, so nothing personal can be shared. It disappears once you're flying.
- Each map's thumbnail on the menu shows a live badge: **✈ 3 FLYING** (yellow) when players are flying in that map right now, or **2 ON MENU** when players on the menu have picked it. The counts are for the mode you're in (co-op or combat). Pick that map to join them.
- A top-10 leaderboard for each map and difficulty (Fun, Easy, Hard, Expert), shared online, with 3-letter initials. It opens on the map and difficulty you played; swipe, tap the arrows or press ← → for other difficulties, and ↑ ↓ or the map buttons for other maps. Scores from before maps existed count as Continental. A run ends when you crash.
- Four difficulties:
  - **Fun mode:** nothing shoots back.
  - **Easy:** like Hard (SAMs, AA guns, enemy fighters shooting, hull damage, flares) with Fun mode's reloads, but gentle: at most 3 enemy fighters and 1 helicopter, only one of which hunts you at a time (the rest patrol unless you hit them); enemies fire half as often, only within 400 m, in short bursts and with sloppy aim; and hits do an eighth of the damage. A missile hit takes 25% of your hull instead of killing you outright.
  - **Hard:** SAM sites, AA guns, hull damage and flares.
  - **Expert:** Hard plus real ammunition loads, which trickle back while you aren't firing and refill at golden hoops, and only 6 flares (one back every 30 s). You also need fuel: a full tank lasts about 3 minutes at full throttle (longer at lower power); golden hoops refill it, and with an empty tank the engine dies.
- Roll stability like the real aircraft when you let go of roll: the A-10 and Spitfire ease back towards wings-level, the F-22 holds whatever bank you set, the Camel and Wright Flyer slowly roll further over (they were unstable), and the UFO levels itself.
- The modern jets (F-22, F/A-18, Harrier, F-117, A-10) have a fighter-style head-up display in HUD green instead of round dials: a speed tape (knots, stall speed marked in yellow) and an altitude tape (metres above the ground) with rolling counters, a heading strip with compass points, and a pitch ladder around the nose that tilts with the view (dashed below the horizon). The two tapes are 40% of the screen tall and sit level with each other either side of the pitch ladder, like a real HUD. The older aircraft keep their dials.
- **Nuclear bomb** (B-52 and B-1B, one each, rearmed only at a golden hoop): it drifts down under a parachute so you can get clear. When it hits, the whole sky flashes white and everything within 700 m (about one map tile) is destroyed: targets, vehicles, ships, aircraft and every building (civilian losses cost points, capped at 10 buildings' worth). A fireball rises into a mushroom cloud about 2 km tall that hangs for two minutes, and a shock wave rings out at the speed of sound: when it reaches you, inside 1 km you're killed and out to 2 km you're damaged. Kills score plain points (no bonuses). Co-op players see the blast but aren't hurt; in Combat it can take out rivals too.
- Friendly villages are only raided by enemy planes or helicopters when you're flying something that can shoot them down; in an aircraft with no gun or missiles (F-117, SR-71, B-52, B-1B, Tiger Moth) raids come by road, with tanks you can bomb.
- Enemy planes, helicopters and zeppelins make a sound as they pass close by (piston drone, jet roar, or the thud of helicopter blades), panned left or right and Doppler-shifted: higher as they come at you, dropping as they pass.
- The Stuka's siren screams in a dive: it fades in as you tip the nose 20 degrees or more down, rises in pitch as you pick up speed, and fades out as you pull up.
- Keyboard controls on desktop and twin thumb-pad touch controls on phones and tablets.
- An optional red-green colour-blind palette ("Colours for Sam").

## Controls (keyboard)

| Key | Action |
|---|---|
| ↑ ↓ | Pitch |
| ← → | Roll |
| A D | Yaw |
| PgUp PgDn or X Z | Throttle |
| Q or Space (hold) | Fire |
| S, G or Enter | Drop a bomb |
| W | Switch the missile lock to the next target near the nose |
| E | Fire a heat-seeking missile (A-10, F-22): it homes if LOCKED, otherwise flies straight |
| P | Pause / resume |
| Tab (hold) | Look behind |
| R | Flares (Easy, Hard, Expert; missile-age aircraft only, as there were no SAMs or flares in the world wars): fire them once a missile is under 900 m, or it re-locks |
| F | Flaps (A-10, Spitfire, F-22) |
| B | Speed brakes (A-10, F-22) |
| 1 2 3 4 5 6 then F E H X | On the menu: pick an aircraft, then a difficulty |
| L | On the menu: leaderboard |
| C | On the menu: online co-op on / off |
| M | Sound on / off |
| 0 | Colours for Sam on / off |

## Hosting on GitHub Pages

In the repository, go to **Settings → Pages**, set **Source** to **Deploy from a branch**, then choose **main** and **/ (root)**.
After a minute or two the game is live at `https://<your-user>.github.io/<this-repo>/`.

To run it locally, open `index.html` in a browser while online (three.js loads from a CDN).

## App Store version

The repository also contains an iPhone and iPad app built with Capacitor (`ios/`, `capacitor.config.json`, `codemagic.yaml`). It plays offline, with its 3D library bundled in, and has ads from Google AdMob: a rewarded "continue" offer and a full-screen ad after every third finished run. The website stays ad-free. See [APPSTORE.md](APPSTORE.md) for the full steps to publish it, and run `npm run build` to rebuild the app's web files.

## Photo credits

Menu photos come from Wikimedia Commons and are all free to use (public domain or CC0):
F-22 (Master Sgt. Andy Dunaway, USAF), F-117 (Staff Sgt. Aaron Allmon II, USAF), F/A-18 (US Air Force), A-10 (Master Sgt. William Greer, USAF),
SR-71 (USAF / Judson Brohmer), MiG-21 (U.S. Embassy photo by Army Maj. Dana Hampton), F-82 (United States Air Force),
Spitfire (Anefo / Nationaal Archief, CC0), Sopwith Camel (Max Smith, public domain), Wright Flyer (John T. Daniels, 1903),
AV-8B Harrier II (Lance Cpl. Laura Raga, USMC), B-52H (US Air Force, public domain), B-1B (Balon Greyjoy, CC0), AU-23A Peacemaker (San Diego Air and Space Museum Archive), B-17 (Airman 1st Class Cody Mott, USAF),
Ju 87 Stuka (Pseudopanax, public domain), Tiger Moth (Garitzko, public domain), F-4 Phantom II (MSgt Michael Ammons, USAF),
Me 262 (U.S. Air Force), P-51 Mustang (Tech. Sgt. Ben Bloker, USAF), Fokker Dr.I (Bernard Spragg, CC0). The A6M Zero card is a render of the game's own model.

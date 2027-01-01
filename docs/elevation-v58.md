# Elevation review index · v58

[Current work](STATUS.md) · [Original baseline](https://github.com/arthuralee/hkdrive/blob/8edbd0a47424444299fcb761aadb4eeb9fd81752/profile-baseline.json) · [Reproduce the scan](DEVELOPMENT.md#elevation-checks)

This is a fixed index of the v58 scan. It preserves the original camera links even if later fixes remove a point from the active baseline. Record review progress and outstanding cases in the current work summary, using the numbered observations below.

## How to read the results

- The 66 observations include 28 crests and 38 dips. Grouping by road ID, X, Z and radius gives 46 sample points. Of these, 26 appear once, 14 have opposite approaches and six have identical pairs. All 46 match the v58 baseline.
- A single physical feature can produce several flagged measurements. The 41 deck or join points and five surface points need visual inspection. Tunnels have a separate suite.
- The signed change is the smaller absolute height difference to either side, positive for crests and negative for dips. Radius is the distance sampled on each side. Coordinates use the game’s local metre grid.
- The numbered links open the **current live game** from the saved approach. For a reproducible comparison, append the query string to the URL of a locally served build at the desired revision. Approach roads can differ from measured roads. Some approaches cover multiple observations.

| Replay | Road | Observations | Surface | Change (m) | Radius (m) | Road ID | Map X, Z (m) |
|---|---|---|---|---:|---:|---:|---|
| [1](https://hkdrive.arthurlee.me/?inspect=42258213,-1540.53,3692.70,2.9811) · [2](https://hkdrive.arthurlee.me/?inspect=699907679,-1539.81,3732.20,0.1237) | Robinson Road | Both directions | Deck or join | -2.951 | 20 | 42258213 | -1537.34, 3712.37 |
| [3](https://hkdrive.arthurlee.me/?inspect=89063267,-1540.93,3691.19,2.9565) · [4](https://hkdrive.arthurlee.me/?inspect=699907679,-1539.57,3730.65,0.1159) | Robinson Road | Both directions | Deck or join | -2.791 | 20 | 42258213 | -1537.26, 3710.8 |
| [5](https://hkdrive.arthurlee.me/?inspect=42258213,-1539.37,3697.26,3.0556) · [6](https://hkdrive.arthurlee.me/?inspect=699907679,-1540.53,3736.85,0.1439) | Robinson Road | Both directions | Deck or join | -2.525 | 20 | 42258213 | -1537.66, 3717.06 |
| [7](https://hkdrive.arthurlee.me/?inspect=42258213,-1538.66,3700.32,3.1065) | Robinson Road | Single | Deck or join | -2.490 | 20 | 699907679 | -1537.96, 3720.19 |
| [8](https://hkdrive.arthurlee.me/?inspect=983103091,4082.68,-7750.03,1.1129) · [9](https://hkdrive.arthurlee.me/?inspect=983103091,4118.47,-7767.89,-2.0386) | Ngau Pei Sha Street | Both directions | Surface | +2.319 | 20 | 983103091 | 4100.62, -7758.88 |
| [10](https://hkdrive.arthurlee.me/?inspect=1051241640,-9550.08,-6517.94,-2.1157) | Castle Peak Road – Ting Kau | Single | Deck or join | +1.767 | 20 | 1051241639 | -9567.14, -6507.6 |
| [11](https://hkdrive.arthurlee.me/?inspect=246652722,4959.05,2792.94,-1.8254) | Kornhill Road | Single | Surface | +1.755 | 20 | 85392465 | 4939.69, 2797.97 |
| [12](https://hkdrive.arthurlee.me/?inspect=161789327,8560.73,-4573.18,2.2177) | New Hiram's Highway | Single | Deck or join | -1.679 | 20 | 157332699 | 8576.68, -4561.13 |
| [13](https://hkdrive.arthurlee.me/?inspect=277632435,2098.78,3472.17,-1.4089) · [14](https://hkdrive.arthurlee.me/?inspect=243648052,2059.31,3465.71,1.7335) | Tung Lo Wan Road | Both directions | Surface | +1.601 | 20 | 243648052 | 2079.04, 3468.95 |
| [15](https://hkdrive.arthurlee.me/?inspect=172205777,-9400.27,-6674.69,1.1073) · [16](https://hkdrive.arthurlee.me/?inspect=172205777,-9364.31,-6692.18,-2.0129) | Ting Yat Road | Both directions | Surface | +1.586 | 20 | 172205777 | -9382.38, -6683.63 |
| [17](https://hkdrive.arthurlee.me/?inspect=783261555,-9589.49,-6510.43,1.0950) | Castle Peak Road – Ting Kau | Single | Deck or join | +1.566 | 20 | 783261555 | -9571.71, -6519.59 |
| [18](https://hkdrive.arthurlee.me/?inspect=783261555,-9587.83,-6511.26,1.0937) | Castle Peak Road – Ting Kau | Single | Deck or join | +1.525 | 20 | 1051241637 | -9570.06, -6520.44 |
| [19](https://hkdrive.arthurlee.me/?inspect=146471444,144.92,-14721.17,0.8837) | Tolo Highway | Single | Deck or join | +1.121 | 10 | 146471444 | 152.65, -14727.52 |
| [20](https://hkdrive.arthurlee.me/?inspect=31854039,-2326.13,3160.61,2.2224) · [21](https://hkdrive.arthurlee.me/?inspect=31854062,-2310.25,3172.76,-0.9164) | Conduit Road | Both directions | Deck or join | -1.028 | 10 | 31854062 | -2318.18, 3166.67 |
| [22](https://hkdrive.arthurlee.me/?inspect=31854039,-2326.13,3160.61,2.2224) · [23](https://hkdrive.arthurlee.me/?inspect=31854062,-2310.25,3172.76,-0.9164) | Conduit Road | Both directions | Deck or join | -1.028 | 10 | 31854060 | -2318.18, 3166.67 |
| [24](https://hkdrive.arthurlee.me/?inspect=-1000006,3317.22,-1503.00,-2.8727) · [25](https://hkdrive.arthurlee.me/?inspect=-1000006,3317.22,-1503.00,-2.8727) | Kai Tak Interchange | Repeat | Deck or join | +0.946 | 10 | -1000005 | 3314.58, -1493.41 |
| [26](https://hkdrive.arthurlee.me/?inspect=561312086,6245.72,1103.98,-2.7239) | Lam Tin Interchange | Single | Deck or join | +0.930 | 10 | 561312086 | 6241.66, 1113.12 |
| [27](https://hkdrive.arthurlee.me/?inspect=-1000005,3316.19,-1500.53,-2.9187) | Kai Tak Interchange | Single | Deck or join | +0.922 | 10 | -1000005 | 3313.98, -1490.78 |
| [28](https://hkdrive.arthurlee.me/?inspect=146471444,158.19,-14732.06,0.8929) | Tolo Highway | Single | Deck or join | -0.916 | 10 | 146471444 | 165.98, -14738.33 |
| [29](https://hkdrive.arthurlee.me/?inspect=835316642,-652.62,-3506.71,-1.9834) | Lung Cheung Road | Single | Deck or join | -0.811 | 10 | 835316642 | -661.78, -3502.7 |
| [30](https://hkdrive.arthurlee.me/?inspect=699907679,-1539.07,3727.38,-2.9887) · [31](https://hkdrive.arthurlee.me/?inspect=699907679,-1539.07,3727.38,-2.9887) | Robinson Road | Repeat | Deck or join | +0.803 | 5 | 699907679 | -1539.83, 3732.32 |
| [32](https://hkdrive.arthurlee.me/?inspect=1083794273,-19553.52,-8143.77,-0.5896) · [33](https://hkdrive.arthurlee.me/?inspect=1083794273,-19553.52,-8143.77,-0.5896) | Tuen Mun Road | Repeat | Deck or join | -0.777 | 5 | 1083794273 | -19556.3, -8147.93 |
| [34](https://hkdrive.arthurlee.me/?inspect=-1000057,2117.67,-1232.87,-2.9049) | San Shan Road | Single | Deck or join | -0.760 | 10 | -1000058 | 2115.33, -1223.15 |
| [35](https://hkdrive.arthurlee.me/?inspect=699907679,-1540.06,3733.83,-2.9887) · [36](https://hkdrive.arthurlee.me/?inspect=699907679,-1540.06,3733.83,-2.9887) | Robinson Road | Repeat | Deck or join | -0.704 | 5 | 699907679 | -1540.82, 3738.78 |
| [37](https://hkdrive.arthurlee.me/?inspect=84809519,-1376.70,3909.89,1.9631) · [38](https://hkdrive.arthurlee.me/?inspect=156335550,-1367.29,3913.22,-1.2829) | Magazine Gap Road | Both directions | Deck or join | -0.653 | 5 | 84809519 | -1372.08, 3911.8 |
| [39](https://hkdrive.arthurlee.me/?inspect=84809519,-1376.70,3909.89,1.9631) · [40](https://hkdrive.arthurlee.me/?inspect=156335550,-1367.29,3913.22,-1.2829) | Magazine Gap Road | Both directions | Deck or join | -0.653 | 5 | 156335550 | -1372.08, 3911.8 |
| [41](https://hkdrive.arthurlee.me/?inspect=1051241637,-9565.78,-6523.13,1.0096) | Castle Peak Road – Ting Kau | Single | Deck or join | +0.641 | 5 | 1051241637 | -9561.55, -6525.79 |
| [42](https://hkdrive.arthurlee.me/?inspect=158584359,-11559.26,-6357.06,-1.9873) | Tuen Mun Road | Single | Deck or join | -0.610 | 5 | 158584349 | -11563.83, -6355.04 |
| [43](https://hkdrive.arthurlee.me/?inspect=158584359,-11559.26,-6357.06,-1.9873) | Tuen Mun Road | Single | Deck or join | -0.610 | 5 | 158584359 | -11563.83, -6355.04 |
| [44](https://hkdrive.arthurlee.me/?inspect=849473492,574.79,-7377.71,-1.6956) | Tsing Sha Highway | Single | Deck or join | -0.593 | 5 | 149908331 | 569.83, -7377.09 |
| [45](https://hkdrive.arthurlee.me/?inspect=849473492,574.79,-7377.71,-1.6956) | Tsing Sha Highway | Single | Deck or join | -0.593 | 5 | 849473492 | 569.83, -7377.09 |
| [46](https://hkdrive.arthurlee.me/?inspect=257057252,-19532.67,-8173.52,2.6106) | Tuen Mun Road | Single | Deck or join | -0.569 | 5 | 506487676 | -19530.14, -8169.21 |
| [47](https://hkdrive.arthurlee.me/?inspect=257057252,-19532.67,-8173.52,2.6106) | Tuen Mun Road | Single | Deck or join | -0.569 | 5 | 1083794246 | -19530.14, -8169.21 |
| [48](https://hkdrive.arthurlee.me/?inspect=149908331,568.97,-7377.01,-1.6615) · [49](https://hkdrive.arthurlee.me/?inspect=149908331,568.97,-7377.01,-1.6615) | Tsing Sha Highway | Repeat | Deck or join | +0.558 | 5 | 149908331 | 563.99, -7376.56 |
| [50](https://hkdrive.arthurlee.me/?inspect=1184210818,-9944.66,-6822.95,2.1579) | Tsing Long Highway | Single | Deck or join | +0.509 | 5 | 157931271 | -9940.49, -6820.18 |
| [51](https://hkdrive.arthurlee.me/?inspect=1205891505,-1179.50,3580.24,1.6360) | Unnamed road | Single | Deck or join | -0.506 | 5 | 42257924 | -1174.63, 3580.55 |
| [52](https://hkdrive.arthurlee.me/?inspect=134820392,4450.61,-12179.97,-1.6970) | No. 2 Bridge | Single | Deck or join | -0.489 | 5 | 33412445 | 4445.65, -12179.34 |
| [53](https://hkdrive.arthurlee.me/?inspect=134820392,4450.61,-12179.97,-1.6970) | No. 2 Bridge | Single | Deck or join | -0.489 | 5 | 134820392 | 4445.65, -12179.34 |
| [54](https://hkdrive.arthurlee.me/?inspect=568662661,2015.83,3419.97,2.4866) | Tai Hang Road Flyover | Single | Deck or join | +0.472 | 5 | 149397328 | 2018.88, 3423.94 |
| [55](https://hkdrive.arthurlee.me/?inspect=198706312,-11752.16,-6132.53,0.8925) · [56](https://hkdrive.arthurlee.me/?inspect=1163316736,-11744.51,-6138.95,-2.2890) | Unnamed road | Both directions | Deck or join | -0.471 | 5 | 198706312 | -11748.27, -6135.66 |
| [57](https://hkdrive.arthurlee.me/?inspect=198706312,-11752.16,-6132.53,0.8925) · [58](https://hkdrive.arthurlee.me/?inspect=1163316736,-11744.51,-6138.95,-2.2890) | Unnamed road | Both directions | Deck or join | -0.471 | 5 | 1163316736 | -11748.27, -6135.66 |
| [59](https://hkdrive.arthurlee.me/?inspect=33872550,6735.64,541.27,-1.7752) · [60](https://hkdrive.arthurlee.me/?inspect=33872550,6725.85,543.31,1.3663) | Sceneway Road | Both directions | Surface | +0.470 | 5 | 33872550 | 6730.75, 542.29 |
| [61](https://hkdrive.arthurlee.me/?inspect=1006644395,3028.25,7975.41,2.4956) | Repulse Bay Road | Single | Deck or join | +0.462 | 5 | 1006644395 | 3031.26, 7979.4 |
| [62](https://hkdrive.arthurlee.me/?inspect=1006644395,3028.25,7975.41,2.4956) | Repulse Bay Road | Single | Deck or join | +0.462 | 5 | 1194369210 | 3031.26, 7979.4 |
| [63](https://hkdrive.arthurlee.me/?inspect=155738198,-1786.56,3606.49,1.5925) · [64](https://hkdrive.arthurlee.me/?inspect=155738198,-1786.56,3606.49,1.5925) | Unnamed road | Repeat | Deck or join | +0.459 | 5 | 155738198 | -1781.58, 3606.6 |
| [65](https://hkdrive.arthurlee.me/?inspect=33872550,6730.15,542.41,-1.7753) · [66](https://hkdrive.arthurlee.me/?inspect=33872559,6720.36,544.48,1.3589) | Sceneway Road | Both directions | Deck or join | -0.454 | 5 | 33872559 | 6725.25, 543.43 |

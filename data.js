// FLAW Database — 2026 NBA Draft
// Full player data: tiers, positions, schools, FLAW scores, consensus, writeups

const TIERS = [
  { id: 1, name: "1A / All-NBA + Talent Tier", color: "purple" },
  { id: 2, name: "All-Star w/ Potential Tier", color: "blue" },
  { id: 3, name: "Quality Starter w/ Potential Tier", color: "teal" },
  { id: 4, name: "6th Man w/ Potential Tier", color: "green" },
  { id: 5, name: "Low-End Starter Potential Tier", color: "amber" },
  { id: 6, name: "Rotation / Bet Tier", color: "coral" },
  { id: 7, name: "Rotation / Project Tier", color: "gray" },
];

const PLAYERS = [
{rank:1, tier:1, name:"Cameron Boozer", pos:"F", school:"Duke", country:"USA", age:18.9, height:"6-9", wsIn:85.5,
  bpm:17.1, ppg:22.5, ftr:53.6, spg:1.4, bpg:0.6, efg:60.7, ast:25.6, ctov:9.5, oreb:12.5, dreb:22.1, rapm:15.5, tpr:0.26,
  consensus:3, move:null,
  writeup:`From a measurables standpoint, Boozer tested better or as well than the top four prospects in the class despite being considered less of an athlete — and it shows in how he moves on the floor. Not considered the most explosive, but elite movement efficiency that makes little things look effortless. He's a full year younger than Caleb Wilson and youngest in the class, which is why the ceiling argument makes no sense when it comes to Cam. There has never been a day where AJ Dybantsa or Darryn Peterson out-produced the former four-time Florida state champion, 2-time Gatorade National Player of the Year, and John Wooden Award winner at Duke.

Boozer shattered FLAW, especially the Age-Adjusted score — which was expected. He posted the 2nd highest college BPM of any player in modern history, ahead of Anthony Davis, and his BPM compared to other freshmen in this class isn't close. He ranks #1 in LEBRON among all prospects compiled. His advanced metrics aren't just good — Boozer had an all-time year this past season at Duke. Cam was one of only three high-major players ever to post 30%+ usage and 60%+ efficiency from two.

Cameron has elite feel and decision-making. He's a high-level passer and an offensive engine — while averaging 20 points a game. Cam shot 40% from three and threw down 41+ dunks on the year. His ability to process at a high level is exceptional for his age, on top of being an elite rebounder and having defensive versatility.

The performance against Michigan was my favorite of the year, with Cam finishing with 18-10-7 against three potential lottery picks all standing 6'9 or taller. Made me extremely confident in his translation to NBA size + athleticism.

Outcome: Cameron Boozer will win an NBA championship as a 1A, will average 20 and 9, and will take his team to the playoffs in year one — and become an All-World 1A player.`},

{rank:2, tier:1, name:"Darryn Peterson", pos:"G", school:"Kansas", country:"USA", age:19.4, height:"6-5", wsIn:81.8,
  bpm:12.4, ppg:20.2, ftr:37.1, spg:1.4, bpg:0.6, efg:52.7, ast:12.5, ctov:7.2, oreb:2.9, dreb:11.8, rapm:5.1, tpr:0.46,
  consensus:2, move:null,
  writeup:`Darryn is a special prospect — the frame, the elite two-way projection. It's hard not to think of the two elite alpha-mentality two-way players currently dominating the NBA, Ant and Shai. Darryn came in lower on FLAW than expected — a perfect example of taking the data and matching it with film and context. The lower AST% hurts the number, but the belief is he will grow as a passer.

Maybe the greatest off-ball scoring prospect ever. 99th percentile in spot-up scoring, 82% eFG in those situations. Pull-up game is elite. He posted the lowest turnover percentage of any drafted freshman with 30%+ usage since 2008 — 2.8% STL rate, 2.0% BLK rate, and a 4.4 D-BPM on the season at Kansas. Elite defending.

Between the performance against Dybantsa in shortened minutes this year and throughout the years, there's never been a time that they were both on the court at the same time and Darryn wasn't the better player.`},

{rank:3, tier:1, name:"AJ Dybantsa", pos:"F", school:"BYU", country:"USA", age:19.4, height:"6-9", wsIn:84.3,
  bpm:10.1, ppg:25.5, ftr:49.0, spg:1.1, bpg:0.3, efg:55.0, ast:22.1, ctov:10.1, oreb:4.7, dreb:16.9, rapm:11.1, tpr:0.24,
  consensus:1, move:null,
  writeup:`The tools and athleticism are exciting and undeniable. AJ is a special shot maker with special creation ability for his size. The playmaking flashes throughout the year were encouraging and made me feel better about AJ as a prospect. The jumper is a slight concern.

There are issues with Dybantsa on the defensive end because of the special tools he has. He doesn't get steals; he's not blocking shots. He's bottom 10 in stop percentage, and with him projecting to be a 1A ball dominator in the NBA, significant defensive improvement shouldn't be expected.

My comp for AJ is a bigger Jaylen Brown offensively with a better handle. Which is fine and still a 25+ ppg scorer. But to me I don't think he impacts winning in the way Cam does and potentially Darryn can.`},

{rank:4, tier:2, name:"Caleb Wilson", pos:"F", school:"North Carolina", country:"USA", age:19.9, height:"6-10", wsIn:84.3,
  bpm:12.7, ppg:19.8, ftr:61.6, spg:1.5, bpg:1.4, efg:59.0, ast:18.1, ctov:8.9, oreb:10.5, dreb:22.2, rapm:7.8, tpr:0.09,
  consensus:4, move:null,
  writeup:`Caleb coming in 2nd and 4th in FLAW was great to see and confirms the quality of him as a prospect. The stocks, finishing ability, FT generation, and impact on his team outweigh the shooting concerns, and make me confident with how he'll translate despite it.

Elite in transition and as a rim runner. He has the instincts and tools you want from an off-ball 4 — plays through contact, good feet, finishes at multiple angles, creative passing flashes. Self-creation will improve, and if the shot never fully arrives, the belief is he'll be fine offensively regardless.

Great defensive playmaker with a special motor — 5.62 stop percentage is elite. The defensive tape wasn't always as clean as expected though. Struggled at times defending the ball. He's potentially an elite two-way player, but the idea he was this elite defender and worldly better than Boozer just isn't true.

The combination of finishing ability, creation flashes, motor, and defensive playmaking is exciting. Unless something unimaginable happens, Chicago is getting a good one.`},

{rank:5, tier:2, name:"Darius Acuff Jr.", pos:"G", school:"Arkansas", country:"USA", age:19.6, height:"6-3", wsIn:79.0,
  bpm:8.9, ppg:23.5, ftr:37.0, spg:0.8, bpg:0.3, efg:56.1, ast:32.2, ctov:6.5, oreb:1.6, dreb:8.3, rapm:8.3, tpr:0.35,
  consensus:9, move:"up4",
  writeup:`Special offensive talent. 99th percentile box creation. 96th percentile CTOV. Elite feel, decision-making, and pace. Elite shooting ability and elite playmaking — +3.0 A/TO ratio. The overall offensive package is special and is why Darius is by far my number 1 guard.

The defending is bad — he struggles at times to sit in the stance and move with guards. Hopefully he can become a steals-oriented defender over time. The question of whether you can win a championship with a player like this at his current defensive level and size is real. When talking about talent, this is easily a top 5 player in the class that can have Trae Young-level production.

In my opinion as a GM, you draft the special talent and build length around it to help him.`},

{rank:6, tier:2, name:"Aday Mara", pos:"C", school:"Michigan", country:"USA", age:21.2, height:"7-3", wsIn:90.0,
  bpm:12.7, ppg:12.1, ftr:46.5, spg:0.4, bpg:2.6, efg:67.3, ast:19.0, ctov:14.4, oreb:10.4, dreb:20.4, rapm:8.2, tpr:0.03,
  consensus:11, move:"up5",
  writeup:`The measurables are extraordinary. Higher standing reach than Wembanyama. A 7'6 wingspan. Elite mover for his size — tested amazingly at the combine. When you look at the impact Edey, Chet, and Clingan have had and think about what teams competing in the West are trying to do relative to Wembanyama, Mara becomes one of my favorites in the class.

Mara had a 19% AST rate, one of the highest rim assist percentages of any big in NCAA history. Hub playmaking ability from the center position. He rarely fouls, finishes efficiently at the rim, and has a passing feel that is rare for his size. He is the only player ever to post an AST% of 15+, a BLK% of 15+, and 30+ dunks in the same season. Even if the shot never develops — this is an elite rim-protecting big with hub playmaking ability.

Outcome: Mara will be a $100+ million second contract, All-Star, All-Defensive Team player in the NBA. The thought of him potentially landing in Oklahoma City is scary, but with Dusty May joining the Mavs, I don't see him dropping past 9.`},

{rank:7, tier:2, name:"Mikel Brown Jr.", pos:"G", school:"Louisville", country:"USA", age:20.2, height:"6-5", wsIn:79.5,
  bpm:5.4, ppg:18.2, ftr:44.7, spg:1.2, bpg:0.1, efg:51.1, ast:30.3, ctov:11.8, oreb:0.2, dreb:12.1, rapm:4.5, tpr:0.59,
  consensus:5, move:"down2",
  writeup:`The most interesting offensive profile in the draft. Shot 14.6 3PA per 100 at 34.4%. 61% three-point rate — with a 52 FT rate and 30.3 AST rate while taking 50% of his threes off the dribble. The only other player since 2008 to shoot 12+ three-pointers per 100 with a 50+ FT rate and 1.7+ A/TO was a freshman, Damian Lillard.

Highly creative and crafty on-ball guard. 6'7.5 wingspan and a 39.5-inch vertical.

Was the best player on the FIBA team alongside AJ Dybantsa. Safely a top 7 player despite turnover and shot selection concerns. Extremely high ceiling.`},

{rank:8, tier:3, name:"Keaton Wagler", pos:"G", school:"Illinois", country:"USA", age:19.4, height:"6-6", wsIn:78.3,
  bpm:11.0, ppg:17.9, ftr:47.6, spg:0.9, bpg:0.4, efg:54.1, ast:23.2, ctov:7.5, oreb:6.7, dreb:10.0, rapm:12.4, tpr:0.48,
  consensus:8, move:null,
  writeup:`Keaton is the toughest in the class to evaluate. I've seen the tape and watched throughout the year, but him coming in 5th Age-Adjusted FLAW helped me feel comfortable placing him at 8 on the board. It's hard to catch a true FLAW outside the athleticism.

Talented, tough shot maker with real creation ability and a fun offensive profile. 2nd highest O-RTG among all eligible. 95th percentile in PnR creation. 48.9 FT rate including 51.7 in conference play. A top-10 LEBRON value among all 98 prospects compiled at 8.67.

However — zero dunks all year is alarming. He will be the first drafted player listed 6'5 or taller since 2010 with zero career dunks, and only the eighth 6'5+ player with five or fewer career dunks to be drafted, alongside names like Herro and Ty Jerome. Absolutely no burst or explosiveness, which is terrifying for projecting how he consistently creates his own shot at the next level. There is a world where Keaton will need to shoot at an almost unprecedented level to mask those inefficiencies.

Despite all this, I believe Keaton Wagler has 1-option upside if the shot is everything it projects to be. May need a better player or a good point guard next to him to relieve pressure, but the offensive profile — and metrics like him being #3 PRISM score at 81.7 behind only Boozer and Dybantsa — make me confident in the projection.`},

{rank:9, tier:3, name:"Yaxel Lendeborg", pos:"F", school:"Michigan", country:"USA", age:23.7, height:"6-9", wsIn:87.3,
  bpm:15.1, ppg:15.1, ftr:42.5, spg:1.1, bpg:1.2, efg:60.2, ast:18.0, ctov:6.0, oreb:8.0, dreb:16.0, rapm:14.9, tpr:0.46,
  consensus:6, move:"down3",
  writeup:`No surprise that Yaxel came in 3rd in Raw FLAW. Lendeborg is the full package — the plus wingspan, elite BPM, elite RAPM, stocks, rebounding, shooting ability. Age is the only flaw for Yaxel when thinking about his projection, but doesn't matter much to me.

Comparing players to OG Anunoby has become a popular thing lately, and I do believe we are underrating how good of a player OG is, but I do believe Yaxel can have that type of impact in the NBA.`},

{rank:10, tier:3, name:"Morez Johnson Jr.", pos:"C", school:"Michigan", country:"USA", age:20.4, height:"6-9", wsIn:87.5,
  bpm:10.1, ppg:13.1, ftr:49.8, spg:0.7, bpg:1.1, efg:64.2, ast:8.4, ctov:10.5, oreb:12.8, dreb:18.9, rapm:9.9, tpr:0.11,
  consensus:15, move:"up5",
  writeup:`Elite wingspan. The tools, the FLAW numbers, and motor confirm the two-way impact. The BPM and RAPM are great and may be slightly inflated by team situation, but the impact is real.

Shooting upside is real. Plays harder than anybody in the class. Good rebounder. Has playmaking ability at the big position. Elite defensive versatility, can switch out and guard ball handlers. Great rebounder on both ends. An undersized 5, but the wingspan provides the comfort to project minutes there.`},

{rank:11, tier:3, name:"Hannes Steinbach", pos:"C", school:"Washington", country:"USA", age:20.1, height:"6-11", wsIn:86.3,
  bpm:9.0, ppg:18.5, ftr:43.6, spg:1.1, bpg:1.2, efg:60.2, ast:9.1, ctov:10.5, oreb:14.3, dreb:25.0, rapm:8.6, tpr:0.15,
  consensus:10, move:"down1",
  writeup:`Absolutely love Steinbach. Elite rebounder, and the offensive path is clear. Elite transition finisher and rim runner early, then the jumper improves in volume and consistency over the first few years, half-court self-creation starts to emerge by year four. That is the full ceiling I see for Hannes.

Good rim protector and moves his feet well enough defensively to project as a capable NBA 4 man, which is my ultimate hope for Steinbach.`},

{rank:12, tier:3, name:"Dailyn Swain", pos:"F", school:"Texas", country:"USA", age:20.9, height:"6-8", wsIn:82.0,
  bpm:9.5, ppg:17.3, ftr:51.6, spg:1.6, bpg:0.3, efg:57.8, ast:21.3, ctov:12.7, oreb:6.2, dreb:20.7, rapm:6.9, tpr:0.24,
  consensus:16, move:"up4",
  writeup:`Dailyn ranks 1st in the nation in isolation points per possession, while finishing 72.7% from 2P and 57.1% from 3P during those possessions. Only 21% of his baskets are assisted — the self-creation is elite.

Good rebounder as well, as long as the jumper keeps developing this is an impact winning playoff player.`},

{rank:13, tier:3, name:"Brayden Burries", pos:"G", school:"Arizona", country:"USA", age:20.8, height:"6-4", wsIn:78.0,
  bpm:10.4, ppg:16.1, ftr:39.5, spg:1.5, bpg:0.2, efg:57.2, ast:14.2, ctov:7.8, oreb:2.1, dreb:14.5, rapm:10.1, tpr:0.42,
  consensus:14, move:"up1",
  writeup:`Betting on more creation development with Brayden — the flashes are there. Not comfortable projecting him as a top 10 player in the long run. Regardless, Brayden is a winning player who does the right things.

If the outcome is Derrick White at 12-14, I'm ecstatic. But if he's closer to 8 or 9, I'm not too happy with those picks.`},

{rank:14, tier:3, name:"Kingston Flemings", pos:"G", school:"Houston", country:"USA", age:19.5, height:"6-4", wsIn:75.5,
  bpm:11.4, ppg:16.1, ftr:27.7, spg:1.5, bpg:0.3, efg:52.0, ast:32.6, ctov:7.5, oreb:1.8, dreb:12.9, rapm:10.4, tpr:0.23,
  consensus:7, move:"down7",
  writeup:`Was as high as 5th on the board at one point during the year, but there are many concerns that have pulled that back. The wingspan is a major issue for being a smaller combo guard that may have to guard and score over bigger players.

Elite burst. Doesn't turn it over much. Good feel and IQ. But not getting to the rim at a high level and not attempting many threes are real concerns — only 4 unassisted rim makes per 100. The low three-point rate is significant. If he were a Cason Wallace-level elite defender, the offensive flaws would be easier to live with. Kingston is a good defender, but not elite enough to fully offset the profile.

Still projects as an impactful player, but the profile raises questions about the ceiling.`},

{rank:15, tier:4, name:"Ebuka Okorie", pos:"G", school:"Stanford", country:"USA", age:19.2, height:"6-2", wsIn:79.8,
  bpm:9.6, ppg:23.2, ftr:44.9, spg:1.6, bpg:0.3, efg:52.8, ast:23.9, ctov:6.9, oreb:2.4, dreb:10.3, rapm:8.6, tpr:0.35,
  consensus:12, move:"down3",
  writeup:`Seeing Okorie's FLAW numbers matched with the film was exciting — 8th in Age-Adjusted.

Needs to improve ability to make live dribble reads. Elite burst, gets to the rim and FT line at an elite rate, and doesn't turn it over much.

At 19.2 he's one of the youngest players in the class. Ebuka has a good ceiling and may be the most fun player in the class.`},

{rank:16, tier:4, name:"Bennett Stirtz", pos:"G", school:"Iowa", country:"USA", age:22.7, height:"6-4", wsIn:78.0,
  bpm:9.1, ppg:19.8, ftr:31.4, spg:1.4, bpg:0.2, efg:56.5, ast:24.9, ctov:7.4, oreb:1.0, dreb:8.7, rapm:10.6, tpr:0.49,
  consensus:19, move:"up3",
  writeup:`Stirtz is a winning player who impacts winning with creation and shooting ability.

Shot 77% at the rim as a freshman on a majority self-created diet. Know he's a better shooter than the numbers show. High level offensive feel and IQ.

Think he'll be a better defender with more athleticism around him and a lighter offensive diet.

Good 6th man ceiling with a pathway to starting point guard if he lands in the right spot.`},

{rank:17, tier:4, name:"LaBaron Philon", pos:"G", school:"Alabama", country:"USA", age:20.6, height:"6-4", wsIn:78.3,
  bpm:10.3, ppg:22.0, ftr:40.8, spg:1.2, bpg:0.2, efg:58.5, ast:31.9, ctov:8.8, oreb:1.9, dreb:9.2, rapm:9.1, tpr:0.42,
  consensus:18, move:"up1",
  writeup:`I like the offensive profile — the shooting, creation, and feel. The defensive tape from this past year was disappointing. Weighed in at 176 at the combine, not a fan of the frame at all.

I see Philon as a good 6th man and scoring option off the bench who can lead your team for 20 games when a starter misses time.`},

{rank:18, tier:4, name:"Jayden Quaintance", pos:"C", school:"Kentucky", country:"USA", age:19.0, height:"6-11", wsIn:89.3,
  bpm:0.6, ppg:5.0, ftr:92.9, spg:0.5, bpg:0.8, efg:57.1, ast:5.1, ctov:23.0, oreb:13.6, dreb:19.5, rapm:3.7, tpr:0.00,
  consensus:21, move:"up3",
  writeup:`Been a weird last year for Jayden, but love him as a prospect, and you can make a legitimate argument he has top-10 upside when healthy.

Freak athlete with elite defensive versatility. Just needs to land in the right spot. May end up falling on draft day, but that could be the best thing for his development.`},

{rank:19, tier:4, name:"Henri Veesaar", pos:"F", school:"North Carolina", country:"USA", age:22.2, height:"7-0", wsIn:86.0,
  bpm:9.6, ppg:17.0, ftr:34.2, spg:0.6, bpg:1.2, efg:66.7, ast:13.6, ctov:9.7, oreb:8.1, dreb:21.9, rapm:11.2, tpr:0.28,
  consensus:33, move:"up14",
  writeup:`Extremely high on Veesaar. Seven-footer with a plus wingspan. Great RAPM. Rebounder. Finishes around the rim. Good passer. Shoots it extremely well.

Legitimate pathway to being a starting NBA 5 man. Seeing the impact Walker Kessler has had and the money he is about to get, I don't see why Henri Veesaar can't have the same career.`},

{rank:20, tier:4, name:"Christian Anderson", pos:"G", school:"Texas Tech", country:"USA", age:20.2, height:"6-3", wsIn:78.3,
  bpm:8.3, ppg:18.5, ftr:27.3, spg:1.5, bpg:0.2, efg:59.7, ast:35.2, ctov:11.6, oreb:1.8, dreb:8.5, rapm:8.1, tpr:0.60,
  consensus:27, move:"up7",
  writeup:`The rim finishing percentage is strong. One of the best shooters in the draft. Creative, good feel.

At his floor, Christian is a good impactful 2nd point guard. With the right fit there is real plus potential.`},

{rank:21, tier:5, name:"Zuby Ejiofor", pos:"C", school:"St. John's", country:"USA", age:22.2, height:"6-9", wsIn:86.0,
  bpm:13.5, ppg:16.3, ftr:69.4, spg:1.2, bpg:2.1, efg:56.0, ast:23.0, ctov:10.2, oreb:12.1, dreb:14.7, rapm:9.2, tpr:0.16,
  consensus:23, move:"up2",
  writeup:`Love Zuby. Came in 3rd Age-Adjusted and 2nd in Raw FLAW. Shows how good the two-way profile is.

Shorter for a traditional 5 at 6'9, but the wingspan creates comfort there. Good passer. Defensive playmaker. Has the switch ability to guard out on the perimeter. Can play some 4 in double-big lineups. Love Zuby and think he's just a good impactful NBA player.`},

{rank:22, tier:5, name:"Allen Graves", pos:"F", school:"Santa Clara", country:"USA", age:19.9, height:"6-9", wsIn:84.0,
  bpm:12.7, ppg:11.8, ftr:40.6, spg:1.9, bpg:0.9, efg:58.2, ast:13.8, ctov:5.5, oreb:13.9, dreb:20.0, rapm:5.7, tpr:0.33,
  consensus:13, move:"down9",
  writeup:`Allen Graves, the spreadsheet analytic star child. The wingspan, BPM, age, elite rebounding, stocks, and shooting — it's hard to find a FLAW in the data.

There are questions — coming off the bench at Santa Clara makes no sense. There are limited offensive and athletic concerns as well.

It's a pretty safe bet that Graves will have some impact in the league, but there are ceiling concerns.`},

{rank:23, tier:5, name:"Joshua Jefferson", pos:"F", school:"Iowa State", country:"USA", age:22.6, height:"6-9", wsIn:82.8,
  bpm:11.6, ppg:16.4, ftr:51.7, spg:1.6, bpg:0.8, efg:51.7, ast:27.7, ctov:10.4, oreb:7.2, dreb:21.8, rapm:9.6, tpr:0.27,
  consensus:25, move:"up2",
  writeup:`Love Jefferson. 8th in Raw FLAW. Jumbo playmaking ability from the forward/wing position. Good overall impact player. One of the best and most versatile defenders in the class. Has a LEBRON value of 10.16, 3rd among all 98 draft prospects compiled.

His day-one readiness separates him from some other prospects, and I'd love to see him land with a team like the Lakers.`},

{rank:24, tier:5, name:"Cameron Carr", pos:"W", school:"Baylor", country:"USA", age:21.6, height:"6-5", wsIn:84.8,
  bpm:8.0, ppg:18.9, ftr:38.3, spg:0.9, bpg:1.3, efg:57.6, ast:13.7, ctov:10.8, oreb:2.3, dreb:17.6, rapm:7.5, tpr:0.48,
  consensus:26, move:"up2",
  writeup:`Love the measurables for Carr, showed out in the combine. Does everything pretty well and may have a higher ceiling than some of the players ranked above him. Just hard to place him ahead of some of these other guys at the moment.`},

{rank:25, tier:5, name:"Isaiah Evans", pos:"W", school:"Duke", country:"USA", age:20.6, height:"6-6", wsIn:80.8,
  bpm:8.2, ppg:15.0, ftr:26.5, spg:0.7, bpg:0.7, efg:55.0, ast:8.4, ctov:7.3, oreb:1.7, dreb:10.7, rapm:9.6, tpr:0.65,
  consensus:22, move:"down3",
  writeup:`Love Isaiah and feel like he should be ranked higher. Elite shooter, ultra-confidence, and microwave scoring off the bench. Has the ability to become a solid two-way player.

Has also improved in other aspects of his game. Struggled to finish at the rim efficiently as a freshman. 98th percentile when driving to the rim this past year, strong improvements in attacking closeouts, and as he continues to fill out his body this can be a good player.`},

{rank:26, tier:5, name:"Nate Ament", pos:"F", school:"Tennessee", country:"USA", age:19.5, height:"6-10", wsIn:83.5,
  bpm:7.2, ppg:16.7, ftr:57.8, spg:1.0, bpg:0.6, efg:45.2, ast:14.8, ctov:10.7, oreb:6.7, dreb:17.0, rapm:6.0, tpr:0.32,
  consensus:17, move:"down9",
  writeup:`Been extremely low on Nate Ament for a while. Thought he'd be in the 30s before some guys went back to school. Still believe he can eventually become a starter, but lottery talk is utterly insane.

Shooting 39% from the field, 45% eFG (lowest in my top 60 players), 51% at the rim. There's no way I can get on board for that. Just okay BPM and RAPM. Disappointing stocks given his length.

Has enough time to develop into a solid player, but Nate Ament is so far away that a GM taking him top 10 will be fired in the next couple years.`},

{rank:27, tier:6, name:"Trevon Brazile", pos:"F", school:"Arkansas", country:"USA", age:23.5, height:"6-10", wsIn:87.8,
  bpm:8.1, ppg:13.0, ftr:37.3, spg:1.5, bpg:1.6, efg:59.5, ast:7.6, ctov:7.8, oreb:5.8, dreb:20.6, rapm:6.1, tpr:0.41,
  consensus:40, move:"up13",
  writeup:`Super high on Brazile. Great rotation 4 man with the ability to play the 5 because of the +6 wingspan. Despite the age, he has potential to become a starter as well.

Doubled his three-point attempts from last season (66 to 132) and shot at a good rate. Finished around the rim at 81%. Elite verticality at 6'10 with outlier fluidity and great in the open court. Good rebounder.

Defensive playmaker who loves generating stocks. Can switch out and guard the ball. Playoff impact player. Love Trevon.`},

{rank:28, tier:6, name:"Karim Lopez", pos:"F", school:"NZ Breakers", country:"Mexico", age:19.2, height:"6-9", wsIn:null,
  bpm:null, ppg:null, ftr:null, spg:null, bpg:null, efg:null, ast:null, ctov:null, oreb:null, dreb:null, rapm:null, tpr:null,
  consensus:20, move:"down8",
  writeup:`Karim is raw and many years away from being a good player.

The shot needs to improve, form isn't great, and low volume.

Has some grab-and-go potential. Not much creation at this level.`},

{rank:29, tier:6, name:"Chris Cenac Jr.", pos:"C", school:"Houston", country:"USA", age:19.4, height:"6-11", wsIn:89.0,
  bpm:6.1, ppg:9.5, ftr:19.7, spg:0.8, bpg:0.5, efg:53.6, ast:5.5, ctov:8.3, oreb:10.1, dreb:26.1, rapm:7.1, tpr:0.30,
  consensus:29, move:null,
  writeup:`Not high on Cenac, very raw. Elite wingspan and elite athlete, and that gives him a chance to become a decent player one day. But needs to go to a good staff, and even then will be years away.

Perimeter-oriented forward despite the tools — 134 mid-range attempts compared to only 71 rim attempts. Low IQ, just not a physical tough player.`},

{rank:30, tier:6, name:"Meleek Thomas", pos:"G", school:"Arkansas", country:"USA", age:19.9, height:"6-5", wsIn:78.8,
  bpm:5.9, ppg:15.6, ftr:23.1, spg:1.5, bpg:0.2, efg:52.2, ast:13.2, ctov:5.3, oreb:3.5, dreb:10.8, rapm:6.9, tpr:0.42,
  consensus:28, move:"down2",
  writeup:`Great shooter with real length. Outside of that the impact projection is limited, which is okay for the right role. Love the off-ball scoring ability and hope he lands with a team that uses him in that aspect. 50% off screens (14/28) and 42.6% after timeouts and out-of-bounds plays (20/47).`},

{rank:31, tier:6, name:"Koa Peat", pos:"F", school:"Arizona", country:"USA", age:19.4, height:"6-8", wsIn:83.3,
  bpm:7.4, ppg:14.1, ftr:42.7, spg:0.6, bpg:0.7, efg:53.7, ast:16.7, ctov:9.2, oreb:9.1, dreb:12.5, rapm:7.8, tpr:0.05,
  consensus:24, move:"down7",
  writeup:`Been low on Koa for a good amount, still believe he can have a role in this league — great motor, and athlete.

The shot is simply broken, and I don't think it can be fixed. I don't see any creation upside. Should be able to defend a couple positions and rebound. This is not a top 25 player in the class though, I don't see it.`},

{rank:32, tier:6, name:"Richie Saunders", pos:"W", school:"BYU", country:"USA", age:24.8, height:"6-5", wsIn:80.8,
  bpm:9.0, ppg:18.0, ftr:35.7, spg:1.7, bpg:0.3, efg:59.3, ast:12.2, ctov:8.4, oreb:6.7, dreb:13.5, rapm:7.9, tpr:0.56,
  consensus:30, move:"down2",
  writeup:`Richie is going to be a good NBA player. Finishes around the rim. Elite shooter. Plus wingspan. Has real anticipation and defensive instincts.`},

{rank:33, tier:6, name:"Braden Smith", pos:"G", school:"Purdue", country:"USA", age:22.9, height:"6-0", wsIn:75.3,
  bpm:8.8, ppg:14.3, ftr:26.8, spg:1.7, bpg:0.2, efg:51.1, ast:43.0, ctov:10.2, oreb:2.4, dreb:10.3, rapm:7.7, tpr:0.40,
  consensus:31, move:"down2",
  writeup:`High floor, good backup point guard. Elite passer — 43% AST rate. Good shooter. Great pace. Such a high IQ player. LEBRON value of 8.93, one of the highest among all 98 prospects compiled.`},

{rank:34, tier:6, name:"Tarris Reed Jr.", pos:"C", school:"Connecticut", country:"USA", age:22.9, height:"6-10", wsIn:88.3,
  bpm:11.6, ppg:14.7, ftr:44.5, spg:0.9, bpg:2.0, efg:60.7, ast:17.8, ctov:11.6, oreb:14.2, dreb:24.5, rapm:9.2, tpr:0.01,
  consensus:35, move:"up1",
  writeup:`The plus-6 wingspan is real. Rebounds at a high level. Has had some dominant performances, and his game can translate into a good backup big role.`},

{rank:35, tier:6, name:"Maliq Brown", pos:"F", school:"Duke", country:"USA", age:22.6, height:"6-9", wsIn:84.8,
  bpm:10.1, ppg:4.9, ftr:25.8, spg:1.8, bpg:0.6, efg:64.8, ast:13.4, ctov:17.2, oreb:11.8, dreb:17.3, rapm:5.0, tpr:0.23,
  consensus:63, move:"up28",
  writeup:`The shooting is not good at this point. But even if he's never a decent shooter, this is still an impactful NBA player.

The best defender in the class. Best hands defensively ever seen. Elite switch ability, elite rim protection. Had one of the most dominant defensive seasons in recent memory: 8.1 DBPM — #1 in all of NCAA — 5.3 steal percentage, #2 in NCAA. Plus-5 wingspan has ability at the small-ball five. Perfect glue guy.

Good passer, good rebounder. Does turn it over a good amount, but that's not likely to carry over in the role he'll play in the NBA.`},

{rank:36, tier:6, name:"Bruce Thornton", pos:"G", school:"Ohio State", country:"USA", age:22.8, height:"6-2", wsIn:77.0,
  bpm:11.6, ppg:19.9, ftr:39.7, spg:1.1, bpg:0.2, efg:62.6, ast:21.9, ctov:5.8, oreb:3.3, dreb:13.5, rapm:11.2, tpr:0.36,
  consensus:38, move:"up2",
  writeup:`Plus wingspan. Good AST percentage. Shoots it well from three. 75% around the rim. Doesn't turn it over. Bruce has a good profile and should be able to have a good career.`},

{rank:37, tier:6, name:"Alex Karaban", pos:"F", school:"Connecticut", country:"USA", age:23.6, height:"6-8", wsIn:83.0,
  bpm:7.8, ppg:13.2, ftr:21.5, spg:0.8, bpg:0.8, efg:55.9, ast:12.4, ctov:7.0, oreb:6.4, dreb:11.8, rapm:7.8, tpr:0.51,
  consensus:39, move:"up2",
  writeup:`Karaban will be in the NBA for a while — good shooter, tough guy, and winning background.`},

{rank:38, tier:7, name:"Sergio De Larrea", pos:"G", school:"Valencia", country:"Spain", age:20.6, height:"6-7", wsIn:null,
  bpm:null, ppg:null, ftr:null, spg:null, bpg:null, efg:null, ast:null, ctov:null, oreb:null, dreb:null, rapm:null, tpr:null,
  consensus:32, move:"down6",
  writeup:`Love the positional size — there's often concern about young international players making the NBA transition, unless they're truly special.

High IQ operator who mostly works out of PnR. Shot it very well, 41.4% from three (63/152), at a 48.7% three-point rate.

De Larrea certainly has a high ceiling, but will need to land in the right spot that is patient with his development and gives him opportunity to create.`},

{rank:39, tier:7, name:"Baba Miller", pos:"C", school:"Cincinnati", country:"USA", age:22.4, height:"6-11", wsIn:85.8,
  bpm:8.5, ppg:13.0, ftr:53.2, spg:0.7, bpg:1.2, efg:54.6, ast:23.3, ctov:12.2, oreb:8.3, dreb:27.7, rapm:6.5, tpr:0.19,
  consensus:66, move:"up27",
  writeup:`Looks like an alien on the floor — the fluidity and ball skills for his size and length are insane.

Finishes around the rim. 23% AST percentage is really nice for a big. Rebounds well.

Exciting prospect with plus potential if he falls in the right landing spot. Can bring immediate impact and develop into something more.`},

{rank:40, tier:7, name:"Ugonna Onyenso", pos:"C", school:"Virginia", country:"USA", age:21.8, height:"7-0", wsIn:88.8,
  bpm:11.3, ppg:6.5, ftr:26.0, spg:0.6, bpg:2.9, efg:59.8, ast:5.8, ctov:7.1, oreb:9.8, dreb:19.3, rapm:4.0, tpr:0.21,
  consensus:62, move:"up22",
  writeup:`Onyenso was 2nd in the entire NCAA in total blocks (117). The defensive floor alone makes him a projectable rotation piece.`},

{rank:41, tier:7, name:"Quadir Copeland", pos:"G", school:"N.C. State", country:"USA", age:22.7, height:"6-6", wsIn:82.0,
  bpm:6.3, ppg:13.9, ftr:58.0, spg:1.8, bpg:0.1, efg:53.0, ast:41.8, ctov:11.8, oreb:2.4, dreb:11.9, rapm:7.6, tpr:0.18,
  consensus:41, move:null,
  writeup:`Big guard that rebounds. 42% AST percentage. Offensive creativity. 6'11 wingspan.

There are translation concerns — took 109 jumpers compared to 205 rim attempts this year.`},

{rank:42, tier:7, name:"Ryan Conwell", pos:"G", school:"Louisville", country:"USA", age:22.0, height:"6-3", wsIn:79.0,
  bpm:5.9, ppg:18.8, ftr:30.2, spg:1.1, bpg:0.2, efg:52.1, ast:16.5, ctov:9.7, oreb:2.3, dreb:14.4, rapm:6.0, tpr:0.66,
  consensus:36, move:"down6",
  writeup:`Good shooter with three-level ability. Like the physical, athletic frame. Comp is Aaron Nesmith.`},

{rank:43, tier:7, name:"Nick Martinelli", pos:"F", school:"Northwestern", country:"USA", age:22.2, height:"6-7", wsIn:82.0,
  bpm:7.3, ppg:23.0, ftr:41.8, spg:0.8, bpg:0.4, efg:55.2, ast:13.2, ctov:5.9, oreb:7.8, dreb:13.5, rapm:6.0, tpr:0.20,
  consensus:42, move:"down1",
  writeup:`Doesn't produce stocks. Does get to the line and finishes around the rim. Athletic limitations are a concern for how it will translate.`},

{rank:44, tier:7, name:"Otega Oweh", pos:"G", school:"Kentucky", country:"USA", age:23.0, height:"6-4", wsIn:80.5,
  bpm:5.9, ppg:18.6, ftr:42.9, spg:1.8, bpg:0.2, efg:51.0, ast:16.3, ctov:9.0, oreb:3.3, dreb:12.9, rapm:5.5, tpr:0.27,
  consensus:82, move:"up38",
  writeup:`There is a chance to carve a real role here. Should be a good defender. Great athlete. Good rebounder. Elite in transition. Plus-5 wingspan. Will be better with less usage and a more defined role.`},

{rank:45, tier:7, name:"Ja'Kobi Gillespie", pos:"G", school:"Tennessee", country:"USA", age:22.3, height:"6-1", wsIn:76.0,
  bpm:9.9, ppg:18.4, ftr:24.7, spg:2.1, bpg:0.2, efg:50.1, ast:30.2, ctov:8.3, oreb:1.9, dreb:7.2, rapm:9.7, tpr:0.54,
  consensus:53, move:"up8",
  writeup:`Good BPM and RAPM. Generates steals at a great rate. Can bring two-way POA impact. 30% AST rate and real shot-making ability. There is a genuine route to Ja'Kobi being a solid backup point guard.`},

{rank:46, tier:7, name:"Dillon Mitchell", pos:"C", school:"St. John's", country:"USA", age:22.7, height:"6-8", wsIn:82.0,
  bpm:8.2, ppg:8.3, ftr:36.9, spg:1.3, bpg:0.7, efg:56.1, ast:18.8, ctov:8.8, oreb:9.4, dreb:18.0, rapm:7.3, tpr:0.06,
  consensus:45, move:"down1",
  writeup:`If someone develops the shooting over the next few years, an impact player is in there. Great athlete, good defender.`},

{rank:47, tier:7, name:"Tobe Awaka", pos:"C", school:"Arizona", country:"USA", age:22.4, height:"6-8", wsIn:86.3,
  bpm:7.1, ppg:9.3, ftr:66.4, spg:0.4, bpg:0.6, efg:59.9, ast:6.4, ctov:10.5, oreb:20.2, dreb:26.2, rapm:5.0, tpr:0.05,
  consensus:73, move:"up26",
  writeup:`Short for a center but plus-6 wingspan. Best rebounder in the class. One of the best offensive rebounders ever recorded: his 20.8% OREB rate in 2025-26 is the 8th best in the Bart era.`},

{rank:48, tier:7, name:"Tyler Nickel", pos:"W", school:"Vanderbilt", country:"USA", age:22.8, height:"6-7", wsIn:80.5,
  bpm:6.6, ppg:13.5, ftr:16.1, spg:0.8, bpg:0.5, efg:59.6, ast:6.9, ctov:5.3, oreb:2.5, dreb:9.6, rapm:6.6, tpr:0.75,
  consensus:49, move:"up1",
  writeup:`Elite shooter. Will have to be a capable defender to have impact, but has some toughness to him — believe he is capable.`},

{rank:49, tier:7, name:"Tamin Lipsey", pos:"G", school:"Iowa State", country:"USA", age:23.0, height:"6-1", wsIn:75.0,
  bpm:9.9, ppg:13.5, ftr:33.3, spg:2.3, bpg:0.0, efg:51.6, ast:28.0, ctov:7.5, oreb:5.2, dreb:9.8, rapm:7.2, tpr:0.36,
  consensus:43, move:"down6",
  writeup:`Tamin can become a Jose Alvarado, T.J. McConnell type — get his team into actions, take care of the ball, and defend. 28% AST rate.`},

{rank:50, tier:7, name:"Rafael Castro", pos:"C", school:"George Washington", country:"USA", age:23.2, height:"6-11", wsIn:85.3,
  bpm:8.9, ppg:15.3, ftr:78.1, spg:1.8, bpg:1.7, efg:62.8, ast:12.7, ctov:12.0, oreb:11.8, dreb:26.3, rapm:5.1, tpr:0.00,
  consensus:52, move:"up2",
  writeup:`Good athlete who rebounds at a high level. Good physical tools.`},

{rank:51, tier:7, name:"Jaden Bradley", pos:"G", school:"Arizona", country:"USA", age:22.8, height:"6-3", wsIn:78.3,
  bpm:7.5, ppg:13.3, ftr:51.2, spg:1.4, bpg:0.1, efg:49.9, ast:23.2, ctov:9.1, oreb:1.8, dreb:9.5, rapm:9.3, tpr:0.18,
  consensus:44, move:"down7",
  writeup:`Plays at a good pace with downhill ability. One of the better defensive guards available in this class. The shooting is the swing skill.`},

{rank:52, tier:7, name:"Emanuel Sharp", pos:"G", school:"Houston", country:"USA", age:22.3, height:"6-3", wsIn:75.0,
  bpm:9.4, ppg:15.5, ftr:32.4, spg:1.2, bpg:0.1, efg:52.7, ast:11.1, ctov:5.6, oreb:3.0, dreb:8.6, rapm:9.4, tpr:0.61,
  consensus:47, move:"down5",
  writeup:`Good shooter, scoring ability, but unsure if he'll defend well enough at the next level to bring real impact. Smaller two guard with short arms.`},

{rank:53, tier:7, name:"Izaiyah Nelson", pos:"C", school:"South Florida", country:"USA", age:22.7, height:"6-10", wsIn:86.5,
  bpm:8.6, ppg:15.9, ftr:59.9, spg:1.6, bpg:1.4, efg:56.5, ast:8.8, ctov:8.4, oreb:14.4, dreb:21.0, rapm:8.0, tpr:0.14,
  consensus:65, move:"up12",
  writeup:`Good defender and athlete. High stocks. Good rebounder. Plus-5 wingspan. The defensive profile is the foundation for a role.`},

{rank:54, tier:7, name:"Tyler Bilodeau", pos:"F", school:"UCLA", country:"USA", age:22.2, height:"6-9", wsIn:84.8,
  bpm:7.9, ppg:17.6, ftr:38.0, spg:0.5, bpg:0.4, efg:60.9, ast:7.4, ctov:8.1, oreb:4.7, dreb:18.0, rapm:7.3, tpr:0.39,
  consensus:70, move:"up16",
  writeup:`Good size, physical tools, and rebounding profile. Bilodeau projects as a depth frontcourt piece with toughness teams can rely on.`},

{rank:55, tier:7, name:"Nate Bittle", pos:"C", school:"Oregon", country:"USA", age:23.1, height:"7-0", wsIn:84.0,
  bpm:8.0, ppg:16.8, ftr:40.7, spg:0.9, bpg:1.8, efg:52.2, ast:19.7, ctov:10.3, oreb:7.9, dreb:17.9, rapm:3.3, tpr:0.36,
  consensus:37, move:"down18",
  writeup:`Stretch-5 potential with an inconsistent shot and slow feet.`},

{rank:56, tier:7, name:"Oscar Cluff", pos:"C", school:"Purdue", country:"USA", age:24.6, height:"6-11", wsIn:83.0,
  bpm:10.0, ppg:10.6, ftr:51.2, spg:0.5, bpg:0.9, efg:68.3, ast:12.5, ctov:7.9, oreb:17.5, dreb:20.5, rapm:10.8, tpr:0.00,
  consensus:51, move:"down5",
  writeup:`Size, BPM, RAPM, great rebounder, finishes around the rim. Can be a Luke Kornet player.`},

{rank:57, tier:7, name:"Felix Okpara", pos:"C", school:"Tennessee", country:"USA", age:22.2, height:"6-11", wsIn:86.0,
  bpm:4.5, ppg:8.0, ftr:38.7, spg:0.4, bpg:1.5, efg:60.7, ast:3.1, ctov:12.4, oreb:10.9, dreb:15.4, rapm:5.0, tpr:0.06,
  consensus:87, move:"up30",
  writeup:`Above-average size and length for a backup big. Generates some rim protection value but is still refining his feel on both ends.`},

{rank:58, tier:7, name:"Jack Kayil", pos:"G", school:"Alba Berlin", country:"Germany", age:20.4, height:"6-4", wsIn:null,
  bpm:null, ppg:null, ftr:null, spg:null, bpg:null, efg:null, ast:null, ctov:null, oreb:null, dreb:null, rapm:null, tpr:null,
  consensus:56, move:"down2",
  writeup:`Good positional size. Needs to improve efficiency both at the rim and on the perimeter. Should have gone to college, and is many years away from being impactful in my opinion.`},

{rank:59, tier:7, name:"Ernest Udeh Jr.", pos:"C", school:"Miami FL", country:"USA", age:22.5, height:"6-11", wsIn:83.0,
  bpm:6.0, ppg:6.7, ftr:71.1, spg:1.0, bpg:1.4, efg:72.7, ast:3.0, ctov:9.4, oreb:13.1, dreb:25.8, rapm:5.0, tpr:0.00,
  consensus:78, move:"up19",
  writeup:`Above-average NBA physical tools. Rebounds at a high level. Finishes extremely well around the rim. Generates stocks and has the ability to switch out. Very high on Udeh.`},

{rank:60, tier:7, name:"Trey Kaufman-Renn", pos:"C", school:"Purdue", country:"USA", age:23.9, height:"6-9", wsIn:82.5,
  bpm:7.1, ppg:14.2, ftr:27.2, spg:0.4, bpg:0.2, efg:58.0, ast:17.2, ctov:8.5, oreb:13.2, dreb:23.7, rapm:9.9, tpr:0.03,
  consensus:null, move:null,
  writeup:`Hard to project the NBA outlook due to his style of play and size. Non-spacer, but has a great blend of toughness, physicality, and touch.`},
];

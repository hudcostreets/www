import { Link } from 'react-router'
import Figure from '../components/Figure'
import PageHeader from '../components/PageHeader'
import { Row, RowList } from '../components/RowList'
import css from './media.module.scss'

interface Story {
  /** Publication date, `YYYY-MM-DD`. */
  date: string
  outlet: string
  title: string
  href: string
}

/** Coverage of HCCS campaigns and street safety, newest first. Add new stories at the top. */
const stories: Story[] = [
  { date: '2026-10-23', outlet: 'Hudson County View', title: 'Hoboken council passes resolution urging light rail improvements and expansion', href: 'https://hudsoncountyview.com/hoboken-council-passes-resolution-urging-light-rail-improvements-and-expansion/' },
  { date: '2026-10-07', outlet: 'PIX11', title: 'Push to expand NJ light rail service', href: 'https://pix11.com/news/push-to-expand-nj-light-rail-service/' },
  { date: '2026-10-05', outlet: 'Hudson County View', title: 'Menendez pushes for expansion and modernization of Hudson-Bergen Light Rail', href: 'https://hudsoncountyview.com/menendez-pushes-for-expansion-and-modernization-of-hudson-bergen-light-rail/' },
  { date: '2026-09-25', outlet: 'TAP into Jersey City', title: 'Residents Offer Input on Hudson County Bus Rapid Transit Study', href: 'https://www.tapinto.net/towns/jersey-city/sections/hudson-county-news/articles/residents-offer-input-on-hudson-county-bus-rapid-transit-study' },
  { date: '2026-08-10', outlet: 'News 12 NJ', title: 'Toll of Commuting: Riders ask for \'a better light rail\' in Hudson, Bergen counties', href: 'https://newjersey.news12.com/toll-of-commuting-riders-ask-for-a-better-light-rail-in-hudson-bergen-counties' },
  { date: '2026-07-31', outlet: 'Gothamist', title: 'Better light rail in North Jersey? Hopeful advocates have a plan.', href: 'https://gothamist.com/news/better-light-rail-in-north-jersey-hopeful-advocates-have-a-plan' },
  { date: '2026-07-24', outlet: 'WDHA', title: 'Hudson County Advocates Push for 24-Hour Light Rail Service as Ridership Tops 11.6 Million', href: 'https://wdhafm.com/2026/07/24/hudson-county-advocates-push-for-24-hour-light-rail-service-as-ridership-tops-11-6-million/' },
  { date: '2026-07-23', outlet: 'NJ.com', title: 'Push is on to expand commuter rail service in this overcrowded part of N.J.', href: 'https://www.nj.com/news/2026/07/push-is-on-to-expand-commuter-rail-service-in-this-overcrowded-part-of-nj.html' },
  { date: '2026-06-09', outlet: 'NJ.com', title: '6 cars blew through a stop sign during a traffic safety press conference in this N.J. city', href: 'https://www.nj.com/news/2026/06/6-cars-blew-through-a-stop-sign-during-a-traffic-safety-press-conference-in-this-nj-city.html' },
  { date: '2026-05-29', outlet: 'Gothamist', title: 'I tried cycling to MetLife ahead of the World Cup', href: 'https://gothamist.com/news/i-tried-cycling-to-metlife-ahead-of-the-world-cup' },
  { date: '2026-04-30', outlet: 'Slice of Culture', title: 'The Future Of Transit In Hudson County', href: 'https://www.sliceofculture.com/the-future-of-transit-in-hudson-county/' },
  { date: '2026-04-28', outlet: 'Jersey City Times', title: 'Jersey City Transit Priorities Figure Prominently at State Forum', href: 'https://jcitytimes.com/jersey-city-transit-priorities-figure-prominently-at-state-forum/' },
  { date: '2026-04-27', outlet: 'Hudson County View', title: 'NJ Transit official talks potential Bayonne light rail extension related to 1888 Studios', href: 'https://hudsoncountyview.com/nj-transit-official-talks-potential-bayonne-light-rail-extension-related-to-1888-studios/' },
  { date: '2026-04-27', outlet: 'Hudson County View', title: 'NJDOT chief talks World Cup, light rail, & more at North Jersey Transit Forum', href: 'https://hudsoncountyview.com/njdot-chief-talks-world-cup-light-rail-more-at-north-jersey-transit-forum/' },
  { date: '2026-04-27', outlet: 'NJ.com', title: 'PATH’s $430M improvement project is wrapping up. What’s next for the rail line?', href: 'https://www.nj.com/news/2026/04/paths-430m-improvement-project-is-wrapping-up-whats-next-for-the-rail-line.html' },
  { date: '2026-04-06', outlet: 'Hudson County View', title: 'Op-Ed: Let’s Get Hudson County World Cup Ready Before It’s Too Late', href: 'https://hudsoncountyview.com/op-ed-lets-get-hudson-county-world-cup-ready-before-its-too-late/' },
  { date: '2026-03-04', outlet: 'Streetsblog', title: 'NJ Scales Back Part of Gov. Murphy’s Turnpike Boondoggle', href: 'https://nyc.streetsblog.org/2026/03/04/nj-mikie-sherrill-scales-back-newark-bay-bridge-project-repudiating-murphy' },
  { date: '2026-03-04', outlet: 'Gothamist', title: 'NJ Gov. Sherrill wins praise for killing plan to expand roadways headed to Holland Tunnel', href: 'https://gothamist.com/news/nj-gov-sherrill-wins-praise-for-killing-plan-to-expand-highway-headed-to-holland-tunnel' },
  { date: '2025-11-07', outlet: 'Hudson County View', title: 'Op-Ed: Micro-mobility solutions are needed to combat traffic on NJ’s Gold Coast', href: 'https://hudsoncountyview.com/op-ed-micro-mobility-solutions-are-needed-to-combat-traffic-on-njs-gold-coast/' },
  { date: '2025-08-25', outlet: 'Hudson County View', title: 'Op-Ed: Hudson County needs investment for stalled transportation projects', href: 'https://hudsoncountyview.com/op-ed-hudson-county-needs-investment-for-stalled-transportation-projects/' },
  { date: '2025-07-25', outlet: 'Hudson County View', title: 'Hudson electeds and commuters decry PATH delays at Port Authority meeting', href: 'https://hudsoncountyview.com/hudson-electeds-and-commuters-decry-path-delays-at-port-authority-meeting/' },
  { date: '2025-07-25', outlet: 'NJ.com', title: 'PATH is like Hunger Games with fire, derailment, crowds. Riders, officials want answers.', href: 'https://www.nj.com/news/2025/07/path-is-like-hunger-games-with-fire-derailment-crowds-riders-officials-want-answers.html' },
  { date: '2025-07-24', outlet: 'Gothamist', title: '\'What exactly was fixed?\': PATH riders fume at service meltdown after $31M upgrade', href: 'https://gothamist.com/news/what-exactly-was-fixed-path-riders-fume-at-service-meltdown-after-31m-upgrade' },
  { date: '2025-06-27', outlet: 'Hudson County View', title: 'Port Authority OKs $4.8B Midtown Bus Terminal, commuters call out PATH service', href: 'https://hudsoncountyview.com/port-authority-oks-4-8b-midtown-bus-terminal-commuters-call-out-path-service/' },
  { date: '2025-06-20', outlet: 'Jersey City Times', title: 'Turnpike Authority Pushes Back on Extension Project Criticism', href: 'https://jcitytimes.com/turnpike-authority-pushes-back-on-extension-project-criticism/' },
  { date: '2025-06-19', outlet: 'NJ.com', title: 'Friends, foes of controversial N.J. Turnpike bridge project square off at heated hearing', href: 'https://www.nj.com/news/2025/06/friends-foes-of-controversial-nj-turnpike-bridge-project-square-off-at-heated-hearing.html' },
  { date: '2025-06-19', outlet: 'Hudson County View', title: 'NJTA still touting $10.7B widening project, despite ongoing objections to the plan', href: 'https://hudsoncountyview.com/njta-still-touting-10-7b-widening-project-despite-ongoing-objections-to-the-plan/' },
  { date: '2025-06-15', outlet: 'Hudson County View', title: 'Jersey City street safety advocates host vigil for boy fatally struck by UPS truck', href: 'https://hudsoncountyview.com/jersey-city-street-safety-advocates-host-vigil-for-boy-fatally-struck-by-ups-truck/' },
  { date: '2025-05-22', outlet: 'Jersey City Times', title: 'Riders, Officials Gather to ‘Rally for a Better PATH’', href: 'https://jcitytimes.com/riders-officials-gather-to-rally-for-a-better-path/' },
  { date: '2025-05-21', outlet: 'Hudson County View', title: 'Hudson County electeds join activists in call for improved & more frequent PATH service', href: 'https://hudsoncountyview.com/hudson-county-electeds-join-activists-in-call-for-improved-more-frequent-path-service/' },
  { date: '2025-05-20', outlet: 'Patch', title: 'PATH Trains Should Extend To Newark Airport, Says Group At Jersey City Rally', href: 'https://patch.com/new-jersey/jersey-city/path-trains-should-run-newark-airport-says-group-jersey-city' },
  { date: '2025-05-20', outlet: 'PIX11', title: 'PATH riders and elected officials call for better service', href: 'https://www.youtube.com/watch?v=1AQgbAVovrA' },
  { date: '2025-05-15', outlet: 'Jersey City Times', title: 'Pols and Activists Gather to ‘Rage Against the Turnpike,’ Fulop Announces Lawsuit', href: 'https://jcitytimes.com/pols-and-activists-gather-to-rage-against-the-turnpike-fulop-announces-lawsuit/' },
  { date: '2025-05-15', outlet: 'Hudson County View', title: 'Activists & electeds rally against $10.7B Turnpike extension at Jersey City City Hall', href: 'https://hudsoncountyview.com/activists-electeds-rally-against-10-7b-turnpike-extension-at-jersey-city-city-hall/' },
  { date: '2025-05-14', outlet: 'PIX11', title: 'Hoboken mayor considers lawsuit against Turnpike expansion', href: 'https://pix11.com/news/local-news/new-jersey/hoboken-mayor-considers-lawsuit-against-turnpike-expansion/' },
  { date: '2025-01-15', outlet: 'NJ.com', title: 'Holland Tunnel lane reductions will make it safer for drivers and pedestrians, Port Authority says', href: 'https://www.nj.com/news/2025/01/holland-tunnel-lane-reductions-will-make-it-safer-for-drivers-and-pedestrians-port-authority-says.html' },
  { date: '2025-01-14', outlet: 'Hudson County View', title: 'Hudson County officials attend formal launch of Vision Zero Action Plan', href: 'https://hudsoncountyview.com/hudson-county-officials-attend-formal-launch-of-vision-zero-action-plan/' },
  { date: '2025-01-13', outlet: 'Jersey City Times', title: 'Hudson County Rolls Out Plan to Address Fatalities, Serious Injuries On Roadways', href: 'https://jcitytimes.com/hudson-county-rolls-out-plan-to-address-fatalities-serious-injuries-on-roadways/' },
  { date: '2025-01-13', outlet: 'TAP into Jersey City', title: 'Hudson County Executive Craig Guy Lays Out Vision Zero Plan to Eliminate Pedestrian, Cyclist Deaths by 2034', href: 'https://www.tapinto.net/towns/jersey-city/sections/hudson-county-news/articles/hudson-county-executive-craig-guy-lays-out-vision-zero-plan-to-eliminate-pedestrian-cyclist-deaths-by-2034' },
  { date: '2025-01-13', outlet: 'NJ.gov', title: 'Governor Murphy Signs Legislation Creating Target Zero Commission', href: 'https://www.nj.gov/governor/news/news/562025/approved/20250113a.shtml' },
  { date: '2025-01-11', outlet: 'News 12 NJ', title: 'Hudson County launches plan to eliminate traffic deaths and injuries by 2034', href: 'https://newjersey.news12.com/hudson-county-launches-plan-to-eliminate-traffic-deaths-and-injuries-by-2034' },
  { date: '2024-12-12', outlet: 'NJ.com', title: 'PATH riders plead for better service as tolls and fares are increased', href: 'https://www.nj.com/news/2024/12/path-riders-plead-for-better-service-as-tolls-and-fares-are-increased.html' },
  { date: '2024-12-11', outlet: 'Jersey City Times', title: 'Transit Advocates Call for PATH Expansion and Off-Peak Service Improvements', href: 'https://jcitytimes.com/transit-advocates-call-for-path-expansion-and-off-peak-service-improvements/' },
  { date: '2024-12-11', outlet: 'NJ.com', title: 'Train to the plane: Extend PATH to Newark Airport', href: 'https://www.nj.com/opinion/2024/12/train-to-the-plane-extend-path-to-newark-airport-opinion.html' },
  { date: '2024-12-04', outlet: 'Hudson County View', title: 'Hudson County Complete Streets starts advocacy campaign for PATH improvements', href: 'https://hudsoncountyview.com/hudson-county-complete-streets-starts-advocacy-campaign-for-path-improvements/' },
  { date: '2024-11-14', outlet: 'NJ.com', title: 'The Port Authority already has a PATH to sustainability; improve it!', href: 'https://www.nj.com/opinion/2024/11/the-port-authority-already-has-a-path-to-sustainability-go-big-with-it-opinion.html' },
  { date: '2024-08-28', outlet: 'Jersey City Times', title: 'Did a Bus Run a Red Light Before Killing a Man on West Side Avenue?', href: 'https://jcitytimes.com/did-a-bus-run-a-red-light-before-running-over-a-man-on-westside-avenue/' },
  { date: '2024-08-28', outlet: 'NJ.com', title: 'NJ Transit bus driver ran red light before fatal crash: incident report', href: 'https://www.nj.com/hudson/2024/08/nj-transit-bus-driver-ran-red-light-before-fatal-crash-incident-report.html' },
  { date: '2024-08-08', outlet: 'Hudson County View', title: 'Op-Ed: NJ Transit, please save Coach USA bus routes that serve Hudson County', href: 'https://hudsoncountyview.com/op-ed-nj-transit-please-save-coach-usa-bus-routes-that-serve-hudson-county/' },
  { date: '2024-07-10', outlet: 'NJ Spotlight News', title: 'Fulop joins protest against turnpike expansion', href: 'https://www.njspotlightnews.org/video/fulop-joins-protest-against-turnpike-expansion/' },
  { date: '2024-07-09', outlet: 'CBS New York', title: 'Plan to expand portion of New Jersey Turnpike faces pushback. Why some are against it', href: 'https://www.cbsnews.com/newyork/news/new-jersey-turnpike-expansion-plan/' },
  { date: '2024-06-03', outlet: 'Hudson Reporter', title: 'Activists Rally Against $11 Billion NJ Turnpike Expansion in Hudson County', href: 'https://hudsonreporter.com/news/bayonne/activists-rally-against-turnpike-expansion' },
  { date: '2024-05-29', outlet: 'NJ Spotlight News', title: 'Arguments continue over controversial turnpike expansion plan', href: 'https://www.njspotlightnews.org/video/arguments-continue-over-controversial-turnpike-expansion-plan/' },
  { date: '2024-05-28', outlet: 'News 12 NJ', title: 'Activists hold rally in opposition to NJ Turnpike expansion project in Hudson County', href: 'https://newjersey.news12.com/activists-hold-rally-in-opposition-to-nj-turnpike-expansion-project-in-hudson-county' },
  { date: '2024-05-28', outlet: 'NJ.com', title: 'Fight over N.J. Turnpike widening project continues Tuesday with rally, forum', href: 'https://www.nj.com/hudson/2024/05/fight-over-nj-turnpike-widening-project-continues-tuesday-with-rally-forum.html' },
  { date: '2024-05-23', outlet: 'Jersey City Times', title: 'E-Bike Advocates at JC Rally Say State Back-Pedaling on Transit Safety', href: 'https://jcitytimes.com/e-bike-advocates-at-jc-rally-say-state-back-pedaling-on-transit-safety/' },
  { date: '2024-05-23', outlet: 'NJ Spotlight News', title: 'Coalition protests against proposed e-bike regulations', href: 'https://www.njspotlightnews.org/video/coalition-protests-against-proposed-e-bike-regulations/' },
  { date: '2024-05-22', outlet: 'Insider NJ', title: 'NJ BIKE & WALK COALITION RECOGNIZES SAFE STREET ACHIEVEMENTS', href: 'https://www.insidernj.com/press-release/nj-bike-walk-coalition-recognizes-safe-street-achievements/' },
  { date: '2024-05-22', outlet: 'PIX11', title: 'NJ bill would require low-speed e-bikes to be registered, insured', href: 'https://pix11.com/news/local-news/new-jersey/nj-bill-would-require-low-speed-e-bikes-to-be-registered-insured/' },
  { date: '2024-05-10', outlet: 'Hudson County View', title: 'Hudson County OKs measure to evaluate ‘pedestrian protection’ for 14th St. Viaduct', href: 'https://hudsoncountyview.com/hudson-county-oks-measure-to-evaluate-pedestrian-protection-for-14th-st-viaduct/' },
  { date: '2024-04-09', outlet: 'NJ.com', title: 'After 900 people spoke out against it, NJ Transit set to vote on 15% fare hike', href: 'https://www.nj.com/news/2024/04/after-900-people-spoke-out-against-it-nj-transit-set-to-vote-on-15-fare-hike.html' },
  { date: '2024-03-21', outlet: 'Hudson County View', title: 'Jersey City Council approves ordinance ending right turns on red in the Heights', href: 'https://hudsoncountyview.com/jersey-city-council-approves-ordinance-ending-right-turns-on-red-in-the-heights/' },
  { date: '2024-03-17', outlet: 'Jersey City Times', title: 'Op-Ed: Achieving Vision Zero in All of Jersey City', href: 'https://jcitytimes.com/op-ed-achieving-vision-zero-in-all-of-jersey-city/' },
  { date: '2024-03-08', outlet: 'Hudson County View', title: 'NJ Transit holds only Hudson County hearing on proposed 15% fare hike in Secaucus', href: 'https://hudsoncountyview.com/nj-transit-holds-only-hudson-county-hearing-on-proposed-15-fare-hike-in-secaucus/' },
  { date: '2024-02-28', outlet: 'NJ Spotlight News', title: 'Critics protest turnpike expansion plan at Newark open house', href: 'https://www.njspotlightnews.org/video/critics-protest-turnpike-expansion-plan-at-newark-open-house/' },
  { date: '2024-02-27', outlet: 'New Jersey Monitor', title: 'Top questions for Governor Murphy’s nominee for transportation commissioner', href: 'https://newjerseymonitor.com/2024/02/27/top-questions-for-governor-murphys-nominee-for-transportation-commissioner/' },
  { date: '2024-02-20', outlet: 'NJ Spotlight News', title: 'Hoboken councilman takes to the streets as e-delivery rider', href: 'https://www.njspotlightnews.org/video/hoboken-councilman-takes-to-the-streets-as-e-delivery-rider/' },
  { date: '2024-02-19', outlet: 'NJ.com', title: 'E-bikes will have to be registered with the N.J. MVC under proposed law', href: 'https://www.nj.com/news/2024/02/e-bikes-will-have-to-be-registered-with-the-nj-mvc-under-proposed-law.html' },
  { date: '2024-02-09', outlet: 'Slice of Culture', title: 'North Bergen Receives Grant For Pedestrian Safety, Hudson County Locals Share Suggestions', href: 'https://www.sliceofculture.com/north-bergen-pedestrian-safety/' },
  { date: '2024-02-01', outlet: 'NJ Spotlight News', title: 'Backlash grows over higher tolls and NJ Transit fares', href: 'https://www.njspotlightnews.org/video/backlash-grows-over-higher-tolls-nj-transit-fares/' },
  { date: '2024-01-24', outlet: 'RPA Press Release', title: 'Statement by the Fund NJ Transit Coalition on Proposed Fare Hikes', href: 'https://rpa.org/latest/news-release/statement-by-the-fund-nj-transit-coalition-on-proposed-fare-hikes' },
  { date: '2024-01-11', outlet: 'Hudson County View', title: 'Jersey City Council OKs measure enabling $175 fine for cars that park in bike lanes', href: 'https://hudsoncountyview.com/jersey-city-council-oks-measure-enabling-175-fine-for-cars-that-park-in-bike-lanes/' },
  { date: '2024-01-08', outlet: 'Slice of Culture', title: 'SLOW! PED X-ING! Hudson County’s Battle To Improve Commute Quality For All', href: 'https://www.sliceofculture.com/slow-ped-x-ing-hudson-countys-battle-to-improve-commute-quality-for-all/' },
  { date: '2023-12-15', outlet: 'NJ.com', title: 'Groups ask judge to toss N.J.’s lawsuit against NYC’s congestion pricing plan', href: 'https://www.nj.com/news/2023/12/groups-ask-judge-to-toss-njs-lawsuit-against-nycs-congestion-pricing-plan.html' },
  { date: '2023-12-14', outlet: 'Jersey City Times', title: 'Letter: State Has Failed to Address Dangers to Pedestrians on Route 139', href: 'https://jcitytimes.com/letter-state-has-failed-to-address-dangers-to-pedestrians-on-route-139/' },
  { date: '2023-12-11', outlet: 'NJ.com', title: 'Christmas coal for inconsiderate motorists: Jersey City council to introduce $175 fine for bike lane violations', href: 'https://www.nj.com/hudson/2023/12/christmas-coal-for-inconsiderate-motorists-jersey-city-council-to-introduce-175-fine-for-bike-lane-violations.html' },
  { date: '2023-12-05', outlet: 'NJ.com', title: 'Why this N.J. mom finally visited the spot her son was killed at 6 years ago', href: 'https://www.nj.com/opinion/2023/12/is-it-possible-to-have-zero-pedestrian-deaths-this-nj-city-is-trying-calavia-robertson.html' },
  { date: '2023-10-27', outlet: 'NJ Spotlight News', title: 'Opponents dispute new analysis of NJ turnpike expansion project', href: 'https://www.njspotlightnews.org/video/opponents-dispute-new-analysis-of-nj-turnpike-expansion-project/' },
  { date: '2023-10-25', outlet: 'News 12 NJ', title: 'NJ Turnpike Authority announces highway widening project, but not everyone is on board', href: 'https://newjersey.news12.com/nj-turnpike-authority-announces-highway-widening-project-but-not-everyone-is-on-board' },
  { date: '2023-10-19', outlet: 'NJ.com', title: 'Safer road design saves lives; Obey the speed limit; Crisis in (green) conscience', href: 'https://www.nj.com/opinion/2023/10/safer-road-design-saves-lives-obey-the-speed-limit-crisis-in-green-conscience-letters.html' },
  { date: '2023-10-18', outlet: 'NJ Spotlight News', title: 'Deadly crash prompts calls for improvements to Jersey City road', href: 'https://www.njspotlightnews.org/video/deadly-crash-prompts-calls-for-improvements-to-jersey-city-road/' },
  { date: '2023-10-17', outlet: 'ABC7 New York', title: 'Driver identified in Jersey City crash that left 3 dead, several injured', href: 'https://abc7ny.com/jersey-city-fatal-crash-accident-car/13921590/' },
  { date: '2023-10-16', outlet: 'CBS New York', title: '3 people dead, 3 others injured after overnight crash in Jersey City', href: 'https://www.cbsnews.com/newyork/news/multiple-people-dead-others-injured-after-overnight-crash-in-jersey-city/' },
  { date: '2023-09-22', outlet: 'NJ Spotlight News', title: 'Protestors demand stronger climate action as Murphy hosts Democratic Governors Meeting', href: 'https://www.youtube.com/watch?v=_iRGQ0MgMPg&t=759s' },
  { date: '2023-09-06', outlet: 'Hudson County View', title: 'LETTER: NJ Transit must rise to the occasion with A&C Bus service ending soon', href: 'https://hudsoncountyview.com/letter-nj-transit-must-rise-to-the-occasion-with-ac-bus-service-ending-soon/' },
  { date: '2023-08-31', outlet: 'NJ Spotlight News', title: 'No more deaths on Hudson County roads is task force’s mission', href: 'https://www.njspotlightnews.org/video/no-more-deaths-on-hudson-county-roads-is-task-forces-mission/' },
  { date: '2023-08-31', outlet: 'News 12 NJ', title: 'Hudson County wants to make roadways safer for walkers and bikers', href: 'https://newjersey.news12.com/hudson-county-wants-to-make-roadways-safer-for-walkers-and-bikers' },
  { date: '2023-06-29', outlet: 'Hudson County View', title: 'Hudson County officials host Jersey City meeting on transportation and street safety', href: 'https://hudsoncountyview.com/hudson-county-officials-host-jersey-city-meeting-on-transportation-and-street-safety/' },
  { date: '2023-05-15', outlet: 'New Jersey Monitor', title: 'Congestion pricing: cleaner air and safer streets for New Jersey', href: 'https://newjerseymonitor.com/2023/05/15/congestion-pricing-cleaner-air-and-safer-streets-for-new-jersey/' },
  { date: '2023-01-06', outlet: 'NJ Spotlight News', title: 'Fatal crashes on the rise in New Jersey', href: 'https://www.njspotlightnews.org/video/fatal-crashes-on-the-rise-in-new-jersey/' },
  { date: '2022-12-16', outlet: 'NJ.com', title: 'Driver who drove away from North Bergen fatal crash says he didn’t see victim in middle of crosswalk', href: 'https://www.nj.com/hudson/2022/12/driver-who-drove-away-from-north-bergen-fatal-crash-says-he-didnt-see-victim-in-middle-of-crosswalk.html' },
  { date: '2022-12-09', outlet: 'NJ Spotlight News', title: 'Proposal to add bike path along Boulevard East and Park Avenue', href: 'https://www.njspotlightnews.org/video/proposal-to-add-bike-path-along-boulevard-east-and-park-avenue/' },
  { date: '2022-12-05', outlet: 'NJ.com', title: 'Look forward, not backward, on Boulevard East plan', href: 'https://www.nj.com/opinion/2022/12/look-forward-not-backward-on-boulevard-east-plan-jersey-journal-editorial.html' },
  { date: '2022-12-01', outlet: 'NJ.com', title: 'Safe streets advocates feel sidelined by limited public inclusion in Boulevard East redesign', href: 'https://www.nj.com/hudson/2022/12/safe-streets-advocates-feel-sidelined-by-limited-public-inclusion-in-boulevard-east-redesign.html' },
  { date: '2022-11-29', outlet: 'NJ.com', title: 'Latest Boulevard East redesign plan ditches bike lanes', href: 'https://www.nj.com/hudson/2022/11/latest-boulevard-east-redesign-plan-ditches-bike-lanes.html' },
  { date: '2022-09-25', outlet: 'NJ.com', title: 'Boulevard East bike lanes: Weehawken open to idea, but what about West New York and North Bergen?', href: 'https://www.nj.com/hudson/2022/09/boulevard-east-bike-lanes-weehawken-open-to-idea-but-what-about-west-new-york-and-north-bergen.html' },
  { date: '2022-09-15', outlet: 'Reporte Hispano', title: 'Ciclistas de Boulevard East piden ciclovía', href: 'https://reportehispano.com/2022/09/ciclistas-de-boulevard-east-piden-ciclovia/' },
  { date: '2022-07-14', outlet: 'TAP into Hoboken', title: 'Cycling Advocates Want Permanent Bike Lane On 14th Street Viaduct', href: 'https://www.tapinto.net/towns/hoboken/sections/green/articles/cycling-advocates-want-permanent-bike-lane-on-14th-street-viaduct' },
  { date: '2022-03-07', outlet: 'HudPost', title: '‘Bike Hudson County’ Group Leading Bike Lane Initiative', href: 'https://hudpost.com/bike-hudson-county-leading-bike-lane-initiative/' },
  { date: '2022-02-28', outlet: 'HudsonTV', title: 'Bike Hudson County Petitioning Mayors For Blvd. East Bike Lanes', href: 'https://hudsontv.com/bike-hudson-county-petitioning-mayors-for-blvd-east-bike-lanes/' },
]

const years = [...new Set(stories.map(s => s.date.slice(0, 4)))]
const { format } = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })

export default function Media() {
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'About' }]} title="HCCS in the news">
        <p className="lede">
          As Hudson County’s leading advocacy organization for better walking, biking, transit and accessibility, Hudson
          County Complete Streets gets regular local media coverage.
        </p>
        <p className="prose">If you are a member of the media, <Link to="/contact">contact us using the web form</Link>.</p>
      </PageHeader>
      <section className="container section">
        <Figure src="/images/media/turnpike-rally.jpg" alt="A crowd at the July 2024 rally against the Turnpike extension widening" large />
      </section>
      {years.map(year => (
        <section key={year} className="container section">
          <h2 className="display display-56 green">{year}</h2>
          <RowList ruled>
            {stories.filter(s => s.date.startsWith(year)).map(s => (
              <Row
                key={s.href}
                head={<div className={css.meta}><span className={css.outlet}>{s.outlet}</span><span className={css.date}>{format(new Date(s.date))}</span></div>}
              >
                <a href={s.href} target="_blank" rel="noreferrer">{s.title} ↗</a>
              </Row>
            ))}
          </RowList>
        </section>
      ))}
    </div>
  )
}

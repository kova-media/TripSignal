// Layover guides (/layovers/[code]) for the airports TripSignal tracks.
//
// Transit facts checked December 14, 2026 against airport, transit
// agency, and visitor sources (listed per airport). Ride times are the
// scheduled or typical times those sources state, not door-to-door.
// No fares, schedules, or attraction hours are published here — those
// change too often to keep honest; the guide sticks to routes, rough
// times, and how much layover you need. Minimum layover figures are
// conservative on purpose: they assume you must exit security, get to
// the city and back, and re-clear security with time to spare.

export const LAYOVER_GUIDES_CHECKED = 'December 14, 2026';

export type LayoverGuide = {
  code: string;
  city: string;
  airportName: string;
  // Conservative minimum layover to leave the airport and come back.
  minLayover: string;
  // One-line verdict for the index.
  verdict: string;
  // How to get into the city.
  gettingIn: string[];
  // What fits in each window. Windows shorter than the minimum say so.
  windows: { hours: string; plan: string }[];
  // Getting back and the security buffer.
  gettingBack: string;
  // Traps specific to this airport.
  watchOut: string[];
  sources: { label: string; url: string }[];
};

export const LAYOVER_GUIDES: LayoverGuide[] = [
  {
    code: 'MCI',
    city: 'Kansas City',
    airportName: 'Kansas City International Airport',
    minLayover: '5 hours',
    verdict: 'No train, but downtown is a short drive — rideshare makes it work.',
    gettingIn: [
      'There is no rail link. RideKC Route 229 runs from the terminal to the East Village Transit Center downtown, roughly hourly, taking about 45 to 60 minutes. On a layover clock that is hard to rely on.',
      'Downtown is about 19 miles by road, a 20 to 25 minute drive in normal traffic. Taxi or rideshare is the realistic way in and out.',
    ],
    windows: [
      { hours: '4 hours', plan: 'Stay at the airport. With no train and an hourly bus, four hours is not enough buffer to leave and return comfortably.' },
      { hours: '8 hours', plan: 'Rideshare downtown for the National WWI Museum and Memorial, or Union Station and Crown Center, with a meal before heading back.' },
      { hours: '12 hours', plan: 'Downtown plus a second stop: the WWI Museum in the morning, then barbecue and a walk around the Crossroads or River Market.' },
    ],
    gettingBack:
      'Leave downtown at least 90 minutes before departure: 25 minutes of driving plus security. MCI has a single terminal, which keeps the walk to your gate short once you are through.',
    watchOut: [
      'The bus is roughly hourly — miss one and your layover plan is gone. Drive or rideshare both ways.',
    ],
    sources: [
      { label: 'Visit KC: getting around Kansas City', url: 'https://www.visitkc.com/articles/traveling-to-kansas-city-and-getting-around/' },
    ],
  },
  {
    code: 'ATL',
    city: 'Atlanta',
    airportName: 'Hartsfield-Jackson Atlanta International Airport',
    minLayover: '5 hours',
    verdict: 'The best rail setup on this list — downtown in about 17 minutes.',
    gettingIn: [
      'MARTA Red and Gold Lines leave from Airport Station inside the Domestic Terminal, between North and South baggage claim. Either line works for downtown: about 16 minutes to Five Points, 17 to Peachtree Center, 22 to Arts Center in Midtown.',
      'The airport sits about 10 to 11 miles south of downtown, and the train beats driving it.',
    ],
    windows: [
      { hours: '4 hours', plan: 'Tight but possible from the Domestic Terminal: train to Peachtree Center, a quick look at Centennial Olympic Park, and straight back. Skip it if you land at the International Terminal.' },
      { hours: '8 hours', plan: 'Georgia Aquarium or the World of Coca-Cola, both a short walk from downtown stations, plus lunch.' },
      { hours: '12 hours', plan: 'Downtown in the morning, then Midtown (Arts Center station) or a BeltLine walk before returning.' },
    ],
    gettingBack:
      'Be on a train back at least 2 hours before departure. ATL is the world\u2019s busiest airport and security lines can be long; the train ride itself is only about 17 minutes, so the buffer is for the checkpoint.',
    watchOut: [
      'The MARTA station is only at the Domestic Terminal. International Terminal arrivals first take a free shuttle (about 15 minutes) to Domestic — that eats layover time in both directions.',
    ],
    sources: [
      { label: 'ATL airport to downtown guide', url: 'https://atlairportguide.com/to/downtown-atlanta/' },
    ],
  },
  {
    code: 'BNA',
    city: 'Nashville',
    airportName: 'Nashville International Airport',
    minLayover: '4 hours',
    verdict: 'Close-in airport — downtown honky-tonks are a short ride away.',
    gettingIn: [
      'No rail. WeGo Route 18 runs from the Ground Transportation Center to WeGo Central downtown: express trips about 20 minutes, local trips 35 to 45 minutes, roughly every 30 minutes during the day.',
      'Downtown and Lower Broadway are about 8 to 9 miles away, a 15 to 25 minute drive. Taxi or rideshare is the dependable option; the bus only works if an express trip lines up.',
    ],
    windows: [
      { hours: '4 hours', plan: 'Rideshare to Lower Broadway, one honky-tonk set and a hot chicken sandwich, then back. Doable because the airport is close.' },
      { hours: '8 hours', plan: 'Lower Broadway plus the Country Music Hall of Fame and Museum, at an unhurried pace.' },
      { hours: '12 hours', plan: 'Add a neighborhood: East Nashville or 12 South for food and shops before an evening flight.' },
    ],
    gettingBack:
      'Leave downtown at least 90 minutes before departure. The drive is short; the buffer covers traffic and security.',
    watchOut: [
      'WeGo Central is several blocks\u2019 walk from Lower Broadway — factor that in if you take the bus.',
    ],
    sources: [
      { label: 'BNA to downtown Nashville', url: 'https://www.nashfaq.com/how-far-is-bna-airport-from-downtown-nashville/' },
    ],
  },
  {
    code: 'CUN',
    city: 'Cancún',
    airportName: 'Cancún International Airport',
    minLayover: '8 hours',
    verdict: 'The hardest exit on this list — immigration, customs, and a long transfer.',
    gettingIn: [
      'No rail. ADO coaches run from the terminals to downtown Cancún; the Hotel Zone is reached by city bus along Blvd. Kukulcán or, realistically on a layover, by taxi or private transfer. Rideshare pickup at the airport is restricted.',
      'The Hotel Zone is roughly 9 to 16 miles away depending on the kilometer marker, a 20 to 35 minute drive; the southern end is closest.',
    ],
    windows: [
      { hours: '4 hours', plan: 'Stay at the airport. Clearing immigration and customs alone can take 30 to 60 minutes, and you would have to re-clear security on return.' },
      { hours: '8 hours', plan: 'A short Hotel Zone beach stop is possible with a pre-booked transfer both ways — Playa Delfines is a public beach with no hotel needed. Keep it simple and close.' },
      { hours: '12 hours', plan: 'Beach time plus lunch in the Hotel Zone, or the El Rey archaeological site at km 18, with a generous buffer for the ride back.' },
    ],
    gettingBack:
      'Be back at the airport at least 3 hours before an international departure. The drive, check-in, and security all have more variance here than at a domestic US airport.',
    watchOut: [
      'Leaving means entering Mexico: passport stamp at immigration, and some nationalities need a visa even for a few hours. Check your entry requirements before planning to leave.',
      'Agree the taxi fare or book the transfer before you ride; do not rely on finding a rideshare at the curb.',
    ],
    sources: [
      { label: 'Cancún airport layover guide', url: 'https://Todoincancun.com/airport-layover/' },
      { label: 'Cancún airport to Hotel Zone', url: 'https://www.cancuniairport.com/cancun-airport-to-cancun-hotel-zone/' },
    ],
  },
  {
    code: 'DEN',
    city: 'Denver',
    airportName: 'Denver International Airport',
    minLayover: '6 hours',
    verdict: 'Great train, long ride — downtown needs a genuinely long layover.',
    gettingIn: [
      'The RTD A Line commuter rail runs from Denver Airport Station (Transit Center, Level 1, by the Westin) to Denver Union Station: 23 miles, about 37 minutes, every 15 minutes during the day.',
      'Driving is 25 to 35 minutes when traffic cooperates, but the single access road makes times volatile. The train is the predictable option.',
    ],
    windows: [
      { hours: '4 hours', plan: 'Stay at the airport. The train alone is about 37 minutes each way before walks and waits.' },
      { hours: '8 hours', plan: 'A Line to Union Station, explore LoDo and the 16th Street promenade, eat, and ride back with buffer.' },
      { hours: '12 hours', plan: 'Downtown plus a museum or a neighborhood like RiNo, still leaving on the train with time to spare.' },
    ],
    gettingBack:
      'Catch a train back at least 2 hours before departure: 37 minutes riding, the walk from the station to security, and DEN\u2019s checkpoint lines.',
    watchOut: [
      'Budget the walk from your gate to the Transit Center — DEN is big, and the station is landside by the Westin.',
    ],
    sources: [
      { label: 'Visit Denver: airport rail', url: 'https://visitdenver.com/welcome/getting-around/airport-rail/' },
    ],
  },
  {
    code: 'DFW',
    city: 'Dallas/Fort Worth',
    airportName: 'Dallas Fort Worth International Airport',
    minLayover: '7 hours',
    verdict: 'Two downtowns, both about 50 minutes by rail — long layovers only.',
    gettingIn: [
      'For downtown Dallas, the DART Orange Line leaves from DFW Airport Terminal A Station (near Entry A10) and runs direct to West End, Akard, St. Paul, and Pearl/Arts District in about 50 to 60 minutes.',
      'For downtown Fort Worth, Trinity Metro TEXRail leaves from Terminal B Station and reaches Fort Worth Central Station in about 49 minutes.',
      'Downtown Dallas is roughly 16 to 20 miles depending on terminal; driving is 25 to 40 minutes off-peak and much longer at rush hour.',
    ],
    windows: [
      { hours: '4 hours', plan: 'Stay airside. Five terminals, a 50-minute rail ride each way, and re-clearing security do not fit in four hours.' },
      { hours: '8 hours', plan: 'Pick one downtown. Dallas: the Arts District or Dealey Plaza area. Fort Worth: Sundance Square. Rail both ways, no improvising.' },
      { hours: '12 hours', plan: 'A fuller downtown visit with a museum and a proper meal, still back on the train with a wide buffer.' },
    ],
    gettingBack:
      'Be on a train back at least 2.5 hours before departure. You still have to get from the rail station to your terminal and re-clear security at one of the largest airports in the country.',
    watchOut: [
      'The free Skylink train connects all five terminals airside, but leaving means exiting security and reaching Terminal A or B landside for the city trains.',
      'Pick Dallas or Fort Worth, not both — they are opposite directions.',
    ],
    sources: [
      { label: 'DFW to downtown Dallas', url: 'https://airport.flights/notes/dfw-to-downtown-dallas' },
    ],
  },
  {
    code: 'LAS',
    city: 'Las Vegas',
    airportName: 'Harry Reid International Airport',
    minLayover: '4 hours',
    verdict: 'One of the easiest airports to leave — the Strip is minutes away.',
    gettingIn: [
      'No rail or monorail serves the airport. RTC buses leave from Terminal 1, Level Zero: the RED LINE and Route 108 reach downtown directly, but neither runs along the Strip — Strip trips need a transfer and take 45 to 75 minutes.',
      'By car it is quick: the south Strip is under 2 miles, mid-Strip about 3 to 5 miles, downtown and Fremont Street about 7 to 8 miles. Drives are typically 10 to 25 minutes outside major events. Taxi or rideshare is the realistic Strip option.',
    ],
    windows: [
      { hours: '4 hours', plan: 'Rideshare to the mid-Strip, see the Bellagio Fountains, grab food, and head back. Very doable by car; not by bus.' },
      { hours: '8 hours', plan: 'Strip plus downtown: Fremont Street Experience, then back with buffer.' },
      { hours: '12 hours', plan: 'A full Vegas sampler — Strip, Fremont, a show or a long meal — while watching event-weekend traffic.' },
    ],
    gettingBack:
      'Leave the Strip at least 90 minutes before departure, more during big events when traffic and rideshare waits spike.',
    watchOut: [
      'Terminal 3 arrivals must shuttle to Terminal 1 for RTC buses.',
      'Older guides name bus routes that no longer serve the airport; current airport buses are the RED LINE and Route 108.',
    ],
    sources: [
      { label: 'Las Vegas airport transfers', url: 'https://www.theusaguides.com/city/las-vegas/airport-transfer/' },
    ],
  },
  {
    code: 'LAX',
    city: 'Los Angeles',
    airportName: 'Los Angeles International Airport',
    minLayover: '7 hours',
    verdict: 'Downtown is far and traffic-exposed — the beach cities are the smarter exit.',
    gettingIn: [
      'Rail does not reach the terminals. A free Metro Connector shuttle runs from each terminal\u2019s arrivals level to LAX/Metro Transit Center, where the Metro K Line runs north to Expo/Crenshaw; change there to the E Line for downtown. Allow 60 to 75 minutes including the shuttle.',
      'The FlyAway bus to Union Station is the simpler downtown option, about 35 to 60 minutes depending on traffic. Taxis and rideshare pick up only at the LAX-it lot beside Terminal 1.',
      'Downtown is about 16 miles away; the beach cities (Manhattan Beach, Santa Monica) are closer than downtown.',
    ],
    windows: [
      { hours: '4 hours', plan: 'Stay at the airport. Nine terminals, a shuttle just to reach transit, and LA traffic make four hours too risky.' },
      { hours: '8 hours', plan: 'Skip downtown: rideshare to Manhattan Beach or Santa Monica Pier for ocean air and food, closer and more forgiving than the downtown run.' },
      { hours: '12 hours', plan: 'Downtown by FlyAway or rail — Grand Central Market, Walt Disney Concert Hall — with a wide buffer, or a relaxed beach day.' },
    ],
    gettingBack:
      'Be heading back at least 2.5 hours before departure, more at peak traffic. LAX security and terminal walks add their own time.',
    watchOut: [
      'The automated people mover linking terminals to the Metro center is built but not yet open (reported delayed to 2027), so every exit starts with a shuttle.',
      'Rideshare and taxi pickup is at the LAX-it lot, not at your terminal curb.',
    ],
    sources: [
      { label: 'LAX airport transfers', url: 'https://www.theusaguides.com/practical/los-angeles-lax-airport-transfer/' },
    ],
  },
  {
    code: 'MCO',
    city: 'Orlando',
    airportName: 'Orlando International Airport',
    minLayover: '6 hours',
    verdict: 'Theme parks are too far for a layover — downtown or I-Drive by car.',
    gettingIn: [
      'There is no useful rail to downtown or the attractions: Brightline leaves the airport station for Miami, and SunRail does not reach the airport.',
      'LYNX buses leave from Terminal A, Level 1: Link 11 to downtown (about 38 to 45 minutes), Link 42 to International Drive, Link 311 to Disney Springs. They are slow local transit; taxi or rideshare is what most layover trips use.',
      'Downtown is roughly 12 miles, International Drive about 14 miles — 25 to 35 minute drives.',
    ],
    windows: [
      { hours: '4 hours', plan: 'Stay at the airport. Nothing worthwhile is close enough to risk it.' },
      { hours: '8 hours', plan: 'Rideshare to Lake Eola Park downtown or ICON Park on International Drive for food and a walk. Not a theme park — gate lines alone can eat the layover.' },
      { hours: '12 hours', plan: 'Downtown plus I-Drive, or a longer I-Drive visit, still leaving a wide buffer for MCO security.' },
    ],
    gettingBack:
      'Be back at the airport at least 2 hours before departure; MCO\u2019s big terminals and family-heavy security lines are the wildcard.',
    watchOut: [
      'A theme park on a layover is a trap: transfer time, parking, entry lines, and the ride back stack up fast.',
    ],
    sources: [
      { label: 'Orlando airport to the city', url: 'https://terminalfox.com/mco/to-city/' },
    ],
  },
  {
    code: 'MIA',
    city: 'Miami',
    airportName: 'Miami International Airport',
    minLayover: '5 hours',
    verdict: 'Downtown is an easy rail hop; Miami Beach is the trap.',
    gettingIn: [
      'The free MIA Mover (Level 3, about 4 minutes) connects to the Miami Intermodal Center, where Metrorail\u2019s Orange Line runs from Miami International Airport Station to Government Center and Brickell downtown in about 15 to 20 minutes.',
      'Miami Beach has no rail: Metrobus Route 150, the Miami Beach Airport Express, runs from the Intermodal Center about every 30 minutes and takes roughly 35 to 50 minutes to Collins Avenue and South Beach.',
      'Downtown and Brickell are about 7 to 8 miles; South Beach about 11 miles.',
    ],
    windows: [
      { hours: '4 hours', plan: 'Brickell by rail for coffee and a walk is feasible from a domestic arrival; skip Miami Beach entirely.' },
      { hours: '8 hours', plan: 'Downtown and Brickell properly — Bayfront Park, food, skyline — or Route 150 to Lincoln Road with discipline about the return bus.' },
      { hours: '12 hours', plan: 'Miami Beach in the morning, Brickell later, back on the train with buffer.' },
    ],
    gettingBack:
      'Be on a train back at least 2 hours before departure. MIA is a large international hub; concourse walks and security take time.',
    watchOut: [
      'Weekend and evening Metrorail patterns can involve a change at Earlington Heights — check current Miami-Dade Transit alerts before counting on a direct train.',
      'Causeway traffic makes the beach return unpredictable by road.',
    ],
    sources: [
      { label: 'Miami airport to the city', url: 'https://terminalfox.com/mia/to-city/' },
      { label: 'Miami airport to Miami Beach', url: 'https://www.citybreakgeek.com/miami/airport-to-miami-beach/' },
    ],
  },
  {
    code: 'ORD',
    city: 'Chicago',
    airportName: "Chicago O'Hare International Airport",
    minLayover: '6 hours',
    verdict: 'A predictable 24-hour train, but the Loop is 40-plus minutes each way.',
    gettingIn: [
      'The CTA Blue Line leaves from O\u2019Hare Station on the lower level of the parking garage, connected by tunnels to Terminals 1 to 3. Terminal 5 arrivals use the free Airport Transit System to Terminal 2 first.',
      'Trains run 24 hours; the ride to the Loop (Clark/Lake, Washington, Monroe, Jackson) takes about 40 to 45 minutes. The airport is about 17 miles northwest of the Loop.',
    ],
    windows: [
      { hours: '4 hours', plan: 'Stay at the airport. The train alone is about an hour and a half round trip before walks and waits.' },
      { hours: '8 hours', plan: 'Blue Line to the Loop: Millennium Park and Cloud Gate, the Chicago Riverwalk, deep-dish, and back.' },
      { hours: '12 hours', plan: 'Loop plus a neighborhood on the Blue Line, like Logan Square, which shortens the ride back.' },
    ],
    gettingBack:
      'Catch a Blue Line train back at least 2 hours before departure: 40 to 45 minutes riding, the tunnel walk, and O\u2019Hare security.',
    watchOut: [
      'Driving the Kennedy Expressway is traffic-exposed; the train is the predictable choice.',
    ],
    sources: [
      { label: "O'Hare to the city", url: 'https://terminalfox.com/ord/to-city/' },
    ],
  },
  {
    code: 'PHX',
    city: 'Phoenix',
    airportName: 'Phoenix Sky Harbor International Airport',
    minLayover: '4 hours',
    verdict: 'One of the closest-in major airports — downtown is genuinely reachable.',
    gettingIn: [
      'The free PHX Sky Train runs 24 hours from Terminals 3 and 4 to the 44th Street Station; a short walk reaches 44th St/Washington, where Valley Metro Rail\u2019s A Line runs westbound to the Downtown Hub. The rail ride is about 16 to 19 minutes; allow 25 to 35 minutes door to door.',
      'By road downtown is roughly 4 to 7 miles depending on terminal, a 10 to 16 minute drive off-peak.',
    ],
    windows: [
      { hours: '4 hours', plan: 'Downtown and back is realistic: Roosevelt Row for coffee and murals, then the train back.' },
      { hours: '8 hours', plan: 'Downtown plus the Heard Museum, reached by the B Line north from the Downtown Hub.' },
      { hours: '12 hours', plan: 'A fuller downtown day, or Tempe by light rail, with heat-aware pacing in summer.' },
    ],
    gettingBack:
      'Leave downtown at least 90 minutes before departure. The Sky Train is 24 hours, but light rail thins out late at night.',
    watchOut: [
      'Extreme summer heat makes walking downtown punishing — plan shade, water, and short walks.',
      'Terminals 3 and 4 connect only landside via the Sky Train; switching terminals means re-clearing security.',
    ],
    sources: [
      { label: 'Phoenix airport to the city', url: 'https://terminalfox.com/phx/to-city/' },
    ],
  },
  {
    code: 'SEA',
    city: 'Seattle',
    airportName: 'Seattle-Tacoma International Airport',
    minLayover: '6 hours',
    verdict: 'Straightforward light rail, 38 minutes to downtown.',
    gettingIn: [
      'Sound Transit\u2019s Link 1 Line leaves from SeaTac/Airport Station, reached via the 4th-floor skybridge through the parking garage (a free Train-to-Plane shuttle also runs). Northbound trains take about 35 minutes to Pioneer Square and 38 minutes to Westlake downtown, roughly every 8 to 10 minutes during the day.',
      'The airport is about 14 miles south of downtown; driving is 23 to 30 minutes in light traffic.',
    ],
    windows: [
      { hours: '4 hours', plan: 'Stay at the airport. The train is about 38 minutes each way plus the garage walk.' },
      { hours: '8 hours', plan: 'Link to Westlake for Pike Place Market, then back with buffer.' },
      { hours: '12 hours', plan: 'Pike Place plus the Space Needle and Seattle Center via the monorail from Westlake.' },
    ],
    gettingBack:
      'Catch a train back at least 2 hours before departure. Link does not run all night — roughly 5 a.m. to 1 a.m., with a later Sunday start — so check the last trains for late layovers.',
    watchOut: [
      'The station walk through the parking garage adds real minutes; do not budget the train ride alone.',
    ],
    sources: [
      { label: 'Seattle airport to the city', url: 'https://terminalfox.com/sea/to-city/' },
    ],
  },
  {
    code: 'SFO',
    city: 'San Francisco',
    airportName: 'San Francisco International Airport',
    minLayover: '5 hours',
    verdict: 'BART runs straight downtown in about 30 minutes — one of the easier big-city exits.',
    gettingIn: [
      'The BART station is inside the International Terminal, on the Departures/Ticketing Level, G Gates side. From Terminals 1, 2, and 3, ride the free AirTrain to the Garage G/BART Station stop.',
      'BART puts downtown San Francisco at about a 30-minute ride. Powell Street serves Union Square; Montgomery Street and Embarcadero serve the Financial District and Ferry Building. No change of train needed.',
      'AirTrain is free and runs 24 hours; the Red Line loops the terminals, garages, and BART station.',
    ],
    windows: [
      { hours: '4 hours', plan: 'Stay at the airport. Thirty minutes on BART each way, plus AirTrain, walks, and re-clearing security, leaves too little usable time downtown.' },
      { hours: '8 hours', plan: 'BART to Embarcadero for the Ferry Building and waterfront, or Powell Street for Union Square and Chinatown, with a meal before riding back.' },
      { hours: '12 hours', plan: 'Downtown plus the northern waterfront: Ferry Building, Embarcadero, and Fisherman’s Wharf or PIER 39, still back on BART with a wide buffer.' },
    ],
    gettingBack:
      'Be on a BART train back at least 2 hours before departure: about 30 minutes riding, the AirTrain to your terminal if you are not flying from the International Terminal, and security.',
    watchOut: [
      'BART does not run all night and starts later on Sunday mornings — check the last trains back before planning a late return.',
      'The Golden Gate Bridge is not downtown and not a walk from a BART station; do not try to squeeze it into a short window.',
      'International arrivals: immigration and customs come before any of this — add that time to the minimum.',
    ],
    sources: [
      { label: 'SFO public transit', url: 'https://www.flysfo.com/to-from/public-transit' },
      { label: 'BART guide to SFO', url: 'https://www.bart.gov/sites/default/files/docs/SFOguide102721.pdf' },
    ],
  },
  {
    code: 'JFK',
    city: 'New York City',
    airportName: 'John F. Kennedy International Airport',
    minLayover: '6 hours',
    verdict: 'AirTrain plus LIRR reaches Midtown in about 30 minutes — if the layover is long enough for JFK itself.',
    gettingIn: [
      'Every rail trip starts with AirTrain JFK, which links all terminals to Jamaica and Howard Beach stations. Riding between terminals is free; the fare is charged only at Jamaica or Howard Beach.',
      'Fastest to Manhattan: AirTrain to Jamaica, then the Long Island Rail Road to Penn Station or Grand Central Madison. The airport puts the whole trip at about 30 minutes.',
      'By subway: the E from Jamaica reaches the Penn Station area in about 50 minutes; the A from Howard Beach reaches Lower Manhattan in about 60 minutes.',
    ],
    windows: [
      { hours: '4 hours', plan: 'Stay at the airport. Terminal walks, the AirTrain, a transfer at Jamaica or Howard Beach, and re-clearing JFK security do not fit in four hours.' },
      { hours: '8 hours', plan: 'LIRR to Grand Central or Penn Station, then one Midtown cluster: Grand Central Terminal, Bryant Park, and Times Square, with a meal before heading back.' },
      { hours: '12 hours', plan: 'Midtown plus the south end of Central Park, or a Lower Manhattan day via the A train — pick one end of Manhattan, not both.' },
    ],
    gettingBack:
      'Leave Manhattan at least 2.5 hours before departure. The trains are the predictable part; the AirTrain transfer, terminal walk, and JFK security lines are where the buffer goes.',
    watchOut: [
      'Jamaica and Howard Beach are different branches — board the AirTrain for the station your Manhattan plan needs.',
      'Returning via Howard Beach, take a Far Rockaway-bound A train; Lefferts Blvd A trains do not stop there.',
      'Road times to JFK are traffic- and construction-exposed; the airport itself pushes mass transit. International arrivals should add immigration and customs time to the minimum.',
    ],
    sources: [
      { label: 'JFK public transportation', url: 'https://www.jfkairport.com/transportation/public-transport' },
    ],
  },
];

export function getLayoverGuide(code: string): LayoverGuide | null {
  const normalized = code.trim().toUpperCase();
  return LAYOVER_GUIDES.find((guide) => guide.code === normalized) ?? null;
}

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

export const LAYOVER_GUIDES_CHECKED = 'December 15, 2026';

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

// Expansion guides researched Dec 15, 2026 (official airport/transit sources per guide).
const EXPANSION_GUIDES: LayoverGuide[] = [
  {
    "code": "ABQ",
    "city": "Albuquerque",
    "airportName": "Albuquerque International Sunport",
    "minLayover": "4 hours",
    "verdict": "Close-in airport with a free downtown bus; Old Town and Nob Hill are realistic on medium layovers.",
    "gettingIn": [
      "ABQ RIDE Route 50 Airport / Downtown from the lower level at the west end of the shuttle island (look for bus stop signs); ABQ RIDE service is zero-fare, and the city lists service from the Sunport about every half hour.",
      "Check the current Route 50 schedule for your day of week before relying on it, especially Sundays."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Bus downtown to Alvarado Transportation Center area, walk Central Avenue / downtown sights and grab New Mexican food, then bus back."
      },
      {
        "hours": "8 hours",
        "plan": "Old Town Albuquerque: plaza, San Felipe de Neri Church exterior, shops and a museum (check hours), via downtown bus connections or a short rideshare."
      },
      {
        "hours": "12 hours",
        "plan": "Add the Sandia Peak Tramway area or Nob Hill / Route 66 stretch; the tram is weather-dependent and needs a taxi/rideshare, so keep a wide return buffer."
      }
    ],
    "gettingBack": "Route 50 from downtown back to the Sunport lower level, or taxi/rideshare from Door 2 / Door 7 areas in reverse; confirm the last bus for your day.",
    "watchOut": [
      "Route 250 airport express no longer operates; Route 50 is the airport bus.",
      "Altitude and sun are real factors for walking; carry water."
    ],
    "sources": [
      {
        "label": "City of Albuquerque: ABQ RIDE Routes & Schedules",
        "url": "https://www.cabq.gov/transit/routes-and-schedules?utm_source=website&utm_medium=homepage&utm_content=bus-schedules&utm_campaign=quick-links-bus-schedules"
      },
      {
        "label": "City of Albuquerque: Popular Destinations / Airport",
        "url": "https://www.cabq.gov/transit/rider-resources/albuquerque-destinations"
      }
    ]
  },
  {
    "code": "ALB",
    "city": "Albany",
    "airportName": "Albany International Airport",
    "minLayover": "6 hours",
    "verdict": "Downtown Albany is doable, but the direct bus is a sparse weekday commuter service; many layovers are better by taxi/rideshare or staying put.",
    "gettingIn": [
      "CDTA Route 737 Corporate Woods - Airport runs between Albany International Airport and downtown Albany (State/Downtown Station, Lark/Library area); check the CDTA schedule, as departures are limited and weekday-oriented.",
      "Taxi/rideshare from the terminal is the flexible option when Route 737 does not line up; confirm pickup points at the airport."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Stay at ALB unless you take a taxi/rideshare straight to the Empire State Plaza / State Capitol exteriors and back with no dawdling."
      },
      {
        "hours": "8 hours",
        "plan": "New York State Capitol and Empire State Plaza area, New York State Museum (check hours), and lunch on Lark Street or downtown."
      },
      {
        "hours": "12 hours",
        "plan": "Add the Albany Institute of History & Art or a Hudson River waterfront walk, returning well before evening bus service ends."
      }
    ],
    "gettingBack": "Route 737 from downtown back to the airport if a departure fits, otherwise taxi/rideshare; never plan on a late-evening or weekend bus without checking CDTA first.",
    "watchOut": [
      "Route 737 has only a handful of departures; a missed bus likely means a taxi.",
      "Winter weather can slow the road trip back to the airport."
    ],
    "sources": [
      {
        "label": "CDTA Route 737 Corporate Woods - Airport",
        "url": "https://www.cdta.org/schedules-route-detail?route_id=737"
      }
    ]
  },
  {
    "code": "ANC",
    "city": "Anchorage",
    "airportName": "Ted Stevens Anchorage International Airport",
    "minLayover": "4 hours",
    "verdict": "Good for a downtown Anchorage stretch on a medium layover; scenery is the payoff, weather is the variable.",
    "gettingIn": [
      "People Mover Route 40 connects downtown Anchorage and the airport via Spenard Road; stop is on the South Terminal lower level outside baggage claim (from the North Terminal, take the free airport shuttle to the South Terminal).",
      "Buses about every 15 minutes at peak weekday times and every 30 minutes evenings/weekends per the airport; single ride $2.00, day pass $5.00, exact fare for cash."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Route 40 downtown for a walk around Town Square / 4th Avenue and the coastal viewpoint near Resolution Park if weather allows, then bus back."
      },
      {
        "hours": "8 hours",
        "plan": "Anchorage Museum (check hours) plus downtown shops and the Tony Knowles Coastal Trail near Westchester Lagoon, weather permitting."
      },
      {
        "hours": "12 hours",
        "plan": "Add Alaska Native Heritage Center by bus/taxi (check hours and seasonal operation) or a longer Coastal Trail walk; in summer, use the long daylight, in winter plan for darkness and cold."
      }
    ],
    "gettingBack": "Route 40 (or Route 65) from downtown to the South Terminal lower level; evening and weekend buses are less frequent, so check People Mover schedules.",
    "watchOut": [
      "Weekend/evening bus frequency drops; do not assume a bus is coming soon.",
      "Weather and daylight swing hard by season; dress for conditions, not the terminal."
    ],
    "sources": [
      {
        "label": "ANC: Public Transportation",
        "url": "https://dot.alaska.gov/anc/passengers-public-transportation.shtml"
      }
    ]
  },
  {
    "code": "AUS",
    "city": "Austin",
    "airportName": "Austin-Bergstrom International Airport",
    "minLayover": "6 hours",
    "verdict": "A straightforward bus layover for downtown, the Capitol and Lady Bird Lake, with traffic as the main variable.",
    "gettingIn": [
      "CapMetro Route 20 Manor Road/Riverside starts at the airport stop on the lower level outside baggage claim, travels via Riverside Drive, and stops downtown and at the University of Texas campus.",
      "CapMetro puts the Route 20 ride to downtown at about 35 minutes and lists Route 483 Night Owl for after-midnight airport service."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Stay at the airport; a downtown round trip by bus leaves too little margin."
      },
      {
        "hours": "8 hours",
        "plan": "Route 20 downtown for Lady Bird Lake, Congress Avenue and a meal, then return on the same route."
      },
      {
        "hours": "12 hours",
        "plan": "Add the Texas Capitol or South Congress, using local buses or walking, and set a hard time to be back at a Route 20 stop."
      }
    ],
    "gettingBack": "Route 20 toward the airport from downtown; late at night, check whether Route 483 is the operating option.",
    "watchOut": [
      "Austin traffic can stretch bus and rideshare returns, especially around events and rush hour.",
      "Summer heat makes midday walking plans harder than they look on a map.",
      "Confirm the airport bus stop location on the lower level before you leave the terminal area."
    ],
    "sources": [
      {
        "label": "CapMetro: Airport Service",
        "url": "https://www.capmetro.org/airport"
      }
    ]
  },
  {
    "code": "BDL",
    "city": "Hartford, Connecticut",
    "airportName": "Bradley International Airport",
    "minLayover": "5 hours",
    "verdict": "Hartford is an easy bus trip; Springfield is also possible, but pick one city and protect the return.",
    "gettingIn": [
      "CTtransit 30-Bradley Flyer from Terminal A baggage claim Door 6 to downtown Hartford and Union Station.",
      "Taxi or rideshare to Hartford, or CTtransit Route 24 to Windsor Locks station for Hartford Line trains."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Stay at the airport or take a car for a brief Hartford riverfront stop; the bus round trip is tight."
      },
      {
        "hours": "8 hours",
        "plan": "Take the Bradley Flyer to Hartford for the Wadsworth Atheneum area, State Capitol, and Bushnell Park."
      },
      {
        "hours": "12 hours",
        "plan": "Do Hartford in depth or use the Hartford Line toward Springfield or New Haven only if train times clearly fit."
      }
    ],
    "gettingBack": "Bradley Flyer back from Hartford or taxi/rideshare; check the bus timetable before a late return.",
    "watchOut": [
      "There is no rail station inside the terminal; Windsor Locks station requires a bus or car.",
      "Priority Pass access to Escape Lounge may require pre-booking.",
      "A reported USO lounge could not be verified from official sources, so it is excluded."
    ],
    "sources": [
      {
        "label": "Bradley Airport - Public Transportation",
        "url": "https://bradleyairport.com/directions-parking/public/"
      },
      {
        "label": "Priority Pass - Escape Lounges BDL",
        "url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/bradley-international/bdl-escape-lounges"
      }
    ]
  },
  {
    "code": "BHM",
    "city": "Birmingham",
    "airportName": "Birmingham-Shuttlesworth International Airport",
    "minLayover": "5 hours",
    "verdict": "Close to downtown, but there is no scheduled airport bus; the booked MAX On-Demand van or a car ride decides feasibility.",
    "gettingIn": [
      "MAX On-Demand shared rides to/from the airport: book in the MAX Connect / Birmingham On-Demand app or by phone, pickup at the MAX Transit location outside baggage claim on the ground floor, $1.50 per person with additional passengers $0.75 each.",
      "MAX On-Demand operates Monday-Saturday, 5 a.m.-9 p.m. per MAX Transit; there is no Sunday airport van service, so use taxi/rideshare then."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Tight: pre-book MAX On-Demand to Central Station, short downtown walk around Railroad Park, then booked ride back; otherwise stay at BHM."
      },
      {
        "hours": "8 hours",
        "plan": "Birmingham Civil Rights Institute and 16th Street Baptist Church area (check hours/tickets), Railroad Park, and lunch downtown."
      },
      {
        "hours": "12 hours",
        "plan": "Add Vulcan Park and Museum for city views or the Birmingham Museum of Art (check hours), returning before MAX On-Demand ends at 9 p.m."
      }
    ],
    "gettingBack": "Book MAX On-Demand from Central Station (1601 Morris Ave.) or the East Side zone back to the terminal, or taxi/rideshare from downtown; book the return before you start sightseeing.",
    "watchOut": [
      "No fixed-route MAX bus serves the terminal; do not wait at a bus stop expecting one.",
      "MAX On-Demand ends at 9 p.m. and does not run Sundays."
    ],
    "sources": [
      {
        "label": "MAX Transit: Airport Service",
        "url": "https://maxtransit.org/airport-service/"
      },
      {
        "label": "MAX Transit: On Demand",
        "url": "https://maxtransit.org/ondemand/"
      }
    ]
  },
  {
    "code": "BOI",
    "city": "Boise",
    "airportName": "Boise Airport",
    "minLayover": "4 hours",
    "verdict": "Very close to downtown with frequent weekday buses; an easy Greenbelt-and-downtown layover Monday-Saturday.",
    "gettingIn": [
      "Valley Regional Transit Route 3 Vista is the most frequent and direct airport-downtown connection, every 15 minutes at peak and every 30 minutes off-peak on weekdays, to Main Street Station.",
      "Routes 2 Broadway (via Boise State) and 20 Orchard also serve the airport front door; check VRT for Saturday service and note there is no Sunday airport bus."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Route 3 downtown: Idaho State Capitol area, 8th Street dining, and a short Boise River Greenbelt walk near Julia Davis Park, then bus back."
      },
      {
        "hours": "8 hours",
        "plan": "Downtown plus the Basque Block, Idaho State Museum or Boise Art Museum in Julia Davis Park (check hours), lunch downtown."
      },
      {
        "hours": "12 hours",
        "plan": "Add a longer Greenbelt ride/walk or the Boise Foothills trails via Route 20 area access, keeping the return bus time fixed."
      }
    ],
    "gettingBack": "Route 3 or 2 from Main Street Station back to the airport; evening service thins out, so check the last departure for your day.",
    "watchOut": [
      "No Sunday airport bus service; Sunday layovers need taxi/rideshare.",
      "Saturday buses are less frequent than weekday peak service."
    ],
    "sources": [
      {
        "label": "Valley Regional Transit: Boise Airport Service",
        "url": "https://www.valleyregionaltransit.org/how-to-ride/boise-airport-service/"
      }
    ]
  },
  {
    "code": "BOS",
    "city": "Boston",
    "airportName": "Boston Logan International Airport",
    "minLayover": "5 hours",
    "verdict": "Excellent layover airport. Downtown is across the harbor and transit picks up at the terminals.",
    "gettingIn": [
      "MBTA Silver Line SL1 runs directly between all Logan terminals and South Station; Massport says the airport-to-downtown trip is free and includes a free Red Line transfer.",
      "For the Blue Line, take a free Massport on-airport shuttle (Routes 22, 33, 55 or 66) to Airport Station, then ride toward Bowdoin for Aquarium, State and Government Center."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "A quick Seaport or South Station-area walk and meal is feasible if security lines are normal; do not cross the whole city."
      },
      {
        "hours": "8 hours",
        "plan": "Blue Line to Aquarium for Faneuil Hall, the Freedom Trail start and the North End, then return the same way."
      },
      {
        "hours": "12 hours",
        "plan": "Add Boston Common and the Public Garden or Back Bay, keeping one transit route back to Logan in mind."
      }
    ],
    "gettingBack": "SL1 from South Station to your terminal, or Blue Line to Airport Station plus the free Massport shuttle to your terminal.",
    "watchOut": [
      "SL1 is a bus and can slow in tunnel traffic; the Blue Line avoids road traffic but needs the shuttle transfer.",
      "Check MBTA alerts for Blue Line or Silver Line disruptions before leaving.",
      "Harbor weather can make waterfront walks colder and windier than downtown."
    ],
    "sources": [
      {
        "label": "Massport: Public Transportation to Logan",
        "url": "https://www.massport.com/logan-airport/getting-to-logan/public-transportation"
      }
    ]
  },
  {
    "code": "BUF",
    "city": "Buffalo",
    "airportName": "Buffalo Niagara International Airport",
    "minLayover": "5 hours",
    "verdict": "Worth leaving for downtown and Canalside; Niagara Falls needs a much longer window.",
    "gettingIn": [
      "NFTA-Metro Route 24 Genesee serves the airport toward downtown Buffalo; check NFTA for the current timetable.",
      "Taxi and rideshare pick up at the terminal ground transportation area for a direct ride downtown."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Only by car: Canalside and the downtown waterfront for a short walk and a meal, then return immediately. The local bus is too slow to risk on this window."
      },
      {
        "hours": "8 hours",
        "plan": "Downtown Buffalo and Canalside, plus Elmwood Village or the AKG Art Museum area if timing allows."
      },
      {
        "hours": "12 hours",
        "plan": "Add Niagara Falls State Park by car or a planned bus connection, allowing generous time for the return to BUF; do not attempt the falls on a short layover."
      }
    ],
    "gettingBack": "Return on NFTA Route 24 toward the airport if the timetable fits, otherwise taxi or rideshare; re-clear security with buffer.",
    "watchOut": [
      "There is no rail station at the airport.",
      "Route 24 is a local bus with many stops, so allow substantially more time than driving."
    ],
    "sources": [
      {
        "label": "NFTA Route 24 Genesee",
        "url": "https://metro.nfta.com/schedules/route/24"
      },
      {
        "label": "NFTA how to ride guide",
        "url": "https://metro.nfta.com/getting-around/guides/how-ride-guide"
      }
    ]
  },
  {
    "code": "BWI",
    "city": "Baltimore / Washington",
    "airportName": "Baltimore/Washington International Thurgood Marshall Airport",
    "minLayover": "6 hours",
    "verdict": "Strong rail layover, with a choice: Baltimore is the easier half-day; Washington needs a longer window and timetable discipline.",
    "gettingIn": [
      "MTA Light Rail boards outside Door 19 on the Arrivals/Lower Level; BWI puts the ride to downtown Baltimore at about 30 minutes, with Camden Yards, Convention Center and Inner Harbor-area stops.",
      "For MARC Penn Line or Amtrak to Baltimore Penn Station or Washington Union Station, take the free shuttle to BWI Rail Station."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Stay at the airport, or at most a very focused Inner Harbor out-and-back if trains line up perfectly."
      },
      {
        "hours": "8 hours",
        "plan": "Light Rail to Camden Yards, walk to the Inner Harbor and Federal Hill or Fells Point, then ride back."
      },
      {
        "hours": "12 hours",
        "plan": "Either do Baltimore properly with the National Aquarium area and Fells Point, or take MARC/Amtrak to Washington Union Station for the National Mall; do not try both cities."
      }
    ],
    "gettingBack": "Light Rail from downtown Baltimore to the BWI terminal station, or MARC/Amtrak to BWI Rail Station plus the free terminal shuttle.",
    "watchOut": [
      "Light Rail and MARC are different systems with different stations at BWI; do not mix up Door 19 with the rail-station shuttle.",
      "Weekend and holiday rail frequencies are thinner; check MTA and MARC schedules.",
      "Washington trips depend on train times in both directions, not just distance."
    ],
    "sources": [
      {
        "label": "BWI: Transit",
        "url": "https://bwiairport.com/to-from-bwi/transportation/transit/"
      }
    ]
  },
  {
    "code": "BZN",
    "city": "Bozeman, Montana",
    "airportName": "Bozeman Yellowstone International Airport",
    "minLayover": "4 hours",
    "verdict": "Downtown Bozeman is a short drive and works well; Yellowstone and Big Sky are not layover trips unless the window is very long and transport is pre-booked.",
    "gettingIn": [
      "Taxi, rideshare, hotel shuttle, or rental car to downtown Bozeman.",
      "Do not assume a direct public bus from the terminal; Streamline service in the Bozeman/Belgrade area does not reliably serve the airport curb in current sources."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Car to Main Street Bozeman for a meal and short walk, then return."
      },
      {
        "hours": "8 hours",
        "plan": "Add the Museum of the Rockies or Montana State University area and a slower Main Street stop."
      },
      {
        "hours": "12 hours",
        "plan": "Use a rental car for a Gallatin Valley outing or a pre-booked Big Sky shuttle only if the return is fixed and weather is clear; Yellowstone needs more margin."
      }
    ],
    "gettingBack": "Taxi, rideshare, shuttle, or rental car back; pre-arrange the return in winter or late evening.",
    "watchOut": [
      "No passenger or Priority Pass lounge was found.",
      "Public-bus information conflicts across secondary sources; treat terminal bus service as unverified.",
      "Winter weather and wildlife on rural roads can delay returns from Big Sky or Yellowstone."
    ],
    "sources": [
      {
        "label": "Bozeman airport guide",
        "url": "https://www.honestairport.com/airports/bzn"
      },
      {
        "label": "Bozeman airport FAQ",
        "url": "https://www.airportsdata.net/airport-BZN-faqs/"
      }
    ]
  },
  {
    "code": "CAE",
    "city": "Columbia",
    "airportName": "Columbia Metropolitan Airport",
    "minLayover": "5 hours",
    "verdict": "Doable for downtown Columbia; bus frequency is the limiting factor.",
    "gettingIn": [
      "The COMET Route 91 Springdale/Cayce serves the airport toward COMET Central/downtown; check the current COMET guidebook for the day's trips.",
      "Taxi and rideshare pick up outside lower-level baggage claim."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Downtown Main Street and the South Carolina State House grounds for a short walk and meal."
      },
      {
        "hours": "8 hours",
        "plan": "Add the South Carolina State Museum or Columbia Museum of Art and the Vista district."
      },
      {
        "hours": "12 hours",
        "plan": "Combine a museum, the Vista/Five Points, and Riverfront Park area by car/rideshare or carefully timed buses."
      }
    ],
    "gettingBack": "COMET back to the airport stop if scheduled, otherwise taxi/rideshare.",
    "watchOut": [
      "Airport bus trips are infrequent; verify direction and weekend service.",
      "Older guides name different COMET route numbers."
    ],
    "sources": [
      {
        "label": "The COMET route guidebook",
        "url": "https://catchthecometsc.gov/wp-content/uploads/2026/04/comet-route-booklet-A5-2026May.pdf"
      }
    ]
  },
  {
    "code": "CHS",
    "city": "Charleston",
    "airportName": "Charleston International Airport",
    "minLayover": "5 hours",
    "verdict": "One of the better layover cities in this chunk: the historic peninsula rewards even a half day.",
    "gettingIn": [
      "CARTA provides scheduled bus service from outside baggage claim to Downtown Charleston; check CARTA for the current route and timetable.",
      "Taxis wait in the center median outside baggage claim, with a starter who quotes the rate by destination; rideshare is also available at the terminal."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "By taxi or rideshare only: a focused walk around Marion Square, King Street, and the City Market area, then head straight back."
      },
      {
        "hours": "8 hours",
        "plan": "Historic peninsula loop: King Street, the Battery and White Point Garden, Rainbow Row, and Waterfront Park, with a sit-down meal."
      },
      {
        "hours": "12 hours",
        "plan": "Add a museum or historic house, or cross to Mount Pleasant for Patriots Point, keeping the return trip to North Charleston in hand."
      }
    ],
    "gettingBack": "Return by CARTA bus toward the airport if service is still running, otherwise taxi or rideshare; re-clear security with buffer.",
    "watchOut": [
      "The airport is in North Charleston, not on the peninsula, so every plan includes a real transfer each way.",
      "Bus service ends in the evening; verify the last departure before relying on it."
    ],
    "sources": [
      {
        "label": "Charleston International ground transportation",
        "url": "https://iflychs.com/passengers/ground-transportation/"
      }
    ]
  },
  {
    "code": "CID",
    "city": "Cedar Rapids",
    "airportName": "The Eastern Iowa Airport",
    "minLayover": "5 hours",
    "verdict": "Straightforward downtown trip by city bus or car.",
    "gettingIn": [
      "Cedar Rapids Transit Route 11 serves the Eastern Iowa Airport; check the city schedule for current times.",
      "Taxi, rideshare, and rental cars are available at the terminal."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Downtown Cedar Rapids and the Cedar River / Czech Village area for a meal and short walk."
      },
      {
        "hours": "8 hours",
        "plan": "Add the National Czech & Slovak Museum & Library or Cedar Rapids Museum of Art."
      },
      {
        "hours": "12 hours",
        "plan": "Combine downtown museums with NewBo City Market area and a neighborhood meal."
      }
    ],
    "gettingBack": "Route 11 back to the terminal if timing fits, otherwise taxi/rideshare.",
    "watchOut": [
      "City bus service is daytime-focused and reduced on weekends; verify the return trip before leaving.",
      "Winter weather can affect bus and road returns."
    ],
    "sources": [
      {
        "label": "Cedar Rapids Transit Route 11",
        "url": "https://www.cedar-rapids.org/residents/city_buses/route_11.php"
      }
    ]
  },
  {
    "code": "CLE",
    "city": "Cleveland",
    "airportName": "Cleveland Hopkins International Airport",
    "minLayover": "4 hours",
    "verdict": "Worth leaving: the Red Line makes downtown one of the easiest airport escapes in this chunk.",
    "gettingIn": [
      "RTA Red Line trains run from the station on the lower level of the main terminal to Tower City in downtown Cleveland; the airport lists the trip at less than 30 minutes with trains every 15 minutes for most of the day.",
      "Taxi and rideshare are available at the terminal for a direct ride."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Red Line to Tower City, then Public Square and East 4th Street for a meal and a short walk before returning."
      },
      {
        "hours": "8 hours",
        "plan": "Add the Rock and Roll Hall of Fame and lakefront, or West Side Market in Ohio City via the West 25th station."
      },
      {
        "hours": "12 hours",
        "plan": "Combine downtown and the lakefront with University Circle museums, reachable by continuing on the Red Line."
      }
    ],
    "gettingBack": "Return on the Red Line toward the Airport station; buy fare before boarding, as the line uses proof of payment.",
    "watchOut": [
      "Check the last Red Line departure for late-evening returns.",
      "Lakefront weather can be much colder and windier than at the airport."
    ],
    "sources": [
      {
        "label": "Cleveland Hopkins public transportation",
        "url": "https://www.clevelandairport.com/parking-transportation/ground-transportation/public-transportation"
      }
    ]
  },
  {
    "code": "CLT",
    "city": "Charlotte",
    "airportName": "Charlotte Douglas International Airport",
    "minLayover": "5 hours",
    "verdict": "Good for Uptown on a medium layover; no rail at the airport, but the Sprinter bus is direct.",
    "gettingIn": [
      "CATS Sprinter bus between CLT and the Charlotte Transportation Center in Uptown/Center City: $2.50 per ride, every 30 minutes on weekdays per CATS, with service into the early morning hours listed by CATS.",
      "CATS Route 60 connects the airport to the Blue Line at Tyvola Station every 30 minutes, 7 days a week, for South End and beyond."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Tight: Sprinter to Uptown, short walk around Trade/Tryon and Romare Bearden Park, then bus back; only with checked-through bags and an on-time arrival."
      },
      {
        "hours": "8 hours",
        "plan": "Uptown museums and parks: NASCAR Hall of Fame or Mint Museum Uptown (check hours), Romare Bearden Park, and lunch Uptown."
      },
      {
        "hours": "12 hours",
        "plan": "Add South End via the Blue Line for food and shops, or NoDa for arts; return via Sprinter or Route 60 with buffer."
      }
    ],
    "gettingBack": "Sprinter from Charlotte Transportation Center to CLT, or Route 60 from Tyvola Station; check CATS schedules for weekend frequency and last trips.",
    "watchOut": [
      "The Lynx Blue Line does not serve the airport directly; you need a bus first.",
      "CLT is a major connecting hub; security lines can surge between banks."
    ],
    "sources": [
      {
        "label": "CATS Sprinter: Airport Connector",
        "url": "https://www.charlottenc.gov/CATS/Ride/Bus/CATS-Sprinter-Airport-Connector"
      }
    ]
  },
  {
    "code": "CMH",
    "city": "Columbus",
    "airportName": "John Glenn Columbus International Airport",
    "minLayover": "5 hours",
    "verdict": "Worth leaving on a longer layover for the Short North, German Village, and the Scioto Mile.",
    "gettingIn": [
      "COTA Line 7 Mt Vernon serves the airport baggage claim stop toward downtown; only some Line 7 trips serve the airport, so check the COTA timetable for airport trips.",
      "Taxi and rideshare pick up on the ground transportation level for a direct ride downtown."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "By car only: downtown and the Scioto Mile riverfront for a walk and a meal, then return."
      },
      {
        "hours": "8 hours",
        "plan": "Short North arts district and North Market, plus the Ohio Statehouse area downtown."
      },
      {
        "hours": "12 hours",
        "plan": "Add German Village and the Book Loft area, or COSI on the riverfront, with time for a second neighborhood."
      }
    ],
    "gettingBack": "Return on a COTA Line 7 bus signed for the Airport, not Easton, or by taxi or rideshare; re-clear security with buffer.",
    "watchOut": [
      "Do not rely on old AirConnect airport-express information; verify current COTA airport service before travel.",
      "Each concourse has its own security checkpoint, so allow time to reach the correct one."
    ],
    "sources": [
      {
        "label": "Fly Columbus taxis, shuttles and rideshare",
        "url": "https://flycolumbus.com/passengers/taxis-shuttles-rideshare/"
      },
      {
        "label": "COTA Line 7 timetable",
        "url": "https://cota.com/timetables/7.pdf"
      }
    ]
  },
  {
    "code": "COS",
    "city": "Colorado Springs",
    "airportName": "Colorado Springs Airport",
    "minLayover": "5 hours",
    "verdict": "Worth leaving for downtown or Garden of the Gods on a longer layover; the airport bus is limited, so a car ride is the reliable option.",
    "gettingIn": [
      "Taxi, rideshare, rental car and shuttles use the Ground Transportation Center; downtown is a short drive southeast-to-northwest across the city.",
      "Mountain Metro Route 37 serves the airport area and connects with the wider bus network — check the current timetable before relying on it, as service is limited."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Stay close: ride downtown for a walk around the U.S. Olympic & Paralympic Museum area and a meal, then head straight back."
      },
      {
        "hours": "8 hours",
        "plan": "Garden of the Gods for the red-rock formations and short trails, plus downtown Colorado Springs for food."
      },
      {
        "hours": "12 hours",
        "plan": "Garden of the Gods, Manitou Springs and downtown at an unhurried pace; Pikes Peak itself is a full-day commitment, not a layover add-on."
      }
    ],
    "gettingBack": "Return by taxi/rideshare or rental car and allow time to re-clear security; do not build the return around an infrequent bus.",
    "watchOut": [
      "Airport bus service is limited and may not line up with your flights.",
      "Altitude and fast-changing mountain weather can affect outdoor plans."
    ],
    "sources": [
      {
        "label": "City of Colorado Springs — Mountain Metro routes",
        "url": "https://coloradosprings.gov/mountain-metro/page/route-information"
      },
      {
        "label": "Priority Pass — COS lounges",
        "url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/colorado-springs"
      }
    ]
  },
  {
    "code": "CVG",
    "city": "Cincinnati",
    "airportName": "Cincinnati/Northern Kentucky International Airport",
    "minLayover": "5 hours",
    "verdict": "Worth leaving: a frequent airport bus makes downtown Cincinnati and the riverfront easy.",
    "gettingIn": [
      "TANK Route 2X Airporter runs between the terminal baggage claim level and downtown Cincinnati stops including 5th at Elm and Government Square; check TANK for the current timetable.",
      "Taxi and rideshare pick up at Ground Transport East on the baggage claim level."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Downtown core only: Fountain Square and a walk toward the riverfront and Roebling Suspension Bridge, then return."
      },
      {
        "hours": "8 hours",
        "plan": "Add Over-the-Rhine and Findlay Market, or the Cincinnati Museum Center at Union Terminal."
      },
      {
        "hours": "12 hours",
        "plan": "Combine downtown and Over-the-Rhine with the Newport or Covington riverfront on the Kentucky side, or a museum-heavy day."
      }
    ],
    "gettingBack": "Return on the TANK 2X Airporter from a downtown stop toward CVG, or by taxi or rideshare; the bus continues past the airport, so confirm the airport stop with the driver.",
    "watchOut": [
      "CVG is in Kentucky, across the Ohio River from downtown Cincinnati.",
      "There is no rail connection to the airport."
    ],
    "sources": [
      {
        "label": "CVG to Cincinnati by TANK Airporter",
        "url": "https://firstdayabroad.com/airports/cincinnati"
      }
    ]
  },
  {
    "code": "DAL",
    "city": "Dallas",
    "airportName": "Dallas Love Field",
    "minLayover": "5 hours",
    "verdict": "Close-in airport with a free bus-to-rail link, making downtown realistic on a medium layover.",
    "gettingIn": [
      "DART Love Link Route 5 operates between Dallas Love Field and Inwood/Love Field rail station, connecting to the DART Green and Orange lines.",
      "The airport says Love Link pickup is at either far end of Ground Transportation on the lower level, and the ride from the airport to the station is free; a valid fare is required for further DART travel."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "A very focused downtown trip is possible only with light bags and immediate connections; otherwise stay at Love Field."
      },
      {
        "hours": "8 hours",
        "plan": "Love Link plus Green or Orange Line downtown for Dealey Plaza, the Sixth Floor Museum area and a meal."
      },
      {
        "hours": "12 hours",
        "plan": "Add the Dallas Arts District and Klyde Warren Park, or Deep Ellum, keeping a downtown DART station as your return point."
      }
    ],
    "gettingBack": "Green or Orange Line to Inwood/Love Field Station, then Love Link Route 5 to the airport lower level.",
    "watchOut": [
      "This is a bus-plus-train trip, not a train inside the terminal; protect the connection both ways.",
      "Check DART fares and schedules in the GoPass app or at dart.org; airport-page fare text may lag DART changes.",
      "Texas heat and storms can affect walks between downtown sights."
    ],
    "sources": [
      {
        "label": "Dallas Love Field: DART Love Link",
        "url": "https://www.dallas-lovefield.com/passenger-services/ground-transportation/public-transportation"
      }
    ]
  },
  {
    "code": "DCA",
    "city": "Washington, D.C.",
    "airportName": "Ronald Reagan Washington National Airport",
    "minLayover": "4 hours",
    "verdict": "Excellent: Metro at the terminal and downtown DC just across the Potomac make this one of the best short layovers in the country.",
    "gettingIn": [
      "Metrorail Blue or Yellow Line from Ronald Reagan Washington National Airport station, connected to the concourse level of Terminal 2 (Terminal 1 is a short walk inside).",
      "Yellow Line is the direct hop toward downtown and the National Mall area; check WMATA for fares, hours, and service alerts."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Metro to the Mall area for the Washington Monument and memorials exteriors or a quick Smithsonian stop (check hours), then back."
      },
      {
        "hours": "8 hours",
        "plan": "National Mall museums plus a walk to the Lincoln Memorial and Vietnam Veterans Memorial, lunch downtown."
      },
      {
        "hours": "12 hours",
        "plan": "Add Capitol Hill / Library of Congress area or Georgetown (bus/walk from a Metro stop), keeping the return Metro ride short and buffered."
      }
    ],
    "gettingBack": "Blue or Yellow Line back to the airport station and walk into Terminal 2; still allow normal security time, especially at peak departure banks.",
    "watchOut": [
      "Weekend Metro work can change service; check WMATA alerts.",
      "Museum entry rules vary; some Smithsonian museums use timed passes."
    ],
    "sources": [
      {
        "label": "Reagan National Airport FAQ: Metro Rail",
        "url": "https://www.flyreagan.com/customer-service/faq/reagan-national-frequently-asked-questions"
      }
    ]
  },
  {
    "code": "DSM",
    "city": "Des Moines",
    "airportName": "Des Moines International Airport",
    "minLayover": "4 hours",
    "verdict": "Close to downtown and easy by car, but there is no direct airport bus in the current DART network.",
    "gettingIn": [
      "Taxi service is located outside the baggage claim exit, and Uber and Lyft pick up in the parking garage Level 1 Ride App area.",
      "Do not plan on a DART bus at the terminal: current Route 8 is the Watrous Ave route between DART Central Station and SE 22nd Street and does not list the airport."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Downtown riverfront and the East Village for coffee and a short walk, then return by car."
      },
      {
        "hours": "8 hours",
        "plan": "Add the Iowa State Capitol grounds and the Pappajohn Sculpture Park, with a sit-down meal downtown."
      },
      {
        "hours": "12 hours",
        "plan": "Combine downtown with the Greater Des Moines Botanical Garden or a museum, keeping the short drive back in hand."
      }
    ],
    "gettingBack": "Return by taxi or rideshare to the terminal; there is no direct bus fallback, so arrange the ride before you need it.",
    "watchOut": [
      "Older guides still show an airport bus; the current DART network removed direct terminal service.",
      "Terminal construction can change pickup points, so follow airport signage."
    ],
    "sources": [
      {
        "label": "Des Moines airport ride shares, taxis and limos",
        "url": "https://www.flydsm.com/at-the-airport/ground-transportation/ride-share-taxis"
      },
      {
        "label": "DART Route 8 Watrous Ave",
        "url": "https://www.ridedart.com/route/route-8/"
      }
    ]
  },
  {
    "code": "DTW",
    "city": "Detroit",
    "airportName": "Detroit Metropolitan Wayne County Airport",
    "minLayover": "8 hours",
    "verdict": "Long layovers only. There is a direct bus, but downtown is far enough that a short connection should stay at DTW.",
    "gettingIn": [
      "SMART Route 261 FAST Michigan Avenue provides direct service from both DTW terminals to downtown Detroit, per SMART.",
      "SMART Routes 125 and 280 also serve the airport; the airport lists Evans Terminal Ground Transportation Center and McNamara Terminal Departures Level near Door 1 as bus pickup points."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Stay at the airport."
      },
      {
        "hours": "8 hours",
        "plan": "Bus downtown for Campus Martius, the riverfront and a meal, keeping the return bus as the fixed anchor of the plan."
      },
      {
        "hours": "12 hours",
        "plan": "Add the Detroit Institute of Arts in Midtown or Eastern Market, using local transit or a rideshare between sights, and return well before departure."
      }
    ],
    "gettingBack": "SMART FAST Michigan Route 261 from downtown to your terminal; verify the stop and schedule on smartbus.org before you leave the airport.",
    "watchOut": [
      "The airport page does not promise a ride time, so budget generously and check the current SMART schedule.",
      "Confirm Evans vs. McNamara terminal for your departing flight.",
      "A missed infrequent bus can turn into a long wait; have a taxi/rideshare backup budget in mind."
    ],
    "sources": [
      {
        "label": "DTW: Public Transportation",
        "url": "https://www.metroairport.com:443/parking-and-transportation/public-transportation/"
      },
      {
        "label": "SMART: Airport service FAQ",
        "url": "https://www.smartbus.org/How-to-Ride/FAQs/ADA/PgrID/671/PageID/3/PID/671/evl/0/CategoryID/3/CategoryName/General"
      }
    ]
  },
  {
    "code": "ECP",
    "city": "Panama City Beach",
    "airportName": "Northwest Florida Beaches International Airport",
    "minLayover": "5 hours",
    "verdict": "A beach layover is realistic with a car ride; there is no direct public bus from the terminal.",
    "gettingIn": [
      "Taxi, shuttle, Uber/Lyft, hotel shuttles and rental cars are the listed options; the airport estimates roughly 20 minutes to Panama City Beach and around 30 minutes to Panama City.",
      "No Bayway fixed-route bus stop at the terminal is listed, so arrange a road transfer."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Ride to the beach for a short walk on the sand and a seafood meal near the resort corridor, keeping the return ride booked or readily available."
      },
      {
        "hours": "8 hours",
        "plan": "Beach time plus Pier Park or St. Andrews State Park, with a proper meal in Panama City Beach."
      },
      {
        "hours": "12 hours",
        "plan": "A relaxed beach day, St. Andrews State Park and Panama City's historic downtown, returning well before departure."
      }
    ],
    "gettingBack": "Pre-arrange or confirm your return taxi/shuttle/rideshare; beach traffic can stretch the drive.",
    "watchOut": [
      "No direct public transit from the terminal.",
      "Summer storms and spring-break traffic can slow beach roads."
    ],
    "sources": [
      {
        "label": "ECP fact sheet (official)",
        "url": "https://www.iflybeaches.com/uploads/documents/beaches-international-fact-sheet.pdf"
      },
      {
        "label": "Visit Panama City Beach — ECP",
        "url": "https://pcbeach.org/airport/"
      }
    ]
  },
  {
    "code": "ELP",
    "city": "El Paso",
    "airportName": "El Paso International Airport",
    "minLayover": "5 hours",
    "verdict": "Worth leaving on a longer layover for downtown El Paso and its border-city history.",
    "gettingIn": [
      "Sun Metro Route 33 provides daily service between the Five Points Transit Center and the airport, and the Brio Montana Corridor serves the airport along Montana Avenue; check Sun Metro for current schedules.",
      "Licensed metered taxis stage directly outside baggage claim."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "By car only: downtown El Paso around San Jacinto Plaza and the historic theater district for a meal and a short walk."
      },
      {
        "hours": "8 hours",
        "plan": "Add the El Paso Museum of History or Museum of Art and the downtown historic district at an unhurried pace."
      },
      {
        "hours": "12 hours",
        "plan": "Add a Franklin Mountains viewpoint or the Mission Trail by car, allowing generous return time; do not cross into Juarez on a layover."
      }
    ],
    "gettingBack": "Return by Sun Metro toward the airport if the schedule fits, otherwise taxi or rideshare; re-clear security with buffer.",
    "watchOut": [
      "Route 33 does not operate on City-designated holidays, per the airport.",
      "Summer heat is extreme; plan shade, water, and indoor stops."
    ],
    "sources": [
      {
        "label": "El Paso airport buses and taxis",
        "url": "https://www.elpasointernationalairport.com/parking-and-transportation/buses-and"
      }
    ]
  },
  {
    "code": "EWR",
    "city": "New York / Newark",
    "airportName": "Newark Liberty International Airport",
    "minLayover": "6 hours",
    "verdict": "Worth it for Manhattan on a longer layover; the rail link is direct but terminal transfers and security eat time.",
    "gettingIn": [
      "Take AirTrain Newark from your terminal to Newark Liberty International Airport Rail Station, then an NJ TRANSIT Northeast Corridor or North Jersey Coast Line train to New York Penn Station; NJ TRANSIT puts that train ride at about 30 minutes.",
      "For Newark itself, the same train reaches Newark Penn Station in about 5 minutes, per the airport."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Stay at the airport. With AirTrain, train waits and re-screening, Manhattan is too tight to enjoy."
      },
      {
        "hours": "8 hours",
        "plan": "Ride to Penn Station, walk to Bryant Park and Times Square, eat nearby, and head back with a generous buffer."
      },
      {
        "hours": "12 hours",
        "plan": "Add a Central Park south-end walk or a downtown loop via subway from Penn Station, but pick one area and protect the return train."
      }
    ],
    "gettingBack": "NJ TRANSIT or Amtrak from New York Penn Station to Newark Liberty International Airport Rail Station, then AirTrain to your terminal; keep your rail ticket for the AirTrain gates.",
    "watchOut": [
      "Terminal A is not directly on the AirTrain in the same way as B and C; follow airport signs for the walk or shuttle connection.",
      "Check AirTrain construction advisories before leaving; shuttle substitutions add time.",
      "International arrivals clearing customs need a much longer window than the minimum above."
    ],
    "sources": [
      {
        "label": "NJ TRANSIT: EWR",
        "url": "http://www.njtransit.com/EWR"
      },
      {
        "label": "Newark Airport AirTrain",
        "url": "https://devark.newarkairport.com/to-from-airport/air-train"
      }
    ]
  },
  {
    "code": "FAT",
    "city": "Fresno",
    "airportName": "Fresno Yosemite International Airport",
    "minLayover": "4 hours",
    "verdict": "Easy short hop into Fresno by bus or car; Yosemite and the Sierra parks are not layover trips.",
    "gettingIn": [
      "Fresno Area Express (FAX) Routes 26 and 39 serve the airport; Route 26 runs via downtown Fresno.",
      "Taxi and rideshare pick up at the terminal median; downtown is roughly a 15-minute drive."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Downtown Fresno and the Tower District for coffee or a meal, or stay airside if connections are tight."
      },
      {
        "hours": "8 hours",
        "plan": "Fresno Chaffee Zoo or the Forestiere Underground Gardens plus downtown/Tower District dining."
      },
      {
        "hours": "12 hours",
        "plan": "Combine the zoo or gardens with the Tower District and downtown at leisure; do not attempt Yosemite, Sequoia or Kings Canyon and back."
      }
    ],
    "gettingBack": "Return on FAX Route 26/39 if timing works, otherwise taxi/rideshare; check the current FAX schedule for your day.",
    "watchOut": [
      "National-park shuttles are seasonal and aimed at stays, not same-day layover returns.",
      "Summer heat in the Central Valley can be extreme."
    ],
    "sources": [
      {
        "label": "City of Fresno — FAX schedule guide",
        "url": "https://www.fresno.gov/transportation/fax/schedule-guide/"
      },
      {
        "label": "City of Fresno — bus riding basics",
        "url": "https://www.fresno.gov/transportation/fax/rider-tools/bus-riding-basics/"
      }
    ]
  },
  {
    "code": "FLL",
    "city": "Fort Lauderdale",
    "airportName": "Fort Lauderdale-Hollywood International Airport",
    "minLayover": "6 hours",
    "verdict": "Workable for Las Olas and the beach on a medium layover, but transit requires a Rental Car Center or Tri-Rail shuttle step.",
    "gettingIn": [
      "Broward County Transit Route 1 serves FLL from Stop G at the Rental Car Center and connects through Broward Central Terminal in downtown Fort Lauderdale.",
      "Free shuttle buses link the terminals with the Fort Lauderdale Airport Tri-Rail station in Dania Beach for Tri-Rail service toward Miami and West Palm Beach."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Stay at the airport unless you take a car straight to a nearby beachfront meal and return immediately."
      },
      {
        "hours": "8 hours",
        "plan": "Bus or car downtown for Las Olas Boulevard and the Riverwalk, then continue to Fort Lauderdale Beach if time remains comfortable."
      },
      {
        "hours": "12 hours",
        "plan": "Make it a beach-and-Las Olas day, or use Tri-Rail for a different South Florida stop only if the train schedule lines up both ways."
      }
    ],
    "gettingBack": "Route 1 to the Rental Car Center, then the airport shuttle or walkway to your terminal; or Tri-Rail to the airport station plus the terminal shuttle.",
    "watchOut": [
      "Route 1 does not board at the terminal curb; allow time to reach the Rental Car Center.",
      "Tri-Rail is a commuter railroad, not a frequent metro; check the timetable before committing.",
      "Cruise-ship and beach traffic can slow roads near the port and A1A."
    ],
    "sources": [
      {
        "label": "FLL: Public Transportation",
        "url": "https://www.broward.org/Airport/passengers/Transportation/Pages/PublicTransportation.aspx"
      }
    ]
  },
  {
    "code": "GEG",
    "city": "Spokane",
    "airportName": "Spokane International Airport",
    "minLayover": "4 hours",
    "verdict": "One of the easier small-airport escapes: a direct bus to downtown Spokane.",
    "gettingIn": [
      "Spokane Transit Authority (STA) bus service links the airport with STA Plaza downtown and the West Plains Transit Center; stops are at the C Concourse curb and Ground Transportation Center.",
      "Taxi and Uber/Lyft pick up at the terminal curb/Ground Transportation Center."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Bus or ride downtown to Riverfront Park and Spokane Falls, then back."
      },
      {
        "hours": "8 hours",
        "plan": "Riverfront Park, downtown dining and Manito Park or the Northwest Museum of Arts and Culture."
      },
      {
        "hours": "12 hours",
        "plan": "Downtown, Manito Park and a slower riverfront day; Coeur d'Alene is a separate trip, not a casual layover add-on."
      }
    ],
    "gettingBack": "Take STA back to the airport stops or a taxi/rideshare, checking the current STA schedule first.",
    "watchOut": [
      "Terminal construction can move bus stops and curbs — follow airport and STA alerts.",
      "Route direction matters: confirm the bus is headed downtown, not to the West Plains."
    ],
    "sources": [
      {
        "label": "Spokane Airport — ground transportation (official)",
        "url": "https://www.spokaneairports.com/getting-to-and-from/ground-transportation/"
      }
    ]
  },
  {
    "code": "GRR",
    "city": "Grand Rapids",
    "airportName": "Gerald R. Ford International Airport",
    "minLayover": "5 hours",
    "verdict": "Worth leaving for downtown museums and the riverfront, but the airport bus is weekday-only with a transfer.",
    "gettingIn": [
      "The Rapid Route 27 Airport Industrial serves the airport Monday through Friday only; ride to Kentwood Station-Woodland and transfer for downtown, checking The Rapid timetable first.",
      "Taxi and rideshare at the terminal are the practical option on weekends and evenings."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "By car only: downtown riverfront, Rosa Parks Circle, and a meal, then return. The bus-plus-transfer is too slow for this window."
      },
      {
        "hours": "8 hours",
        "plan": "Gerald R. Ford Presidential Museum and the Grand Rapids Public Museum, plus a riverfront walk."
      },
      {
        "hours": "12 hours",
        "plan": "Add Frederik Meijer Gardens and Sculpture Park by car, or the Heritage Hill historic district, with time to spare on return."
      }
    ],
    "gettingBack": "On weekdays, return by bus via Kentwood Station to the airport shelter; otherwise taxi or rideshare. Verify the last Route 27 trip before relying on it.",
    "watchOut": [
      "No Saturday or Sunday airport bus.",
      "The bus stop is in a shelter across from the terminal, not at the curb; allow a few minutes to reach it."
    ],
    "sources": [
      {
        "label": "Experience Grand Rapids public transportation",
        "url": "https://ExperienceGR.org/plan-and-stay/trip-planning/maps-and-transportation/public-transportation/"
      },
      {
        "label": "Gerald R. Ford International driving maps",
        "url": "https://www.grr.org/drivingmaps"
      }
    ]
  },
  {
    "code": "GSP",
    "city": "Greenville",
    "airportName": "Greenville-Spartanburg International Airport",
    "minLayover": "5 hours",
    "verdict": "Downtown Greenville is worth it on a longer layover, but only by road — no city bus or train serves the terminal.",
    "gettingIn": [
      "Eastside Transportation is the airport's official ground-transportation provider; taxis, Uber/Lyft, hotel shuttles and rental cars are also listed.",
      "No fixed-route city bus or passenger train serves the terminal; Greenville is roughly 14 miles southwest of the Greer airport site."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Only with a pre-arranged ride: a quick Falls Park and Main Street stroll in downtown Greenville, or stay at the airport."
      },
      {
        "hours": "8 hours",
        "plan": "Downtown Greenville: Falls Park on the Reedy, Main Street shops and a meal."
      },
      {
        "hours": "12 hours",
        "plan": "Greenville in depth, or a split with downtown Spartanburg; keep one city as the anchor so the return stays simple."
      }
    ],
    "gettingBack": "Book the return car in advance or use rideshare/taxi from downtown; do not count on a bus back to GSP.",
    "watchOut": [
      "No direct public transit at the terminal.",
      "Greenville and Spartanburg are in opposite directions — pick one."
    ],
    "sources": [
      {
        "label": "GSP ground transport overview",
        "url": "https://www.maskay.com/en/question/greenville-spartanburg-airport-gsp-flights-parking-ground-transport-guide"
      },
      {
        "label": "Priority Pass — Escape Lounges GSP",
        "url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/greenville-spartanburg-international/gsp3-escape-lounges"
      }
    ]
  },
  {
    "code": "HNL",
    "city": "Honolulu",
    "airportName": "Daniel K. Inouye International Airport",
    "minLayover": "5 hours",
    "verdict": "Worth leaving: Waikiki and downtown Honolulu are both reachable, but traffic and re-clearing security set the limits.",
    "gettingIn": [
      "TheBus W Line runs eastbound from the airport through Downtown Honolulu and Ala Moana to Waikiki; the airport stop is east of the lei stands on Ala Onaona Street fronting Lelepaua Station.",
      "Skyline rail serves Lelepaua Station at the airport toward the west side; a HOLO card is required to ride Skyline, while cash or HOLO is accepted on TheBus. Taxi, rideshare, and pre-arranged shuttles also serve the terminals."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Stay disciplined: Waikiki beachfront for a short walk and a meal only if traffic is light, otherwise downtown Honolulu and Aloha Tower area, then return."
      },
      {
        "hours": "8 hours",
        "plan": "Waikiki and Kapiolani Park, or downtown historic Honolulu with Iolani Palace grounds and Chinatown, choosing one side of the city."
      },
      {
        "hours": "12 hours",
        "plan": "Combine Waikiki with Diamond Head area viewpoints or Pearl Harbor, booking any timed-entry attraction in advance and protecting the return trip."
      }
    ],
    "gettingBack": "Return on the westbound W Line toward the airport, or by taxi or rideshare; allow extra time for H-1 traffic and re-clearing security.",
    "watchOut": [
      "Honolulu traffic can turn a short ride into a long one; check conditions before committing to Waikiki.",
      "Terminals are spread out; confirm which terminal your departure uses before leaving."
    ],
    "sources": [
      {
        "label": "HNL TheBus and Skyline",
        "url": "https://airports.hawaii.gov/hnl/the-bus-and-skyline/"
      },
      {
        "label": "HNL ground transportation",
        "url": "https://airports.hawaii.gov/hnl/getting-to-from/ground-transportation/"
      }
    ]
  },
  {
    "code": "HOU",
    "city": "Houston",
    "airportName": "William P. Hobby Airport",
    "minLayover": "5 hours",
    "verdict": "Worth it for downtown or the Museum District on a longer layover; the direct bus makes it simple, but Houston is spread out.",
    "gettingIn": [
      "METRO Route 500 Downtown Direct from Curb Zone 3 / Hobby Transit Center outside baggage claim: nonstop to downtown, about 35 minutes, $4.50, roughly every 30 minutes during operating hours (about 5 a.m.-8 p.m.).",
      "Local METRO buses from Hobby Transit Center are cheaper ($1.25) but much slower with frequent stops."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Stay close: ride Route 500 downtown only if your inbound is on time and bags are checked through, walk Discovery Green and the George R. Brown Convention Center area, then head straight back. Otherwise stay at HOU."
      },
      {
        "hours": "8 hours",
        "plan": "Downtown plus Museum District: Route 500 in, then METRORail toward the Museum District for one museum (check opening days/hours first) and Hermann Park, with a meal downtown before returning."
      },
      {
        "hours": "12 hours",
        "plan": "Add the Houston Museum of Natural Science or Museum of Fine Arts, Hermann Park and Rice University area, then downtown for dinner; keep the return bus well before the last Route 500 departure."
      }
    ],
    "gettingBack": "Route 500 from downtown stops back to Hobby Transit Center; after its evening cutoff, use a taxi/rideshare and allow extra time for traffic and security.",
    "watchOut": [
      "Route 500 does not run late at night; check the last departure before leaving downtown.",
      "Houston distances are deceptive: pick one cluster (downtown or Museum District), not both plus suburbs."
    ],
    "sources": [
      {
        "label": "METRO Airport Express Bus",
        "url": "https://www.ridemetro.org/Airport-Express-Bus"
      },
      {
        "label": "METRO: Ride to and from Hobby Airport",
        "url": "https://www.ridemetro.org/riding-metro/houston-attractions/william-p-hobby-airport"
      }
    ]
  },
  {
    "code": "HSV",
    "city": "Huntsville",
    "airportName": "Huntsville International Airport",
    "minLayover": "4 hours",
    "verdict": "Very doable: the U.S. Space & Rocket Center and downtown are both short car rides, but there is no city bus.",
    "gettingIn": [
      "No Huntsville Transit city bus serves the airport; use taxi, Uber/Lyft, hotel shuttle or rental car.",
      "Downtown Huntsville is roughly 10 miles northeast of the airport."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Ride to the U.S. Space & Rocket Center area or downtown Big Spring Park for a short visit and meal."
      },
      {
        "hours": "8 hours",
        "plan": "Space & Rocket Center in depth, or downtown Huntsville plus Lowe Mill ARTS & Entertainment."
      },
      {
        "hours": "12 hours",
        "plan": "Space & Rocket Center, downtown and Lowe Mill without rushing; keep the return ride arranged."
      }
    ],
    "gettingBack": "Return by taxi/rideshare/rental car — there is no bus fallback.",
    "watchOut": [
      "No public transit to the airport.",
      "Rocket Center exhibits can easily absorb more time than planned; watch the clock."
    ],
    "sources": [
      {
        "label": "Huntsville airport transfers overview",
        "url": "https://germtrips.com/huntsville-alabama-airport-transfers/"
      }
    ]
  },
  {
    "code": "IAD",
    "city": "Washington, D.C.",
    "airportName": "Washington Dulles International Airport",
    "minLayover": "8 hours",
    "verdict": "Downtown DC is possible but it is a long ride; only leave on a long daytime layover, or stay in Northern Virginia.",
    "gettingIn": [
      "Metrorail Silver Line from Washington Dulles station, connected to the Main Terminal by an indoor pedestrian tunnel (about 600 feet, roughly a 5-minute walk): fares $2.25-$6.75 on weekdays, $6.75 to Metro Center, lower after 9:30 p.m. and on weekends.",
      "Metro hours per the airport: Mon-Thu 5 a.m.-midnight, Fri 5 a.m.-2 a.m., Sat 6 a.m.-2 a.m., Sun 6 a.m.-midnight; check WMATA for last trains."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Do not go downtown. Stay at IAD, or at most a short hop to a nearby Silver Line stop area and back; the downtown ride alone eats the window."
      },
      {
        "hours": "8 hours",
        "plan": "Silver Line to downtown for a focused National Mall walk: Washington Monument exterior, one Smithsonian museum (check hours), then straight back."
      },
      {
        "hours": "12 hours",
        "plan": "A fuller Mall day: two museums or a museum plus memorials, lunch downtown, and an early-evening return; alternatively spend the day in Reston/Tysons closer to the airport."
      }
    ],
    "gettingBack": "Silver Line toward Ashburn to Washington Dulles station, then the tunnel to the Main Terminal; allow close to an hour on the train plus station walks and security.",
    "watchOut": [
      "The ride to downtown is long (airport FAQ puts Rosslyn alone at about 50-55 minutes); a 4-hour layover is not enough.",
      "Last trains toward the airport leave downtown well before Metro closes; check WMATA."
    ],
    "sources": [
      {
        "label": "Dulles Airport: Silver Line FAQs",
        "url": "https://www.flydulles.com/parking-transportation/silver-line-metrorail/silver-line-faqs"
      }
    ]
  },
  {
    "code": "IAH",
    "city": "Houston",
    "airportName": "George Bush Intercontinental Airport",
    "minLayover": "8 hours",
    "verdict": "Only on a long layover. Downtown is a substantial road trip and the bus, while direct, is not a quick hop.",
    "gettingIn": [
      "METRO Route 500 Downtown Direct runs nonstop between IAH Terminal E and downtown Houston.",
      "METRO Route 102 Bush IAH is the local alternative from Terminal C to the Downtown Transit Center, with frequent stops, so it is the slower choice."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Stay at the airport; downtown is too far for a relaxed round trip."
      },
      {
        "hours": "8 hours",
        "plan": "Take Route 500 downtown for Discovery Green and a meal in the central business district, then return on the same route."
      },
      {
        "hours": "12 hours",
        "plan": "Add the Museum District and Hermann Park via METRORail from downtown, or stay downtown and add a second neighborhood rather than crossing the whole city."
      }
    ],
    "gettingBack": "Route 500 back to Terminal E, or Route 102 to Terminal C, then use the airport's inter-terminal connections if your flight leaves elsewhere.",
    "watchOut": [
      "Confirm which terminal each bus serves before you leave downtown; 500 and 102 do not use the same airport terminal.",
      "Houston traffic and summer heat can change road times; do not cut the return close.",
      "Check METRO service hours for your travel day, especially late evening."
    ],
    "sources": [
      {
        "label": "METRO: Ride to/from IAH",
        "url": "https://www.ridemetro.org/riding-metro/houston-attractions/george-bush-intercontinental-airport"
      },
      {
        "label": "Houston Airports: METRO direct route",
        "url": "https://www.fly2houston.com/airport-business/newsroom/press-releases/item/metro-launches-direct-route-to-bush-airport/"
      }
    ]
  },
  {
    "code": "ICT",
    "city": "Wichita",
    "airportName": "Wichita Dwight D. Eisenhower National Airport",
    "minLayover": "4 hours",
    "verdict": "Close to downtown and easy by car; bus service at the terminal is not something to plan a layover around.",
    "gettingIn": [
      "Taxi, rideshare, shuttles and rental cars serve the ground transportation center; downtown Wichita is about 7 miles east.",
      "Bus transfers are not available at the airport ground transportation area, so treat Wichita Transit as a downtown tool, not the airport link."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Downtown/Old Town Wichita for a meal and a river walk to the Keeper of the Plains area."
      },
      {
        "hours": "8 hours",
        "plan": "Old Town, Exploration Place or the Wichita Art Museum, plus the Arkansas River path."
      },
      {
        "hours": "12 hours",
        "plan": "Museums, Old Town and the riverfront at an easy pace, with time for a sit-down meal."
      }
    ],
    "gettingBack": "Return by taxi/rideshare or rental car and re-clear security with time to spare.",
    "watchOut": [
      "Do not assume a direct airport bus; verify any transit plan with Wichita Transit first.",
      "Kansas weather can turn quickly in storm season."
    ],
    "sources": [
      {
        "label": "City of Wichita — transportation",
        "url": "https://www.wichita.gov/1636/Transportation"
      },
      {
        "label": "City of Wichita — how to ride",
        "url": "https://www.wichita.gov/1502/How-to-Ride"
      }
    ]
  },
  {
    "code": "IND",
    "city": "Indianapolis",
    "airportName": "Indianapolis International Airport",
    "minLayover": "5 hours",
    "verdict": "Worth leaving for the compact, walkable downtown and the Canal and White River State Park.",
    "gettingIn": [
      "IndyGo Route 8 provides non-express fixed-route service from the airport to downtown; check IndyGo for the current timetable.",
      "Taxi and rideshare pick up at the Ground Transportation Center for a direct ride."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "By car, or by bus only if the timetable lines up: Monument Circle and the downtown core for a meal and a short walk."
      },
      {
        "hours": "8 hours",
        "plan": "Add the Canal Walk and White River State Park, or Massachusetts Avenue shops and restaurants."
      },
      {
        "hours": "12 hours",
        "plan": "Combine downtown with the Indianapolis Motor Speedway Museum by car, or a full museum day downtown."
      }
    ],
    "gettingBack": "Return on IndyGo Route 8 toward the airport if service fits, otherwise taxi or rideshare; re-clear security with buffer.",
    "watchOut": [
      "Route 8 is a local bus, not an express, so the ride is much slower than driving.",
      "Event days downtown can slow both buses and cars."
    ],
    "sources": [
      {
        "label": "Indianapolis airport scheduled bus service",
        "url": "https://www.ind.com/transportation-car-rental/scheduled-bus-service"
      }
    ]
  },
  {
    "code": "JAN",
    "city": "Jackson",
    "airportName": "Jackson-Medgar Wiley Evers International Airport",
    "minLayover": "5 hours",
    "verdict": "Downtown is a short drive, but plan on taxi/rideshare or a rental car.",
    "gettingIn": [
      "No JTRAN airport route appears on current listings; JTRAN fixed routes run from Union Station downtown, not the airport.",
      "Taxi, rideshare, and rental cars serve the terminal for the ride downtown."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Downtown Jackson: Mississippi State Capitol area and a meal, then return by car/rideshare."
      },
      {
        "hours": "8 hours",
        "plan": "Add the Mississippi Civil Rights Museum / Museum of Mississippi History complex (two museums, one site)."
      },
      {
        "hours": "12 hours",
        "plan": "Combine the museums with the Medgar and Myrlie Evers Home National Monument area and downtown, by car."
      }
    ],
    "gettingBack": "Taxi, rideshare, or rental car back to JAN with security buffer.",
    "watchOut": [
      "Do not rely on a JTRAN bus to/from the airport; older route claims are not supported by current listings.",
      "JTRAN has no Sunday fixed-route service for getting around downtown."
    ],
    "sources": [
      {
        "label": "Visit Jackson getting around",
        "url": "https://www.visitjackson.com/plan-your-trip/getting-around/"
      }
    ]
  },
  {
    "code": "JAX",
    "city": "Jacksonville",
    "airportName": "Jacksonville International Airport",
    "minLayover": "6 hours",
    "verdict": "Only worth leaving on a long layover: the airport is far north of downtown and the bus ride is slow.",
    "gettingIn": [
      "JTA Route 1 North Main runs from the airport toward the Jacksonville Regional Transportation Center at LaVilla downtown; check JTA for the current timetable.",
      "Taxi and rideshare from the lower-level terminal curb are much faster than the bus."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Stay at the airport. The transfer each way leaves no useful downtown time on this window."
      },
      {
        "hours": "8 hours",
        "plan": "By car: downtown riverfront, the Northbank Riverwalk, and a meal, with a conservative return. By bus this window is tight."
      },
      {
        "hours": "12 hours",
        "plan": "Add Riverside and the Cummer Museum area, or a beach trip by car, protecting the long return to the airport."
      }
    ],
    "gettingBack": "Return on JTA Route 1 toward the airport if the timetable fits, otherwise taxi or rideshare; re-clear security with buffer.",
    "watchOut": [
      "The downtown Skyway does not reach the airport.",
      "Beaches are a separate, longer trip from both the airport and downtown."
    ],
    "sources": [
      {
        "label": "JTA Route 1 schedule and map",
        "url": "https://urbaneel.com/jacksonville/bus-1/"
      }
    ]
  },
  {
    "code": "KOA",
    "city": "Kailua-Kona",
    "airportName": "Ellison Onizuka Kona International Airport at Keahole",
    "minLayover": "5 hours",
    "verdict": "A taste of Kona is realistic; the Big Island is far too large for cross-island layover trips.",
    "gettingIn": [
      "Hele-On county buses serve the airport from the center island by the rideshare pickup, including Route 202 for Central and North Kailua-Kona — check current schedules.",
      "Taxi, rideshare, shuttle and rental cars are available; Kailua-Kona town is a short drive south."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Ride into Kailua-Kona for Ali'i Drive, the waterfront and a meal; keep it simple."
      },
      {
        "hours": "8 hours",
        "plan": "Kailua-Kona town plus a beach stop such as Kahalu'u Beach Park or Kaloko-Honokohau National Historical Park."
      },
      {
        "hours": "12 hours",
        "plan": "Kona coast at leisure: town, a beach and a historic site, without driving to Hilo, Volcanoes or the Kohala resorts and back on a tight clock."
      }
    ],
    "gettingBack": "Return by taxi/rideshare/rental car, or Hele-On only if the timetable clearly fits; allow time for the open-air terminal and security.",
    "watchOut": [
      "Hele-On luggage rules are restrictive and some routes are infrequent.",
      "Do not attempt Hilo or Hawaii Volcanoes National Park on a layover."
    ],
    "sources": [
      {
        "label": "Hawaii County Hele-On — airport service (official)",
        "url": "https://www.heleonbus.hawaiicounty.gov/getting-around/airport-service"
      }
    ]
  },
  {
    "code": "LBB",
    "city": "Lubbock",
    "airportName": "Lubbock Preston Smith International Airport",
    "minLayover": "5 hours",
    "verdict": "Easy by car; downtown and Texas Tech are the natural targets.",
    "gettingIn": [
      "Citibus Route 34 is listed as providing service from LBB to downtown Lubbock and Texas Tech University; verify current Citibus schedules.",
      "Taxi and rideshare pick up curbside outside arrivals; rental cars are at the terminal."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Downtown Lubbock / Depot District for a meal and short walk."
      },
      {
        "hours": "8 hours",
        "plan": "Add the Buddy Holly Center or Texas Tech campus area."
      },
      {
        "hours": "12 hours",
        "plan": "Combine Texas Tech, a museum, and a Depot District meal, returning by car/rideshare or a verified bus."
      }
    ],
    "gettingBack": "Citibus back if a scheduled trip fits, otherwise taxi/rideshare to the terminal.",
    "watchOut": [
      "Verify Citibus airport service on the travel day; campus-area services vary with the academic calendar.",
      "Summer heat and wind make long walks unpleasant."
    ],
    "sources": [
      {
        "label": "Citibus Route 34 airport listing",
        "url": "https://www.aa.com/en-us/flights-to-lubbock"
      }
    ]
  },
  {
    "code": "LEX",
    "city": "Lexington",
    "airportName": "Blue Grass Airport",
    "minLayover": "5 hours",
    "verdict": "Good weekday bus option; weekends mean taxi/rideshare or rental car.",
    "gettingIn": [
      "LexTran offers an express route from the airport to the downtown Transit Center on Vine Street, Monday-Friday daytime, from beside the Cell Phone Waiting Area.",
      "Taxi, rideshare, and rental cars serve the terminal."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Downtown Lexington around Main Street and the courthouse squares for coffee and a meal."
      },
      {
        "hours": "8 hours",
        "plan": "Add the Mary Todd Lincoln House area or University of Kentucky campus edge plus downtown."
      },
      {
        "hours": "12 hours",
        "plan": "Add a horse-country drive or Kentucky Horse Park outing by rental car only with a long window and firm return time."
      }
    ],
    "gettingBack": "LexTran express back on weekdays if scheduled, otherwise taxi/rideshare/rental car return.",
    "watchOut": [
      "LexTran airport service does not run on weekends per the airport listing.",
      "The bus stop is by the Cell Phone Waiting Area, not the terminal curb."
    ],
    "sources": [
      {
        "label": "Blue Grass Airport ground transportation",
        "url": "https://www.bluegrassairport.com/ground-transportation/"
      },
      {
        "label": "Blue Grass Airport business services / The Club",
        "url": "https://www.bluegrassairport.com/business-services/"
      }
    ]
  },
  {
    "code": "LGA",
    "city": "New York",
    "airportName": "LaGuardia Airport",
    "minLayover": "5 hours",
    "verdict": "Good for Queens or a focused Manhattan visit, but there is no train at the airport; every transit trip starts with a bus.",
    "gettingIn": [
      "MTA LaGuardia Link Q70 is a free nonstop bus from Terminals B and C to the Jackson Heights subway hub, with one more stop at Woodside for the Long Island Rail Road.",
      "M60-SBS stops at all terminals and runs to Astoria and across 125th Street in Manhattan."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Stay close: a quick Astoria or Jackson Heights meal via bus is the realistic ceiling, and only with light bags."
      },
      {
        "hours": "8 hours",
        "plan": "Q70 to Jackson Heights, subway to Midtown for Times Square or Bryant Park, then reverse the trip with buffer."
      },
      {
        "hours": "12 hours",
        "plan": "Add Central Park or a museum on the Upper East or Upper West Side, but choose one Manhattan area rather than crisscrossing the city."
      }
    ],
    "gettingBack": "Subway to Jackson Heights-Roosevelt Av / 74 St-Broadway, then the free Q70 to Terminal B or C; M60-SBS is the direct-bus alternative from Harlem and Astoria.",
    "watchOut": [
      "Q70 does not serve Terminal A; MTA points Terminal A travelers to the M60 or an airport shuttle to Terminal B.",
      "Road traffic affects both buses, especially around the airport and bridges.",
      "Subway service changes are common on weekends; check MTA alerts."
    ],
    "sources": [
      {
        "label": "MTA: Getting to Manhattan from LaGuardia",
        "url": "https://www.mta.info/guides/airports/laguardia/lga-to-nyc"
      }
    ]
  },
  {
    "code": "LGB",
    "city": "Long Beach",
    "airportName": "Long Beach Airport",
    "minLayover": "4 hours",
    "verdict": "Excellent layover airport for Long Beach itself; downtown Los Angeles is a longer expedition.",
    "gettingIn": [
      "Long Beach Transit Route 111 runs from the airport Lot A stop to downtown Long Beach; Route 104 connects toward Willow Street station for the Metro A Line.",
      "Taxi stand is by Parking Structure A and Uber/Lyft use the outer curb in front of the terminal."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Downtown Long Beach waterfront, the Pike area or a quick Aquarium of the Pacific visit if timing is generous."
      },
      {
        "hours": "8 hours",
        "plan": "Aquarium of the Pacific, Queen Mary area and downtown dining, or Belmont Shore."
      },
      {
        "hours": "12 hours",
        "plan": "Long Beach in depth, or — only with a full 12 hours and checked trains — Metro A Line into downtown Los Angeles and back."
      }
    ],
    "gettingBack": "Return on Route 111 or by taxi/rideshare; if you went to Los Angeles, leave a large buffer for the A Line plus bus connection.",
    "watchOut": [
      "Route 111 is roughly hourly, so a missed bus costs real time.",
      "LAX-style distances do not apply: LGB to downtown LA is a substantial trip."
    ],
    "sources": [
      {
        "label": "Long Beach Airport transport guide",
        "url": "https://www.losangelesairports.net/long-beach/transport"
      },
      {
        "label": "Long Beach Airport transport options",
        "url": "https://www.airportexit.com/airports/lgb-long-beach"
      }
    ]
  },
  {
    "code": "LIH",
    "city": "Lihue",
    "airportName": "Lihue Airport",
    "minLayover": "5 hours",
    "verdict": "Lihue and the east coast are within reach; a full island loop is not.",
    "gettingIn": [
      "The Kauai Bus serves Lihue Airport (Routes 100/200 mainline) and the airport is also accessible by car, taxi, shuttle and courtesy buses.",
      "Taxi/rideshare/rental car are the flexible options for beaches and Kapaa."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Kalapaki Beach near Lihue or a short Lihue town stop for food, then back."
      },
      {
        "hours": "8 hours",
        "plan": "Kapaa and the east-coast path, or Wailua-area sights, plus a beach stop."
      },
      {
        "hours": "12 hours",
        "plan": "East coast in depth — Kapaa, Wailua and a beach — rather than racing to Hanalei or Waimea Canyon and back."
      }
    ],
    "gettingBack": "Return by car/taxi, or Kauai Bus only with a checked schedule; note there is no Sunday bus service.",
    "watchOut": [
      "Kauai Bus has no Sunday service and baggage must fit on your lap or under the seat.",
      "One main highway means traffic or an incident can delay the return."
    ],
    "sources": [
      {
        "label": "Hawaii Airports — LIH ground transportation (official)",
        "url": "https://airports.hawaii.gov/lih/getting-to-from/ground-transportation/"
      },
      {
        "label": "County of Kauai — Route 200 schedule (official)",
        "url": "https://www.kauai.gov/files/content/public/v/32/government/departments-agencies/transportation/bus-schedules/route-200-lihue-to-kekaha.pdf"
      }
    ]
  },
  {
    "code": "LIT",
    "city": "Little Rock",
    "airportName": "Bill and Hillary Clinton National Airport",
    "minLayover": "4 hours",
    "verdict": "Very close to downtown Little Rock; a short riverfront outing works well.",
    "gettingIn": [
      "Rock Region METRO Connect on-demand service serves the airport from Exit D near Baggage Claim Carousel 3, linking toward the River Cities Travel Center downtown.",
      "Taxi (Exit H), Uber/Lyft by the parking deck, shuttles and rental cars are also available; downtown is roughly 10-15 minutes by car."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "River Market District for a meal and a short Arkansas River walk."
      },
      {
        "hours": "8 hours",
        "plan": "River Market, the Clinton Presidential Center area and the METRO Streetcar across to Argenta in North Little Rock."
      },
      {
        "hours": "12 hours",
        "plan": "Downtown museums, River Market and Argenta at leisure; Pinnacle Mountain needs a car and a longer window."
      }
    ],
    "gettingBack": "Return by taxi/rideshare or a requested METRO Connect ride; do not assume a fixed-route bus will appear.",
    "watchOut": [
      "METRO Connect is on-demand — request it rather than waiting at the curb.",
      "Summer heat and humidity make long river walks draining."
    ],
    "sources": [
      {
        "label": "Clinton National Airport — bus (official)",
        "url": "https://litairport.com/clinton-national-airport-transfers/bus/"
      }
    ]
  },
  {
    "code": "MDT",
    "city": "Harrisburg",
    "airportName": "Harrisburg International Airport",
    "minLayover": "5 hours",
    "verdict": "Downtown Harrisburg is reachable by bus on weekdays/Saturdays; Hershey and Lancaster are longer car trips.",
    "gettingIn": [
      "rabbittransit Route 7 links the airport Ground Transportation Center with downtown Harrisburg and the Middletown train station, Monday-Saturday with no Sunday service.",
      "Taxi, rideshare and rental cars use the multi-modal transportation facility linked by skybridge."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Downtown Harrisburg riverfront and Capitol area for a short walk and meal, ideally by car if the bus timing is awkward."
      },
      {
        "hours": "8 hours",
        "plan": "Pennsylvania State Capitol, Susquehanna riverfront and downtown dining."
      },
      {
        "hours": "12 hours",
        "plan": "Harrisburg in depth, or a car trip to Hershey or Lancaster only with a firm return plan."
      }
    ],
    "gettingBack": "Return on Route 7 if it is running and timed well, otherwise taxi/rideshare; never plan a Sunday bus return.",
    "watchOut": [
      "No Sunday rabbittransit Route 7 service; some trips may skip the airport — check the schedule.",
      "Amtrak stations are in Middletown and downtown Harrisburg, not at the terminal."
    ],
    "sources": [
      {
        "label": "Harrisburg MDT transport overview",
        "url": "https://www.airportsdata.net/airport-MDT-transportation/"
      },
      {
        "label": "Harrisburg International Airport — Susquehanna Club (official)",
        "url": "https://www.flyhia.com/services-amenities/flyer-rewards-susquehanna-club/"
      }
    ]
  },
  {
    "code": "MDW",
    "city": "Chicago",
    "airportName": "Chicago Midway International Airport",
    "minLayover": "4 hours",
    "verdict": "One of the easiest big-city layovers in the US: direct train to the Loop in about 25 minutes.",
    "gettingIn": [
      "CTA Orange Line from Midway station, just east of the terminal via an enclosed walkway: all trains go to the downtown Loop, normal travel time 20-25 minutes, $2.50 or less per CTA.",
      "Service runs all day except overnight hours; check CTA for first/last trains."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Orange Line to the Loop, walk the Chicago Riverwalk and Millennium Park / Cloud Gate, coffee or a quick bite, then train back."
      },
      {
        "hours": "8 hours",
        "plan": "Loop and lakefront: Millennium Park, Art Institute of Chicago (check hours/tickets), Riverwalk, and a deep-dish or Italian beef lunch before returning."
      },
      {
        "hours": "12 hours",
        "plan": "Add a neighborhood: Lincoln Park / Lincoln Park Zoo area or Pilsen murals via CTA, plus the Loop sights; return with a generous buffer for security."
      }
    ],
    "gettingBack": "Orange Line from any Loop station back to Midway; trains circle the Loop, so confirm direction/signage, and do not rely on the closed State/Lake station (closed for reconstruction into 2029 per CTA).",
    "watchOut": [
      "No Orange Line service overnight.",
      "State/Lake Loop station is closed; use Clark/Lake or another Loop stop."
    ],
    "sources": [
      {
        "label": "CTA: Rapid Transit Trains to Chicago Airports",
        "url": "https://www.transitchicago.com/airports/"
      }
    ]
  },
  {
    "code": "MEM",
    "city": "Memphis",
    "airportName": "Frederick W. Smith International Airport",
    "minLayover": "6 hours",
    "verdict": "Worth leaving on a long layover for Beale Street and the riverfront, but the airport bus is infrequent and daytime-only.",
    "gettingIn": [
      "MATA Route 28 Airport is the only bus route to the terminal, running to the William Hudson Transit Center downtown with only a handful of trips a day and no evening service; check MATA for the current timetable.",
      "Taxi and rideshare at the terminal are the reliable option outside Route 28 hours."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "By car only, and only if pickup is immediate: Beale Street and the riverfront for a meal, then straight back. Otherwise stay at the airport."
      },
      {
        "hours": "8 hours",
        "plan": "Downtown Memphis: Beale Street, the riverfront and Big River Crossing area, and the National Civil Rights Museum."
      },
      {
        "hours": "12 hours",
        "plan": "Add Graceland by car or a second museum, keeping the return drive and security buffer protected."
      }
    ],
    "gettingBack": "Return on Route 28 only if a departure fits your flight with room to spare; otherwise taxi or rideshare. Do not count on an evening bus.",
    "watchOut": [
      "Route 28 has long midday gaps and ends in the afternoon.",
      "Terminal construction has moved commercial curb assignments; follow airport signage for taxis, rideshare, and MATA."
    ],
    "sources": [
      {
        "label": "MEM commercial ground transportation services",
        "url": "https://flymemphis.com/commercial-gt-services/"
      },
      {
        "label": "Memphis public transportation and Route 28",
        "url": "https://public-rides.com/us/tn/memphis"
      }
    ]
  },
  {
    "code": "MKE",
    "city": "Milwaukee",
    "airportName": "Milwaukee Mitchell International Airport",
    "minLayover": "5 hours",
    "verdict": "Worth leaving: frequent buses through downtown and a compact lakefront core.",
    "gettingIn": [
      "MCTS GreenLine runs between Bayshore and Mitchell International through downtown Milwaukee, stopping at the baggage roadway traffic island outside Exit 2.",
      "MCTS Route 80 also connects downtown Milwaukee with the airport, stopping on the ticketing curb; check MCTS timetables for both."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Downtown and the Historic Third Ward for a meal and a short walk, then return by GreenLine or car."
      },
      {
        "hours": "8 hours",
        "plan": "Add the Milwaukee Art Museum and lakefront, or the Milwaukee Public Market and riverwalk."
      },
      {
        "hours": "12 hours",
        "plan": "Combine the lakefront with Brady Street or Bay View, or a brewery tour, with an easy bus or car return."
      }
    ],
    "gettingBack": "Return on the GreenLine or Route 80 toward the airport, confirming the airport-bound direction, or by taxi or rideshare.",
    "watchOut": [
      "The two airport bus stops are in different places: GreenLine at baggage claim Exit 2, Route 80 on the ticketing curb.",
      "Lake Michigan weather can be cold and windy outside summer."
    ],
    "sources": [
      {
        "label": "Mitchell Airport ground transportation",
        "url": "https://www.mitchellairport.com/parking-transportation/ground-transportation"
      }
    ]
  },
  {
    "code": "MSN",
    "city": "Madison",
    "airportName": "Dane County Regional Airport",
    "minLayover": "4 hours",
    "verdict": "One of the best small-city layovers: a direct bus to Capitol Square and the UW campus.",
    "gettingIn": [
      "Metro Transit Route D2 boards outside Door 6 and serves downtown Madison, Capitol Square, State Street and the UW campus.",
      "Taxi at Door 7, rideshare outside Door 6, hotel vans at Door 5 and rental cars in baggage claim."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Capitol Square and State Street for coffee, a meal and a short walk."
      },
      {
        "hours": "8 hours",
        "plan": "Capitol, State Street, UW campus and a Lake Mendota shoreline stroll."
      },
      {
        "hours": "12 hours",
        "plan": "Madison at leisure: Capitol Square, campus, lakeside and a proper meal before returning."
      }
    ],
    "gettingBack": "Take Route D2 back to Door 6 or a taxi/rideshare; check the current Metro schedule, especially evenings and weekends.",
    "watchOut": [
      "Bus frequency drops in evenings and on weekends.",
      "Winter weather can slow both buses and roads."
    ],
    "sources": [
      {
        "label": "City of Madison Metro — Route D (official)",
        "url": "https://www.cityofmadison.com/metro/routes-schedules/route-d"
      }
    ]
  },
  {
    "code": "MSP",
    "city": "Minneapolis–St. Paul",
    "airportName": "Minneapolis–Saint Paul International Airport",
    "minLayover": "5 hours",
    "verdict": "One of the easier U.S. layover escapes: light rail serves both terminals and downtown and Mall of America are both on the same line.",
    "gettingIn": [
      "METRO Blue Line trains serve both terminals; Metro Transit puts downtown Minneapolis (Target Field) at under 30 minutes and Mall of America at 12 minutes.",
      "For downtown St. Paul, Metro Transit Route 54 bus runs from the airport in about 20 minutes."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Tight but possible for a focused Mall of America visit only if you are already airside-cleared, traveling light and watch the clock; otherwise stay put."
      },
      {
        "hours": "8 hours",
        "plan": "Blue Line to downtown Minneapolis for Nicollet Mall, a meal and the Stone Arch Bridge area, then ride back."
      },
      {
        "hours": "12 hours",
        "plan": "Combine downtown Minneapolis with Minnehaha Park on the Blue Line corridor, or choose St. Paul instead and keep the day to one city."
      }
    ],
    "gettingBack": "Blue Line toward Mall of America to your terminal station; rides between Terminal 1 and Terminal 2 are on the same line.",
    "watchOut": [
      "Know your terminal before boarding back; Terminal 1 and Terminal 2 are separate stations.",
      "Winter weather can slow the walk to sights even when trains run well.",
      "Check late-night Blue Line times; service is not a 24-hour downtown link."
    ],
    "sources": [
      {
        "label": "Metro Transit: Airport",
        "url": "https://www.metrotransit.org/airport"
      }
    ]
  },
  {
    "code": "MSY",
    "city": "New Orleans",
    "airportName": "Louis Armstrong New Orleans International Airport",
    "minLayover": "6 hours",
    "verdict": "Worth it on a longer layover for the French Quarter, but the bus ride is slow; short windows should stay put.",
    "gettingIn": [
      "RTA Airport Express Route 202 from Level 1 Baggage Claim outside Door 2, Zones B4 and B5, to downtown stops at Elk Place at Cleveland and Union Passenger Terminal (Bus Bay 2); fare $1.25 per the airport.",
      "Jefferson Transit (JeT) airport buses also serve the airport from the same Door 2 area; check JeT/RTA schedules, as only the Regional Ride day pass works on both systems."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Stay at MSY; the ride downtown and back plus security leaves too little time in the Quarter."
      },
      {
        "hours": "8 hours",
        "plan": "Bus downtown, walk to the French Quarter: Jackson Square, St. Louis Cathedral exterior, Cafe du Monde area, and a po'boy or gumbo lunch, then bus back with buffer."
      },
      {
        "hours": "12 hours",
        "plan": "Add the Garden District by streetcar from downtown or the National WWII Museum (check hours/tickets), keeping one eye on the return bus schedule."
      }
    ],
    "gettingBack": "RTA 202 from Elk Place or Union Passenger Terminal back to Door 2, or a taxi/rideshare if bus timing is tight; do not cut the return close.",
    "watchOut": [
      "Bus service is not frequent or late-night; verify last departures before leaving downtown.",
      "French Quarter crowds and events can slow both walking and road traffic."
    ],
    "sources": [
      {
        "label": "MSY: Public Transportation",
        "url": "https://flymsy.com/public-transportation/"
      }
    ]
  },
  {
    "code": "MYR",
    "city": "Myrtle Beach",
    "airportName": "Myrtle Beach International Airport",
    "minLayover": "4 hours",
    "verdict": "The beach is close enough for a short outing; confirm the current Coast RTA airport route before relying on the bus.",
    "gettingIn": [
      "Coast RTA serves the airport area from Jetport Road — route assignments have changed, so check Coast RTA's current schedule for the airport stop.",
      "Taxi outside baggage claim, rideshare in the commercial lane and rental cars are the straightforward options; the airport is a few miles from the Ocean Boulevard strip."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "A short beach walk and meal near the central strip or Market Common, by taxi/rideshare."
      },
      {
        "hours": "8 hours",
        "plan": "Beach time plus the Boardwalk area or Broadway at the Beach."
      },
      {
        "hours": "12 hours",
        "plan": "Beach, Boardwalk and Market Common at an easy pace; avoid driving far up or down the Grand Strand."
      }
    ],
    "gettingBack": "Return by taxi/rideshare, or Coast RTA only with a verified current timetable and last-bus time.",
    "watchOut": [
      "Airport bus route information has changed recently — the route named on older airport pages may no longer serve MYR.",
      "Summer and event traffic on Ocean Boulevard and US-501 can be slow."
    ],
    "sources": [
      {
        "label": "Myrtle Beach airport bus changes",
        "url": "https://firstdayabroad.com/airports/myrtle-beach"
      }
    ]
  },
  {
    "code": "OAK",
    "city": "Oakland",
    "airportName": "Oakland International Airport",
    "minLayover": "4 hours",
    "verdict": "Strong layover airport: BART reaches downtown Oakland quickly and San Francisco on longer windows.",
    "gettingIn": [
      "BART to OAK from the Oakland Airport BART Station, a short walk from both terminals, to Coliseum Station (about 9 minutes; average wait 4.5 minutes per BART), then transfer.",
      "From Coliseum: Orange Line toward Richmond about 12 minutes to 12th St/Oakland City Center downtown, or Blue/Green Line toward San Francisco/Daly City for downtown San Francisco. BART service hours: weekdays 5 a.m.-midnight, Saturdays 6 a.m.-midnight, Sundays 8 a.m.-midnight."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Downtown Oakland: 12th St/Oakland City Center, walk to Jack London Square waterfront and back, or Oakland Museum area if timing fits (check hours)."
      },
      {
        "hours": "8 hours",
        "plan": "Oakland plus Berkeley by BART, or a focused San Francisco trip to Embarcadero/Ferry Building and back."
      },
      {
        "hours": "12 hours",
        "plan": "San Francisco day: Ferry Building, Chinatown or Mission, then BART back to Coliseum and the airport connector with a wide buffer."
      }
    ],
    "gettingBack": "BART to Coliseum, then upstairs to Platform 3 for the OAK train; pay at Coliseum Platform 3 as BART directs for airport trips.",
    "watchOut": [
      "Every trip requires the Coliseum transfer; factor it into short windows.",
      "BART does not run overnight and starts late Sunday morning."
    ],
    "sources": [
      {
        "label": "BART: Airport Connections (SFO & OAK)",
        "url": "https://www.bart.gov/guide/airport/oak"
      }
    ]
  },
  {
    "code": "OGG",
    "city": "Kahului",
    "airportName": "Kahului Airport",
    "minLayover": "6 hours",
    "verdict": "Central Maui is doable, but resort coasts and famous drives eat layover time fast.",
    "gettingIn": [
      "Maui Bus Routes 35 (Haiku Islander) and 40 (Upcountry Islander) stop in front of the terminal about every 90 minutes, seven days a week.",
      "Taxi, rideshare, SpeediShuttle and rental cars (via the tram to the rental facility) serve Kihei, Wailea and West Maui."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Stay central: Kahului/Wailuku for a meal, or a short Paia trip only by car with a firm return."
      },
      {
        "hours": "8 hours",
        "plan": "Paia and the north shore, or Kihei beach time by car/shuttle."
      },
      {
        "hours": "12 hours",
        "plan": "Kihei/Wailea or Paia/Upcountry at a relaxed pace; the Road to Hana and Haleakala summit are not layover trips."
      }
    ],
    "gettingBack": "Return by car/taxi/shuttle; Maui Bus only if your bag fits its one-medium-bag rule and the 90-minute headway fits.",
    "watchOut": [
      "Maui Bus allows one medium bag that must fit under the seat or on your lap; no transfers are given.",
      "Do not attempt Hana or Haleakala summit and back on a layover."
    ],
    "sources": [
      {
        "label": "Hawaii Airports — Maui Bus at OGG (official)",
        "url": "http://airports.hawaii.gov/ogg/getting-to-from/ground-transportation/maui-bus/"
      },
      {
        "label": "Priority Pass — Premier Club OGG",
        "url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/kahului/ogg-premier-club"
      }
    ]
  },
  {
    "code": "OKC",
    "city": "Oklahoma City",
    "airportName": "OKC Will Rogers International Airport",
    "minLayover": "4 hours",
    "verdict": "Close to downtown and easy by car, but there is no public bus or rail to the airport.",
    "gettingIn": [
      "Taxi and shuttle service picks up on the lower level outside baggage claim in the Ground Transportation Plaza; rideshare pickup is on the departure level.",
      "EMBARK does not serve the airport, so do not plan on a city bus in either direction."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Bricktown and the downtown core for a meal and a canal walk, then return by car."
      },
      {
        "hours": "8 hours",
        "plan": "Add the Oklahoma City National Memorial and Museum, allowing unhurried time there."
      },
      {
        "hours": "12 hours",
        "plan": "Combine downtown with the National Cowboy and Western Heritage Museum or the First Americans Museum by car."
      }
    ],
    "gettingBack": "Return by taxi, shuttle, or rideshare arranged in advance; there is no transit fallback.",
    "watchOut": [
      "Rideshare and taxi pickups are on different levels; follow airport signage.",
      "Summer heat and storm season can disrupt both driving and flights."
    ],
    "sources": [
      {
        "label": "OKC airport parking and transportation",
        "url": "https://flyokc.com/parking-transportation/"
      }
    ]
  },
  {
    "code": "OMA",
    "city": "Omaha",
    "airportName": "Eppley Airfield",
    "minLayover": "4 hours",
    "verdict": "Very close to downtown and the Old Market; the airport bus is weekday rush-hour only, so most layovers go by car.",
    "gettingIn": [
      "Metro Route 106 Eppley Connector runs between the airport terminal and downtown 14th and Dodge on weekdays in morning and afternoon windows only, with no weekend service; check Metro for the current timetable.",
      "Taxi and rideshare use the ground transportation areas at the terminal; follow construction signage for current pickup points."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Old Market and the downtown riverfront for a meal and a short walk, then return by car."
      },
      {
        "hours": "8 hours",
        "plan": "Add the Durham Museum or the Joslyn Art Museum, plus the Bob Kerrey Pedestrian Bridge riverfront."
      },
      {
        "hours": "12 hours",
        "plan": "Add Henry Doorly Zoo and Aquarium by car, giving it the bulk of the day and protecting the return."
      }
    ],
    "gettingBack": "Return on Route 106 only if a weekday departure fits; otherwise taxi or rideshare. Re-clear security with buffer, as terminal construction can slow movement.",
    "watchOut": [
      "No weekend or midday airport bus.",
      "Build OMA terminal construction has relocated pickup and drop-off areas; follow current airport directions."
    ],
    "sources": [
      {
        "label": "Eppley Airfield local transportation",
        "url": "https://www.flyoma.com/ground-transportation/shuttles/"
      },
      {
        "label": "Omaha public transportation and Route 106",
        "url": "https://public-rides.com/us/ne/omaha"
      }
    ]
  },
  {
    "code": "ONT",
    "city": "Ontario, California",
    "airportName": "Ontario International Airport",
    "minLayover": "6 hours",
    "verdict": "Downtown Ontario is close, but Los Angeles is a long rail trip; best for an Inland Empire stop, not a quick LA dash.",
    "gettingIn": [
      "ONT Connect shuttle from Terminals 2 and 4 to Rancho Cucamonga Metrolink station, then Metrolink San Bernardino Line toward Los Angeles Union Station; check the Metrolink schedule before leaving.",
      "Taxi or rideshare for downtown Ontario, Rancho Cucamonga, or Claremont."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Stay airside or make only a short taxi/rideshare trip into downtown Ontario for a meal; do not attempt Los Angeles."
      },
      {
        "hours": "8 hours",
        "plan": "Ride ONT Connect and Metrolink toward downtown Los Angeles for Union Station and the Arts District, or spend the time in Claremont Village by car."
      },
      {
        "hours": "12 hours",
        "plan": "Do a fuller Los Angeles day by Metrolink if train times line up, or tour Inland Empire stops such as Claremont and Rancho Cucamonga by car."
      }
    ],
    "gettingBack": "Reverse the ONT Connect/Metrolink trip or take a taxi/rideshare; be back with time to clear your terminal's security again.",
    "watchOut": [
      "Terminals 2 and 4 have separate security and no airside connection.",
      "Metrolink is infrequent compared with a metro; a missed train can break the plan.",
      "Los Angeles traffic can make the road return far slower than the outbound trip."
    ],
    "sources": [
      {
        "label": "Ontario International Airport - Bus & Rail",
        "url": "https://flyontario.com/to-from-airport/parking-transport/public-transport"
      },
      {
        "label": "Ontario International Airport - Lounges",
        "url": "https://support.flyontario.com/hc/en-us/articles/16414499688987-Do-you-have-lounges-and-are-they-open-to-all-travelers"
      }
    ]
  },
  {
    "code": "ORF",
    "city": "Norfolk",
    "airportName": "Norfolk International Airport",
    "minLayover": "4 hours",
    "verdict": "Downtown Norfolk is a short car ride; there is no bus or rail at the terminal.",
    "gettingIn": [
      "No bus or shuttle service runs to/from the airport; the nearest HRT bus connection is about 1.5 miles away at Military Highway and Norview Avenue.",
      "Rental cars, taxis, Uber/Lyft and authorized shuttles use the Arrivals Terminal ground transportation area; downtown is roughly 10-20 minutes by car."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Downtown waterfront: Nauticus/USS Wisconsin area and a meal, by taxi/rideshare."
      },
      {
        "hours": "8 hours",
        "plan": "Downtown Norfolk plus the Chrysler Museum of Art or the Ghent neighborhood."
      },
      {
        "hours": "12 hours",
        "plan": "Norfolk in depth, or Virginia Beach oceanfront only with a car and a generous buffer for tunnel/bridge traffic."
      }
    ],
    "gettingBack": "Return by taxi/rideshare/rental car; there is no transit fallback at the terminal.",
    "watchOut": [
      "No direct public transit — do not walk to the distant HRT stop with luggage.",
      "Hampton Roads tunnel and bridge traffic can delay Virginia Beach returns."
    ],
    "sources": [
      {
        "label": "Norfolk International Airport — military/USO (official)",
        "url": "https://www.flyorf.com/services/military-government/"
      },
      {
        "label": "Norfolk airport transfers overview",
        "url": "https://norfolkvirginiaairport.com/norfolk-international-airport-transfers/"
      }
    ]
  },
  {
    "code": "PBI",
    "city": "West Palm Beach, Florida",
    "airportName": "Palm Beach International Airport",
    "minLayover": "4 hours",
    "verdict": "One of the easiest city escapes in this chunk: downtown West Palm Beach and the waterfront are a short ride away.",
    "gettingIn": [
      "Palm Tran bus from the Level 1 outer curb toward downtown West Palm Beach; confirm the current route and schedule with Palm Tran.",
      "Taxi or rideshare to Clematis Street, Rosemary Square, or the Intracoastal waterfront."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Taxi or rideshare downtown for Clematis Street, the waterfront, and a meal, then head straight back."
      },
      {
        "hours": "8 hours",
        "plan": "Add the Norton Museum of Art or a walk across to Palm Beach and Worth Avenue, keeping the return simple."
      },
      {
        "hours": "12 hours",
        "plan": "Combine downtown, the Norton, and Palm Beach, or use Brightline from downtown for a longer South Florida outing only if train times clearly fit."
      }
    ],
    "gettingBack": "Taxi/rideshare back is the reliable option; Palm Tran also serves the airport if its schedule fits.",
    "watchOut": [
      "Sources in 2026 report the airport renamed President Donald J. Trump International Airport with code DJT; this guide keeps the requested PBI code.",
      "No Priority Pass lounge was found; the Escape Lounge is not a Priority Pass lounge.",
      "Beach and bridge traffic can slow a Palm Beach return."
    ],
    "sources": [
      {
        "label": "Airport Ground Transportation",
        "url": "https://flydjt.org/ground/"
      },
      {
        "label": "West Palm Beach lounges",
        "url": "https://www.loungedeal.com/airport-lounges/west-palm-beach-palm-beach"
      }
    ]
  },
  {
    "code": "PDX",
    "city": "Portland",
    "airportName": "Portland International Airport",
    "minLayover": "6 hours",
    "verdict": "Reliable light-rail layover, though downtown is a real ride rather than a hop.",
    "gettingIn": [
      "TriMet MAX Red Line connects PDX with Portland City Center; TriMet puts the downtown trip at about 40 minutes.",
      "The MAX station and ticket machines are near baggage claim on the lower level, per TriMet."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Stay at the airport; the round-trip rail ride alone consumes most of the window."
      },
      {
        "hours": "8 hours",
        "plan": "MAX to Pioneer Square, walk to Powell's City of Books and the Pearl District, eat, and ride back."
      },
      {
        "hours": "12 hours",
        "plan": "Add Washington Park on the Red Line corridor or a Willamette River waterfront walk, keeping one neighborhood as the focus."
      }
    ],
    "gettingBack": "MAX Red Line toward Portland International Airport from downtown; confirm the destination sign before boarding.",
    "watchOut": [
      "TriMet lists first and last airport trains in the early morning and after midnight respectively; check your exact day rather than assuming overnight service.",
      "Downtown stops are spread along the line; get off at the stop closest to your plan to save walking time.",
      "Rain is common; plan indoor anchors like Powell's."
    ],
    "sources": [
      {
        "label": "TriMet: MAX Red Line",
        "url": "https://trimet.org/schedules/maxredline.htm"
      },
      {
        "label": "TriMet: Service to/from PDX",
        "url": "https://support.trimet.org/hc/en-us/articles/4417253553947-Service-to-and-from-Portland-International-Airport-PDX"
      }
    ]
  },
  {
    "code": "PHL",
    "city": "Philadelphia",
    "airportName": "Philadelphia International Airport",
    "minLayover": "4 hours",
    "verdict": "Very doable: a direct train to Center City puts historic Philadelphia within reach even on a modest layover.",
    "gettingIn": [
      "SEPTA Airport Line from stations at the terminals to Center City (30th Street, Suburban, Jefferson): about 25 minutes to Center City, trains every 30 minutes on weekdays and weekends per SEPTA.",
      "Check SEPTA for current fares and first/last trains before you travel; service span is roughly early morning to around midnight."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Train to Jefferson Station, Reading Terminal Market for a bite, walk to Independence Hall / Liberty Bell area exteriors, then train back."
      },
      {
        "hours": "8 hours",
        "plan": "Old City and Center City: Independence National Historical Park sites (timed tickets may apply; check first), Elfreth's Alley, Reading Terminal Market, and City Hall area."
      },
      {
        "hours": "12 hours",
        "plan": "Add the Philadelphia Museum of Art / Rocky Steps and Fairmount or South Philly food stops; keep to SEPTA-accessible clusters and return well before the last Airport Line train."
      }
    ],
    "gettingBack": "Airport Line from Jefferson, Suburban, or 30th Street back to your terminal station; build in the 30-minute headway so a missed train does not break the connection.",
    "watchOut": [
      "Trains are every 30 minutes, so plan around the timetable, not just ride time.",
      "Popular historic sites can require timed entry; check before leaving the airport."
    ],
    "sources": [
      {
        "label": "SEPTA: Connecting Services / Airport Line",
        "url": "https://wwww.septa.org/connecting-services/"
      }
    ]
  },
  {
    "code": "PIT",
    "city": "Pittsburgh, Pennsylvania",
    "airportName": "Pittsburgh International Airport",
    "minLayover": "6 hours",
    "verdict": "A strong layover city once you have enough time for the bus ride; downtown, the Strip District, and Oakland reward a longer stop.",
    "gettingIn": [
      "Pittsburgh Regional Transit 28X Airport Flyer from Door 9 on the ground level to downtown Pittsburgh and Oakland.",
      "Taxi or rideshare to downtown, faster outside rush hour."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Stay at the airport or take a car only for a brief downtown riverfront stop; the bus round trip leaves little margin."
      },
      {
        "hours": "8 hours",
        "plan": "Take the 28X downtown for Point State Park, Market Square, and the Strip District, then return by bus or car."
      },
      {
        "hours": "12 hours",
        "plan": "Add Oakland museums or a Duquesne Incline trip to Mount Washington, choosing one neighborhood cluster rather than crossing the city repeatedly."
      }
    ],
    "gettingBack": "Take the 28X back from downtown/Oakland or a taxi/rideshare, allowing extra time for tunnel and rush-hour traffic.",
    "watchOut": [
      "The 28X ride is roughly 40 minutes each way before waiting time.",
      "Fort Pitt Tunnel traffic can sharply slow cars.",
      "Priority Pass also lists Gameway, a gaming experience rather than a traditional lounge, so it is excluded from the lounge list."
    ],
    "sources": [
      {
        "label": "Fly Pittsburgh - Ground Transportation",
        "url": "https://flypittsburgh.com/pittsburgh-international-airport/ground-transport/"
      },
      {
        "label": "Priority Pass - Pittsburgh International",
        "url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/pittsburgh-international"
      }
    ]
  },
  {
    "code": "PNS",
    "city": "Pensacola",
    "airportName": "Pensacola International Airport",
    "minLayover": "5 hours",
    "verdict": "Worth leaving on a longer layover for historic downtown; the beach is a bigger commitment.",
    "gettingIn": [
      "ECAT Route 63 serves the airport area toward downtown; check ECAT for the current timetable before relying on it.",
      "Taxi and rideshare pick up at the Ground Transportation Center for a direct ride downtown."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Stay close: downtown Pensacola's Palafox Street area for coffee, a meal, and a short walk, then head straight back."
      },
      {
        "hours": "8 hours",
        "plan": "Add the historic district and waterfront around Plaza Ferdinand and Seville Square, with time for a museum or a leisurely lunch."
      },
      {
        "hours": "12 hours",
        "plan": "Combine downtown with Pensacola Beach by car or rideshare, allowing generous time for the bridge and beach traffic on return."
      }
    ],
    "gettingBack": "Return by ECAT Route 63 if its timetable fits, otherwise taxi or rideshare to the terminal; re-clear security with buffer.",
    "watchOut": [
      "ECAT airport service is infrequent and may not run on Sundays; verify the day's timetable.",
      "Pensacola Beach is not on the airport bus route."
    ],
    "sources": [
      {
        "label": "ECAT / airport bus overview",
        "url": "https://pensacolalocaltoday.com/getting-around/"
      },
      {
        "label": "Pensacola airport USO and terminal",
        "url": "https://www.way4fly.com/airports/pns"
      }
    ]
  },
  {
    "code": "PSP",
    "city": "Palm Springs",
    "airportName": "Palm Springs International Airport",
    "minLayover": "4 hours",
    "verdict": "One of the easiest small-airport escapes: downtown is very close.",
    "gettingIn": [
      "SunLine Routes 2 and 4 stop near the airport at El Cielo/Kirk Douglas and Tahquitz Canyon/Civic for downtown; no bus enters the terminal.",
      "Taxi and rideshare from the terminal are a short ride to downtown Palm Canyon Drive."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Downtown Palm Springs: Palm Canyon Drive shops, Downtown Park, and the Palm Springs Art Museum area, then return."
      },
      {
        "hours": "8 hours",
        "plan": "Add a longer downtown wander, a meal, and mid-century architecture spotting in nearby neighborhoods."
      },
      {
        "hours": "12 hours",
        "plan": "Add the Palm Springs Aerial Tramway or a wider Coachella Valley outing by car/rideshare only with a confirmed return plan."
      }
    ],
    "gettingBack": "SunLine back to the near-airport stops and walk in, or taxi/rideshare direct to the terminal.",
    "watchOut": [
      "SunLine stops are a walk from the terminal, not at baggage claim.",
      "Desert heat can make walking and outdoor plans punishing; carry water."
    ],
    "sources": [
      {
        "label": "Palm Springs airport military/USO",
        "url": "https://flypsp.com/military/"
      },
      {
        "label": "SunLine airport stops overview",
        "url": "https://en.wikipedia.org/wiki/Palm_Springs_International_Airport"
      }
    ]
  },
  {
    "code": "PWM",
    "city": "Portland",
    "airportName": "Portland International Jetport",
    "minLayover": "4 hours",
    "verdict": "Very doable: downtown Portland, Maine is close and walkable once you arrive.",
    "gettingIn": [
      "Greater Portland METRO Route 7 travels from the Jetport into downtown Portland, with connections to other METRO routes.",
      "Taxi service is available at the Ground Transportation Booth outside baggage claim; rideshare is also an option."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Old Port waterfront: Commercial Street, wharves, coffee or seafood, then back."
      },
      {
        "hours": "8 hours",
        "plan": "Add the Eastern Promenade or Portland Museum of Art area and a fuller Old Port meal."
      },
      {
        "hours": "12 hours",
        "plan": "Add a lighthouse outing such as Portland Head Light in Cape Elizabeth by car/rideshare, plus downtown time."
      }
    ],
    "gettingBack": "METRO Route 7 back to the Jetport if timing fits, otherwise taxi/rideshare; allow time to re-clear security.",
    "watchOut": [
      "This is Portland, Maine (PWM), not Portland, Oregon (PDX).",
      "Older guides citing Route 5 are outdated; the airport lists Route 7."
    ],
    "sources": [
      {
        "label": "Portland Jetport ground transportation",
        "url": "https://portlandjetport.org/ground-transportation"
      }
    ]
  },
  {
    "code": "RDU",
    "city": "Raleigh-Durham, North Carolina",
    "airportName": "Raleigh-Durham International Airport",
    "minLayover": "5 hours",
    "verdict": "Raleigh is the simpler layover target; Durham is also possible by car, but do not try to do both on a short stop.",
    "gettingIn": [
      "GoTriangle Route 100 bus from the terminals toward downtown Raleigh; check the current timetable.",
      "Taxi or rideshare to downtown Raleigh or downtown Durham."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Stay airside, or take a car to a single nearby meal; downtown by bus is too tight."
      },
      {
        "hours": "8 hours",
        "plan": "Go to downtown Raleigh for the North Carolina Museum of Natural Sciences, Fayetteville Street, and a meal."
      },
      {
        "hours": "12 hours",
        "plan": "Choose Raleigh in depth or Durham for the American Tobacco Campus and downtown, rather than splitting the day between both."
      }
    ],
    "gettingBack": "Return by GoTriangle Route 100 from Raleigh or by taxi/rideshare from either downtown.",
    "watchOut": [
      "Terminals 1 and 2 are not connected airside; all airline clubs are in Terminal 2.",
      "No Priority Pass lounge was found.",
      "Rush-hour traffic on I-40 and I-540 can extend the return."
    ],
    "sources": [
      {
        "label": "RDU - Airline Clubs",
        "url": "https://www.rdu.com/services-and-amenities/airline-clubs"
      },
      {
        "label": "RDU - USO",
        "url": "https://www.rdu.com/services-and-amenities/uso-rdu"
      }
    ]
  },
  {
    "code": "RIC",
    "city": "Richmond, Virginia",
    "airportName": "Richmond International Airport",
    "minLayover": "5 hours",
    "verdict": "A compact, worthwhile downtown trip by bus or car, with history and riverfront sights close together.",
    "gettingIn": [
      "GRTC Routes 7A/7B from the terminal toward downtown Richmond; confirm the current timetable.",
      "Taxi or rideshare to Shockoe Slip, the Virginia State Capitol, or the James River waterfront."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Take a car downtown for one focused stop such as the Capitol grounds or Shockoe Slip, or stay at the airport if traffic looks bad."
      },
      {
        "hours": "8 hours",
        "plan": "Use GRTC or a car for the Capitol, Virginia Museum of History & Culture or the American Civil War Museum, and a meal in Shockoe Slip."
      },
      {
        "hours": "12 hours",
        "plan": "Add the Virginia Museum of Fine Arts and Carytown, or walk the James River trails and Belle Isle before returning."
      }
    ],
    "gettingBack": "GRTC 7A/7B back to the terminal or taxi/rideshare; check the bus timetable before committing to a late return.",
    "watchOut": [
      "Concourses A and B have separate checkpoints and are not freely connected airside.",
      "No commercial or Priority Pass lounge was found; only the USO.",
      "Museum closing days vary, so check before leaving."
    ],
    "sources": [
      {
        "label": "Richmond International Airport - Ground Transportation",
        "url": "https://dev.flyrichmond.com/ground-transportation/"
      },
      {
        "label": "Richmond airport FAQ",
        "url": "https://www.airportsdata.net/airport-RIC-faqs/"
      }
    ]
  },
  {
    "code": "RNO",
    "city": "Reno, Nevada",
    "airportName": "Reno-Tahoe International Airport",
    "minLayover": "4 hours",
    "verdict": "Downtown Reno and the Truckee Riverwalk are close; Lake Tahoe is a full-day commitment, not a short layover trip.",
    "gettingIn": [
      "RTC RIDE Route 12 from near the airport toward downtown Reno; confirm the current stop, which construction can move.",
      "Taxi or rideshare to downtown, Midtown, or the Riverwalk."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Taxi or rideshare to the Truckee Riverwalk and downtown for a meal, then return."
      },
      {
        "hours": "8 hours",
        "plan": "Add Midtown, the Nevada Museum of Art, or the National Automobile Museum at an unhurried pace."
      },
      {
        "hours": "12 hours",
        "plan": "Spend the day in Reno, or take a pre-booked Tahoe shuttle only if its published return clearly fits your flight."
      }
    ],
    "gettingBack": "Taxi/rideshare back is simplest; Route 12 also links the airport area and downtown.",
    "watchOut": [
      "Airport construction can move bus stops and pickup points.",
      "Mountain weather can disrupt Tahoe shuttle returns.",
      "No Priority Pass lounge was found; Escape Lounge access is through other programs or paid entry."
    ],
    "sources": [
      {
        "label": "Reno-Tahoe Airport - Dining and Escape Lounge",
        "url": "https://www.renoairport.com/at-the-airport/dine/"
      },
      {
        "label": "Reno airport guide",
        "url": "https://discoverairports.com/airports/united-states/nevada/reno-rno/"
      }
    ]
  },
  {
    "code": "ROC",
    "city": "Rochester",
    "airportName": "Frederick Douglass Greater Rochester International Airport",
    "minLayover": "5 hours",
    "verdict": "Doable for downtown and museums, best with a car or rideshare buffer.",
    "gettingIn": [
      "RTS buses serve the airport from the lower level in front of the terminal toward downtown; check RTS schedules.",
      "Taxi starter booth is on the lower level at the center entrance; rideshare is also available."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Downtown Rochester and the Genesee River / High Falls area for a short walk and meal."
      },
      {
        "hours": "8 hours",
        "plan": "Add the Strong National Museum of Play or Memorial Art Gallery, keeping to one major stop."
      },
      {
        "hours": "12 hours",
        "plan": "Combine a museum with the George Eastman Museum and a neighborhood meal, returning well before departure."
      }
    ],
    "gettingBack": "RTS bus back to the terminal lower level if scheduled, otherwise taxi/rideshare.",
    "watchOut": [
      "Confirm the current RTS route and timetable; route numbers in older guides conflict.",
      "Winter weather can slow road and bus returns."
    ],
    "sources": [
      {
        "label": "ROC airport transportation",
        "url": "https://www.rocairport.com/transportation"
      }
    ]
  },
  {
    "code": "RSW",
    "city": "Fort Myers, Florida",
    "airportName": "Southwest Florida International Airport",
    "minLayover": "6 hours",
    "verdict": "The airport is well placed for Fort Myers, but beaches and islands need a car and generous traffic margin.",
    "gettingIn": [
      "LeeTran Route 50 from the parking-garage ground level toward Fort Myers transfer points; it is not a direct beach service.",
      "Taxi, rideshare, or rental car to downtown Fort Myers, Fort Myers Beach, or Sanibel."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Stay at the airport; a beach trip leaves too little margin for causeway and seasonal traffic."
      },
      {
        "hours": "8 hours",
        "plan": "Take a car to downtown Fort Myers River District for a meal and waterfront walk, or to Fort Myers Beach if traffic is light."
      },
      {
        "hours": "12 hours",
        "plan": "Rent a car for Sanibel or Captiva, or combine downtown Fort Myers with the Edison and Ford Winter Estates."
      }
    ],
    "gettingBack": "Drive or rideshare back; LeeTran Route 50 is the budget return only if the timetable fits.",
    "watchOut": [
      "No operating passenger lounge was found; a future Delta Sky Club should not be counted until it opens.",
      "Concourses B, C, and D have separate checkpoints and are not connected airside.",
      "Seasonal and causeway traffic can make beach returns unpredictable."
    ],
    "sources": [
      {
        "label": "RSW terminal guide",
        "url": "https://upgradedpoints.com/travel/airports/southwest-florida-international-rsw-airport/"
      },
      {
        "label": "RSW airport guide",
        "url": "https://www.honestairport.com/airports/rsw"
      }
    ]
  },
  {
    "code": "SAN",
    "city": "San Diego",
    "airportName": "San Diego International Airport",
    "minLayover": "5 hours",
    "verdict": "One of the best short-layover airports in the U.S.: downtown is a short bus ride and the waterfront is right there.",
    "gettingIn": [
      "MTS Route 992 offers direct service between both airport terminals and downtown; MTS puts Santa Fe Depot at 15 minutes and notes Trolley, COASTER and Amtrak connections there.",
      "The San Diego Flyer shuttle links the airport with Old Town Transit Center, per MTS."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Route 992 downtown for the Embarcadero, USS Midway exterior and a waterfront meal, then return."
      },
      {
        "hours": "8 hours",
        "plan": "Add the Gaslamp Quarter or Balboa Park via Trolley/bus from downtown, choosing one and watching the return bus."
      },
      {
        "hours": "12 hours",
        "plan": "Combine Balboa Park with Old Town or a harbor walk, keeping Santa Fe Depot as your return anchor."
      }
    ],
    "gettingBack": "Route 992 from Kettner Blvd. and W. Broadway, across from Santa Fe Depot, to your terminal.",
    "watchOut": [
      "Confirm Terminal 1 vs. Terminal 2 stops on the return; both are served but they are not the same curb.",
      "Balboa Park is spread out; pick one museum or garden rather than trying to see it all.",
      "Check MTS late-night service if your layover runs past midnight."
    ],
    "sources": [
      {
        "label": "San Diego MTS: Airport",
        "url": "https://www.sdmts.com/getting-around/airport"
      }
    ]
  },
  {
    "code": "SAT",
    "city": "San Antonio, Texas",
    "airportName": "San Antonio International Airport",
    "minLayover": "5 hours",
    "verdict": "An excellent layover city: the Alamo and River Walk are close to each other and reachable by bus or car.",
    "gettingIn": [
      "VIA Route 5 bus from outside Terminal B to downtown San Antonio.",
      "Taxi or rideshare to the Alamo and River Walk."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Take a car downtown for the Alamo exterior and a short River Walk stretch, or stay airside if you prefer no rush."
      },
      {
        "hours": "8 hours",
        "plan": "Use VIA Route 5 or a car for the Alamo, River Walk, and San Fernando Cathedral area with time for a meal."
      },
      {
        "hours": "12 hours",
        "plan": "Add the Pearl district or a San Antonio Missions site, keeping one main cluster for the return."
      }
    ],
    "gettingBack": "VIA Route 5 back to Terminal B or taxi/rideshare to your departure terminal.",
    "watchOut": [
      "Terminals A and B are not connected airside.",
      "No Priority Pass lounge was found; the United Club is in Terminal B only.",
      "Downtown event traffic can slow cars around the River Walk."
    ],
    "sources": [
      {
        "label": "SAT terminal guide",
        "url": "https://upgradedpoints.com/travel/airports/san-antonio-international-sat-airport/"
      },
      {
        "label": "San Antonio layover guide",
        "url": "https://layoverindex.com/sat/"
      }
    ]
  },
  {
    "code": "SAV",
    "city": "Savannah, Georgia",
    "airportName": "Savannah/Hilton Head International Airport",
    "minLayover": "5 hours",
    "verdict": "Historic Savannah is a rewarding layover if you use a car; the local bus is slow and the old airport express should not be assumed.",
    "gettingIn": [
      "Taxi or rideshare to the Historic District and River Street.",
      "Chatham Area Transit Route 3 serves the airport area as a local bus; check the current route and timetable and allow substantially more time."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Take a car to Forsyth Park or River Street for one walk and a meal, then return."
      },
      {
        "hours": "8 hours",
        "plan": "Walk the squares from Forsyth Park to River Street, with a museum or historic house if timing fits."
      },
      {
        "hours": "12 hours",
        "plan": "Add the Starland District, Bonaventure Cemetery by car, or a slower Historic District day; Hilton Head is too far for a relaxed return."
      }
    ],
    "gettingBack": "Taxi or rideshare back is the dependable option; use CAT only with a checked timetable and large margin.",
    "watchOut": [
      "Do not rely on old Airport Express information; verify current CAT service.",
      "Passport Club day passes can be withheld at peak times and standard Priority Pass is not listed as accepted.",
      "Historic District parking and event traffic favor rideshare over a rental car."
    ],
    "sources": [
      {
        "label": "Savannah Airport - Passport Club",
        "url": "https://savannahairport.com/airport/passport-club/"
      },
      {
        "label": "Savannah Salutes",
        "url": "https://www.savannahsalutes.org/"
      }
    ]
  },
  {
    "code": "SDF",
    "city": "Louisville, Kentucky",
    "airportName": "Louisville Muhammad Ali International Airport",
    "minLayover": "4 hours",
    "verdict": "Downtown Louisville is close by car, making the Slugger Museum, waterfront, and NuLu realistic even on a medium layover.",
    "gettingIn": [
      "Taxi or rideshare to downtown Louisville, NuLu, or the waterfront.",
      "Do not assume a TARC bus to the passenger terminal; recent sources report terminal bus service ended in 2026, so verify before planning around transit."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Car to downtown for the Louisville Slugger Museum area or waterfront and a meal, then return."
      },
      {
        "hours": "8 hours",
        "plan": "Add the Muhammad Ali Center or Frazier History Museum and NuLu."
      },
      {
        "hours": "12 hours",
        "plan": "Combine downtown museums with Churchill Downs area or the Highlands by car, choosing based on opening days."
      }
    ],
    "gettingBack": "Taxi or rideshare back to the terminal; allow extra time on Derby and major-event days.",
    "watchOut": [
      "No commercial or Priority Pass lounge was found; only the USO.",
      "Transit information conflicts because older pages still show TARC Route 2; treat bus service as unverified.",
      "Derby-period demand can overwhelm roads, rideshare, and security."
    ],
    "sources": [
      {
        "label": "Louisville airport guide",
        "url": "https://www.honestairport.com/airports/sdf"
      },
      {
        "label": "Louisville airport FAQ",
        "url": "https://www.airportsdata.net/airport-SDF-faqs/"
      }
    ]
  },
  {
    "code": "SJC",
    "city": "San Jose",
    "airportName": "San Jose Mineta International Airport",
    "minLayover": "4 hours",
    "verdict": "Easy downtown hop by free airport bus plus light rail; a good medium layover, not a San Francisco day trip on short windows.",
    "gettingIn": [
      "VTA Route 60 (Airport Flyer) from Terminal A Stop 7 or Terminal B Stop 5, free to ride from SJC, to Metro/Airport Station, then VTA Blue or Green Line light rail (fare required) into downtown: airport estimates 25-35 minutes total.",
      "Route 60 also connects to Santa Clara Transit Center for Caltrain and to Milpitas for BART."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Downtown San Jose: Saint James / Convention Center light rail stops, San Jose Museum of Art area exteriors or a quick meal on Santa Clara Street, then back."
      },
      {
        "hours": "8 hours",
        "plan": "Downtown plus Japantown or the Tech Interactive (check hours/tickets), with lunch downtown."
      },
      {
        "hours": "12 hours",
        "plan": "Add Winchester Mystery House area or Santana Row by bus/rideshare, or a Caltrain hop to a Peninsula town; do not attempt San Francisco unless you have the full window and checked schedules."
      }
    ],
    "gettingBack": "Light rail to Metro/Airport, then Route 60 to your terminal; Route 60 is free from SJC but the light rail leg requires a fare, so keep payment ready both ways.",
    "watchOut": [
      "There is no rail station at SJC itself; every transit trip starts with Route 60 and a transfer.",
      "Check VTA for stop relocations due to construction before waiting at Terminal A."
    ],
    "sources": [
      {
        "label": "SJC: Public Transit",
        "url": "https://www.flysanjose.com/public-transit"
      },
      {
        "label": "SJC: Public Transit in San Jose guide",
        "url": "https://www.flysanjose.com/sjc-buzz/public-transit-from-sjc"
      }
    ]
  },
  {
    "code": "SLC",
    "city": "Salt Lake City",
    "airportName": "Salt Lake City International Airport",
    "minLayover": "5 hours",
    "verdict": "Easy downtown escape by light rail, with the station just outside the terminal.",
    "gettingIn": [
      "UTA TRAX Green Line connects directly to the airport, with Airport Station just outside the terminal; ride to City Center Station for downtown.",
      "UTA notes transfers at North Temple Station to FrontRunner for Ogden or Provo, which is beyond a normal layover plan."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "A short downtown loop around Temple Square and City Creek is possible if you move promptly and keep it to one area."
      },
      {
        "hours": "8 hours",
        "plan": "Green Line downtown for Temple Square, a meal and the Utah State Capitol area, then ride back."
      },
      {
        "hours": "12 hours",
        "plan": "Add a museum or a foothills viewpoint reached by local transit or rideshare, while keeping downtown as your return base."
      }
    ],
    "gettingBack": "TRAX Green Line from downtown toward Airport Station; check the last departures for your travel day before staying out late.",
    "watchOut": [
      "UTA publishes airport Green Line service roughly from early morning to late evening, not overnight; verify current times.",
      "Altitude and dry air affect some travelers; take the Capitol hill walk at an easy pace.",
      "Downtown free-fare rules do not make the airport ride free."
    ],
    "sources": [
      {
        "label": "UTA: Airport Travel",
        "url": "https://rideuta.com/Rider-Tools/Plan-Your-Trip-With-UTA/Airport-Travel"
      }
    ]
  },
  {
    "code": "SMF",
    "city": "Sacramento",
    "airportName": "Sacramento International Airport",
    "minLayover": "5 hours",
    "verdict": "Workable for downtown and Old Sacramento, but the hourly airport bus means timing is everything.",
    "gettingIn": [
      "SacRT Route 142 Airport Express between downtown Sacramento and Terminals A and B: every 60 minutes, seven days a week, first downtown departure 5:15 a.m., last airport departure 10:33 p.m., $2.50 single ride.",
      "Yolobus routes 42A/42B also serve both terminals on a regional loop through downtown; check direction carefully, as only one direction heads downtown first."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Only if a Route 142 departure lines up: downtown Capitol area stroll and coffee, then the next bus back; otherwise stay at SMF."
      },
      {
        "hours": "8 hours",
        "plan": "California State Capitol and Capitol Park, Crocker Art Museum or Old Sacramento waterfront (check hours), lunch downtown."
      },
      {
        "hours": "12 hours",
        "plan": "Add the California State Railroad Museum in Old Sacramento and Midtown food stops, returning on an early-evening bus."
      }
    ],
    "gettingBack": "Route 142 from a downtown stop to Terminal A or B; with hourly service, be at the stop early and know the following departure as your fallback.",
    "watchOut": [
      "Hourly frequency: a missed bus can cost an hour.",
      "No light rail at the airport; downtown connections are by bus."
    ],
    "sources": [
      {
        "label": "SacRT: Airport Express Bus Route 142",
        "url": "https://www.sacrt.com/express-airport-bus-service/?ref=elkgrovenews.net"
      }
    ]
  },
  {
    "code": "SNA",
    "city": "Santa Ana, California",
    "airportName": "John Wayne Airport, Orange County",
    "minLayover": "5 hours",
    "verdict": "Best for Newport Beach, Costa Mesa, or Santa Ana by car; Disneyland and Los Angeles need a much longer, traffic-proof window.",
    "gettingIn": [
      "OCTA Route 76 bus on weekdays toward Costa Mesa and Huntington Beach; no weekend or late-evening service should be assumed.",
      "Taxi or rideshare to Newport Beach, Costa Mesa, downtown Santa Ana, or Anaheim."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Take a car to Newport Beach or Costa Mesa for a meal and waterfront walk; do not attempt Disneyland."
      },
      {
        "hours": "8 hours",
        "plan": "Spend time in Newport Beach and Balboa Peninsula, or in downtown Santa Ana and the Bowers Museum area."
      },
      {
        "hours": "12 hours",
        "plan": "Choose a fuller Orange County day by car, or Anaheim only with a large traffic margin and a fixed return plan."
      }
    ],
    "gettingBack": "Taxi/rideshare back is the reliable return; Route 76 only works within its weekday service pattern.",
    "watchOut": [
      "Route 76 is weekday-only in current sources.",
      "Airport noise-curfew patterns mean late-night flight options are limited; do not plan around a red-eye recovery.",
      "Orange County freeway traffic can change the return quickly."
    ],
    "sources": [
      {
        "label": "John Wayne Airport lounges",
        "url": "https://www.loungedeal.com/airport-lounges/orange-county-john-wayne-airport-sna"
      },
      {
        "label": "John Wayne Airport FAQ",
        "url": "https://www.losangelesairports.net/john-wayne/faq"
      }
    ]
  },
  {
    "code": "SRQ",
    "city": "Sarasota",
    "airportName": "Sarasota-Bradenton International Airport",
    "minLayover": "5 hours",
    "verdict": "Good for downtown Sarasota; beaches need more time and traffic margin.",
    "gettingIn": [
      "Breeze Transit (Sarasota County) and MCAT (Manatee County) buses stop in the Ground Transportation area at the west end of baggage claim for downtown Sarasota and downtown Bradenton.",
      "Taxi, rideshare, and on-demand services leave from the same Ground Transportation area."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Downtown Sarasota bayfront and Main Street for a meal and short stroll."
      },
      {
        "hours": "8 hours",
        "plan": "Add The Ringling grounds/museum area or Marie Selby Botanical Gardens, choosing one."
      },
      {
        "hours": "12 hours",
        "plan": "Add a barrier-island beach such as Lido Key by car/rideshare plus downtown, with a large return buffer."
      }
    ],
    "gettingBack": "Bus back to the Ground Transportation area if the timetable fits, otherwise taxi/rideshare to the correct concourse checkpoint.",
    "watchOut": [
      "Concourse A (Allegiant) and Concourse B use separate security checkpoints that do not connect airside; return to the right one.",
      "County bus service patterns differ by day; verify Sunday/holiday service."
    ],
    "sources": [
      {
        "label": "Fly SRQ ground transportation",
        "url": "https://flysrq.com/ground-transportation"
      }
    ]
  },
  {
    "code": "STL",
    "city": "St. Louis",
    "airportName": "St. Louis Lambert International Airport",
    "minLayover": "6 hours",
    "verdict": "Good rail layover for the Arch and downtown, provided MetroLink airport stations are operating normally on your day.",
    "gettingIn": [
      "MetroLink serves Lambert Airport Terminal 1 and Terminal 2 stations and runs to downtown St. Louis stops including Union Station, Civic Center, Stadium, 8th & Pine, Convention Center and Laclede's Landing.",
      "Metro Transit describes MetroLink as the option for conferences, hotels and sporting events in downtown St. Louis from the airport."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Stay at the airport unless trains are running smoothly and you limit yourself to a brief downtown Arch-grounds visit."
      },
      {
        "hours": "8 hours",
        "plan": "MetroLink to 8th & Pine or Laclede's Landing for the Gateway Arch grounds, Old Courthouse and a downtown meal."
      },
      {
        "hours": "12 hours",
        "plan": "Add Forest Park via the Forest Park-DeBaliviere station or Union Station, choosing one major stop beyond downtown."
      }
    ],
    "gettingBack": "MetroLink Red Line toward Lambert Airport to your terminal station; buy or validate fare before reaching the platform gates.",
    "watchOut": [
      "Check Metro Transit alerts before leaving; airport station maintenance closures have affected this route.",
      "Terminal 1 and Terminal 2 stations are distinct; confirm your departure terminal.",
      "Forest Park is large; pick one museum or the zoo area rather than crossing the whole park."
    ],
    "sources": [
      {
        "label": "Metro Transit: Welcome to Lambert Airport",
        "url": "https://www.metrostlouis.org/lambert/"
      }
    ]
  },
  {
    "code": "SYR",
    "city": "Syracuse",
    "airportName": "Syracuse Hancock International Airport",
    "minLayover": "5 hours",
    "verdict": "Workable on weekdays by bus; weekends and evenings favor taxi/rideshare.",
    "gettingIn": [
      "Centro SY84/184 Mattydale-Airport service boards at Arrivals A by Terminal A baggage claim toward the downtown Centro Transit Hub; service is limited, with no Sunday service on the published schedule.",
      "Metered taxis and rideshare pick up in the Arrivals A area."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Downtown Syracuse / Armory Square for coffee, a meal, and a short walk."
      },
      {
        "hours": "8 hours",
        "plan": "Add the Erie Canal Museum or Everson Museum of Art and downtown time."
      },
      {
        "hours": "12 hours",
        "plan": "Add Destiny USA or a wider city outing plus a museum, only with a firm return ride."
      }
    ],
    "gettingBack": "Centro back to Arrivals A if a scheduled trip fits; otherwise taxi/rideshare and re-clear security.",
    "watchOut": [
      "Airport bus trips are irregular with long gaps; do not assume a frequent service.",
      "No Sunday Centro airport service on the published SY84 schedule."
    ],
    "sources": [
      {
        "label": "Centro SY84 schedule",
        "url": "https://www.centro.org/docs/default-source/pdf-schedules/syracuse/sy-84.pdf?sfvrsn=b651f63f_8"
      },
      {
        "label": "Escape Lounges Syracuse",
        "url": "https://escapelounges.com/us/airport-lounges/syracuse/"
      }
    ]
  },
  {
    "code": "TPA",
    "city": "Tampa",
    "airportName": "Tampa International Airport",
    "minLayover": "6 hours",
    "verdict": "Doable for downtown and the Riverwalk, but the bus stop is at the Rental Car Center and service is not metro-frequent.",
    "gettingIn": [
      "Ride the SkyConnect train from Red Baggage Claim to the Rental Car Center, where HART Routes 10, 30 and 32 stop near the center.",
      "HART says Routes 10 and 30 run between downtown Tampa and the airport; Route 30 downtown stops include Kennedy Boulevard, Whiting Street for the TECO Line Streetcar, and Marion Transit Center."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Stay at the airport; the SkyConnect-plus-bus chain is too much for a short window."
      },
      {
        "hours": "8 hours",
        "plan": "Bus downtown for the Tampa Riverwalk, Curtis Hixon Waterfront Park and a meal, then return from Marion Transit Center."
      },
      {
        "hours": "12 hours",
        "plan": "Add Ybor City via the TECO Line Streetcar from downtown, or Hyde Park by local bus/rideshare, with a firm return-bus deadline."
      }
    ],
    "gettingBack": "HART Route 10 or 30 to the Rental Car Center, then SkyConnect back to the Main Terminal.",
    "watchOut": [
      "Do not look for the city bus at baggage claim; HART pickup is near the Rental Car Center.",
      "Hourly-style bus service means a missed bus matters; check HART times before leaving downtown.",
      "Florida afternoon storms can disrupt walking plans and road returns."
    ],
    "sources": [
      {
        "label": "HART: Bus Services and airport routes",
        "url": "https://www.gohart.org/Pages/services-bus.aspx"
      }
    ]
  },
  {
    "code": "TUL",
    "city": "Tulsa, Oklahoma",
    "airportName": "Tulsa International Airport",
    "minLayover": "5 hours",
    "verdict": "Downtown Tulsa's Art Deco core and Gathering Place make a good medium layover, with the bus useful only inside its service hours.",
    "gettingIn": [
      "MetroLink Tulsa Route 201 bus between the airport and downtown Tulsa; check the day's timetable, especially evenings and Sundays.",
      "Taxi or rideshare to downtown, Cherry Street, or Gathering Place."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Take a car downtown for an Art Deco walk and meal, or stay airside."
      },
      {
        "hours": "8 hours",
        "plan": "Use Route 201 or a car for downtown, the Woody Guthrie Center area, and Gathering Place."
      },
      {
        "hours": "12 hours",
        "plan": "Add Philbrook Museum or Gilcrease-area plans by car if open, plus Cherry Street for food."
      }
    ],
    "gettingBack": "Route 201 back if service is still running, otherwise taxi or rideshare.",
    "watchOut": [
      "Route 201 service is limited in evenings and may not run on Sundays; verify the return before leaving.",
      "Escape Lounge is near Concourse B; confirm you can reach it from your departure concourse after security.",
      "Museum opening days vary."
    ],
    "sources": [
      {
        "label": "Fly Tulsa - Escape Lounge and travel tips",
        "url": "https://flytulsa.com/news/tulsa-international-airport-prepares-for-thanksgiving-travel-rush/"
      },
      {
        "label": "Tulsa airport guide",
        "url": "https://discoverairports.com/airports/united-states/oklahoma/tulsa-tul/"
      }
    ]
  },
  {
    "code": "TUS",
    "city": "Tucson, Arizona",
    "airportName": "Tucson International Airport",
    "minLayover": "5 hours",
    "verdict": "Downtown and the University of Arizona are reachable by fare-free bus or car; desert sights need a car and heat planning.",
    "gettingIn": [
      "Sun Tran Route 25 from in front of the terminal toward downtown Tucson; Route 11 serves the Alvernon corridor. Sun Tran is reported fare-free, but check current service.",
      "Taxi or rideshare to downtown, Fourth Avenue, or the University of Arizona."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Car to downtown or Fourth Avenue for a meal and short walk, or stay at the airport in extreme heat."
      },
      {
        "hours": "8 hours",
        "plan": "Use Route 25 or a car for downtown, the Presidio area, and the University of Arizona."
      },
      {
        "hours": "12 hours",
        "plan": "Rent a car for Mission San Xavier del Bac or Saguaro National Park, with water and a conservative return time."
      }
    ],
    "gettingBack": "Sun Tran Route 25 back to the airport or taxi/rideshare from downtown.",
    "watchOut": [
      "Concourses A and B are not connected after security.",
      "No passenger lounge was found; Priority Pass value here is a landside restaurant credit, not a lounge, so it is excluded.",
      "Summer heat makes walking plans risky without shade and water."
    ],
    "sources": [
      {
        "label": "Tucson Airport - Public Transit",
        "url": "https://flytucson.com/parking_transportation/public_transit.php"
      },
      {
        "label": "Tucson airport guide",
        "url": "https://www.honestairport.com/airports/tus"
      }
    ]
  },
  {
    "code": "VPS",
    "city": "Destin / Fort Walton Beach",
    "airportName": "Destin-Fort Walton Beach Airport",
    "minLayover": "6 hours",
    "verdict": "Beach layover only with a booked ride or rental car; there is no public transit.",
    "gettingIn": [
      "The airport states no public transportation system serves it; use rental cars in the lower-level baggage claim lobby.",
      "Uber/Lyft use a covered pickup area near the terminal, and many private shuttle companies serve the beach towns by arrangement."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Stay near Fort Walton Beach/Okaloosa Island for a short beach or meal stop by rideshare, then return."
      },
      {
        "hours": "8 hours",
        "plan": "Head to Destin harbor area for a meal and waterfront walk with a prearranged return."
      },
      {
        "hours": "12 hours",
        "plan": "A fuller Destin/Okaloosa Island beach day by rental car, returning early for bridge and highway traffic."
      }
    ],
    "gettingBack": "Pre-booked shuttle, rideshare, or rental car return; do not count on finding a walk-up public option.",
    "watchOut": [
      "No public bus or train serves VPS.",
      "Summer beach traffic can make returns much slower than the outbound trip."
    ],
    "sources": [
      {
        "label": "FlyVPS transportation",
        "url": "https://flyvps.com/transportation/"
      },
      {
        "label": "FlyVPS amenities and USO",
        "url": "https://flyvps.com/dining-shops-more/"
      }
    ]
  },
  {
    "code": "XNA",
    "city": "Bentonville / Fayetteville",
    "airportName": "Northwest Arkansas National Airport",
    "minLayover": "6 hours",
    "verdict": "Bentonville is the practical target; Fayetteville needs a longer window. No direct public bus.",
    "gettingIn": [
      "No public transit route serves the terminal directly; use taxi, rideshare, rental car, or a reserved shuttle.",
      "Ozark Regional Transit and Razorback Transit operate in the cities but do not connect to the terminal."
    ],
    "windows": [
      {
        "hours": "4 hours",
        "plan": "Downtown Bentonville square for coffee, a meal, and a short walk by rideshare/car."
      },
      {
        "hours": "8 hours",
        "plan": "Add Crystal Bridges Museum of American Art or the Momentary area plus downtown Bentonville."
      },
      {
        "hours": "12 hours",
        "plan": "Combine Bentonville with Fayetteville's downtown/Dickson Street area by rental car, returning with ample margin."
      }
    ],
    "gettingBack": "Rideshare, taxi, shuttle, or rental car back to XNA; there is no airport bus to fall back on.",
    "watchOut": [
      "Distances between Bentonville, Rogers, Springdale, and Fayetteville add up; pick one city.",
      "Confirm shuttle pickup arrangements in advance."
    ],
    "sources": [
      {
        "label": "XNA buses, shuttles and taxis",
        "url": "https://www.flyxna.com/ground-transportation"
      },
      {
        "label": "Priority Pass Escape Lounges XNA",
        "url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/northwest-arkansas-regional/xna2-escape-lounges"
      }
    ]
  },
];
LAYOVER_GUIDES.push(...EXPANSION_GUIDES);
LAYOVER_GUIDES.sort((a,b)=>(a.code==='MCI'?-1:b.code==='MCI'?1:a.code.localeCompare(b.code)));

export function getLayoverGuide(code: string): LayoverGuide | null {
  const normalized = code.trim().toUpperCase();
  return LAYOVER_GUIDES.find((guide) => guide.code === normalized) ?? null;
}

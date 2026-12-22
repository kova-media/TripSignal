// Verified topic photography for guide/blog cards (Dec 17, 2026). Every
// photo is from Pexels (free license); its source page names the subject,
// the CDN URL returned 200 image/jpeg, and the image itself was eyeballed
// before use. Credits live only on /credits.
export interface TopicPhoto {
  label: string;
  image: string;
  source: string;
  photographer: string;
  alt: string;
  focal: string;
}
const p = (label:string,id:number,slug:string,photographer:string,alt:string,focal='50% 50%'):TopicPhoto=>({
  label, image:`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg`,
  source:`https://www.pexels.com/photo/${slug}-${id}/`, photographer, alt, focal });

export const TOPIC_PHOTOS: Record<string, TopicPhoto> = {
  'cheap-flights': p('Departure boards',1716825,'airline-flight-schedules-on-flat-screen-televisions','Josh Sorenson','Flight information boards listing departures in an airport terminal'),
  'when-to-book': p('Marking a calendar',11773871,'a-person-holding-black-pen-pointing-on-calendar','Towfiqu barbhuiya','A hand circling a date on a paper calendar'),
  'mistake-fares': p('Wing at sunset',615060,'window-view-of-airplane','Christine Renard','An airplane wing against a vivid sunset sky, seen from a window seat'),
  'how-fare-alerts-work': p('Email inbox',5744250,'person-holding-a-smartphone','Solen Feyissa','A phone open to an email inbox, held in one hand'),
  'cheap-southwest-flights': p('Southwest jet',9015526,'an-orange-passenger-plane-in-the-sky','Jeffry Surianto','A Southwest Airlines jet in its orange special livery flying against a blue sky'),
  'last-minute-flights': p('Jet at night',6716735,'airplane-on-runway','Denniz Futalan','A passenger jet parked on the tarmac at night under ramp lights'),
  'cheap-flights-to-europe': p('Paris at twilight',8707900,'eiffel-tower-in-paris-france','Lauren Heaton','The Eiffel Tower at twilight with vintage street lamps in the foreground'),
  'points-vs-cash': p('Card and phone',5198284,'','Tima Miroshnichenko','A hand holding a payment card next to a smartphone'),
  'flying-with-kids': p('Family at the airport',4173213,'positive-mother-and-daughter-with-suitcase-in-airport-corridor','Gustavo Fring','A mother and daughter walking through an airport terminal with a suitcase','50% 35%'),
  'flight-price-dropped-after-booking': p('Passport and tickets',7310015,'close-up-shot-of-a-passport-and-tickets-on-top-of-a-laptop','RDNE Stock project','A passport and boarding passes resting on a closed laptop'),
  'what-to-do-on-a-long-layover': p('Airport terminal',1115358,'people-inside-a-terminal-airport','Brett Sayles','Travelers crossing a spacious airport terminal under a glass roof'),
  'cheapest-flight-different-airport': p('Planning on a map',1051075,'person-pointing-a-location-on-the-map','Element5 Digital','A hand pointing at a road map beside a laptop, passport and coffee'),
  'before-you-book-that-cheap-fare': p('Suitcase and passport',20805603,'smartphone-and-passport-on-suitcase','Jacob','A passport and smartphone on top of a red suitcase'),
  'why-flight-prices-change': p('Cabin seats',19583595,'rows-of-seats-on-airplane','Clément Proust','Rows of empty seats with seatback screens inside an airplane cabin'),
  'when-your-fare-alert-fires': p('Phone in the dark',11341268,'a-person-holding-a-smartphone','Towfiqu barbhuiya','A hand using a smartphone in the dark, city lights blurred behind it'),
  'how-to-set-a-target-price': p('Calculator and notebook',4386341,'composition-of-calculator-with-paper-money-and-notebook-with-pen','Karolina Grabowska','A calculator, a roll of dollar bills, a blank notebook and a pen on a white desk'),
  'essential-air-service-december-2026': p('Departure boards',1716825,'airline-flight-schedules-on-flat-screen-televisions','Josh Sorenson','Flight information boards listing departures in an airport terminal'),
};
// Fix the one source URL with no slug.
TOPIC_PHOTOS['points-vs-cash'].source = 'https://www.pexels.com/photo/5198284/';

export function topicPhotoUrl(photo: TopicPhoto, width: number): string {
  const height = Math.round((width * 9) / 16);
  return `${photo.image}?auto=compress&cs=tinysrgb&w=${width}&h=${height}&fit=crop`;
}

// The one list of blog posts. /blog renders it and /blog/rss.xml carries
// it, so a new post added here reaches both. Dates are the publication
// dates the posts themselves carry in their Article markup. The weekly
// blog job adds each new post to the top of this list.
export type BlogPost = {
  slug: string;
  /** Topic-photo key, or null when the card uses a city photo. */
  photo: string | null;
  title: string;
  /** Short card text for /blog. */
  description: string;
  /** Longer text for the RSS feed, where readers see no card around it. */
  feedDescription: string;
  /** ISO publication date, e.g. 2026-12-21. */
  date: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'essential-air-service-december-2026',
    photo: 'essential-air-service-december-2026',
    title: 'Essential Air Service changes in December 2026',
    description: 'One federal memo changes grant money for airport projects. Two airlines asked for more per flight. Which towns are on which list.',
    feedDescription:
      'Two federal actions in December 2026 touch subsidized flights to small towns, and they do different things. On December 16, the FAA named the airports that qualify for a 95 percent federal share on airport project grants in fiscal year 2027, including 29 towns where we publish a guide, with Hays, Kansas new on the list. Seven airports drop off that grant list, including Presque Isle, Maine and Rhinelander, Wisconsin, which changes their local share on construction grants and says nothing about their flights. A day earlier, Contour Airlines and Surf Air Mobility asked the Department of Transportation for more compensation per flight because of fuel costs. This post names the towns on each list and separates what the documents say from speculation.',
    date: '2026-12-22',
  },
  {
    slug: 'how-to-set-a-target-price',
    photo: 'how-to-set-a-target-price',
    title: 'How to set a target price for your fare alert',
    description: 'Too low and the alert never fires. Too high and it fires on an ordinary fare. How to pick the number in between.',
    feedDescription:
      "A fare alert is only as good as the target price you give it. Set the target too low and the alert never fires, and you end up booking late at whatever is left. Set it too high and it fires on a fare you could have had any day. This post walks through picking the number in between: start with what your route has cost in its own recorded history, choose a price you would book without hesitating, let flexible dates do some of the work, and adjust the target as departure gets closer.",
    date: '2026-12-21',
  },
  {
    slug: 'cheapest-month-to-fly-to-las-vegas',
    photo: null,
    title: 'Cheapest month to fly to Las Vegas',
    description: 'It depends where you fly from. What our own fare checks show so far, with sample sizes, and where to see the live data.',
    feedDescription:
      'There is no single cheapest month to fly to Las Vegas, because the answer changes with the airport you leave from. We looked at what our own fare checks have recorded on routes into Las Vegas and reported the sample size next to every number, since a month needs at least three checks before we rank it. January looked cheap from Kansas City when we wrote this, while December ran much higher on the same route. The post explains why Vegas fares swing so much and how to find the cheapest month for your own route.',
    date: '2026-12-15',
  },
  {
    slug: 'flight-price-dropped-after-booking',
    photo: 'flight-price-dropped-after-booking',
    title: 'Flight price dropped after booking? Do this',
    description: 'Sometimes the difference is yours to claim as credit. Sometimes it is gone. How to tell, fast.',
    feedDescription:
      'You booked, and now the same flight costs less. Sometimes the difference is yours to claim as airline credit, and sometimes it is simply gone. Which one you are in depends on the kind of ticket you hold, how long ago you bought it, and how big the drop is. This post covers checking your ticket first, how rebooking for credit works in practice, when the saving is too small to bother with, and how to stop checking prices by hand after you book.',
    date: '2026-12-15',
  },
  {
    slug: 'what-to-do-on-a-long-layover',
    photo: 'what-to-do-on-a-long-layover',
    title: 'What to do on a long layover',
    description: 'A long layover is either a free city visit or an expensive mistake. The arithmetic that decides which.',
    feedDescription:
      'A long layover is either a free visit to a city or an expensive mistake, and simple arithmetic decides which one yours is. Subtract getting off the plane, the ride into town, the ride back, security, and a buffer you can live with, then see what is left. This post does that math, names airports where leaving works well and airports where you need real time before you try it, and covers what to do if staying in the terminal is the better call.',
    date: '2026-12-15',
  },
  {
    slug: 'cheapest-flight-different-airport',
    photo: 'cheapest-flight-different-airport',
    title: 'The cheapest flight might leave from a different airport',
    description: 'If you only ever check your closest airport, you may be paying more than you need to. Here is how to check nearby airports without fooling yourself.',
    feedDescription:
      'If you only ever check your closest airport, you may be paying more than you need to. The same trip can cost very different amounts from airports an hour apart, and the gap often sits at the other end of the trip rather than yours. This post covers checking both ends, doing the full math instead of comparing fares alone, and counting parking, gas, and your time before you decide. It also says when the drive to another airport is not worth it, which happens more often than deal sites admit.',
    date: '2026-12-14',
  },
  {
    slug: 'before-you-book-that-cheap-fare',
    photo: 'before-you-book-that-cheap-fare',
    title: 'Before you book that cheap fare, check these five things',
    description: 'A low fare is only a good deal if the ticket actually works for your trip. Five things worth checking before you pay.',
    feedDescription:
      'A low fare is only a good deal if the ticket works for your trip, and five checks will tell you before you pay. What kind of fare is it, and does it include a seat you can live with? What do the bags cost once you add the ones you are bringing? Can you change it if your plans move? What does the trip look like, including the layovers and the arrival time? And who are you booking with? If the fare survives all five, book it, because fares that good rarely wait around.',
    date: '2026-12-07',
  },
  {
    slug: 'why-flight-prices-change',
    photo: 'why-flight-prices-change',
    title: 'Why flight prices change every day',
    description: 'The same seat can cost three different prices in a week. Here’s what’s moving it, and what you can actually do about it.',
    feedDescription:
      'The same seat can cost three different prices in a week, and the airline is not making a mistake. Airlines do not price seats the way a store prices products on a shelf. They sell the same cabin in layers, watch how fast each layer goes, and move the price when demand moves. This post explains what pushes a fare up or down, why the price you saw yesterday is gone today, and what a traveler can do about it beyond refreshing a search page and hoping.',
    date: '2026-11-30',
  },
  {
    slug: 'when-your-fare-alert-fires',
    photo: 'when-your-fare-alert-fires',
    title: 'What to do when your fare alert fires',
    description: 'Your alert just fired and the fare is under your target. Here’s how to turn that email into a booked ticket, fast.',
    feedDescription:
      'Your alert just fired and the fare is under your target, so the next hour matters more than the last month of waiting did. Low fares disappear when the cheap seats sell, and nobody can tell you how many are left. This post covers checking the whole trip rather than the price alone, booking where the fare lives instead of hunting for it somewhere else, and what to do if the fare is already gone by the time you get there. The short version is simple: do not wait.',
    date: '2026-11-30',
  },
];

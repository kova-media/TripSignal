Parking, food, and ticket counter hours at 100 small airports
TripSignal, December 2026
https://tripsignal.travel/airports/small/study

Files
  small-airports.csv   One row per airport, 100 rows.
  small-airports.json  The same 100 records.

License
Creative Commons Attribution 4.0 International (CC BY 4.0).
https://creativecommons.org/licenses/by/4.0/
You can use, change, and republish this data, including commercially. Credit
TripSignal and link to https://tripsignal.travel/airports/small/study

Where the data comes from
We checked each airport against its own website first on December 18, 2026,
with an airline or city page second where the airport didn't answer. Florence
(SC) and Stillwater (OK) were rechecked on December 21, 2026, and their rows
say so. We chose these 100 airports ourselves. They aren't a random sample of
every small airport in the country.

What a blank means
A blank means we couldn't verify it from the airport's own site or a second
official source. It doesn't mean zero, and it doesn't mean the thing doesn't
exist. Page, Arizona has no parking section on its website at all, so its
parking price is blank. Marquette publishes a parking table that contradicts
itself, so that one is blank too. Leave blanks out of a count rather than
counting them as no.

Counts we could support
  Parking price            98 airports
  Restaurant past security 68 airports, where the guide settles it
  Arrival advice           71 airports
  Counter cutoff           36 airports
  Nonstop destinations     77 airports, where the count is complete or stated

Columns
  code, name, city, state, address
      The airport. Code is the IATA code.
  checked
      The date we checked the guide.
  food_category
      One of: restaurant_after_security, food_in_terminal_side_unspecified,
      food_only_before_security, grab_and_go_after_security, vending_only,
      free_snacks_no_restaurant, snacks_only_no_restaurant,
      no_dining_listed, none_verified, not_verified.
      "not_verified" means the website says nothing about food.
      "none_verified" is Escanaba, the one airport that says outright there's
      no food for sale.
  food_note, food_evidence, food_section
      Our note, the sentence from the guide the category rests on, and which
      guide section it came from.
  parking_cheapest_daily_max_usd, parking_priciest_daily_max_usd_excl_valet
      Daily maximums in dollars for the cheapest and priciest lots, valet
      excluded. 0 means free.
  parking_free
      True when the cheapest lot costs nothing for a normal trip.
  parking_note, parking_evidence
      Time limits, forms, and other fine print, plus the guide sentence.
  recommended_arrival_minutes_before_departure
      Only where the airport gives a departure-based number. Advice tied to
      boarding time stays in arrival_note instead.
  ticket_counter_or_checkin_cutoff_minutes, checked_bag_cutoff_minutes
      Minutes before departure. Bags sometimes stop earlier than check-in.
  arrival_note, cutoff_note, arrival_evidence
      The exceptions, and the guide sentence.
  airlines, airline_count_listed, airlines_note
      Airline brands on the ticket in December 2026, seasonal flights
      included. The guides say which flights are seasonal.
  nonstop_destinations_named, nonstop_count_complete_or_stated, nonstop_note
      The count is blank unless we could name every nonstop destination or
      the airport states the total.
  airlines_evidence
      The guide sentence.
  rental_status, rental_companies, rental_company_count, rental_note,
  rental_evidence
      Status is on_site, at_or_near, off_site_delivery, or uncertain.
  gates, terminal_size_note, security_hours_caveat, wifi, ground_transport
      Filled in where the airport publishes it. These fields are too thin to
      turn into percentages.
  source_urls_food, source_urls_parking, source_urls_airlines
      The pages we checked, separated by semicolons.
  guide_url
      The full guide for that airport, with sources under each section.

Corrections
Restaurant hours and parking prices change. We recheck the guides quarterly.
If you find an error, tell us at https://tripsignal.travel/contact

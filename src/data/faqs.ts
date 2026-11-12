export type Faq = readonly [question: string, answer: string];

export const faqs: readonly Faq[] = [
  ['How much does catering cost in Tampa?', 'Roberts prepares a custom Tampa catering quote based on guest count, menu, event location, date and service needs. Share those details through the quote form so the response reflects the food, quantities and event format you are actually planning.'],
  ['What foods can I request?', 'Popular Roberts selections include smoked tenderloin, pulled pork, ribs, smoked salmon, sliders, seafood spreads, pasta salads, baked beans, coleslaw and other prepared sides. Menu availability is confirmed for your event date.'],
  ['Can Roberts provide an on-site chef?', 'On-site preparation and live finishing can be discussed for Tampa events that need a chef-driven presentation. Venue access, equipment, staffing and the final service plan are confirmed in the written quote.'],
  ['Is catering pickup or delivery available?', 'Pickup or delivery may be available depending on the menu, order size, Tampa-area event address and date. Include the complete location in your inquiry so Roberts can confirm the handoff option and any applicable charge.'],
  ['What information should I include in my quote request?', 'Include your event date, Tampa-area location, estimated guest count, occasion, preferred foods and desired service style. Dietary needs, venue restrictions and timing details also help Roberts prepare an accurate response.'],
] as const;

export const serviceFaqs: Record<string, readonly Faq[]> = {
  '/catering/': [
    ['What types of events does Roberts cater in Tampa?', 'Roberts Meats & Catering plans food for corporate events, weddings, BBQs, holidays and private celebrations in Tampa. Each quote is based on the occasion, guest count, location, menu preferences and requested service format.'],
    ['What is included in a custom catering quote?', 'A Roberts catering quote defines the available menu, quantities, pricing and agreed service details for your Tampa event. Pickup, delivery, setup or chef-service requests must be discussed because availability depends on the order and venue.'],
    ['Can I build a menu with several types of food?', 'Yes. A custom menu can combine smoked meats, seafood, sliders, platters, vegetables, salads, Southern sides and desserts when those selections are available for your date. Roberts can help organize complementary choices for the group.'],
    ['How far ahead should I request Tampa catering?', 'Request catering as early as practical once the date, location and estimated guest count are known. Availability varies by event size, menu and season, so submitting an inquiry does not reserve the date until Roberts confirms the booking.'],
    ['Can Roberts plan portions for my guest count?', 'Yes. Provide an honest estimated guest count and describe whether the food is a full meal, reception spread or lighter office lunch. Roberts can then discuss suitable quantities and menu combinations in the quote.'],
    ['How do I start a catering order?', 'Start by sending the event date, Tampa-area location, occasion, guest count and food preferences through the quote form. Roberts will review current availability and contact you about the menu and service details.'],
  ],
  '/catering/full-service/': [
    ['What is full-service catering?', 'Full-service catering coordinates the food, presentation, timing and agreed on-site needs as one event plan. Roberts reviews the Tampa venue, guest count, menu and service expectations before defining exactly what is included in writing.'],
    ['What foods work for a full-service Tampa event?', 'Smoked tenderloin, salmon, antipasto, sliders, seafood and chef-driven dishes can form a full-service event menu when available. Sides, vegetables and desserts are selected to support the occasion and serving style.'],
    ['Does full-service catering include an on-site chef?', 'An on-site chef or live finishing may be available for selected full-service events. Roberts must first review venue access, prep space, equipment, timing and the proposed menu before confirming chef service.'],
    ['Can Roberts work with my venue?', 'Roberts can review your venue requirements as part of the quote process. Share access times, kitchen or prep facilities, loading instructions, equipment restrictions and the venue contact so the proposed service plan is realistic.'],
    ['How is full-service catering priced?', 'Full-service catering is quoted for the specific event rather than from a universal package. Guest count, menu, venue access, service time, equipment and on-site requirements can all affect the final price.'],
    ['What should I provide for a full-service quote?', 'Provide the event date, Tampa venue, guest count, schedule, menu ideas and desired experience. Include details about food setup, service, cleanup expectations and available facilities so Roberts can define the scope accurately.'],
  ],
  '/catering/corporate/': [
    ['What corporate events does Roberts cater in Tampa?', 'Roberts provides corporate catering for office lunches, business meetings, client events, employee celebrations and company gatherings in Tampa. The menu and service format are planned around the schedule, venue and number of attendees.'],
    ['What foods work well for an office lunch?', 'Sliders, sandwiches, smoked meats, grilled chicken, salads and prepared sides are practical office lunch catering choices. Roberts can discuss foods that are easy to serve while still providing a substantial meal for the team.'],
    ['Can you cater a company celebration or client event?', 'Yes. Roberts can plan a more elevated corporate spread with smoked tenderloin, salmon, antipasto, sliders, vegetables, pasta salads and desserts, subject to current menu availability and the event requirements.'],
    ['Can corporate catering be scheduled around a meeting?', 'Corporate catering can be planned around your meeting or event schedule when the requested time is available. Include the service time, building access, floor or suite information and any delivery or setup restrictions in the inquiry.'],
    ['How much does corporate catering cost in Tampa?', 'Corporate catering pricing depends on the attendee count, menu, date, office location and requested handoff or service format. Roberts prepares a written custom quote after reviewing those practical details.'],
    ['What details are needed for a corporate catering quote?', 'Send the business name, contact person, Tampa location, date, serving time, attendee count and preferred foods. Mention dietary needs, parking or loading instructions, security access and whether the meal supports a meeting or celebration.'],
  ],
  '/catering/wedding/': [
    ['Does Roberts offer wedding catering in Tampa?', 'Roberts plans custom wedding catering for Tampa celebrations based on the venue, reception style, guest count and menu. Cocktail-hour foods, signature meats, seafood and prepared sides can be discussed for the event.'],
    ['Can Roberts cater a rehearsal dinner?', 'A rehearsal dinner can be planned as a relaxed BBQ meal, platter service or a more polished chef-driven menu, depending on availability. Share the venue, schedule and guest count to explore suitable options.'],
    ['What foods can be included in a wedding menu?', 'Wedding menu ideas include smoked tenderloin, glazed salmon, antipasto, sliders, Southern shrimp and grits, seasonal vegetables and prepared sides. Final selections depend on availability and the service plan confirmed for your date.'],
    ['Can Roberts provide cocktail-hour appetizers?', 'Cocktail-hour options can include smoked fish spread, salmon, meatball sliders, skewers and antipasto-style selections when available. Roberts can discuss portions and presentation after learning how the cocktail hour fits the reception timeline.'],
    ['How much does wedding catering cost in Tampa?', 'Wedding catering is priced by the guest count, menu, venue, schedule and service requirements. Roberts provides a custom quote rather than presenting old promotional package prices as current wedding pricing.'],
    ['What venue information is needed for a wedding quote?', 'Provide the Tampa venue address, access schedule, kitchen or prep facilities, coordinator contact and any catering rules. Also include the ceremony and reception timeline, guest count and desired food-service experience.'],
  ],
  '/catering/bbq/': [
    ['What meats can I request for BBQ catering?', 'Roberts BBQ catering can feature pulled pork, ribs, brisket, chicken, sausage or smoked tenderloin when available. The final protein combination and portions are confirmed for your event date and guest count.'],
    ['What sides go with a Tampa BBQ menu?', 'Popular BBQ sides include smokehouse baked beans, coleslaw, macaroni and cheese, potato salad and pasta salads. Roberts can help combine meats and sides into a balanced menu for the group.'],
    ['Is BBQ catering suitable for corporate events?', 'Yes. BBQ catering works well for company lunches, employee celebrations and casual client events because smoked meats and prepared sides can feed mixed groups. The serving format is confirmed in the quote.'],
    ['Can Roberts cater a backyard BBQ or family party?', 'Roberts can discuss BBQ food for birthdays, graduations, family gatherings and backyard parties in Tampa. Include the complete address, guest count and preferred meats so pickup or delivery options can be reviewed.'],
    ['How much BBQ should I order per person?', 'The right quantity depends on the number of proteins, side dishes, guest mix and whether BBQ is the full meal. Roberts uses your event details to recommend portions rather than relying on one quantity for every group.'],
    ['How much does BBQ catering cost in Tampa?', 'BBQ catering pricing depends on the selected meats, sides, quantities, date, location and service needs. Submit the Tampa event details for a current custom quote instead of relying on previous seasonal prices.'],
  ],
  '/catering/private-events/': [
    ['What private events does Roberts cater?', 'Roberts caters Tampa birthdays, graduations, family gatherings, open houses and milestone celebrations. The food can be shaped around a casual BBQ, shareable platters or a more composed event menu.'],
    ['What foods work for a graduation or birthday party?', 'Tenderloin platters, meatball sliders, smoked fish spread, pasta salads, BBQ meats, prepared sides and desserts are useful starting points. Roberts confirms current selections and quantities for the party date.'],
    ['Can the menu work for guests arriving at different times?', 'Yes. Sliders, platters, spreads and buffet-style foods may suit open houses or parties with a flexible guest flow. Explain the schedule so Roberts can recommend foods that fit how people will eat.'],
    ['Can Roberts help with a family gathering?', 'Roberts can plan smoked meats, familiar sides and shareable foods for a Tampa family gathering. Include the age mix, guest count, meal time and any must-have dishes in the quote request.'],
    ['How much does private-event catering cost?', 'Private-event catering is priced according to the menu, quantities, location, date and service expectations. A birthday, graduation or family meal can have very different needs, so Roberts quotes each event individually.'],
    ['What details should I send for a party quote?', 'Send the date, Tampa-area address, occasion, estimated attendance, serving time and preferred foods. Mention dietary needs, venue access, whether guests will be seated and any pickup, delivery or setup request.'],
  ],
  '/catering/on-site-chef/': [
    ['What is an on-site chef catering experience?', 'An on-site chef experience adds selected preparation, live finishing or presentation close to service. Roberts defines the menu, equipment, venue access and chef responsibilities before confirming this option for a Tampa event.'],
    ['What foods suit on-site chef catering?', 'Smoked tenderloin, salmon, antipasto, Southern shrimp and grits and composed chef selections can suit an on-site experience when available. The menu must also fit the venue facilities and service schedule.'],
    ['What does the venue need for an on-site chef?', 'The venue may need suitable prep space, power, water, equipment access and a workable load-in schedule. Roberts reviews these details directly before confirming what can be prepared or finished on site.'],
    ['Is an on-site chef suitable for a wedding?', 'An on-site chef may suit weddings, rehearsal dinners and private receptions that benefit from live finishing or elevated presentation. Availability depends on the menu, venue and event timeline.'],
    ['How much does an on-site chef cost in Tampa?', 'On-site chef pricing depends on the menu, guest count, time on site, venue facilities and equipment requirements. Roberts provides a custom quote after the operational details have been reviewed.'],
    ['How do I request an on-site chef quote?', 'Provide the Tampa venue, date, guest count, event timeline, available facilities and menu ideas. Photos or venue documents can help Roberts assess prep space, access and equipment needs before proposing a plan.'],
  ],
  '/catering/holiday/': [
    ['What holiday foods can I request from Roberts?', 'Holiday menu ideas include smoked turkey, glazed ham, tenderloin, pulled pork, salmon, garlic mashed potatoes, stuffing, green beans, baked beans and desserts. Current selections are confirmed for each holiday season.'],
    ['Does Roberts offer company holiday catering?', 'Roberts can discuss holiday catering for Tampa offices, employee celebrations and client gatherings. Share the business schedule, attendee count, location and preferred foods to receive current options and pricing.'],
    ['Can I order holiday sides with a centerpiece meat?', 'Seasonal menus may combine smoked or roasted centerpiece meats with prepared sides and desserts. Roberts confirms which combinations, quantities and pickup or delivery options are available for the requested date.'],
    ['When should I place a holiday catering request?', 'Send holiday catering requests early because popular dates and menu items can have limited availability. A submitted inquiry is not a reservation until Roberts confirms the order and event details.'],
    ['Are prices from older holiday flyers still valid?', 'No. Previous promotional prices, packages and availability should not be treated as current. Roberts provides the applicable menu and custom quote for the present holiday season after reviewing your request.'],
    ['What information is needed for a holiday quote?', 'Provide the holiday or event date, Tampa-area location, guest count, serving time and preferred meats, sides and desserts. Include whether the order is for a home gathering, office event or larger celebration.'],
  ],
};

export const faqsFor = (path: string): readonly Faq[] => serviceFaqs[path] ?? faqs;

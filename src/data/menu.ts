export type MenuItem = { title: string; category: string; preparation: string; sourceIds: string[]; availability: 'inquire' | 'historical'; uses: string[] };
export const menu: MenuItem[] = [
  { title: 'Smoked beef tenderloin', category: 'Signature meats', preparation: 'Slow-smoked and suited to sliced platters, chef-driven events and holiday tables.', sourceIds: ['S2'], availability: 'inquire', uses: ['platters','chef-driven events','holiday gatherings'] },
  { title: 'House-smoked salmon', category: 'Seafood', preparation: 'Rich smoked salmon for appetizers, platters and seasonal menus.', sourceIds: ['S2','S3'], availability: 'inquire', uses: ['appetizers','chef-driven events','seasonal gatherings'] },
  { title: 'Italian-style meatball sliders', category: 'Sliders and bites', preparation: 'Meatball sliders with house marinara for receptions, lunches and party spreads.', sourceIds: ['S2'], availability: 'inquire', uses: ['open houses','corporate gatherings','private events'] },
  { title: 'Smoked brisket', category: 'BBQ', preparation: 'Smoked beef brisket for BBQ spreads and hearty group meals.', sourceIds: ['S2'], availability: 'inquire', uses: ['BBQ events','group meals'] },
  { title: 'Slow-smoked pulled pork', category: 'BBQ', preparation: 'Tender pulled pork for sandwiches, sliders and buffet-style BBQ menus.', sourceIds: ['S2'], availability: 'inquire', uses: ['BBQ events','party sliders'] },
  { title: 'Prepared sides', category: 'Sides', preparation: 'Choose from favorites such as baked beans, coleslaw, crab pasta salad, garlic mashed potatoes and Southern-style green beans.', sourceIds: ['S2'], availability: 'inquire', uses: ['group meals','holiday gatherings','BBQ events'] },
];

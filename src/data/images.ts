import type { ImageMetadata } from 'astro';
import logo from '../assets/brand/roberts-logo.jpg';
import chef from '../assets/promotions/chef-driven-menu.jpg';
import easter from '../assets/promotions/easter-dinner.jpg';
import gasparilla from '../assets/promotions/gasparilla-favorites.jpg';
import graduation from '../assets/promotions/graduation-platters.jpg';
import market from '../assets/promotions/macdill-market-partnership.jpg';
import memorialMenu from '../assets/promotions/memorial-day-menu.jpg';
import memorialOrders from '../assets/promotions/memorial-day-orders.jpg';
import tampaCateringSpread from '../assets/generated/tampa-catering-spread.png';
import corporateCateringBuffet from '../assets/generated/corporate-catering-buffet.png';
import weddingCateringTable from '../assets/generated/wedding-catering-table.png';

export type ImageRecord = { id: string; src: ImageMetadata; width: number; height: number; alt: string; caption: string; status: 'brand' | 'historical-promotion' | 'generated-inspiration'; relatedPaths: string[] };
export const images: ImageRecord[] = [
  { id: 'logo', src: logo, width: logo.width, height: logo.height, alt: 'Roberts Meats and Catering logo, established in South Tampa in 1974', caption: 'Roberts Meats & Catering - serving South Tampa since 1974.', status: 'brand', relatedPaths: ['/','/about/'] },
  { id: 'tampa-catering-spread', src: tampaCateringSpread, width: tampaCateringSpread.width, height: tampaCateringSpread.height, alt: 'Tampa catering spread with smoked beef tenderloin, pulled pork, salmon, sliders and Southern sides', caption: 'Menu inspiration for a custom Tampa catering spread with smoked meats, seafood, sliders and prepared sides.', status: 'generated-inspiration', relatedPaths: ['/','/catering/'] },
  { id: 'corporate-catering-buffet', src: corporateCateringBuffet, width: corporateCateringBuffet.width, height: corporateCateringBuffet.height, alt: 'Corporate catering buffet in Tampa with tenderloin sliders, grilled chicken, vegetables and pasta salad', caption: 'Corporate catering inspiration for office lunches, meetings and company celebrations in Tampa.', status: 'generated-inspiration', relatedPaths: ['/catering/corporate/'] },
  { id: 'wedding-catering-table', src: weddingCateringTable, width: weddingCateringTable.width, height: weddingCateringTable.height, alt: 'Wedding catering table in Tampa with smoked tenderloin, glazed salmon, antipasto and shrimp and grits', caption: 'Wedding and full-service catering inspiration with signature meats, seafood and reception-ready presentation.', status: 'generated-inspiration', relatedPaths: ['/catering/wedding/','/catering/full-service/','/catering/on-site-chef/'] },
  { id: 'gasparilla', src: gasparilla, width: gasparilla.width, height: gasparilla.height, alt: 'Roberts Gasparilla catering menu featuring sliders, skewers, fish spread and smoked tenderloin', caption: 'Gasparilla menu inspiration with sliders, skewers, fish spread and smoked tenderloin.', status: 'historical-promotion', relatedPaths: ['/gallery/','/catering/holiday/','/catering/platters/'] },
  { id: 'easter', src: easter, width: easter.width, height: easter.height, alt: 'Roberts Easter dinner menu with ham, turkey, vegetables, tenderloin and salmon', caption: 'Easter dinner inspiration with ham, turkey, classic sides, tenderloin and salmon.', status: 'historical-promotion', relatedPaths: ['/gallery/','/catering/holiday/'] },
  { id: 'chef', src: chef, width: chef.width, height: chef.height, alt: 'Roberts chef-driven catering menu with smoked salmon, antipasto, tenderloin and shrimp and grits', caption: 'Chef-driven event ideas including salmon, antipasto, tenderloin and shrimp and grits.', status: 'historical-promotion', relatedPaths: ['/gallery/','/catering/on-site-chef/','/catering/full-service/'] },
  { id: 'graduation', src: graduation, width: graduation.width, height: graduation.height, alt: 'Roberts graduation catering platters with tenderloin, meatball sliders, pasta salad and fish spread', caption: 'Graduation platter ideas with tenderloin, sliders, pasta salad and fish spread.', status: 'historical-promotion', relatedPaths: ['/gallery/','/catering/platters/','/catering/private-events/'] },
  { id: 'memorial-orders', src: memorialOrders, width: memorialOrders.width, height: memorialOrders.height, alt: 'Roberts Memorial Day catering menu with smoked meats, fish spread and prepared sides', caption: 'Memorial Day favorites for boat days, backyard BBQs and family gatherings.', status: 'historical-promotion', relatedPaths: ['/gallery/','/catering/holiday/','/catering/bbq/'] },
  { id: 'memorial-menu', src: memorialMenu, width: memorialMenu.width, height: memorialMenu.height, alt: 'Roberts Memorial Day menu with pulled pork, salmon, coleslaw, beans and crab pasta salad', caption: 'A seasonal spread of pulled pork, salmon, coleslaw, baked beans and crab pasta salad.', status: 'historical-promotion', relatedPaths: ['/gallery/','/catering/holiday/'] },
  { id: 'market', src: market, width: market.width, height: market.height, alt: 'Roberts smoked salmon and twice-baked potatoes prepared food display', caption: 'Roberts smoked salmon and loaded twice-baked potatoes.', status: 'historical-promotion', relatedPaths: ['/gallery/','/about/'] },
];

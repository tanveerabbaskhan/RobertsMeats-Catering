export type Review = { reviewer: string; excerpt: string; rating: number; tags: string[] };

export const reviews: Review[] = [
  { reviewer: 'Lucy Moore', excerpt: 'Excellent food and service.', rating: 5, tags: ['home','general','full-service'] },
  { reviewer: 'CeCe Ingle', excerpt: "Thank you for packing up the family BBQ when we couldn't get together for our firm BBQ! It is the best food in town!", rating: 5, tags: ['home','corporate','bbq'] },
  { reviewer: 'Brian Dodd', excerpt: "We ordered ribs and they were fantastic! I am ordering ribs again for my son's birthday. The beans were excellent as well!", rating: 5, tags: ['home','bbq','private-events'] },
  { reviewer: 'Ann Alderson', excerpt: 'Never disappointed. Smoked salmon is the best!', rating: 5, tags: ['specialty-meats','menu','holiday'] },
  { reviewer: 'Lauren Miller', excerpt: 'Their smoked salmon is amazing! I also really like their twice baked potatoes and filets wrapped in bacon.', rating: 5, tags: ['specialty-meats','menu','holiday'] },
  { reviewer: 'Gene Powell', excerpt: 'The hamburger, filet mignon sandwich, fried grouper are excellent.', rating: 5, tags: ['menu','sandwiches'] },
  { reviewer: 'Reginial Lun', excerpt: 'One of the best pork tenderloin sandwiches I have ever had. The owners were also really nice and food amazing.', rating: 5, tags: ['menu','sandwiches'] },
  { reviewer: 'Matthew Thomas', excerpt: "Great BBQ. The smoked fish dip is the best I've had.", rating: 5, tags: ['bbq','specialty-meats','menu'] },
  { reviewer: 'Stephan Athan', excerpt: 'The best beef, ribs, chicken, chops, potatoes, and fish you can buy in Tampa.', rating: 5, tags: ['bbq','menu','specialty-meats'] },
];

export const reviewsFor = (tag: string, limit = 3) => reviews.filter((review) => review.tags.includes(tag)).slice(0, limit);

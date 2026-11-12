export type ListedMenuItem = { name: string; price: string; description: string; popular?: boolean };
export type ListedMenuCategory = { title: string; items: ListedMenuItem[] };

export const restaurantMenu: ListedMenuCategory[] = [
  { title: "Robert's Sandwich Shop", items: [
    { name: 'Jumbo Pork Tenderloin', price: '$9.99', popular: true, description: 'Pounded pork chop, deep fried, with provolone, mustard, mayo and pickles on fresh garlic Cuban toast.' },
    { name: 'Robert’s Biggie Burger', price: '$8.99', description: 'Eight-ounce grilled burger made from ground tenderloin, with your choice of toppings.' },
    { name: 'Chicken Fajita', price: '$9.99', description: 'Smoked chicken with sautéed onions, peppers, jalapeños and cheddar on Cuban bread with mayo and tomatoes.' },
    { name: 'Robert’s Baby Burger', price: '$6.99', description: 'Five-ounce grilled ground-tenderloin burger with your choice of toppings.' },
    { name: 'Robert’s Famous Filet Mignon', price: '$9.99', popular: true, description: 'Grilled beef tenderloin with bacon, provolone, mayo, lettuce and tomatoes.' },
    { name: 'Blackened Sirloin Steak', price: '$10.99', description: 'Grilled sirloin with sautéed onions and cheddar on Cuban toast.' },
    { name: 'Robert’s Cheesesteak', price: '$9.99', description: 'Grilled tenderloin tips with salami, sautéed onions, peppers and provolone on Cuban bread.' },
    { name: 'Robert’s Top 10 Cuban Sandwich', price: '$9.99', description: 'Smoked ham, Cuban pork, salami and Swiss with mustard, mayonnaise and pickles; pressed optional.' },
  ]},
  { title: 'Smokehouse Specials', items: [
    { name: '2 Meats and 2 Sides', price: '$12.99', popular: true, description: 'Smoked and prepared daily; listed with Texas toast.' },
    { name: '1 Meat and 2 Sides', price: '$11.99', description: 'One smokehouse meat and two sides; listed with Texas toast.' },
    { name: 'BBQ Sandwich', price: '$8.99', description: 'Tender meat with tangy BBQ sauce.' },
    { name: 'Brisket Dinner', price: '$11.99', description: 'Slow-smoked brisket with two house-made sides.' },
    { name: 'BBQ Sampler — feeds 4–6', price: '$37.00', description: 'Half smoked chicken, one pound pulled pork, baked beans, coleslaw, six buns, house BBQ sauce and brownies; listing says no substitutions.' },
  ]},
  { title: 'BBQ Meats To Go', items: [
    { name: 'Chicken', price: '$7.00', popular: true, description: 'Tender smoked chicken.' },
    { name: 'St. Louis Ribs', price: '$13.99', description: 'House-smoked and lightly seasoned.' },
    { name: 'Beef Brisket', price: '$15.99/lb', description: 'Listed by the pound.' },
    { name: 'Pork', price: '$11.99/lb', description: 'Listed by the pound.' },
    { name: 'To-Go Sides', price: '$4.99', description: 'Sides for BBQ meat orders.' },
  ]},
  { title: 'Seafood Lovers', items: [
    { name: 'Philly Grouper', price: '$15.99', popular: true, description: 'Fried grouper with sautéed onions, peppers and provolone on Cuban bread.' },
    { name: 'Spicy Snapper Sandwich', price: '$15.99', description: 'Lightly breaded, Buffalo-style snapper with provolone, tartar sauce, lettuce and tomato; listed with seasoned fries.' },
    { name: 'Gulf Grouper Sandwich', price: '$15.99', description: 'Grouper on a La Segunda roll with lettuce, tomato, provolone and house tartar; listed with seasoned fries.' },
  ]},
  { title: 'Housemade Sides', items: [
    { name: 'Fries', price: '$2.75', popular: true, description: 'Crispy seasoned fries.' },
    { name: 'Spicy Crab Pasta', price: '$3.00', description: 'Crab and spices in a pasta side.' },
    { name: 'Smokehouse Baked Beans', price: '$3.00', description: 'Sweet and smoky beans.' },
    { name: 'Coleslaw', price: '$3.00', description: 'Shredded cabbage slaw.' },
    { name: 'Potato Salad', price: '$3.00', description: 'Creamy potato salad.' },
    { name: 'Spinach Bowtie Pasta', price: '$3.00', description: 'Bowtie pasta with spinach.' },
    { name: 'Cucumber, Tomato and Red Onion Salad', price: '$3.00', popular: true, description: 'Listed with house vinaigrette.' },
    { name: 'Stuffed Potato', price: '$3.99', description: 'Baked potato with savory filling.' },
    { name: 'Macaroni and Cheese', price: '$3.50', description: 'Creamy macaroni and cheese.' },
    { name: 'Crab Pasta', price: '$3.00', description: 'Crab pasta side.' },
  ]},
  { title: 'Sweets', items: [
    { name: "Sweet P's Banana Pudding", price: '$4.99', description: 'Banana pudding with fresh bananas and shortbread cookies.' },
    { name: 'Fudge Brownies', price: '$3.00', popular: true, description: 'Rich fudge brownies.' },
  ]},
  { title: 'From the Butcher Shop', items: [
    { name: 'Small Bacon-Wrapped Filet', price: '$6.75', description: 'Hand-cut filet wrapped in smokehouse bacon, seasoned and grill-ready.' },
    { name: 'Medium Bacon-Wrapped Filet', price: '$8.75', description: 'Hand-cut bacon-wrapped filet, grill-ready.' },
    { name: 'Large Bacon-Wrapped Filet', price: '$10.75', description: 'Large hand-cut bacon-wrapped filet, grill-ready.' },
    { name: "Robert's Famous Smoked Fish Dip", price: '$9.99', description: 'Smoked amberjack, cherry peppers, seasoning and mayonnaise; listed as a half-pint with crackers.' },
  ]},
];

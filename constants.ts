import { Review, Restaurant, Hours } from './types';

export const LODGE_INFO = {
  name: "Kenai Princess Wilderness Lodge",
  address: "17245 Frontier Cir, Cooper Landing, AK 99572",
  phone: "(907) 595-1425",
  description: "A subsidiary of Princess Cruises, the Kenai Princess Wilderness Lodge is nestled on a hill overlooking the turquoise waters of the Kenai river. Each of the bungalow-style rooms at Kenai Princess Wilderness Lodge has been designed for the utmost in comfort and relaxation. Vaulted ceilings made of naturally finished wood, cozy sitting areas with wood-burning stoves and private porches help make any occasion memorable.",
  tagline: "The perfect mix of tranquility and adventure!",
};

export const OPERATING_HOURS: Hours[] = [
  { day: "Monday", time: "9:00 am - 10:00 pm" },
  { day: "Tuesday", time: "9:00 am - 9:30 pm" },
  { day: "Wednesday - Sunday", time: "9:00 am - 10:00 pm" },
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    author: "Joe_King_traveler",
    location: "Miramar Beach, Florida",
    date: "10/29/2024",
    title: "A Truly Lovely Stay!",
    content: "We had a wonderful experience at the Kenai Princess Wilderness Lodge—it was the most pleasant of the four Alaska Princess lodges we stayed at. Unlike the larger, more crowded lodges, this hotel had a cozy, intimate feel, with cabins designed to blend seamlessly with the surrounding nature. We even saw the northern lights!",
    rating: 5,
    source: "TripAdvisor"
  },
  {
    id: '2',
    author: "Marshall B",
    location: "Knoxville",
    date: "11/07/2024",
    title: "Favorite of the Princess Lodges!",
    content: "My wife and my favorite of the Princess Resorts. The log cabins style rooms are awesome. Having a wood burning stove in the cabin was cool. Food was great and the staff were really helpful and friendly.",
    rating: 5,
    source: "TripAdvisor"
  },
  {
    id: '3',
    author: "Beth R",
    location: "USA",
    date: "06/11/2025",
    title: "Great stay at Kenai Wilderness Lodge.",
    content: "Our concerns were dashed once we arrived and were greeted by the staff. Room was spacious & spotless. During our stay we dined at the restaurant The Rod & Reel as well as Trappers Bar. The food was very good.",
    rating: 5,
    source: "TripAdvisor"
  },
  {
    id: '4',
    author: "CaliKatieP",
    location: "San Francisco, California",
    date: "07/29/2025",
    title: "Great wilderness lodge",
    content: "We enjoyed our stay for one night. My parents and I had rooms next to each other in the 1000 building and had a beautiful view of the mountain. The room was appropriately rustic lodge and comfortable.",
    rating: 4,
    source: "TripAdvisor"
  }
];

export const RESTAURANTS: Restaurant[] = [
  {
    name: "Eagle's Crest",
    description: "Experience fine dining with panoramic views of the Kenai River valley.",
    type: "Fine Dining",
    menu: [
      {
        id: 'ec-1',
        name: "Copper River King Salmon",
        description: "Pan-seared wild caught salmon with roasted asparagus and lemon dill beurre blanc.",
        price: "$42",
        category: "Main",
        image: "https://picsum.photos/seed/salmon/400/300"
      },
      {
        id: 'ec-2',
        name: "Bison Tenderloin",
        description: "Grilled Alaska bison, garlic mashed potatoes, and huckleberry reduction.",
        price: "$48",
        category: "Main",
        image: "https://picsum.photos/seed/steak/400/300"
      },
      {
        id: 'ec-3',
        name: "Alaskan King Crab Bisque",
        description: "Creamy bisque with sherry and fresh chives.",
        price: "$16",
        category: "Appetizer",
        image: "https://picsum.photos/seed/soup/400/300"
      }
    ]
  },
  {
    name: "Rafter's Lounge",
    description: "Relax with an ice-cold Alaskan Amber and casual pub fare.",
    type: "Bar",
    menu: [
      {
        id: 'rf-1',
        name: "Kenai Burger",
        description: "1/2 lb Angus beef, cheddar cheese, bacon, lettuce, tomato, onion on a brioche bun.",
        price: "$22",
        category: "Main",
        image: "https://picsum.photos/seed/burger/400/300"
      },
      {
        id: 'rf-2',
        name: "Fish & Chips",
        description: "Beer-battered Alaskan Halibut served with coleslaw and steak fries.",
        price: "$28",
        category: "Main",
        image: "https://picsum.photos/seed/fishnchips/400/300"
      },
      {
        id: 'rf-3',
        name: "Alaskan Amber Ale",
        description: "Local microbrew with rich malt flavors.",
        price: "$9",
        category: "Drink",
        image: "https://picsum.photos/seed/beer/400/300"
      }
    ]
  }
];
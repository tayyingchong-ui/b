import { DaySchedule, Restaurant, BudgetItem } from './types';

export const ITINERARY_DATA: DaySchedule[] = [
  {
    day: 1,
    date: "2027-02-06 (Lunar New Year Eve)",
    theme: "Ancient Rome & The Icons",
    items: [
      {
        time: "08:30",
        title: "Start at Colosseum",
        type: "visit",
        duration: "2.5 hrs",
        description: "Book tickets 1 month in advance. Explore the Amphitheater.",
        locationLink: "https://www.google.com/maps/search/?api=1&query=Colosseum+Rome",
        cost: "€18"
      },
      {
        time: "11:00",
        title: "Roman Forum & Palatine Hill",
        type: "visit",
        duration: "2 hrs",
        description: "Walk through the ruins of the ancient government center.",
        locationLink: "https://www.google.com/maps/search/?api=1&query=Roman+Forum",
        cost: "Included"
      },
      {
        time: "13:30",
        title: "Lunch: Monti District",
        type: "food",
        duration: "1 hr",
        description: "Walk to Monti for affordable pasta or panini.",
        locationLink: "https://www.google.com/maps/search/?api=1&query=Rione+Monti+Rome"
      },
      {
        time: "15:00",
        title: "Pantheon",
        type: "visit",
        duration: "1 hr",
        description: "Free entry (or small fee depending on 2027 rules). The great dome.",
        locationLink: "https://www.google.com/maps/search/?api=1&query=Pantheon+Rome"
      },
      {
        time: "16:30",
        title: "Trevi Fountain",
        type: "visit",
        duration: "45 mins",
        description: "Throw a coin! Extremely crowded, watch your pockets.",
        locationLink: "https://www.google.com/maps/search/?api=1&query=Trevi+Fountain"
      },
      {
        time: "18:00",
        title: "Dinner near Spanish Steps",
        type: "food",
        duration: "1.5 hrs",
        description: "Find a trattoria away from the main square to save money.",
        locationLink: "https://www.google.com/maps/search/?api=1&query=Spanish+Steps+Rome"
      }
    ]
  },
  {
    day: 2,
    date: "2027-02-07 (Lunar New Year)",
    theme: "The Vatican & Trastevere",
    items: [
      {
        time: "07:30",
        title: "Metro Line A to Ottaviano",
        type: "transport",
        duration: "30 mins",
        description: "Use BIT ticket (€1.50). Early start to beat queues.",
        locationLink: "https://www.google.com/maps/search/?api=1&query=Ottaviano+Metro+Rome",
        cost: "€1.50"
      },
      {
        time: "08:30",
        title: "Vatican Museums",
        type: "visit",
        duration: "3 hrs",
        description: "Must pre-book. Sistine Chapel is the highlight.",
        locationLink: "https://www.google.com/maps/search/?api=1&query=Vatican+Museums",
        cost: "€20"
      },
      {
        time: "12:00",
        title: "St. Peter's Basilica",
        type: "visit",
        duration: "1.5 hrs",
        description: "Free entry. Prepare for security check lines.",
        locationLink: "https://www.google.com/maps/search/?api=1&query=St+Peters+Basilica"
      },
      {
        time: "14:00",
        title: "Lunch: Pizza al Taglio",
        type: "food",
        description: "Grab a slice of pizza by weight (Bonci Pizzarium is nearby).",
        locationLink: "https://www.google.com/maps/search/?api=1&query=Bonci+Pizzarium"
      },
      {
        time: "15:30",
        title: "Walk along River Tiber to Trastevere",
        type: "transport",
        duration: "45 mins",
        description: "Scenic walk past Castel Sant'Angelo.",
        locationLink: "https://www.google.com/maps/search/?api=1&query=Castel+Sant+Angelo"
      },
      {
        time: "17:00",
        title: "Explore Trastevere",
        type: "visit",
        description: "Charming cobblestone streets and squares.",
        locationLink: "https://www.google.com/maps/search/?api=1&query=Trastevere"
      },
      {
        time: "19:00",
        title: "Dinner: Cacio e Pepe",
        type: "food",
        description: "Traditional Roman pasta in Trastevere.",
        cost: "€20"
      }
    ]
  },
  {
    day: 3,
    date: "2027-02-08",
    theme: "Art, Views & Departure",
    items: [
      {
        time: "09:00",
        title: "Piazza Navona",
        type: "visit",
        duration: "1 hr",
        description: "Baroque architecture and fountains.",
        locationLink: "https://www.google.com/maps/search/?api=1&query=Piazza+Navona"
      },
      {
        time: "10:30",
        title: "Campo de' Fiori Market",
        type: "visit",
        duration: "1 hr",
        description: "Morning market, great for souvenirs (pasta, oil).",
        locationLink: "https://www.google.com/maps/search/?api=1&query=Campo+de+Fiori"
      },
      {
        time: "12:00",
        title: "Last Gelato",
        type: "food",
        description: "Try Frigidarium or Giolitti.",
        cost: "€4"
      },
      {
        time: "13:30",
        title: "Shopping / Free Time",
        type: "visit",
        duration: "2 hrs",
        description: "Via del Corso for window shopping.",
        locationLink: "https://www.google.com/maps/search/?api=1&query=Via+del+Corso"
      },
      {
        time: "16:00",
        title: "Bus/Train to Airport",
        type: "transport",
        duration: "1 hr",
        description: "Leonardo Express from Termini (€14) or Shuttle Bus (€6).",
        cost: "€6-14"
      }
    ]
  }
];

export const RESTAURANTS: Restaurant[] = [
  {
    id: "1",
    name: "Da Enzo al 29",
    category: "Pasta/Pizza",
    priceRange: "€15-25",
    rating: 4.6,
    description: "Classic Roman dishes in Trastevere. Famous for Carbonara.",
    locationLink: "https://www.google.com/maps/search/?api=1&query=Da+Enzo+al+29",
    image: "https://picsum.photos/400/300?random=1"
  },
  {
    id: "2",
    name: "Bonci Pizzarium",
    category: "Street Food",
    priceRange: "€5-15",
    rating: 4.5,
    description: "Famous pizza by the slice near Vatican. Creative toppings.",
    locationLink: "https://www.google.com/maps/search/?api=1&query=Bonci+Pizzarium",
    image: "https://picsum.photos/400/300?random=2"
  },
  {
    id: "3",
    name: "Giolitti",
    category: "Dessert/Gelato",
    priceRange: "€3-6",
    rating: 4.7,
    description: "Historic gelateria near Pantheon. Try the rice flavor.",
    locationLink: "https://www.google.com/maps/search/?api=1&query=Giolitti+Rome",
    image: "https://picsum.photos/400/300?random=3"
  },
  {
    id: "4",
    name: "Sant'Eustachio Il Caffè",
    category: "Cafe/Breakfast",
    priceRange: "€2-5",
    rating: 4.4,
    description: "Famous for its secret blend espresso foam.",
    locationLink: "https://www.google.com/maps/search/?api=1&query=Sant+Eustachio+Il+Caffe",
    image: "https://picsum.photos/400/300?random=4"
  },
  {
    id: "5",
    name: "Pastificio Guerra",
    category: "Street Food",
    priceRange: "€4-5",
    rating: 4.6,
    description: "Cheap pasta to go near Spanish Steps. Only €4.50!",
    locationLink: "https://www.google.com/maps/search/?api=1&query=Pastificio+Guerra",
    image: "https://picsum.photos/400/300?random=5"
  },
  {
    id: "6",
    name: "Two Sizes",
    category: "Dessert/Gelato",
    priceRange: "€3-5",
    rating: 4.8,
    description: "Best Tiramisu in Rome. Various flavors available.",
    locationLink: "https://www.google.com/maps/search/?api=1&query=Two+Sizes+Rome",
    image: "https://picsum.photos/400/300?random=6"
  }
];

export const BUDGET_DATA: BudgetItem[] = [
  { name: 'Accommodation (Hostel)', value: 140, fill: '#8884d8' }, // 2 nights, €70 total shared
  { name: 'Food & Drink', value: 120, fill: '#82ca9d' }, // €40/day
  { name: 'Tickets/Activities', value: 50, fill: '#ffc658' }, // Colosseum, Vatican
  { name: 'Transport', value: 20, fill: '#ff8042' }, // Metro, Airport transfer
  { name: 'Misc/Souvenirs', value: 30, fill: '#0088FE' }
];

// ~360 Euro Total for 3 days = ~12,500 TWD Total.
// Per day = ~4,200 TWD. Meets the <5000 TWD requirement.
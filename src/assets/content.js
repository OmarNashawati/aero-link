export const content = {
  header: {
    logo: 'AEROLINK',
    navLinks: ['Deals', 'Offers', 'Book Trip', 'Flight Status'],
  },
  heroSection: {
    tagline: 'Find your next destination with ease',
    headline: 'Fly smarter with seamless comfort now',
    subline:
      'Find your dream flight with comfort and explore routes while enjoying seamless booking today ',
  },
  AboutSection: {
    title: 'Find your next destination with ease.',
    subtitle:
      'From ticket search to check-in, we\n simply take away the stress of travel. Enjoy smooth takes and seamless experiences.',
  },
  searchAndBooking: {
    title:
      'Find your dream flight with comfort and explore routes while enjoying seamless booking today',
  },
  featuredDestinations: [
    {
      city: 'Tokyo, Japan',
      price: '$1250',
      tags: ['culture', 'sightseeing'],
      departureAirport: 'New York City (JFK)', // Example departure
      arrivalAirport: 'Tokyo (HND)', // Matches City
      image: 'yamanashi-7713446_1920.jpg',
    },
    {
      city: 'London, Great Britain',
      price: '$900',
      tags: ['culture', 'sightseeing'],
      departureAirport: 'Dubai (DXB)', // Example departure
      arrivalAirport: 'London (LHR)', // Matches City
      image: 'clock-8095487_1920.jpg',
    },
    {
      city: 'Paris, France',
      price: '$850',
      tags: ['culture', 'sightseeing'],
      departureAirport: 'New York City (JFK)', // Example departure
      arrivalAirport: 'Paris (CDG)', // Matches City
      image: 'paris-3881047_1920.jpg',
    },
    {
      city: 'New York, USA',
      price: '$1020',
      tags: ['culture', 'sightseeing'],
      departureAirport: 'London (LHR)', // Example departure
      arrivalAirport: 'New York City (JFK)', // Matches City
      image: 'usa-1777986_1280.jpg',
    },
    {
      city: 'Rome, Italy',
      price: '$780',
      tags: ['culture', 'sightseeing'],
      departureAirport: 'Paris (CDG)', // Example departure
      arrivalAirport: 'Rome (FCO)', // Matches City
      image: 'damiano-baschiera-hFXZ5cNfkOk-unsplash.jpg',
    },
    {
      city: 'Dubai, UAE',
      price: '$690',
      tags: ['culture', 'sightseeing'],
      departureAirport: 'London (LHR)', // Example departure
      arrivalAirport: 'Dubai (DXB)', // Matches City
      image: 'christoph-schulz-7tb-b37yHx4-unsplash.jpg',
    },
  ],
  WhyUsSection: {
    title: 'Experience comfort and safety in every flight you take',
    features: [
      {
        title: 'Affordable flight booking offers',
        description:
          'Enjoy seamless ticket booking with exclusive flight discounts. Comfort and savings made for you. Travel with ease and trusted airline.',
      },
      {
        title: 'Worldwide routes you can explore',
        description:
          'Discover an extensive network of global destinations. From bustling metropolises to serene escapes, your next adventure awaits with our vast route options.',
      },
      {
        title: 'Comfortable seats and experience',
        description:
          'Experience ultimate relaxation with our ergonomically designed seating and premium in-flight services. Enjoy a journey where comfort is prioritized every mile of the way.',
      },
      {
        title: 'On-time departure guaranteed',
        description:
          'We value your time. Benefit from our commitment to punctuality with guaranteed on-time departures, ensuring your travel plans stay perfectly on schedule.',
      },
      {
        title: 'Flexible payment and refunds',
        description:
          'Book with confidence, knowing you have flexible payment options and a straightforward refund policy. Your peace of mind is our priority when plans change.',
      },
    ],
  },
  travelerStoriesSection: {
    title: 'Our travelers share their stories and seamless flight journeys',
    subtitle:
      'Hear from happy flyers who enjoy premium travel and some seamleass trips worldwide today',
    testimonial: [
      {
        name: 'John Doe',
        title: 'Marketing Expert',
        review:
          "Booking with AeroLink was smooth and easy from start to finish. The service was amazing, the crew was kind, and every detail felt premium. My trip from Jakarta to Tokyo went perfectly, seats were comfortable, and check-in was super fast. Truly a five-star flying experience that I'll always remember and recommend.",
      },
      {
        name: 'Sarah Chen',
        title: 'Software Engineer',
        review:
          'I had a complicated multi-city itinerary, but the booking process was surprisingly straightforward and the pricing was transparent. The flight from London to Frankfurt was short, but the service was impeccable. Their customer support was helpful when I needed to adjust my return date. Excellent experience overall!',
      },

      {
        name: 'Michael B.',
        title: 'Freelance Photographer',
        review:
          'The flexible payment option was a lifesaver. My flight to Rio de Janeiro was great—spacious legroom and fantastic meal choices. Landing was smooth and baggage claim was quick. For a long-haul flight, this was one of the most comfortable trips I’ve had. I’m already planning my next booking.',
      },
      {
        name: 'Olivia H.',
        title: 'Developer',
        review:
          "Booking with AEROLINK was an absolute breeze. The website was very easy to navigate and I found the best deals for my trip to Japan. I'm already planning my next holiday with AEROLINK. Thanks for making travel seamless and comfortable!",
      },
    ],
  },
  footer: {
    logo: 'AEROLINK',
    links: [
      {
        title: 'Navigation',
        links: ['Home', 'About', 'Safety & Trust', 'Help Center'],
      },
      {
        title: 'Social Media',
        links: ['Instagram', 'Facebook', 'TikTok', 'Youtybe'],
      },
      {
        title: 'Support',
        links: ['FAQs', 'Support Center', 'Contact Us'],
      },
      {
        title: 'Legal',
        links: ['Privacy Policy', 'Sitemap'],
      },
    ],
    copyright: '© 2023 AEROLINK. All rights reserved.',
  },
  airportList: [
    // North America
    {
      city: 'New York City, NY',
      airportName: 'John F. Kennedy International Airport',
      code: 'JFK',
    },
    {
      city: 'Los Angeles, CA',
      airportName: 'Los Angeles International Airport',
      code: 'LAX',
    },
    {
      city: 'Chicago, IL',
      airportName: "O'Hare International Airport",
      code: 'ORD',
    },
    {
      city: 'Toronto, ON',
      airportName: 'Toronto Pearson International Airport',
      code: 'YYZ',
    },
    {
      city: 'Mexico City',
      airportName: 'Mexico City International Airport',
      code: 'MEX',
    },

    // Europe
    {
      city: 'London',
      airportName: 'Heathrow Airport',
      code: 'LHR',
    },
    {
      city: 'Paris',
      airportName: 'Charles de Gaulle Airport',
      code: 'CDG',
    },
    {
      city: 'Frankfurt',
      airportName: 'Frankfurt Airport',
      code: 'FRA',
    },
    {
      city: 'Amsterdam',
      airportName: 'Amsterdam Airport Schiphol',
      code: 'AMS',
    },
    {
      city: 'Madrid',
      airportName: 'Adolfo Suárez Madrid–Barajas Airport',
      code: 'MAD',
    },

    // Asia & Middle East
    {
      city: 'Dubai',
      airportName: 'Dubai International Airport',
      code: 'DXB',
    },
    {
      city: 'Singapore',
      airportName: 'Singapore Changi Airport',
      code: 'SIN',
    },
    {
      city: 'Tokyo',
      airportName: 'Narita International Airport',
      code: 'NRT',
    },
    {
      city: 'Hong Kong',
      airportName: 'Hong Kong International Airport',
      code: 'HKG',
    },
    {
      city: 'Mumbai',
      airportName: "Chhatrapati Shivaji Maharaj Int'l Airport",
      code: 'BOM',
    },

    // Oceania & South America
    {
      city: 'Sydney',
      airportName: 'Sydney Airport',
      code: 'SYD',
    },
    {
      city: 'Auckland',
      airportName: 'Auckland Airport',
      code: 'AKL',
    },
    {
      city: 'São Paulo',
      airportName: 'São Paulo–Guarulhos International Airport',
      code: 'GRU',
    },
    {
      city: 'Buenos Aires',
      airportName: 'Ministro Pistarini International Airport',
      code: 'EZE',
    },
  ],
}

/**
 * Concept Properties: site data.
 *
 * MEDIA: every photo registered once by id. src = full WebP, thumb = 900px WebP for cards,
 * lqip = tiny blurred preview shown while it loads. Stock photos stand in for the listings'
 * own photos until the agency sends originals; "sfeyla-land" is their own photo.
 *
 * LISTINGS: order here = order on the site.
 *   deal: "sale" | "rent"   type: "Apartment" | "Villa" | "Land" | "Office" | "Duplex"
 *   price: number in USD (per month when deal is "rent")
 *   facility: the third cell of the red info bar, as on their Instagram posts
 *   sample: true marks demo listings that are not from their feed
 *   pin: approximate [lat, lon] for the map
 */
window.CP_MEDIA = {
  "hero-terrace": { src: "assets/media/hero-terrace.webp", thumb: "assets/media/hero-terrace-sm.webp", width: 2000, height: 1074, alt: "Covered terrace with lounge chairs at sunset over the sea", lqip: "data:image/webp;base64,UklGRqIAAABXRUJQVlA4IJYAAACwAwCdASoYAA0APu1iqU2ppaOiMAgBMB2JQBAAARUSqGsStZ7qQAD+lM++w8OfoVdpk40tUHCyUS4kPDW1uvhrVHyq7LKQSc+7MV3TaB1aNOjUaDvXnMkJVwF1D6h7imFq/mpSf/Z0nvnCv8++LcR2rBDMMT8aSGpmWZxpz2+KqZOAFr761V+MG5E9yYEdIJooyJYgAAA=" },
  "sea-living": { src: "assets/media/sea-living.webp", thumb: "assets/media/sea-living-sm.webp", width: 2000, height: 1074, alt: "Living room with arched windows opening onto a sea-view balcony", lqip: "data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAABwAwCdASoYAA0APu1iqk2ppaQiMAgBMB2JQBWABFfPRU93fWQA+3P+4NFfTP+lYwn6zZO1cCq9yrTtHv7trhivW1yD1eZLpZzHdibbnvafkP+NAUKx+hYSNmTjibOEZM53obtVmnK6Kc8Y0zJFGJK9ZvRoeUbDTMvd+vTYxyFdHPdGvzWpMoKAAAA=" },
  "bright-living": { src: "assets/media/bright-living.webp", thumb: "assets/media/bright-living-sm.webp", width: 2000, height: 1074, alt: "Bright living room with white sofas and floor-to-ceiling windows", lqip: "data:image/webp;base64,UklGRpAAAABXRUJQVlA4IIQAAAAQBACdASoYAA0APu1iqU2ppaOiMAgBMB2JQBadMYibr6Oz0xePw/v0gAD+7XtmEwuzS8uv9gkc5MgZQcqU0YXEcJ97UaE09rvAEUnmwfWBsFb7ZgvG/wb26zR+ZaIzunut2fxSDLkQixVxSfVNXn9THaU1C/GQxEC5Mrp5+dHEOxeBgAA=" },
  "glass-apartment": { src: "assets/media/glass-apartment.webp", thumb: "assets/media/glass-apartment-sm.webp", width: 1920, height: 1031, alt: "High-floor apartment with glass walls over the city", lqip: "data:image/webp;base64,UklGRpoAAABXRUJQVlA4II4AAAAQBACdASoYAA0APu1iqk2ppaQiMAgBMB2JYwCw7CIG2WkmgTKVcjImAAD+yMtFTP5J5XePYDRywhTOeVZV5f/LzWjUbvuVzvxiYjIOLc+IZutfgaJOLNufoTrabsG1Zxa16YC9cQxL2gGKjKxInCVbUvRnN72y0ErtWSp1HezIX1zvpSWoi7kA5WkfAAAA" },
  "pool-night": { src: "assets/media/pool-night.webp", thumb: "assets/media/pool-night-sm.webp", width: 1920, height: 1031, alt: "Pool lit at night in front of a residence", lqip: "data:image/webp;base64,UklGRrwAAABXRUJQVlA4ILAAAADwBACdASoYAA0APu1iqk2ppaQiMAgBMB2JbACdMoRwIsBxf9j/gUFu9ME+zhdtZaAA/rxpQo/O9ib14ShmG2RrdiwjGGI/BjwVrCvRlFO1yCObRNlr7qHMRxBdGHxu3ec5JNWlmLWK2DcKe156NqmvlWpZeMtmI5O1XjI4zssRLl380CGlEZn2OWAsf9rXCvIi4AuCBw8HvO4HJGgxFC37GeDcXOIqHsSSdYqQB/AAAA==" },
  "flower-terrace": { src: "assets/media/flower-terrace.webp", thumb: "assets/media/flower-terrace-sm.webp", width: 1920, height: 1031, alt: "Terrace with bougainvillea, lanterns and outdoor seating", lqip: "data:image/webp;base64,UklGRsAAAABXRUJQVlA4ILQAAACQBACdASoYAA0APu1iqU2ppaQiMAgBMB2JbACdMoR3ACPdmeF30aJGpkQ/W4AA/kRExapUjrGKp4qBP86K0lSAjgY4uN+CghoRQTFMXSQtL9grmUGNsuRb4RVAOb4AT1ozGzmrXR0ZT5+/3IWISUw9tAZHb9vmGvcT83I9u4I3sFbM2McHe4804aAXrLlZ+0NlS84tjn/cYbXp0w5pixv643+D/gV66vtTpVuBIlQVknFzAAA=" },
  "modern-villa": { src: "assets/media/modern-villa.webp", thumb: "assets/media/modern-villa-sm.webp", width: 1680, height: 847, alt: "Modern villa with timber slats and a pool among palms", lqip: "data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAADwAwCdASoYAAwAPu1iqk2ppaQiMAgBMB2JQBOgBDtNookoletUSbaQAP7ecSOv8Nqp/bs1+AFIquFK6dQS9Sl9pj3rYxP7sD3kYVZwt/WhDCKZvkMBDYF0LG8y4Yt0NXDPq4eHQW0rVXYRl1A/aatcWJFpNFk5krYAAA==" },
  "glass-tower": { src: "assets/media/glass-tower.webp", thumb: "assets/media/glass-tower-sm.webp", width: 1920, height: 1440, alt: "Glass office tower seen from below", lqip: "data:image/webp;base64,UklGRtYAAABXRUJQVlA4IMoAAAAQBQCdASoYABIAPu1qrFEppaQiqAqpMB2JZAC7MxgBuGyU51ZBrSG+pxKRV0cXsaZwAP7l9NPaYHTHDcf8FpcWrORNnJBhir15DLybZrhj9zFU3Z4y4YdG9U49a7WAYP97MJlnouJFzO+pLLBA78DpJ4iVic/TbhUSvS/GI/+smC7+otyA/P9KyI3AeErmIETVZvsBaduBjLZrM6ReO0Fob+gYcyBNFqjbf6aC+f7rh3oTlpcLPqbi9onK581GA0B2uaypgDaAAAAA" },
  "brick-duplex": { src: "assets/media/brick-duplex.webp", thumb: "assets/media/brick-duplex-sm.webp", width: 1920, height: 1152, alt: "Modern brick and black-clad residential building", lqip: "data:image/webp;base64,UklGRqYAAABXRUJQVlA4IJoAAACQBACdASoYAA4APu1iqU2ppaOiMAgBMB2JagCdMoAlphOcrTufTzxgEaTX7wAA/ucj7P9PFQyVqgben8adnFQhodWxoRqEgKJLqAS+7s4KmJP//beF7/9lqaDGwVQpPGH6X6rJuBsFO5OSkfQE8XOPu6sNA6qPcgLFjY+CvQ/UUrFP/p5p0T2lIgn8tWkwhoR5YJLIjmk4AAAA" },
  "grey-lounge": { src: "assets/media/grey-lounge.webp", thumb: "assets/media/grey-lounge-sm.webp", width: 1435, height: 745, alt: "Open lounge with a grey sectional and garden doors", lqip: "data:image/webp;base64,UklGRp4AAABXRUJQVlA4IJIAAADwAwCdASoYAAwAPu1iqU2ppaQiMAgBMB2JZQDCgBZ2XMKvbbyAn2UAAP7QX0SDj7qhhJpfvhYyOPtvNhWPriMoXl9gFAHK41COtXTCyO+zgmIyDrmhcJ09w7pVNd/m3C19tBKbxpvjMQrindMd/vzor8hC5me0V4x4qGhngt7ek1Pg4WTRcik+5uhk2dW7AAAAAA==" },
  "velvet-living": { src: "assets/media/velvet-living.webp", thumb: "assets/media/velvet-living-sm.webp", width: 1420, height: 730, alt: "Living room with a green velvet sofa and wall panelling", lqip: "data:image/webp;base64,UklGRpQAAABXRUJQVlA4IIgAAAAQBACdASoYAAwAPu1iqk2ppaQiMAgBMB2JZwDA3CK5lvG3JzLtkX2AAAD+yLuoJscoV7R88tv/azB92lhwlq8nZeVZr1m4Y9TY2BNlJmjZJUHPoEJtu//XlJhW/eJpScDkbML30pYqwUWNc5JuaSLKEZxEl0fHLyVSOxQMVJZTDyDnUt1wQAAA" },
  "art-living": { src: "assets/media/art-living.webp", thumb: "assets/media/art-living-sm.webp", width: 1420, height: 730, alt: "Living room with framed art, plants and a grey sofa", lqip: "data:image/webp;base64,UklGRqAAAABXRUJQVlA4IJQAAAAQBACdASoYAAwAPu1iqU2ppaOiMAgBMB2JYgCdMoACD08fKtInrT6kAADNxCicJrMvI+YeS0BtKSt20eOwfZVnT8zKYEJw6oomzfLLO2rjv/N82dzHRt/z0bXyE5M9tO0KO0VCcnW+5+dIHOaWTwjjrSEfpw7mqW0g+UJs/0iUNzB4Xa8eMGVYQQXN/FgqKBowAAAA" },
  "glass-bedroom": { src: "assets/media/glass-bedroom.webp", thumb: "assets/media/glass-bedroom-sm.webp", width: 1420, height: 730, alt: "Bedroom with a timber bed frame and a glass partition", lqip: "data:image/webp;base64,UklGRowAAABXRUJQVlA4IIAAAAAwBACdASoYAAwAPu1iqU2ppaOiMAgBMB2JYwAAYZyBh+ShBKT8qA5JewAA9r2L/dg4i6Xb7aIJJRG9AfvELf2js+jqho/F5KTPKQdyoCaXp/4zG6/DxO/h116Uft5JX1kgDDmvtahAUPkJivogWb69NSd4CPMNgnteNbZczAQAAA==" },
  "white-kitchen": { src: "assets/media/white-kitchen.webp", thumb: "assets/media/white-kitchen-sm.webp", width: 1420, height: 730, alt: "White kitchen with an island and timber stools", lqip: "data:image/webp;base64,UklGRpoAAABXRUJQVlA4II4AAADwAwCdASoYAAwAPu1iqU2ppaOiMAgBMB2JYgCdAB6wMTbiJBk/s4AAAP5YHka5YFJ+E6atvH9k5AOkRduZQCj9YdLEVrsxFyemKhYgSGhVhJHAx1Ccl6f96ZvXI+Qkja8msAy9JQKCN75/ctWFdkdzxrVUtxN+SncIK/wVzWN4PblCvJksrnLdcI0TZkAA" },
  "dining": { src: "assets/media/dining.webp", thumb: "assets/media/dining-sm.webp", width: 1340, height: 740, alt: "Dining table with grey chairs beside tall windows", lqip: "data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAADwAwCdASoYAA0APu1iqU2ppaOiMAgBMB2JYwAAPBqvsyFYNKXUGV1EAP7q5WHRIx2xGWyib0vqQfPj+AXiMv32lueJW0b/dEUKA3X4g0Wpr0SyxOtULMNVF+FKu7q0nc3xLHgCakbrRafAbnvDX9QrlWjm9NmV2hW/iZD/tlTUmB38r7afxRAAAAA=" },
  "soft-bedroom": { src: "assets/media/soft-bedroom.webp", thumb: "assets/media/soft-bedroom-sm.webp", width: 1340, height: 740, alt: "Bedroom with layered bedding and a reading corner", lqip: "data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAADwAwCdASoYAA0APu1iqU2ppaQiMAgBMB2JQBYdhHuEfN9Gjk1ZzASgAM49dOs7qAGLdqvNwd6UZx9RPmw1pKm/qIfnNvqBSKQgWLXG8HsjhAts2xU0R8s28KlEsCcK7JUI5VSad1XTLh/qISv2bZh6vb//HwXJnI5lX9f4+E9Fs5nsnhCfgHRAAAA=" },
  "orange-lounge": { src: "assets/media/orange-lounge.webp", thumb: "assets/media/orange-lounge-sm.webp", width: 1340, height: 740, alt: "Living room with an orange sectional and arched mirror", lqip: "data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAADQAwCdASoYAA0APu1iqU2ppaQiMAgBMB2JZACw7B92MgeYdspd9wgA+xmEgrIfN47hyIYmUVracOIKzWh+mo9ffZy9Q2ZbvI1vBhkX7hybzWWj/Ov8PMeT4bz18cSk3WdyFUSoaaIQYes5dSfvCJXpsr+xrpJywej+1wEOPLDVt4G3w2K4AA==" },
  "leather-corner": { src: "assets/media/leather-corner.webp", thumb: "assets/media/leather-corner-sm.webp", width: 2000, height: 939, alt: "Leather armchair and plants in a bright corner", lqip: "data:image/webp;base64,UklGRpwAAABXRUJQVlA4IJAAAACwBACdASoYAAsAPu1kqU2ppaQiMAgBMB2JYgCxDCd0AdP+A8TOoxDAH4OhQHv4AP7tSBpHJGOJIbokua1YVszRcssh1bBofqDMlMKrOXutJoUBJkcLy7wOORi9L+rXsiLpXnTYXYL4AlzmB7fwpahT0vBbUW29xbIhj488ZwOkRC4XiaV07Xw/rCJiCx9jrAA=" },
  "sfeyla-land": { src: "assets/media/sfeyla-land.webp", thumb: "assets/media/sfeyla-land-sm.webp", width: 1284, height: 642, alt: "Pine trees and green hills over the Sfeyla land plot", lqip: "data:image/webp;base64,UklGRoIAAABXRUJQVlA4IHYAAADQAwCdASoYAAwAPu1iqU2ppaOiMAgBMB2JZAC06CKBm911MrtFqcAA/tEuIrItq0IBuO2k2PI1pH7fwRfaCRhRIVURzgxHGIOXtoT3ENhRrfo3HOkdbojfAe5QVcnsiNrhjfEHAZqWApkMe4Kjgs1/J8+4AAAA" }
};

window.CP_LISTINGS = [
  {
    slug: "achrafieh-furnished-apartment",
    title: "Furnished apartment in Achrafieh",
    deal: "rent", type: "Apartment",
    price: 800, area: 120, beds: 2,
    location: "Achrafieh", region: "Beirut",
    facility: "Furnished, 2 master beds",
    summary: "A furnished 120 m² apartment with two master bedrooms in the heart of Achrafieh.",
    description: "A fully furnished apartment in Achrafieh with two master bedrooms, an open living room with a bar counter, warm wood floors and a fitted kitchen. Move in with your suitcase.",
    features: ["Fully furnished", "2 master bedrooms", "Open living room with bar counter", "Fitted kitchen", "Wood floors"],
    coverId: "velvet-living", galleryIds: ["velvet-living", "white-kitchen", "soft-bedroom", "dining"],
    pin: [33.887, 35.522]
  },
  {
    slug: "beit-mery-compound-apartment",
    title: "Apartment in a Beit Mery compound",
    deal: "rent", type: "Apartment",
    price: 1050, area: 150, beds: 3,
    location: "Beit Mery", region: "Metn",
    facility: "Compound, pool, gym",
    summary: "150 m² in a gated compound with a pool, a gym, 24/7 security and electricity.",
    description: "A three-bedroom apartment in a green compound in Beit Mery, with a pool and gym for residents. Security and electricity run around the clock, and two underground parking spots come with it.",
    features: ["3 bedrooms (1 master)", "4 bathrooms", "Maid's room", "Balcony", "Security 24/7", "Electricity 24/7", "Pool", "Gym", "Greenery", "2 underground parking spots", "Storage room"],
    coverId: "glass-apartment", galleryIds: ["glass-apartment", "pool-night", "art-living", "glass-bedroom"],
    pin: [33.857, 35.597]
  },
  {
    slug: "sfeyla-land",
    title: "Land in Sfeyla, near Baabdat",
    deal: "sale", type: "Land",
    price: 450000, area: 1690, beds: 0,
    location: "Sfeyla, Baabdat", region: "Metn",
    facility: "Mountain view",
    summary: "1,690 m² with mountain views, seven minutes from Baabdat. Price negotiable.",
    description: "A 1,690 m² plot in Sfeyla, seven minutes from Baabdat, surrounded by pine trees with an open view over the mountains. Zoning 20/40. The price is negotiable.",
    features: ["1,690 m² plot", "Zoning 20/40", "Mountain view", "7 minutes from Baabdat", "Price negotiable"],
    zoning: [20, 40], negotiable: true,
    coverId: "sfeyla-land", galleryIds: ["sfeyla-land"],
    pin: [33.902, 35.668]
  },
  {
    slug: "jounieh-sea-view-apartment",
    title: "Sea-view apartment in Jounieh",
    deal: "sale", type: "Apartment",
    price: 420000, area: 180, beds: 3,
    location: "Jounieh", region: "Keserwan",
    facility: "Sea view, terrace",
    summary: "180 m² with a terrace over the bay of Jounieh.",
    description: "A bright three-bedroom apartment with arched windows and a terrace looking over the bay.",
    features: ["3 bedrooms", "Sea-view terrace", "Open living and dining", "Parking"],
    coverId: "sea-living", galleryIds: ["sea-living", "hero-terrace", "bright-living"],
    sample: true, pin: [33.975, 35.617]
  },
  {
    slug: "rabieh-modern-villa",
    title: "Modern villa in Rabieh",
    deal: "sale", type: "Villa",
    price: 1350000, area: 450, beds: 5,
    location: "Rabieh", region: "Metn",
    facility: "Private pool, garden",
    summary: "A 450 m² villa with a private pool and garden.",
    description: "A contemporary villa with timber screens, a private pool and a landscaped garden.",
    features: ["5 bedrooms", "Private pool", "Garden", "Open-plan kitchen"],
    coverId: "modern-villa", galleryIds: ["modern-villa", "grey-lounge", "white-kitchen"],
    sample: true, pin: [33.928, 35.605]
  },
  {
    slug: "badaro-duplex",
    title: "Duplex in Badaro",
    deal: "sale", type: "Duplex",
    price: 395000, area: 210, beds: 3,
    location: "Badaro", region: "Beirut",
    facility: "Duplex, 2 parking",
    summary: "A 210 m² duplex in a new building in Badaro.",
    description: "A two-level apartment in a new building, with a double-height living room.",
    features: ["3 bedrooms", "Double-height living room", "2 parking spots"],
    coverId: "brick-duplex", galleryIds: ["brick-duplex", "orange-lounge", "leather-corner"],
    sample: true, pin: [33.874, 35.512]
  },
  {
    slug: "downtown-office",
    title: "Office floor in Downtown Beirut",
    deal: "rent", type: "Office",
    price: 2500, area: 220, beds: 0,
    location: "Downtown Beirut", region: "Beirut",
    facility: "Open plan, city view",
    summary: "220 m² of open-plan office space with city views.",
    description: "An open-plan office floor in a glass tower, ready to fit out.",
    features: ["Open plan", "City view", "Reception area", "Parking"],
    coverId: "glass-tower", galleryIds: ["glass-tower", "dining"],
    sample: true, pin: [33.896, 35.506]
  }
];

window.CP_CONTACT = {
  phone: { display: "+961 3 276 426", wa: "9613276426" },
  instagram: [
    { handle: "najimounayer_conceptproperties", url: "https://instagram.com/najimounayer_conceptproperties" },
    { handle: "concept_properties", url: "https://instagram.com/concept_properties" }
  ],
  facebook: "https://www.facebook.com/search/top?q=Concept%20Properties%20Lebanon"
};

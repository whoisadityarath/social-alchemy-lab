/* ==========================================================================
   SITE CONFIG - edit this file to change contact details and videos.
   Drop your video files into the /videos folder and point the slots below
   at them. Any slot whose file is missing shows an animated placeholder.
   ========================================================================== */
window.SITE = {
  brand: "Social Alchemy Lab",
  phone: "7847876760",
  email: "socialalchemylabs@gmail.com",
  email2: "aditya@socialalchemylab.si",   // second email shown on the Book a call page

  // Where "Send message" on the Book a call page delivers enquiries.
  // Format: "https://formsubmit.co/ajax/<your inbox email>". The first message
  // sends a one-time confirmation email to that inbox; click it and every
  // enquiry arrives there after that. Leave empty and the form opens the
  // visitor's email app instead.
  formEndpoint: "https://formsubmit.co/ajax/socialalchemylabs@gmail.com",

  // Optional: a booking link (Calendly, Cal.com...). Empty = scroll to contact.
  bookingUrl: "",

  socials: {
    x: "https://twitter.com",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com"
  },

  /* ---------- Video slots on the home page ----------
     Every element with data-slot="name" in index.html plays media[name].
     Use .mp4 (H.264). Vertical 9:16 works best for the cards.             */
  media: {
    // Showreel wheel (the rotating fan of cards) - 12 cards
    wheel1:  "videos/bellavita/01.mp4",         wheel2:  "videos/giva/01.mp4",       wheel3:  "videos/goat-life/01.mp4",
    wheel4:  "videos/gully-labs/01.mp4",        wheel5:  "videos/master-engine-oil/01.mp4", wheel6: "videos/durga-puja/01.mp4",
    wheel7:  "videos/urban-wear/01.mp4",        wheel8:  "videos/itc/01.mp4",        wheel9:  "videos/ringus-ai/01.mp4",
    wheel10: "videos/urban-wear/02.mp4",        wheel11: "videos/ringus-ai/05.mp4",  wheel12: "videos/giva/02.mp4"
  },

  // Name shown under each wheel card when it's opened in the pop-up (same order as wheel1 … wheel12)
  wheelTitles: [
    "Bellavita", "GIVA", "GOAT Life", "Gully Labs", "Mustard Engine Oil", "Durga Puja",
    "Urban Wear", "ITC", "Ringus.ai", "Urban Wear", "Ringus.ai", "GIVA"
  ],

  /* ---------- Work page: one folder per brand ----------
     Each brand opens to show its own videos. Put that brand's files in
     videos/<slug>/ (e.g. videos/bellavita/01.mp4) and list them below.       */
  brands: [
    { name: "Bellavita",       slug: "bellavita",       category: "Beauty & Fragrance", logo: "images/logos/bellavita.png", tags: "perfume fragrance luxury beauty",
      about: "Luxury perfume launch ads built for Reels and Shorts.",
      videos: [ { title: "CEO Man launch ad", file: "videos/bellavita/01.mp4" } ] },
    { name: "GIVA",            slug: "giva",            category: "Jewellery",          logo: "images/logos/giva.png", tags: "jewellery jewelry silver luxury",
      about: "Fine jewellery performance creatives.",
      videos: [ { title: "More than Jewelry, It's a Story", file: "videos/giva/01.mp4" }, { title: "GIVA product ad", file: "videos/giva/02.mp4" } ] },
    { name: "GOAT Life",       slug: "goat-life",       category: "Lifestyle",          logo: "images/logos/goat-life.png", logoBg: "#252724", tags: "lifestyle brand film",
      about: "Lifestyle brand film and cut-downs.",
      videos: [ { title: "Not an ad: brand film", file: "videos/goat-life/01.mp4" } ] },
    { name: "Gully Labs",      slug: "gully-labs",      category: "Fashion",            logo: "images/logos/gully-labs.png", tags: "streetwear fashion apparel ugc sneakers",
      about: "Streetwear drops and lookbook videos.",
      videos: [ { title: "Streetwear ad", file: "videos/gully-labs/01.mp4" } ] },
    { name: "Urban Wear",      slug: "urban-wear",      category: "Fashion",            logo: "images/logos/urban-wear.png", logoBg: "#262022", tags: "urban clothing fashion apparel",
      about: "Urban clothing ads and UGC.",
      videos: [ { title: "Clothing collection ad", file: "videos/urban-wear/01.mp4" }, { title: "Dress ad", file: "videos/urban-wear/02.mp4" } ] },
    { name: "ITC",             slug: "itc",             category: "FMCG",               logo: "images/logos/itc.png", tags: "itc fmcg food consumer brand",
      about: "AI video ads for ITC.",
      videos: [ { title: "ITC ad 01", file: "videos/itc/01.mp4" }, { title: "ITC ad 02", file: "videos/itc/02.mp4" } ] },
    { name: "Mustard Engine Oil", slug: "mustard-engine-oil", category: "Automotive",      logo: "images/logos/master-engine-oil.png", tags: "mustard engine oil",
      about: "AI video ad for Mustard Engine Oil.",
      videos: [ { title: "Mustard Engine Oil ad", file: "videos/master-engine-oil/01.mp4" } ] },
    { name: "Ringus.ai",       slug: "ringus-ai",       category: "Tech & AI",          logo: "images/logos/ringus-ai.png", tags: "ringus ai tech saas voice agent clinic healthcare tamil",
      about: "AI video ads and logo animation for Ringus.ai.",
      videos: [ { title: "Tamil ad", file: "videos/ringus-ai/01.mp4" }, { title: "Clinic ad", file: "videos/ringus-ai/02.mp4", thumb: 7 },
                { title: "Restaurant ad", file: "videos/ringus-ai/04.mp4", thumb: 10 }, { title: "E-commerce ad", file: "videos/ringus-ai/05.mp4" },
                { title: "Real estate ad", file: "videos/ringus-ai/06.mp4" }, { title: "Logo animation", file: "videos/ringus-ai/logo-animation.mp4" } ] },
    { name: "Durga Puja",      slug: "durga-puja",      category: "Festive",            logo: "images/logos/durga-puja.png", tags: "durga puja festival festive pujo navratri shashthi saptami ashtami navami bengal",
      about: "A four-part festive film series for Durga Puja.",
      videos: [ { title: "Shashthi", file: "videos/durga-puja/01.mp4" }, { title: "Saptami", file: "videos/durga-puja/02.mp4" },
                { title: "Ashtami", file: "videos/durga-puja/03.mp4" }, { title: "Navami", file: "videos/durga-puja/04.mp4" } ] }
  ]
};

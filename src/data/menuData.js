export const MENU_CATEGORIES = [
  { id: "all", name: "All Specials", icon: "✨" },
  { id: "beer", name: "Chilled Beers", icon: "🍺" },
  { id: "spirits", name: "Whiskey & Spirits", icon: "🥃" },
  { id: "chakhna", name: "Bar Starters & Chakhna", icon: "🥜" },
  { id: "nonveg_starters", name: "Non-Veg Starters", icon: "🍗" },
  { id: "veg_starters", name: "Veg Starters", icon: "🧀" },
  { id: "handi_special", name: "Jaydeep Special Handi", icon: "🍲" },
  { id: "main_course", name: "Main Course & Curry", icon: "🍛" },
  { id: "roti_rice", name: "Bhakri, Roti & Biryani", icon: "🍚" },
  { id: "family_dessert", name: "Family Cold & Desserts", icon: "🍨" }
];

export const MENU_ITEMS = [
  // BEERS
  {
    id: "beer-1",
    name: "Kingfisher Premium Lager (650ml)",
    category: "beer",
    price: 240,
    description: "The King of Good Times. Ultra chilled, crisp, balanced bitterness with malt aroma.",
    volume: "650 ml (Large Bottle)",
    alcohol: "4.8% ABV",
    isVeg: true,
    isBestSeller: true,
    tag: "Chilled 4°C"
  },
  {
    id: "beer-2",
    name: "Tuborg Green Chilled (650ml)",
    category: "beer",
    price: 230,
    description: "Smooth, mild, highly refreshing Danish beer with easy pull ring cap.",
    volume: "650 ml (Large Bottle)",
    alcohol: "4.8% ABV",
    isVeg: true,
    isBestSeller: true,
    tag: "Customer Favorite"
  },
  {
    id: "beer-3",
    name: "Budweiser Magnum Strong (650ml)",
    category: "beer",
    price: 290,
    description: "Rich, bold full-bodied strong beer with roasted malt finish.",
    volume: "650 ml",
    alcohol: "6.5% ABV",
    isVeg: true,
    isBestSeller: true,
    tag: "Strong"
  },
  {
    id: "beer-4",
    name: "Kingfisher Ultra Max (650ml)",
    category: "beer",
    price: 310,
    description: "Crafted from fine imported malts. Distinctive smooth premium taste.",
    volume: "650 ml",
    alcohol: "5.0% ABV",
    isVeg: true,
    tag: "Super Premium"
  },
  {
    id: "beer-5",
    name: "Carlsberg Elephant Strong (650ml)",
    category: "beer",
    price: 290,
    description: "Extra strong, authentic European pilsner malt character.",
    volume: "650 ml",
    alcohol: "7.2% ABV",
    isVeg: true,
    tag: "Extra Strong"
  },
  {
    id: "beer-6",
    name: "Bira 91 White Draft Pint (330ml)",
    category: "beer",
    price: 220,
    description: "Wheat beer with hints of coriander and orange peel. Very refreshing.",
    volume: "330 ml (Pint)",
    alcohol: "4.7% ABV",
    isVeg: true,
    tag: "Wheat Beer"
  },

  // WHISKEY & SPIRITS
  {
    id: "spirit-1",
    name: "Blenders Pride Rare Premium (180ml Quarter)",
    category: "spirits",
    price: 490,
    description: "Blend of imported Scotch malts and select Indian grain spirits.",
    volume: "180 ml (Quarter)",
    isVeg: true,
    isBestSeller: true,
    tag: "Smooth Blend"
  },
  {
    id: "spirit-2",
    name: "Royal Challenge Gold (180ml Quarter)",
    category: "spirits",
    price: 390,
    description: "Rich, rounded Scotch grain character with honey undertones.",
    volume: "180 ml",
    isVeg: true,
    tag: "Popular"
  },
  {
    id: "spirit-3",
    name: "Antiquity Blue Ultra Premium (180ml)",
    category: "spirits",
    price: 560,
    description: "Finest blend with smoky peat notes and oakwood finish.",
    volume: "180 ml",
    isVeg: true,
    tag: "Ultra Smooth"
  },
  {
    id: "spirit-4",
    name: "Old Monk Original XXX Dark Rum (180ml)",
    category: "spirits",
    price: 270,
    description: "Iconic legend with vanilla and caramel oak notes. Best with chilled Thums Up.",
    volume: "180 ml",
    isVeg: true,
    isBestSeller: true,
    tag: "Timeless Classic"
  },

  // CHAKHNA & BAR STARTERS
  {
    id: "chk-1",
    name: "Hotel Jaydeep Peanut Masala",
    category: "chakhna",
    price: 90,
    description: "Crispy roasted peanuts tossed with fresh onions, green chillies, lemon & chaat masala.",
    isVeg: true,
    isBestSeller: true,
    tag: "Bar Must-Have"
  },
  {
    id: "chk-2",
    name: "Masala Roasted Papad (2 Pcs)",
    category: "chakhna",
    price: 70,
    description: "Crunchy urad dal papad topped with spicy diced tomatoes, onions, coriander & sev.",
    isVeg: true,
    tag: "Crispy"
  },
  {
    id: "chk-3",
    name: "Boiled Chana Garlic Chaat",
    category: "chakhna",
    price: 110,
    description: "Warm desi chana tempered with roasted crushed garlic, jeera and red chilli flakes.",
    isVeg: true,
    tag: "Healthy & Tasty"
  },
  {
    id: "chk-4",
    name: "Crispy Golden Corn Salt & Pepper",
    category: "chakhna",
    price: 160,
    description: "Sweet corn fried golden crisp with cracked black pepper, bell peppers and spring onion.",
    isVeg: true,
    isBestSeller: true,
    tag: "Crunchy"
  },
  {
    id: "chk-5",
    name: "Kaju Fry Masala (Cashew Fry)",
    category: "chakhna",
    price: 220,
    description: "Whole jumbo cashews shallow fried in pure desi ghee with spicy masala rub.",
    isVeg: true,
    tag: "Royal Chakhna"
  },

  // NON-VEG STARTERS
  {
    id: "nv-1",
    name: "Jaydeep Special Chicken Sukka (Desi Style)",
    category: "nonveg_starters",
    price: 260,
    description: "Chef's signature tender chicken roasted in fresh roasted coconut, black masala and crushed garlic.",
    isVeg: false,
    isBestSeller: true,
    tag: "Chef Special 🔥"
  },
  {
    id: "nv-2",
    name: "Chicken Angara Tandoori Tikka (8 Pcs)",
    category: "nonveg_starters",
    price: 280,
    description: "Boneless chicken marinated in spiced yogurt and Kashmiri chilli, smoked in charcoal clay tandoor.",
    isVeg: false,
    tag: "Smoky Charcoal"
  },
  {
    id: "nv-3",
    name: "Tandoori Chicken (Half / Full)",
    category: "nonveg_starters",
    price: 270,
    description: "Authentic whole leg & breast cuts rubbed in Punjabi tandoori spices, char-grilled tender.",
    isVeg: false,
    isBestSeller: true,
    tag: "Signature"
  },
  {
    id: "nv-4",
    name: "Mutton Sukka (Gavran Style)",
    category: "nonveg_starters",
    price: 360,
    description: "Fresh country mutton braised slow with freshly ground Rahata red chillies and onion relish.",
    isVeg: false,
    tag: "Spicy & Rich"
  },
  {
    id: "nv-5",
    name: "Surmai Fish Tawa Fry",
    category: "nonveg_starters",
    price: 380,
    description: "Fresh Surmai steak coated in spiced semolina (rawa) and tawa roasted till crisp.",
    isVeg: false,
    tag: "Fresh Catch"
  },
  {
    id: "nv-6",
    name: "Chicken Crispy Bar Special",
    category: "nonveg_starters",
    price: 260,
    description: "Thin chicken strips wok-tossed with spicy sweet schezwan glaze, garlic and spring onions.",
    isVeg: false,
    isBestSeller: true,
    tag: "Top Rated"
  },

  // VEG STARTERS
  {
    id: "vg-1",
    name: "Paneer Crispy Delight",
    category: "veg_starters",
    price: 220,
    description: "Golden crispy cottage cheese cubes wok tossed with capsicum, garlic, and special red glaze.",
    isVeg: true,
    isBestSeller: true,
    tag: "Best Seller"
  },
  {
    id: "vg-2",
    name: "Paneer Malai Tikka (6 Pcs)",
    category: "veg_starters",
    price: 240,
    description: "Fresh malai paneer soaked in cream, cheese and mild fragrant herbs, chargrilled.",
    isVeg: true,
    tag: "Mild & Creamy"
  },
  {
    id: "vg-3",
    name: "Veg Manchurian Dry (Bar Style)",
    category: "veg_starters",
    price: 180,
    description: "Crisp minced vegetable dumplings tossed with ginger, green chilli, soya and spring onion.",
    isVeg: true,
    tag: "Crispy"
  },
  {
    id: "vg-4",
    name: "Hara Bhara Kabab (6 Pcs)",
    category: "veg_starters",
    price: 190,
    description: "Spinach, green peas, potatoes and aromatic spices fried to golden perfection with mint chutney.",
    isVeg: true,
    tag: "Fresh Greens"
  },

  // JAYDEEP SPECIAL HANDI (MAIN)
  {
    id: "handi-1",
    name: "Special Gavran Chicken Handi (Half / Full)",
    category: "handi_special",
    price: 480,
    description: "Traditional village-style rich black rassa (kala masala) cooked in earthen handi. Rich, spicy and deeply authentic.",
    isVeg: false,
    isBestSeller: true,
    tag: "Ahmednagar Famous ⭐"
  },
  {
    id: "handi-2",
    name: "Special Mutton Handi (Half / Full)",
    category: "handi_special",
    price: 640,
    description: "Tender goat meat slow cooked with stone-ground spices, bone marrow gravy and aromatic tadka.",
    isVeg: false,
    isBestSeller: true,
    tag: "House Special"
  },
  {
    id: "handi-3",
    name: "Butter Chicken Handi (Family Special)",
    category: "handi_special",
    price: 440,
    description: "Smoked tandoori chicken cooked in rich velvety makhani gravy with butter, cream and kasuri methi.",
    isVeg: false,
    tag: "Family Favorite"
  },

  // MAIN COURSE
  {
    id: "mc-1",
    name: "Khandeshi Shev Bhaji (Tikhat Rassa)",
    category: "main_course",
    price: 190,
    description: "Crispy Gathiya shev served with fiery red-hot Maharashtrian curry. Rahata & Sangamner specialty.",
    isVeg: true,
    isBestSeller: true,
    tag: "Super Spicy 🌶️🌶️"
  },
  {
    id: "mc-2",
    name: "Paneer Butter Masala",
    category: "main_course",
    price: 240,
    description: "Fresh soft paneer in rich creamy tomato and cashew nut gravy with aromatic spices.",
    isVeg: true,
    tag: "Classic"
  },
  {
    id: "mc-3",
    name: "Kaju Kari (Cashew Curry)",
    category: "main_course",
    price: 280,
    description: "Roasted crunchy cashews simmered in royal spicy onion-tomato gravy with butter.",
    isVeg: true,
    tag: "Royal Treat"
  },
  {
    id: "mc-4",
    name: "Dal Tadka (Desi Ghee)",
    category: "main_course",
    price: 170,
    description: "Yellow toor dal double tempered with cumin, garlic, dry red chillies and pure desi ghee.",
    isVeg: true,
    tag: "Comfort Food"
  },

  // BHAKRI, ROTI & BIRYANI
  {
    id: "rb-1",
    name: "Chicken Dum Biryani (Matka)",
    category: "roti_rice",
    price: 270,
    description: "Long grain basmati layered with marinated chicken, saffron, fried onions, served with Raita and Rassa.",
    isVeg: false,
    isBestSeller: true,
    tag: "Authentic Dum"
  },
  {
    id: "rb-2",
    name: "Special Mutton Dum Biryani",
    category: "roti_rice",
    price: 360,
    description: "Fragrant basmati rice slow simmered with tender mutton cuts in sealed pot.",
    isVeg: false,
    tag: "Weekend Special"
  },
  {
    id: "rb-3",
    name: "Jowar / Bajra Bhakri (Hot Clay Tawa)",
    category: "roti_rice",
    price: 25,
    description: "Authentic hand-pressed village bread cooked on clay tawa. Best with Handi & Shev Bhaji.",
    isVeg: true,
    isBestSeller: true,
    tag: "Desi Special"
  },
  {
    id: "rb-4",
    name: "Butter Roti (Tandoori)",
    category: "roti_rice",
    price: 20,
    description: "Crisp and soft whole wheat tandoori roti with dollop of Amul butter.",
    isVeg: true,
    tag: "Hot & Fresh"
  },
  {
    id: "rb-5",
    name: "Butter Garlic Naan",
    category: "roti_rice",
    price: 55,
    description: "Soft leavened tandoor bread topped with roasted garlic and melted butter.",
    isVeg: true,
    tag: "Popular"
  },
  {
    id: "rb-6",
    name: "Jeera Rice (Basmati)",
    category: "roti_rice",
    price: 130,
    description: "Aromatic basmati rice tempered with ghee and cumin seeds.",
    isVeg: true,
    tag: "Fragrant"
  },

  // FAMILY DESSERTS & COLD DRINKS
  {
    id: "ds-1",
    name: "Hot Gulab Jamun with Vanilla Ice Cream (2 Pcs)",
    category: "family_dessert",
    price: 110,
    description: "Warm desi ghee mawa jamuns served with rich creamy vanilla scoop.",
    isVeg: true,
    tag: "Family Delight"
  },
  {
    id: "ds-2",
    name: "Malai Matka Kulfi",
    category: "family_dessert",
    price: 70,
    description: "Traditional slow-reduced milk kulfi topped with pistachios, served in earthen pot.",
    isVeg: true,
    tag: "Earthen Pot"
  },
  {
    id: "ds-3",
    name: "Fresh Lime Soda (Sweet & Salt)",
    category: "family_dessert",
    price: 60,
    description: "Fizzy chilled soda with freshly squeezed Rahata lemons, rock salt and mint.",
    isVeg: true,
    tag: "Chilled"
  },
  {
    id: "ds-4",
    name: "Chilled Thums Up / Sprite (750ml)",
    category: "family_dessert",
    price: 45,
    description: "Ice chilled cold beverage bottle.",
    isVeg: true,
    tag: "Ice Cold"
  }
];

export const SITE_CONFIG = {
  brandName: "MyFirstGolf",
  domain: "https://myfirstgolf.com",
  email: "myfirstgolf@outlook.com",
  githubAccount: "TerenceSG",
  defaultUnit: "meters"
};

export const CLUBS = [
  {
    id: "driver",
    name: "High-Loft Driver (12°–14°)",
    category: "Woods & Hybrids",
    loft: "12° – 14°",
    metersRange: "125 – 165 m",
    yardsRange: "135 – 180 yds",
    difficulty: "Moderate",
    starterEssential: true,
    tip: "Choose 12°–14° loft with a Ladies (L) or Senior (A) graphite shaft to help get the ball airborne easily."
  },
  {
    id: "5wood",
    name: "5-Wood / 7-Wood",
    category: "Woods & Hybrids",
    loft: "18° – 21°",
    metersRange: "110 – 145 m",
    yardsRange: "120 – 160 yds",
    difficulty: "Beginner Friendly",
    starterEssential: true,
    tip: "Many beginners hit a 5-Wood or 7-Wood straighter off the tee than a Driver during their first 3 months."
  },
  {
    id: "hybrid",
    name: "5-Hybrid (Rescue Club)",
    category: "Woods & Hybrids",
    loft: "24° – 26°",
    metersRange: "95 – 125 m",
    yardsRange: "105 – 135 yds",
    difficulty: "Very Forgiving",
    starterEssential: true,
    tip: "Replaces hard-to-hit long irons (3, 4, 5 irons). Glides smoothly through tropical rough and fairway grass."
  },
  {
    id: "7iron",
    name: "7-Iron (Your Practice Anchor)",
    category: "Irons",
    loft: "32° – 34°",
    metersRange: "80 – 110 m",
    yardsRange: "88 – 120 yds",
    difficulty: "Very Forgiving",
    starterEssential: true,
    tip: "The best single club to rent for your first driving range visit—balanced shaft length and easy launch."
  },
  {
    id: "9iron",
    name: "9-Iron",
    category: "Irons",
    loft: "40° – 42°",
    metersRange: "65 – 90 m",
    yardsRange: "70 – 98 yds",
    difficulty: "Very Forgiving",
    starterEssential: false,
    tip: "Ideal for short approach shots onto the green and gentle bump-and-run chips."
  },
  {
    id: "pw",
    name: "Pitching Wedge (PW)",
    category: "Wedges",
    loft: "44° – 48°",
    metersRange: "55 – 80 m",
    yardsRange: "60 – 88 yds",
    difficulty: "Very Forgiving",
    starterEssential: true,
    tip: "Your go-to scoring club inside 80 meters—use half-swings to control distance around the green."
  },
  {
    id: "sw",
    name: "Sand Wedge (SW)",
    category: "Wedges",
    loft: "54° – 56°",
    metersRange: "35 – 60 m",
    yardsRange: "38 – 65 yds",
    difficulty: "Beginner Friendly",
    starterEssential: true,
    tip: "Wide sole 'bounce' helps glide through bunkers and soft tropical lies without digging."
  },
  {
    id: "putter",
    name: "Mallet Putter",
    category: "Putter",
    loft: "3° – 4°",
    metersRange: "On the Green",
    yardsRange: "On the Green",
    difficulty: "Essential",
    starterEssential: true,
    tip: "Mallet shapes with clear alignment lines resist twisting on off-center putts—great for new golfers."
  }
];

export const COURSES = [
  // SINGAPORE
  {
    id: "mandai-exec",
    region: "Singapore",
    type: "9-Hole Public",
    name: "Mandai Executive Golf Course",
    location: "Upper Seletar Reservoir, Singapore",
    beginnerLevel: "Best for First Course Round",
    pcNote: "Beginner-friendly 9-hole Par 29 course; check club for current booking/PC rules.",
    highlights: [
      "Short, forgiving par-3 and par-4 holes (ideal step up from the driving range)",
      "On-site driving range and practice putting green",
      "Relaxed pace compared to full 18-hole championship layouts"
    ]
  },
  {
    id: "orchid-cc",
    region: "Singapore",
    type: "Driving Range & 27-Hole",
    name: "Orchid Country Club (Driving Range & Courses)",
    location: "Yishun, North Singapore",
    beginnerLevel: "Great Range + Visitor 18-Hole",
    pcNote: "Driving range open to public; Proficiency Certificate (PC) / handicap needed for course play.",
    highlights: [
      "Large multi-bay driving range with night lighting for after-work practice",
      "On-site golf academies offering beginner & ladies group lessons",
      "27 scenic holes overlooking Seletar Reservoir once you earn your PC"
    ]
  },
  {
    id: "bukit-batok-range",
    region: "Singapore",
    type: "Driving Range",
    name: "Bukit Batok Golf Range (My Golf Kaki)",
    location: "Bukit Batok West, Singapore",
    beginnerLevel: "Ideal Day-1 Range",
    pcNote: "No PC needed—walk-in public range bays and coaching.",
    highlights: [
      "Accessible West-side public range with covered bays for rain or sun",
      "Structured beginner & junior coaching programs available",
      "Easy parking and affordable practice ball buckets"
    ]
  },
  {
    id: "warren-gcc",
    region: "Singapore",
    type: "Driving Range & 18-Hole",
    name: "Warren Golf & Country Club",
    location: "Choa Chu Kang, Singapore",
    beginnerLevel: "Welcoming Practice & Clinics",
    pcNote: "Public access to driving range & academies; course requires member guest/handicap.",
    highlights: [
      "Spacious practice range, short-game chipping area, and putting green",
      "Popular weekend junior and ladies beginner clinics",
      "Pro shop on site for quick glove/ball refills"
    ]
  },

  // JOHOR BAHRU (JB), MALAYSIA
  {
    id: "ponderosa-jb",
    region: "Johor Bahru",
    type: "18-Hole Public/Visitor",
    name: "Ponderosa Golf & Country Club",
    location: "Taman Molek, Johor Bahru",
    beginnerLevel: "Beginner Friendly + Night Golf",
    pcNote: "Welcomes Singapore & Malaysian visitors; weekday mornings are calmest for beginners.",
    highlights: [
      "20–25 minutes from Woodlands Checkpoint",
      "Night golfing option lets beginners escape midday tropical heat",
      "Large driving range and friendly caddie support"
    ]
  },
  {
    id: "horizon-hills-jb",
    region: "Johor Bahru",
    type: "18-Hole Resort",
    name: "Horizon Hills Golf & Country Club",
    location: "Iskandar Puteri, Johor Bahru",
    beginnerLevel: "Scenic Resort Experience",
    pcNote: "Visitor tee times open; play from forward tees to keep rounds enjoyable.",
    highlights: [
      "15 minutes from Tuas Second Link—convenient for SG day trips",
      "Modern clubhouse facilities and well-kept greens",
      "Great venue for milestone first 18-hole celebrations"
    ]
  },
  {
    id: "starhill-jb",
    region: "Johor Bahru",
    type: "18-Hole Public/Visitor",
    name: "Starhill Golf & Country Club",
    location: "Kempas, Johor Bahru",
    beginnerLevel: "High Value & Relaxed",
    pcNote: "36 holes (Bukit & Bintang courses) open to visitors; very popular with beginner groups.",
    highlights: [
      "Budget-friendly green fees compared to Singapore",
      "Wide layout options with buggies included in most visitor packages",
      "Good choice for practicing course management with friends"
    ]
  },
  {
    id: "palm-resort-jb",
    region: "Johor Bahru",
    type: "18-Hole Resort",
    name: "Palm Resort Golf & Country Club",
    location: "Senai, Johor Bahru",
    beginnerLevel: "Wide Fairways (54 Holes)",
    pcNote: "3 distinct 18-hole courses (Cempaka, Melati, Allamanda) open to visitors.",
    highlights: [
      "Forgiving resort-style fairways especially on the Melati layout",
      "Integrated resort stay option for relaxed family/junior golf weekends",
      "Practice range available for warm-ups before tee-off"
    ]
  },

  // KUALA LUMPUR (KL), MALAYSIA
  {
    id: "kinrara-kl",
    region: "Kuala Lumpur",
    type: "18-Hole Public/Visitor",
    name: "Kinrara Golf Club",
    location: "Puchong, Greater Kuala Lumpur",
    beginnerLevel: "Top Value Public Course",
    pcNote: "Fully open to public walk-ins and bookings; casual, beginner-welcoming atmosphere.",
    highlights: [
      "One of Klang Valley's most accessible public-friendly 18-hole courses",
      "Shorter total yardage makes it less intimidating for ladies and juniors",
      "Reasonable green fees and lively beginner community"
    ]
  },
  {
    id: "kgpa-kl",
    region: "Kuala Lumpur",
    type: "Driving Range & 27-Hole",
    name: "Kelab Golf Perkhidmatan Awam (KGPA)",
    location: "Bukit Kiara, Kuala Lumpur",
    beginnerLevel: "Central Public Range & Course",
    pcNote: "Public visitors welcome on designated days; driving range open daily.",
    highlights: [
      "Convenient central KL location near Taman Tun Dr Ismail",
      "27-hole parkland layout plus a dedicated 9-hole option",
      "Great practice range and affordable coaching options"
    ]
  },
  {
    id: "bukit-jalil-kl",
    region: "Kuala Lumpur",
    type: "Driving Range & 18-Hole",
    name: "Bukit Jalil Golf & Country Resort",
    location: "Bukit Jalil, Kuala Lumpur",
    beginnerLevel: "Great Range & Ladies Clinics",
    pcNote: "Visitors can book tee times and access the driving range.",
    highlights: [
      "Spacious driving range popular with KL beginners after work",
      "Well-positioned forward tee boxes for lady and junior players",
      "Easy highway connectivity across southern KL"
    ]
  },
  {
    id: "monterez-kl",
    region: "Kuala Lumpur",
    type: "18-Hole Public/Visitor",
    name: "Monterez Golf & Country Club",
    location: "Shah Alam, Greater Kuala Lumpur",
    beginnerLevel: "Social & Beginner Friendly",
    pcNote: "Visitor tee times widely available; relaxed weekend atmosphere.",
    highlights: [
      "Fun parkland layout with manageable hole lengths",
      "On-site driving range and friendly clubhouse dining",
      "Popular spot for social beginner flights"
    ]
  },

  // BATAM, INDONESIA
  {
    id: "palm-springs-batam",
    region: "Batam",
    type: "18-Hole Resort",
    name: "Palm Springs Golf & Beach Resort",
    location: "Nongsa, Batam (via Tanah Merah Ferry)",
    beginnerLevel: "Top First-Trip Resort",
    pcNote: "Very welcoming to beginners; dedicated caddies help read greens and locate balls!",
    highlights: [
      "Just ~45 minutes by ferry from Tanah Merah Terminal",
      "27 holes across Palm, Resort, and Island loops with ocean views",
      "Experienced caddies make your first 18-hole trip stress-free"
    ]
  },
  {
    id: "southlinks-batam",
    region: "Batam",
    type: "Driving Range & 18-Hole",
    name: "Southlinks Country Club",
    location: "Sekupang, Batam (via HarbourFront Ferry)",
    beginnerLevel: "Closest to Ferry + Practice Range",
    pcNote: "Ideal 1-day or weekend trip from HarbourFront; caddies included.",
    highlights: [
      "10-minute transfer from Sekupang Ferry Terminal",
      "Includes a scenic driving range over water for pre-round warm-up",
      "Forgiving resort fairways and great post-round Indonesian lunch"
    ]
  },
  {
    id: "tering-bay-batam",
    region: "Batam",
    type: "18-Hole Resort",
    name: "Tering Bay Golf & Country Club",
    location: "Nongsa, Batam",
    beginnerLevel: "Scenic & Peaceful Pace",
    pcNote: "Visitor friendly with caddie assistance; play forward tees for maximum enjoyment.",
    highlights: [
      "Quiet Nongsa coastline setting with unhurried weekend flights",
      "Well-maintained greens and helpful caddie guidance for newcomers",
      "Easy ferry + resort shuttle packages from Singapore"
    ]
  },
  {
    id: "sukajadi-batam",
    region: "Batam",
    type: "18-Hole Resort",
    name: "Padang Golf Sukajadi",
    location: "Central Batam",
    beginnerLevel: "City Convenience",
    pcNote: "Open to visitors daily; great mix of resort golf and Batam shopping/dining.",
    highlights: [
      "15–20 minutes from Batam Centre Ferry Terminal",
      "Relatively flat, walkable layout ideal for beginners and families",
      "Right next to hotels, spas, and restaurants for non-golfing family members"
    ]
  }
];

export const JUNIOR_SIZING = [
  {
    minCm: 100,
    maxCm: 115,
    ageLabel: "Ages 4 – 6",
    tierName: "Size 1 · Explorer Kit",
    driverLoft: "16° – 18° Fairway Driver",
    recommendedClubs: "3–4 Clubs (Driver/Wood, 7-Iron, Wedge, Putter)",
    putterLength: "23\" – 25\"",
    shaftSpec: "Ultra-light Junior Flex Graphite (matched to 100–115 cm)",
    safetyTip: "Keep sessions to 20–30 minutes with soft practice balls and plenty of water breaks."
  },
  {
    minCm: 116,
    maxCm: 132,
    ageLabel: "Ages 7 – 9",
    tierName: "Size 2 · Riser Kit",
    driverLoft: "15° Junior Driver",
    recommendedClubs: "5 Clubs (Driver, Hybrid, 7-Iron, SW, Putter)",
    putterLength: "26\" – 28\"",
    shaftSpec: "Flexible Junior Graphite (matched to 116–132 cm)",
    safetyTip: "Teach safety zones behind the hitting mat early and focus on fun target games."
  },
  {
    minCm: 133,
    maxCm: 150,
    ageLabel: "Ages 10 – 12",
    tierName: "Size 3 · Academy Kit",
    driverLoft: "14° Junior Driver",
    recommendedClubs: "6–7 Clubs (Driver, Wood, Hybrid, 7i, 9i, SW, Putter)",
    putterLength: "29\" – 31\"",
    shaftSpec: "Junior Academy Graphite with junior-tour grip diameter",
    safetyTip: "Great stage to start 9-hole executive rounds like Mandai or short-tee family games."
  },
  {
    minCm: 151,
    maxCm: 185,
    ageLabel: "Ages 13+ (Teens)",
    tierName: "Teen / Ladies Lite Transition",
    driverLoft: "12° – 13° Ladies/Lite Driver",
    recommendedClubs: "6–10 Clubs (Ladies/Adult Lite Flex Graphite)",
    putterLength: "32\" – 34\"",
    shaftSpec: "Ladies (L) or Adult Lite Flex Graphite (never stiff steel)",
    safetyTip: "Once past 150 cm, transition to ultra-light graphite Ladies (L) or Teen-Lite shafts rather than stiff steel."
  }
];

export const PRACTICE_WEEKS = [
  {
    week: 1,
    title: "Week 1: Grip, Posture & Relaxed Half-Swings",
    goal: "Build comfortable contact with just a 7-Iron or Pitching Wedge (50 balls max).",
    drills: [
      "Hold the club lightly—like holding a tube of toothpaste without squeezing it out.",
      "Stand tall and hinge slightly from the hips with knees relaxed, arms hanging naturally.",
      "Hit 30 smooth waist-high-to-waist-high swings (L-to-L drill) focusing on brushing the mat."
    ]
  },
  {
    week: 2,
    title: "Week 2: Full Iron Rhythm & Hybrid Launch",
    goal: "Add your 5-Hybrid and practice aiming at a specific colored flag on the range.",
    drills: [
      "Pick a real target flag before every shot—never hit balls blindly into open space.",
      "Alternate 5 shots with your 7-Iron and 5 shots with your 5-Hybrid off a low rubber tee.",
      "Pause for 10 seconds between shots to catch your breath in SG/MY humidity."
    ]
  },
  {
    week: 3,
    title: "Week 3: Putting & Chipping (Score Savers)",
    goal: "Spend 60% of your session on the practice green—where beginners drop strokes fastest.",
    drills: [
      "Lag Putting: Hit 3 balls toward a tee 6 meters away, trying to stop within 1 club-length.",
      "Bump-and-Run Chip: Use a 9-Iron or PW with feet close together and a putting-style stroke.",
      "Practice 1-meter straight putts to build confidence hearing the ball drop into the cup."
    ]
  },
  {
    week: 4,
    title: "Week 4: Driver Tee-Height & First 9-Hole Prep",
    goal: "Learn tee height with your Driver/5-Wood and practice simulated holes at the range.",
    drills: [
      "Tee the Driver ball so half the ball sits above the top edge of the clubface.",
      "Play 'Range Golf': Hit 1 Driver/Wood, then 1 7-Iron, then 1 Wedge—just like a real hole.",
      "Book a beginner clinic, Par-3 course, or executive 9-hole round to experience real turf!"
    ]
  }
];

export const GLOSSARY = [
  { term: "Proficiency Certificate (PC)", cat: "Course", def: "An entry assessment widely used in Singapore and Malaysia confirming a new golfer knows basic rules, etiquette, safety, and can keep pace on a full golf course." },
  { term: "Handicap Index", cat: "Scoring", def: "A numerical measure of a golfer's playing ability allowing beginners and experienced players to compete fairly together." },
  { term: "Ready Golf", cat: "Course", def: "Playing when you are safely ready rather than strictly waiting by farthest-distance order—key to keeping rounds fun and under 4.5 hours." },
  { term: "Forward Tees (Red / Gold)", cat: "Course", def: "The tee markers closest to the hole. Designed for beginners, lady golfers, seniors, and juniors based on carry distance—not gender." },
  { term: "Par", cat: "Scoring", def: "The target number of strokes a skilled golfer should take on a hole (typically Par 3, Par 4, or Par 5)." },
  { term: "Birdie", cat: "Scoring", def: "Completing a hole in one stroke under par (e.g., scoring 3 on a Par 4)." },
  { term: "Bogey", cat: "Scoring", def: "Completing a hole in one stroke over par. For beginners, bogey golf is fantastic progress!" },
  { term: "Double Par", cat: "Scoring", def: "Twice the par of a hole (e.g., 8 on a Par 4). Many friendly groups pick up at double par to keep pace stress-free." },
  { term: "Gimme", cat: "Scoring", def: "In casual social rounds, a very short putt conceded by your playing partners so you can pick up and keep moving." },
  { term: "Mulligan", cat: "Scoring", def: "An informal 'do-over' tee shot allowed among friends in casual practice rounds (not in official competitions)." },
  { term: "Scramble", cat: "Scoring", def: "A fun team format where everyone hits, the group picks the best shot, and everyone plays their next shot from there—ideal for beginners." },
  { term: "Ladies Flex (L-Flex)", cat: "Equipment", def: "A softer, lighter graphite shaft that bends easily at smoother swing speeds, helping the ball launch higher and farther." },
  { term: "Loft", cat: "Equipment", def: "The angle of the clubface relative to vertical. Higher loft (like a 13° driver or 56° wedge) lifts the ball higher in the air." },
  { term: "Hybrid (Rescue Club)", cat: "Equipment", def: "A forgiving club blending iron length with a wood-shaped head—much easier to hit than traditional 3, 4, or 5 irons." },
  { term: "Mallet Putter", cat: "Equipment", def: "A larger, balanced putter head with clear alignment lines that resists twisting on off-center putts." },
  { term: "Carry Distance", cat: "Swing & Ball Flight", def: "How far the golf ball flies through the air before first landing (excluding roll)." },
  { term: "Slice", cat: "Swing & Ball Flight", def: "A shot that curves sharply to the right (for a right-handed golfer), usually caused by an open clubface at impact." },
  { term: "Hook", cat: "Swing & Ball Flight", def: "A shot that curves sharply to the left (for a right-handed golfer)." },
  { term: "Topped Shot", cat: "Swing & Ball Flight", def: "Striking the top half of the ball so it rolls along the ground—very common for beginners who lift up early." },
  { term: "Fat Shot (Chunk)", cat: "Swing & Ball Flight", def: "Hitting the turf behind the ball before contacting the ball, resulting in a shorter shot." },
  { term: "Divot", cat: "Course", def: "A small patch of turf dislodged by an iron swing. Always replace it or fill it with the sand bottle provided." },
  { term: "Pitch Mark (Ball Mark)", cat: "Course", def: "The small dent a high shot leaves when landing on the putting green. Repairing yours keeps greens smooth for everyone." },
  { term: "Fairway", cat: "Course", def: "The closely mowed strip of grass between the tee box and the green—the best place for your ball to sit." },
  { term: "Rough", cat: "Course", def: "The taller grass bordering the fairway. Hybrids and lofted irons help escape it cleanly." },
  { term: "Bunker", cat: "Course", def: "A sand-filled hazard guarding fairways or greens. Always rake your footprints smooth after playing out." },
  { term: "Fringe / Apron", cat: "Course", def: "The slightly taller collar of grass surrounding the putting green where you can either putt or chip." },
  { term: "Fore!", cat: "Course", def: "The universal safety shout whenever a ball flies toward another group or person so they can shield their head." },
  { term: "Lie", cat: "Course", def: "How the ball is resting on the grass, sand, or rough before your next stroke." },
  { term: "Buggy / Cart", cat: "Course", def: "Motorized golf cart widely used in Singapore, Malaysia, and Batam courses to handle tropical heat and hilly terrain." },
  { term: "Caddie", cat: "Course", def: "A trained course assistant (standard at Batam and many Malaysian clubs) who carries/manages clubs, gives yardages, and reads greens." }
];

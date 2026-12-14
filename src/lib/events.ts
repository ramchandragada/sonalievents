import type { FaqItem } from "./seo";
import { work } from "./work-picks";

export type FloorShot = {
  src: string;
  alt: string;
  caption: string;
  kind?: "photo" | "video";
  poster?: string;
};

export type EventItem = {
  slug: string;
  name: string;
  local: string;
  summary: string;
  story: string;
  image: string;
  guests: string;
  includes: string[];
  metaTitle?: string;
  h1?: string;
  detail?: string[];
  sections?: { heading: string; paragraphs: string[] }[];
  faqs?: FaqItem[];
  relatedThemes?: string[];
  relatedEvents?: string[];
  floor?: FloorShot[];
  /** Keyword anchor on the Nanded City location page. */
  nandedAnchor: string;
  /** Keyword anchor on the Sinhgad Road location page. */
  sinhgadAnchor: string;
  /** Keyword anchor in the footer services block. */
  footerAnchor: string;
};

export function eventPlaceAnchor(item: EventItem, locationSlug: string) {
  if (locationSlug === "sinhgad-road-pune") return item.sinhgadAnchor;
  return item.nandedAnchor;
}

export const events: EventItem[] = [
  {
    slug: "birthdays",
    name: "Birthdays",
    local: "Kids, milestones, 50, 60, 75",
    summary:
      "Birthday planner in Nanded City, Pune — the Sinhgad Road township, not Nanded district. Theme, cake, games, and music. WhatsApp +91 89757 60707.",
    story:
      "A birthday planner in Nanded City, Pune, for the township — not Nanded district in Marathwada. From first-year birthdays in township homes to golden jubilees in Sinhgad Road banquet halls, the birthday team builds a world around the person being celebrated — décor, food, music, and games that keep every age on the floor.",
    image: work.birthdayUnicorn,
    guests: "30–120",
    includes: ["Theme décor", "Cake & dessert staging", "Kids games & anchor", "Music", "F&B coordination"],
    metaTitle: "Birthday planner in Nanded City, Pune",
    h1: "Birthday planner in Nanded City, Pune",
    detail: [
      "Nanded City on this page is the Pune township on Sinhgad Road — Sinhagad Road on many maps — postal code 411068. It is not Nanded district, Nanded Town, or PIN 431601 in Marathwada. A birthday here usually starts in the flat or on the society lawn: a unicorn first year, a car theme for a five-year-old, a quiet 60th with elders at the table. We measure the room, set the cake stage where photographs will actually happen, and keep games in a pocket that does not block the meal.",
      "When the list outgrows the society, the same team moves the night to a Sinhgad Road banquet — including halls we already know, such as Serenova — without changing the brief. Theme, cake, music, and an anchor who can hold both children and uncles.",
      "Tell us the date, the age, and whether it is home, lawn, or hall. We hold décor, food, invitations, music, dance, and games so the family can watch the person being celebrated.",
    ],
    faqs: [
      {
        q: "Is this Nanded City in Pune, or Nanded district?",
        a: "Pune. Nanded City is the township on Sinhgad Road — also spelled Sinhagad Road — postal code 411068. It is not Nanded district, Nanded Town, or PIN 431601 in Marathwada. Sonali Events plans birthdays in the township.",
      },
      {
        q: "Do you plan birthdays inside Nanded City homes?",
        a: "Yes. Most first-year and kids’ birthdays we hold are in Nanded City flats or society lawns in the Pune township. We scale décor and food to the rooms you actually have, including society curfews.",
      },
      {
        q: "Can a larger birthday move to Sinhgad Road?",
        a: "Yes. Milestone birthdays — 50, 60, 75 — often sit in a Sinhgad Road banquet when the guest list leaves the society. The same birthday team runs both floors.",
      },
      {
        q: "What does the birthday plan usually include?",
        a: "Theme décor, cake and dessert staging, kids’ games and an anchor when the room needs one, music, and food coordination. Typical gatherings are 30–120 guests.",
      },
    ],
    relatedEvents: ["birthday-decoration", "celebration-parties", "naming-ceremony", "anniversary"],
    nandedAnchor: "birthday planner in Nanded City",
    sinhgadAnchor: "birthday planner on Sinhgad Road",
    footerAnchor: "Birthday planner in Nanded City",
    floor: [
      {
        src: work.princessArch,
        alt: "Princess theme pastel balloon arch with neon Happy Birthday sign",
        caption: "Princess theme pastel balloon arch with neon Happy Birthday sign",
      },
      {
        src: work.birthdayAnika,
        alt: "Fairy theme pastel balloon ring for Anika's birthday",
        caption: "Fairy theme pastel balloon ring for Anika's birthday",
      },
      {
        src: work.birthdayAnikaFilm,
        alt: "Fairy theme pastel balloon ring for Anika's birthday",
        caption: "Fairy theme pastel balloon ring for Anika's birthday",
        kind: "video",
        poster: "/posters/birthday-anika-fairy-balloon-ring.jpg",
      },
      {
        src: work.birthdayXtoColumns,
        alt: "Blue and white balloon columns and a neon Happy Birthday sign at XTO Pizza",
        caption: "Birthday at XTO Pizza",
      },
      {
        src: work.birthdayAgesFiveAndTen,
        alt: "Blue and pink balloon arch with marquee numbers 5 and 10 and a Happy Birthday sign",
        caption: "Birthday, ages 5 and 10",
      },
      {
        src: work.birthdayReyaans,
        alt: "Cars-theme home birthday with a gold number 4 and the name REYAANS",
        caption: "REYAANS, age 4",
      },
      {
        src: work.birthdayShlok,
        alt: "Gold foil letters spelling SHLOK with blue and white balloons at XTO Pizza",
        caption: "SHLOK at XTO Pizza",
      },
      {
        src: work.purpleFloralBackdrop,
        alt: "Purple floral curtain backdrop with hanging flowers and fairy lights",
        caption: "Purple floral backdrop",
      },
    ],
  },
  {
    slug: "birthday-decoration",
    name: "Birthday decoration",
    local: "Arches, backdrops, cake table",
    summary:
      "Birthday decoration in Nanded City, Pune, on Sinhgad Road: balloon arches, backdrops, cake tables, and themed setups. WhatsApp +91 89757 60707.",
    story:
      "Birthday decoration in Nanded City, Pune, is the build around the person being celebrated: balloon arches, a backdrop, a cake table, and a theme the room can actually hold. Sonali Events works in the township on Sinhgad Road — Sinhagad Road on many maps — not in Nanded district, Nanded Town, or PIN 431601. The same crew can stop at decoration, or carry the full birthday.",
    image: work.princessArch,
    guests: "30–120",
    includes: [
      "Balloon arches",
      "Backdrop & name letters",
      "Cake table",
      "Themed setups",
      "Decoration only or full plan",
    ],
    metaTitle: "Birthday Decoration in Nanded City, Pune (Sinhgad Road) | Sonali Events",
    h1: "Birthday decoration in Nanded City, Pune",
    sections: [
      {
        heading: "Arches, backdrops, and the cake table",
        paragraphs: [
          "The decoration file is concrete. A balloon arch at the entrance or around the cake. A backdrop the photographs will use — foil name letters, a neon sign, a floral curtain with fairy lights, or a theme the child already loves. A cake table set where people can stand with a phone, not where a catalogue put a plinth. We have built these in Nanded City flats, on society lawns, and in rooms along Sinhgad Road, including a Cars theme at home, a neon Happy Birthday sign with balloon columns, gold name letters, and a purple floral fairy-light wall. The newest still on this page is a princess-theme pastel balloon arch with a neon Happy Birthday sign. The photographs on this page are from those days.",
        ],
      },
      {
        heading: "Themed setups",
        paragraphs: [
          "A theme is a choice, not a costume on the whole house. A Cars theme wants the car, the number, and the name readable from the door, with the rest of the room left clear for the meal. A neon sign wants a wall that can take the light and a power point that is not the fridge. A floral fairy-light backdrop wants height and a corner that will not fight the ceiling fan. Name letters — foil or marquee — sit at a height children and grandparents can both see. We ask the age, the room, and the one idea the family cares about, then we scale the build. A five-year-old and a tenth birthday can share an arch. A quiet 60th or 75th often wants less balloon and a clearer cake table.",
        ],
      },
      {
        heading: "Decoration only, or the full plan",
        paragraphs: [
          "Some families want decoration only: we measure, we build, we strike, and the house runs food and music itself. Some want the birthday the rest of this site describes — theme, cake staging, games, an anchor when the room needs one, music, and food coordination — with decoration as one part of that file. Both are the same team. Decoration-only is not a smaller vendor dropped in at the last hour. We still need the date, the floor plan of the room, and the hour guests arrive. If the list outgrows the flat, the birthday planner who already works Nanded City homes can move the night to a Sinhgad Road hall without a second brief.",
        ],
      },
      {
        heading: "Society rules and setup time",
        paragraphs: [
          "Nanded City societies and Sinhgad Road halls write the rules, and we follow them. Music hours, whether helium balloons are welcome in a clubhouse, where we may fix a frame, which power point is ours, and the time the lawn must be empty. Setup is timed to that slot. We are on the floor before guests, and we load out inside the hour the manager wrote down. A living room is often dressed the same day. A lawn or a hall needs the load-in the venue will actually give us — we ask before we promise a dawn build or a night-before install. Visitor parking and the lift that must carry the arch are part of the same note.",
        ],
      },
      {
        heading: "Balloon decoration in Nanded City & Sinhgad Road",
        paragraphs: [
          "Balloon decoration in Nanded City and along Sinhgad Road is a regular part of this work, not a separate shop. Arches, columns, a walkway, organic clusters around a cake, and a frame that holds a neon sign. In a township flat the balloon count has to leave room to walk. On a society lawn it has to survive a breeze and come down before the curfew. In a Sinhagad Road hall it can be larger, and it still has to suit the ceiling and the hour the banquet allows for load-in. We do not keep a second brand for balloons. If the brief is an arch and a backdrop, say so. If it is a full birthday, say so. The phone is +91 89757 60707.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I book birthday decoration only, without full planning?",
        a: "Yes. Decoration-only covers the arch, backdrop, cake table, name letters, and theme build. Full planning adds games, music, food coordination, and show-calling. The same birthday team holds either brief in Nanded City or on Sinhgad Road.",
      },
      {
        q: "When do you set up, and what do societies allow?",
        a: "Setup follows the slot the society or hall gives us. We build before guests and load out by the written time. Tell us the curfew, the power point, and whether the clubhouse allows helium or wall fixings. We ask before we promise the build.",
      },
      {
        q: "Do you do balloon decoration on Sinhgad Road as well as in Nanded City?",
        a: "Yes. Balloon arches, columns, and cake clusters are part of birthday decoration in the Nanded City township and in Sinhgad Road halls — Sinhagad Road on many maps. There is no separate balloon page. This is the same house.",
      },
      {
        q: "Is this Nanded City in Pune, or Nanded district?",
        a: "Pune. Nanded City is the township on Sinhgad Road, postal code 411068. It is not Nanded district, Nanded Town, or PIN 431601. Sonali Events decorates birthdays in the township and along this road.",
      },
    ],
    relatedEvents: ["birthdays", "celebration-parties", "anniversary"],
    nandedAnchor: "birthday decoration in Nanded City",
    sinhgadAnchor: "birthday decoration on Sinhgad Road",
    footerAnchor: "Birthday decoration in Nanded City",
    floor: [
      {
        src: work.princessArch,
        alt: "Princess theme pastel balloon arch with neon Happy Birthday sign",
        caption: "Princess theme pastel balloon arch with neon Happy Birthday sign",
      },
      {
        src: work.birthdayShourya,
        alt: "Gold and white balloon birthday setup with SHOURYA letters at XTO Pizza",
        caption:
          "Gold and white balloon birthday setup with SHOURYA letters at XTO Pizza",
      },
      {
        src: work.birthdayAnika,
        alt: "Fairy theme pastel balloon ring for Anika's birthday",
        caption: "Fairy theme pastel balloon ring for Anika's birthday",
      },
      {
        src: work.birthdayAnikaFilm,
        alt: "Fairy theme pastel balloon ring for Anika's birthday",
        caption: "Fairy theme pastel balloon ring for Anika's birthday",
        kind: "video",
        poster: "/posters/birthday-anika-fairy-balloon-ring.jpg",
      },
      {
        src: work.birthdayCeilingBalloons,
        alt: "Blue and white helium ceiling balloons for a birthday at home",
        caption: "Blue and white helium ceiling balloons for a birthday at home",
      },
      {
        src: work.birthdayHomeBalloonsFilm,
        alt: "Blue and white helium ceiling balloons for a birthday at home",
        caption: "Blue and white helium ceiling balloons for a birthday at home",
        kind: "video",
        poster: "/posters/birthday-blue-white-balloons-home.jpg",
      },
      {
        src: work.birthdayAgesFiveAndTen,
        alt: "Blue and pink balloon arch with marquee numbers 5 and 10 and a Happy Birthday sign",
        caption: "Birthday, ages 5 and 10",
      },
      {
        src: work.birthdayReyaans,
        alt: "Cars-theme home birthday with a gold number 4 and the name REYAANS",
        caption: "REYAANS, age 4",
      },
      {
        src: work.birthdayXtoColumns,
        alt: "Blue and white balloon columns and a neon Happy Birthday sign at XTO Pizza",
        caption: "Birthday at XTO Pizza",
      },
      {
        src: work.birthdayShlok,
        alt: "Gold foil letters spelling SHLOK with blue and white balloons at XTO Pizza",
        caption: "SHLOK at XTO Pizza",
      },
      {
        src: work.purpleFloralBackdrop,
        alt: "Purple floral curtain backdrop with hanging flowers and fairy lights",
        caption: "Purple floral backdrop",
      },
    ],
  },
  {
    slug: "baby-shower",
    name: "Baby shower",
    local: "Dohale jevan · Godh bharai",
    summary:
      "Baby shower and dohale jevan decoration in Nanded City, Sinhgad Road, Pune — not Nanded district. Jhula, balloons, and backdrop. WhatsApp +91 89757 60707.",
    story:
      "A baby shower and dohale jevan in Nanded City, Pune, is a family day with a ritual and a photograph that both have to land. Sonali Events holds godh bharai, dohale jevan, and the oti setup in the township on Sinhgad Road — Sinhagad Road on many maps. This is not Nanded district, Nanded Town, or PIN 431601 in Marathwada. The swing, the balloon walkway, and the backdrop are built for the room you actually have.",
    image: "/posters/baby-shower-decoration.jpg",
    guests: "40–150",
    includes: [
      "Godh bharai & oti setup",
      "Swing / jhula seat",
      "Balloon walkway",
      "Stage backdrop",
      "Home, lawn, or hall",
    ],
    metaTitle:
      "Baby Shower & Dohale Jevan Decoration in Nanded City, Sinhgad Road, Pune | Sonali Events",
    h1: "Baby shower & dohale jevan in Nanded City, Pune",
    detail: [
      "Godh bharai, dohale jevan, and oti are the same afternoon told in the family's words. Some houses want the oti tray, the rice, and the elders' blessing before anyone talks about a backdrop. Some want a dohale jevan that still feels like a meal at home, with the mother-to-be seated where the aunts and the camera can both reach her. We ask which objects the ritual needs, where an elder will stand, and which moment the family means to keep. Decoration sits around that sequence. It does not replace the custom with a theme.",
      "The pieces families on this road ask us to build are specific. A swing or jhula seat, dressed so she can sit without the frame crowding the room or blocking the door. A balloon walkway that leads guests to that seat — along a flat's passage, a lawn path, or a hall aisle — rather than a shop-window arch forced into a living room. A stage backdrop when the list needs a photograph wall: floral, a soft colour, or a simple drape. We measure the ceiling, the door the swing has to pass, and the floor the balloons will actually stand on before we promise any of the three.",
      "Most showers we hold begin in a Nanded City home. A living room can take a jhula, a modest backdrop, and a meal if the kitchen and the passage can release plates without crossing the ritual corner. A society lawn is the next floor: more guests, a written curfew, a power point, and a manager who wants one name rather than six vendors. A hall on Sinhgad Road, also written Sinhagad Road, is the honest room when both families will not fit the township. The same crew builds all three. You do not collect a new decorator because cousins confirmed late.",
      "A baby shower can stay a decoration brief — swing, walkway, backdrop, and the oti or godh bharai corner — or it can sit inside the wider celebration the house already runs: food, invitations, music, and show-calling on the day. Maharashtrian and North Indian houses ask for different colours and a different meal. We follow the custom you name on the first message. The film on this page is a baby shower decoration we held: the walkway, the floral, and the seat, captioned as it stands. Tell us the date and whether the day is home, lawn, or hall. We reply in Marathi, Hindi, or English.",
      "Nanded City on this page is the Pune township, postal code 411068, on the Sinhgad Road corridor. Families who search for a baby shower in Nanded often land on Nanded district in Marathwada. That is a different city. We plan and decorate dohale jevan and godh bharai here, in township homes, on society lawns, and in halls a short drive along Sinhagad Road. If you already have the room, send the building or the hall name. If you only know the month, that is enough to start. The phone is +91 89757 60707, Monday to Sunday, 10:00 to 20:00.",
    ],
    faqs: [
      {
        q: "Is this Nanded City in Pune, or Nanded district?",
        a: "Pune. Nanded City is the township on Sinhgad Road — also spelled Sinhagad Road — postal code 411068. It is not Nanded district, Nanded Town, or PIN 431601. Sonali Events decorates baby showers and dohale jevan in the township.",
      },
      {
        q: "Do you decorate a dohale jevan or godh bharai at home?",
        a: "Yes. Many baby showers we hold are in Nanded City flats. We set the oti or godh bharai corner, the jhula, and the backdrop to the rooms you have, including the society rules on that building.",
      },
      {
        q: "What does the baby shower decoration usually include?",
        a: "A swing or jhula seat, a balloon walkway, a stage backdrop, and the ritual setup the family names — godh bharai, dohale jevan, or oti. Food, music, and invitations can sit in the same file when you want them.",
      },
      {
        q: "Can the shower move from a society lawn to a Sinhgad Road hall?",
        a: "Yes. When the guest list leaves the flat or the lawn, the same team builds the day in a hall on Sinhgad Road. You do not start again with a new decorator.",
      },
    ],
    relatedThemes: ["maharashtrian", "north-indian"],
    relatedEvents: ["welcome-baby", "naming-ceremony", "celebration-parties"],
    nandedAnchor: "baby shower decoration in Nanded City",
    sinhgadAnchor: "baby shower decoration on Sinhgad Road",
    footerAnchor: "Baby shower decoration on Sinhgad Road",
    floor: [
      {
        src: work.dohaleJevanFilm,
        alt: "Dohale jevan decoration with peacock stage and floral swing",
        caption: "Dohale jevan decoration with peacock stage and floral swing",
        kind: "video",
        poster: "/posters/baby-shower-dohale-jevan-peacock-stage.jpg",
      },
      {
        src: work.babyShowerFilm,
        alt: "Baby shower decoration: balloon walkway, floral arches, and a wooden swing in a hall",
        caption: "Baby shower decoration",
        kind: "video",
        poster: "/posters/baby-shower-decoration.jpg",
      },
    ],
  },
  {
    slug: "welcome-baby",
    name: "Welcome baby",
    local: "Homecoming · at home",
    summary:
      "Welcome baby decoration at home in Nanded City, Pune — flower rangoli path, name letters, balloons, and a cradle corner. WhatsApp +91 89757 60707.",
    story:
      "A welcome baby in Nanded City, Pune, is the afternoon the child comes home from the hospital. Sonali Events dresses that threshold in the township on Sinhgad Road — Sinhagad Road on many maps — not in Nanded district, Nanded Town, or PIN 431601. The flower rangoli path, the name letters, the balloons, and a cradle corner are built for the flat you actually have.",
    image: "/posters/welcome-baby-girl-flower-rangoli-home.jpg",
    guests: "40–150",
    includes: [
      "Flower rangoli path",
      "Name letters",
      "Balloons",
      "Cradle corner",
      "Home after hospital",
    ],
    metaTitle:
      "Welcome Baby Decoration at Home in Nanded City, Pune | Sonali Events",
    h1: "Welcome baby (homecoming) decoration in Nanded City, Pune",
    sections: [
      {
        heading: "The afternoon the baby comes home",
        paragraphs: [
          "This is not the baby shower, and it is not the namkaran. Those days have their own pages. A welcome baby is the homecoming: the family has left the hospital, the flat is about to hold a new person, and the passage from the door to the room needs a path guests can follow without being told. Most of these afternoons stay inside a Nanded City home. We ask which door the family will actually use, whether the lift can take the balloon frame, and what the society allows on a weekday afternoon.",
          "Nanded City on this page is the Pune township, postal code 411068, on the Sinhgad Road corridor. Families who search for a welcome baby in Nanded often land on Nanded district in Marathwada. That is a different city. We decorate the homecoming here.",
        ],
      },
      {
        heading: "Rangoli path, name letters, balloons, cradle corner",
        paragraphs: [
          "The pieces are specific, and the films on this page are from days we held. A flower rangoli path along the floor — petals, not a sticker — so the way in is the decoration. Name letters the family can read from the door, in the colour they asked for. Balloons that frame that door or a corner, and still leave a way for elders to walk. A cradle corner, dressed and out of the traffic, for the photograph and for the child to actually rest. A boy’s afternoon on this road has used blue and white balloons with a flower rangoli. A girl’s afternoon has used a flower rangoli, Marathi messages, and pink balloons. A third film is the petal path with pink and white balloon pillars — the same path we also lay for a housewarming.",
          "We do not print a name the family has not given us, and we do not invent a message. Tell us the letters, the language, and whether the cradle is already in the room. We build around that. Setup follows the hour you can give us before people arrive, and we load out inside the time the building wrote down.",
        ],
      },
      {
        heading: "Beside the shower and the naming",
        paragraphs: [
          "Some families book only the homecoming. Some already held a baby shower with us, or will hold the namkaran in the same flat a few days later. The crew does not reset. The shower is the ritual and the seat before the birth. The welcome is the threshold after the hospital. The naming ceremony is the cradle, the priest, and the name said aloud. Each can stand alone. When they share a month, they share a file, so you are not explaining the building rules three times.",
          "Tell us the date the baby is expected home, the rooms, and whether a shower or a namkaran is also in the month. We reply in Marathi, Hindi, or English. The phone is +91 89757 60707, Monday to Sunday, 10:00 to 20:00.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is this Nanded City in Pune, or Nanded district?",
        a: "Pune. Nanded City is the township on Sinhgad Road — also spelled Sinhagad Road — postal code 411068. It is not Nanded district, Nanded Town, or PIN 431601. Sonali Events decorates a welcome baby in township homes.",
      },
      {
        q: "Is a welcome baby the same as a baby shower or a namkaran?",
        a: "No. The welcome is the homecoming after the hospital: a rangoli path, letters, balloons, and a cradle corner. A baby shower is the dohale jevan or godh bharai before the birth. A namkaran is the naming ceremony. Each has its own page, and the same house can hold more than one of them.",
      },
      {
        q: "Do you decorate the homecoming inside a Nanded City flat?",
        a: "Yes. This day is usually at home. We set the rangoli path, the letters, the balloons, and the cradle corner to the passage and the room you have, including the society rules on that building.",
      },
      {
        q: "What does the welcome baby decoration usually include?",
        a: "A flower rangoli path, name letters, balloons, and a cradle corner. Tell us the spelling, the colours, and whether the cradle is already in the flat. We do not add a name you have not sent.",
      },
      {
        q: "Can the same team hold the baby shower or the naming ceremony?",
        a: "Yes. The baby shower page and the naming ceremony page are the other two days. When they fall in the same month, one crew keeps the building rules and the rooms, instead of a new decorator for each afternoon.",
      },
    ],
    relatedEvents: ["baby-shower", "naming-ceremony"],
    nandedAnchor: "welcome baby decoration in Nanded City",
    sinhgadAnchor: "welcome baby decoration on Sinhgad Road",
    footerAnchor: "Welcome baby decoration in Nanded City",
    floor: [
      {
        src: work.welcomeBoyFilm,
        alt: "Welcome baby boy decoration with blue and white balloons and flower rangoli",
        caption:
          "Welcome baby boy decoration with blue and white balloons and flower rangoli",
        kind: "video",
        poster: "/posters/welcome-baby-boy-blue-balloons-flower-rangoli.jpg",
      },
      {
        src: work.welcomeGirlFilm,
        alt: "Welcome baby girl decoration with flower rangoli, Marathi messages and pink balloons",
        caption:
          "Welcome baby girl decoration with flower rangoli, Marathi messages and pink balloons",
        kind: "video",
        poster: "/posters/welcome-baby-girl-flower-rangoli-home.jpg",
      },
      {
        src: work.petalBalloonsFilm,
        alt: "Flower petal rangoli path with pink and white balloon pillars at home",
        caption: "Flower petal rangoli path with pink and white balloon pillars at home",
        kind: "video",
        poster: "/posters/home-flower-petal-rangoli-balloons.jpg",
      },
    ],
  },
  {
    slug: "naming-ceremony",
    name: "Naming ceremony",
    local: "Namkaran · Barsa",
    summary:
      "Naming ceremony (namkaran and barsa) planner in Nanded City, Pune — cradle, ritual corner, elders, and a family meal. WhatsApp +91 89757 60707.",
    story:
      "A namkaran is intimate and exact. We set the cradle, the ritual corner, the seating for elders, and a meal that respects the family’s custom — Maharashtrian, North Indian, or South Indian.",
    image: work.namingPrincess,
    guests: "40–150",
    includes: ["Ritual layout", "Cradle & floral", "Guest flow", "Satvik / family menu", "Invites"],
    metaTitle:
      "Naming Ceremony (Namkaran & Barsa) Planner in Nanded City, Pune | Sonali Events",
    h1: "Naming ceremony (namkaran & barsa) planner in Nanded City, Pune",
    detail: [
      "Naming ceremonies in Nanded City are often at home: a palna in the hall, a ritual corner the priest can reach without crossing the cake, seating that puts grandparents first. Barsa and namkaran ask for quiet precision more than a stage. When the family does want that stage, the film on this page is one we held: baby Krishna cut-outs, a decorated cradle, and fresh flowers, with the ritual still in front of the decoration.",
      "South Indian families on this road ask for jasmine, silk, and a satvik meal. Maharashtrian houses ask for a custom the elders already know. We do not overwrite the ritual with a theme. The floral and the cradle sit around it.",
      "We also decorate annaprashan, the first rice-feeding ceremony.",
      "If the guest list needs a clubhouse or a Sinhgad Road hall, we keep the same layout logic — ritual first, meal second, photographs where the light actually is. WhatsApp the date and the custom. We reply in Marathi, Hindi, or English.",
    ],
    faqs: [
      {
        q: "Do you hold namkaran at home in Nanded City?",
        a: "Yes. Many naming ceremonies we hold are in Nanded City homes or society halls. We set the cradle, the ritual corner, and elder seating before we talk about décor themes.",
      },
      {
        q: "Can the meal follow Maharashtrian, North Indian, or South Indian custom?",
        a: "Yes. Satvik and family menus are part of the plan. Tell us the custom on the first WhatsApp — the house works all three on this road.",
      },
      {
        q: "Is a naming ceremony only for small gatherings?",
        a: "Typical namkaran gatherings are 40–150. When the list is larger we use a society lawn or a Sinhgad Road hall and keep the ritual map the same.",
      },
    ],
    relatedThemes: ["maharashtrian", "south-indian"],
    relatedEvents: ["welcome-baby", "housewarming", "thread-ceremony", "baby-shower"],
    nandedAnchor: "naming ceremony in Nanded City",
    sinhgadAnchor: "namkaran planner on Sinhgad Road",
    footerAnchor: "Naming ceremony in Nanded City",
    floor: [
      {
        src: work.namkaranStageFilm,
        alt: "Namkaran (naming ceremony) stage with baby Krishna cut-outs, decorated cradle and fresh flowers",
        caption:
          "Namkaran (naming ceremony) stage with baby Krishna cut-outs, decorated cradle and fresh flowers",
        kind: "video",
        poster: "/posters/naming-ceremony-namkaran-krishna-cradle-stage.jpg",
      },
      {
        src: work.annaprashan,
        alt: "Annaprashan (first meal) floral setup with Krishna backdrop",
        caption: "Annaprashan (first meal) floral setup with Krishna backdrop",
      },
      {
        src: work.annaprashanFilm,
        alt: "Annaprashan (first meal) floral setup with Krishna backdrop",
        caption: "Annaprashan (first meal) floral setup with Krishna backdrop",
        kind: "video",
        poster: "/posters/annaprashan-first-meal-floral-setup.jpg",
      },
    ],
  },
  {
    slug: "engagements",
    name: "Engagements",
    local: "Sakhar puda · Ring ceremony",
    summary:
      "Engagement and sakhar puda planner on Sinhgad Road, Pune — stage, floral, host, ring moment, and a clear evening peak. WhatsApp +91 89757 60707.",
    story:
      "Engagements near Sinhgad Road now carry wedding-level production. The team designs the stage, the walk-in, the ring moment, and the dance floor so the evening has a clear peak — not a blur of vendors.",
    image: work.roka,
    guests: "80–250",
    includes: ["Stage & floral", "Entry & host", "DJ / live music", "Invitations", "F&B"],
    metaTitle:
      "Engagement (Sakhar Puda) Planner on Sinhgad Road, Pune | Sonali Events",
    h1: "Engagement (sakhar puda) planner on Sinhgad Road, Pune",
    detail: [
      "A sakhar puda in Nanded City often stays in the flat or on the society lawn: a floral pocket for the exchange, seating that puts both families in the photograph, and a meal the passage can actually hold. We measure the room before we promise a stage. When the evening needs a traditional set, that stage is a red wall with jasmine garlands, brass lamps, and fresh flowers — the photograph and film on this page.",
      "When the list leaves the society, the same team moves the night to a Sinhgad Road banquet. Ring ceremonies on this corridor now ask for wedding-level staging — walk-in, ring moment, host, and a dance floor with a clear peak — without a new set of vendors.",
      "Maharashtrian sakhar puda and North Indian ring or roka evenings use the same file. Tell us the date, the guest count, and whether it is home, lawn, or hall. We hold décor, food, invitations, music, and the host.",
    ],
    faqs: [
      {
        q: "Do you hold sakhar puda in Nanded City homes?",
        a: "Yes. Smaller engagements and sakhar puda evenings often stay in a Nanded City flat or society lawn. We scale the floral, the seating, and the meal to the rooms you actually have.",
      },
      {
        q: "Can a ring ceremony sit in a Sinhgad Road banquet?",
        a: "Yes. Larger ring ceremonies typically move to a Sinhgad Road hall when the guest list outgrows the society. If you already have a hall, we still hold the stage, host, music, and food.",
      },
      {
        q: "What does the engagement plan usually include?",
        a: "Stage and floral, entry and host, DJ or live music, invitations, and food. Typical gatherings are 80–250 guests. Final scale follows the home, lawn, or hall you book.",
      },
    ],
    relatedThemes: ["maharashtrian", "north-indian"],
    relatedEvents: ["haldi", "marriages", "celebration-parties"],
    nandedAnchor: "sakhar puda in Nanded City",
    sinhgadAnchor: "engagement planner on Sinhgad Road",
    footerAnchor: "Engagement planner on Sinhgad Road",
    floor: [
      {
        src: work.redStage,
        alt: "Traditional red stage with jasmine garlands, brass lamps and fresh flowers",
        caption:
          "Traditional red stage with jasmine garlands, brass lamps and fresh flowers",
      },
      {
        src: work.redStageFilm,
        alt: "Traditional red stage with jasmine garlands, brass lamps and fresh flowers",
        caption:
          "Traditional red stage with jasmine garlands, brass lamps and fresh flowers",
        kind: "video",
        poster: "/posters/traditional-red-stage-jasmine-garlands-brass-lamps.jpg",
      },
    ],
  },
  {
    slug: "haldi",
    name: "Haldi",
    local: "Haldi ceremony",
    summary:
      "Haldi ceremony decoration in Nanded City and on Sinhgad Road, Pune, at home, on a terrace or society lawn, or in a hall. WhatsApp +91 89757 60707.",
    story:
      "A haldi on Sinhgad Road, Pune, stays close to the family. Sonali Events builds the yellow backdrop in a Nanded City home, on a building terrace or society lawn, or in a hall — the township on this road, postal code 411068, not Nanded district, Nanded Town, or PIN 431601. Marigold, mogra, fairy lights, and banana leaf accents sit around the ritual. They do not replace it.",
    image: work.haldiBackdrop,
    guests: "40–150",
    includes: [
      "Yellow backdrop",
      "Marigold and mogra",
      "Fairy lights",
      "Banana leaf accents",
      "Home, terrace, lawn, or hall",
    ],
    metaTitle: "Haldi Ceremony Decoration on Sinhgad Road, Pune | Sonali Events",
    h1: "Haldi ceremony decoration in Nanded City and Sinhgad Road, Pune",
    sections: [
      {
        heading: "Home, terrace, society lawn, or hall",
        paragraphs: [
          "The room follows the list and the building, not a catalogue. A flat can hold a haldi when both families will fit the living room and the terrace the society will actually open. A building terrace or a society lawn is the next floor: more people, a written curfew, a power point, and a manager who wants one name. A hall on Sinhgad Road — Sinhagad Road on many maps — is the honest room when the home and the lawn will not take the day. The same crew builds all three. You do not collect a new decorator because cousins confirmed late.",
          "We ask the hour the paste begins, where elders will sit, and which door must stay clear. Decoration is dressed before that hour and struck inside the time the building or the hall wrote down.",
        ],
      },
      {
        heading: "Yellow panel, marigold, mogra, and banana leaf",
        paragraphs: [
          "The backdrop families on this road ask for is a yellow ground — often a round panel — with marigold and mogra strings, and fairy lights the photographs can use. Banana leaf accents sit at the side or along the base, the way a Maharashtrian or a South Indian house already knows them. The photograph and the film on this page are a haldi backdrop we held: a yellow round panel, marigold and mogra strings, and fairy lights. We measure the wall or the stand before we promise the panel will fit the ceiling and the fan.",
          "Tell us the custom. We do not lay one fusion look over a ritual the elders have already decided. Colours can be yellow through and through, or yellow with the white of mogra and the green of the leaf. The sign, if you want one, uses the words you send.",
        ],
      },
      {
        heading: "With the engagement and the wedding week",
        paragraphs: [
          "A haldi is often one afternoon inside a longer file: after a sakhar puda, before the ceremony and the reception. It can also be booked on its own, when the wedding week is being held by the family and this day is the one they want dressed. Either way the house is the same. The engagement page is the sakhar puda or ring ceremony. The wedding planner guide for Sinhgad Road is the week — hall slot, mehendi, ceremony, reception — that this afternoon usually sits inside. The marriages page is the short list for that week.",
          "Send the date, the building or the hall, and whether the haldi is alone or part of the wedding. We reply in Marathi, Hindi, or English. The phone is +91 89757 60707.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is this Nanded City in Pune, or Nanded district?",
        a: "Pune. Nanded City is the township on Sinhgad Road — also spelled Sinhagad Road — postal code 411068. It is not Nanded district, Nanded Town, or PIN 431601. Sonali Events decorates haldi ceremonies in the township and along this road.",
      },
      {
        q: "Can a haldi be at home, on a terrace, or in a hall?",
        a: "Yes. We build it in a Nanded City home, on a building terrace or society lawn, or in a hall on Sinhgad Road. The same crew moves if the list outgrows the flat. Tell us which floor the building will actually give you.",
      },
      {
        q: "What does the haldi decoration usually include?",
        a: "A yellow backdrop, marigold and mogra strings, fairy lights, and banana leaf accents. The panel is sized to the wall, the terrace, or the hall. We do not replace the ritual with a theme.",
      },
      {
        q: "Is the haldi part of the wedding, or a separate booking?",
        a: "Either. It can sit in the wedding file with the engagement and the reception, or it can be decoration for a single afternoon. The wedding planner guide on Sinhgad Road is the longer week. The engagement page is the sakhar puda when that evening stands on its own.",
      },
      {
        q: "Do you follow Maharashtrian and North Indian haldi customs?",
        a: "Yes. Tell us the custom on the first message — what the elders need in the room, and what they do not want moved. We dress around that sequence. A South Indian house that wants banana leaf and jasmine says so in the same note.",
      },
    ],
    relatedThemes: ["maharashtrian", "north-indian"],
    relatedEvents: ["engagements", "marriages"],
    nandedAnchor: "haldi decoration in Nanded City",
    sinhgadAnchor: "haldi ceremony decoration on Sinhgad Road",
    footerAnchor: "Haldi ceremony decoration on Sinhgad Road",
    floor: [
      {
        src: work.haldiBackdrop,
        alt: "Haldi ceremony backdrop with yellow round panel, marigold and mogra strings and fairy lights",
        caption:
          "Haldi ceremony backdrop with yellow round panel, marigold and mogra strings and fairy lights",
      },
      {
        src: work.haldiFilm,
        alt: "Haldi ceremony backdrop with yellow round panel, marigold and mogra strings and fairy lights",
        caption:
          "Haldi ceremony backdrop with yellow round panel, marigold and mogra strings and fairy lights",
        kind: "video",
        poster: "/posters/haldi-ceremony-yellow-marigold-backdrop.jpg",
      },
    ],
  },
  {
    slug: "marriages",
    name: "Marriages",
    local: "Lagna and related functions",
    summary:
      "Wedding planner on Sinhgad Road, Pune — also spelled Sinhagad Road. Ceremony, reception, and Nanded City functions. WhatsApp +91 89757 60707.",
    story:
      "A wedding planner on Sinhgad Road, Pune — also spelled Sinhagad Road — runs mehendi, sangeet, ceremony, and reception as one file, so the family greets guests, not vendors.",
    image: work.banquetDoor,
    guests: "150–400",
    includes: [
      "Venue lock",
      "Multi-day décor",
      "Ritual map",
      "Catering",
      "Music & sangeet",
      "Guest flow",
    ],
    metaTitle: "Wedding planner on Sinhgad Road, Pune",
    h1: "Wedding planner on Sinhgad Road, Pune",
    detail: [
      "Wedding weeks on this corridor usually split across floors: a haldi or mehendi in a Nanded City home or society lawn, ceremony and reception in a Sinhgad Road banquet. We lock the venues as one map so the family does not run two productions.",
      "The banquet stretch — Sinhgad Road, also written Sinhagad Road — is where larger lists sit. Sonali Events is an event management company for that week: we have already dressed halls such as Serenova Banquet. We do not publish a venue catalogue we have not stood on. If you already have a hall, we still hold décor, food, music, dance, and show-calling.",
      "Maharashtrian lagna, North Indian pheras, South Indian ceremonies: the wedding team sequences priests, elders, and the dance floor so each function has a start and a close. Tell us the dates and the guest count. We return a clear estimate and a dedicated crew.",
    ],
    faqs: [
      {
        q: "Do you plan weddings on Sinhgad Road?",
        a: "Yes. Ceremony and reception days typically sit in a Sinhgad Road banquet. Related functions — mehendi, haldi, a quieter lunch — often stay in Nanded City homes or lawns, under the same wedding file.",
      },
      {
        q: "Have you worked Serenova Banquet?",
        a: "Yes. Serenova Banquet is a Sinhgad Road hall we have already dressed. If your date is in another hall on the corridor, we still run the production — we only name venues we have stood on.",
      },
      {
        q: "What size of wedding do you hold?",
        a: "Typical wedding gatherings are 150–400 guests. Final scale follows the rooms you book. A dedicated wedding team holds venue, multi-day décor, ritual map, catering, music, and guest flow.",
      },
    ],
    relatedThemes: ["maharashtrian", "north-indian", "south-indian"],
    relatedEvents: ["engagements", "haldi", "thread-ceremony"],
    nandedAnchor: "wedding functions in Nanded City",
    sinhgadAnchor: "wedding planner on Sinhgad Road",
    footerAnchor: "Wedding planner on Sinhgad Road",
  },
  {
    slug: "housewarming",
    name: "Housewarming",
    local: "Gruha pravesh",
    summary:
      "Housewarming (gruha pravesh) planner in Nanded City, Pune — threshold décor, puja flow, and a meal for the new home. WhatsApp +91 89757 60707.",
    story:
      "A gruha pravesh should feel like the house taking a first breath. We dress the threshold, sequence the puja, and feed the people who will become this home’s regulars.",
    image: work.houseGarlands,
    guests: "40–120",
    includes: ["Threshold décor", "Puja staging", "Home or hall setup", "Catering", "Music"],
    metaTitle:
      "Housewarming (Gruha Pravesh) Planner in Nanded City, Pune | Sonali Events",
    h1: "Housewarming (gruha pravesh) planner in Nanded City, Pune",
    detail: [
      "Most gruha pravesh days we hold are in new Nanded City flats: a dressed threshold, a puja corner the priest can reach without crossing the meal, and seating that puts elders first. This is a home taking a first breath — not a banquet dropped into a living room. The films on this page are from days we held: a marigold toran along the corridor with a Vitthal-Rukmini flower rangoli, and a flower-petal path with pink and white balloon pillars.",
      "When the guest list will not fit the passage, we use the society lawn or move the meal to a Sinhgad Road hall and keep the same ritual map. You do not start again with a new decorator because cousins confirmed late.",
      "Maharashtrian and South Indian houses ask for different objects and a different meal. We do not overwrite the puja with a theme. Tell us the date, the custom, and the rooms you have. We hold décor, food, and the sequence.",
    ],
    faqs: [
      {
        q: "Do you plan gruha pravesh inside Nanded City homes?",
        a: "Yes. Housewarming days we hold are usually in new Nanded City flats. We dress the threshold, set the puja, and scale the meal to the kitchen and passage you actually have.",
      },
      {
        q: "Can a housewarming use a Sinhgad Road hall?",
        a: "Yes, when the list leaves the flat. Some families keep the puja at home and the meal in a society lawn or a Sinhgad Road banquet. The same team runs both floors.",
      },
      {
        q: "What does the housewarming plan usually include?",
        a: "Threshold décor, puja staging, home or hall setup, catering, and music. Typical gatherings are 40–120 guests. Satvik and family menus follow the custom you name on the first WhatsApp.",
      },
    ],
    relatedThemes: ["maharashtrian", "south-indian"],
    relatedEvents: ["welcome-baby", "naming-ceremony", "thread-ceremony"],
    nandedAnchor: "housewarming in Nanded City",
    sinhgadAnchor: "gruha pravesh on Sinhgad Road",
    footerAnchor: "Housewarming in Nanded City",
    floor: [
      {
        src: work.vitthalRangoliFilm,
        alt: "Gruha pravesh decoration with marigold toran corridor and Vitthal-Rukmini flower rangoli",
        caption:
          "Gruha pravesh decoration with marigold toran corridor and Vitthal-Rukmini flower rangoli",
        kind: "video",
        poster: "/posters/housewarming-gruha-pravesh-vitthal-flower-rangoli.jpg",
      },
      {
        src: work.petalBalloonsFilm,
        alt: "Flower petal rangoli path with pink and white balloon pillars at home",
        caption: "Flower petal rangoli path with pink and white balloon pillars at home",
        kind: "video",
        poster: "/posters/home-flower-petal-rangoli-balloons.jpg",
      },
      {
        src: work.gruhaPraveshFilm,
        alt: "Gruha pravesh flower rangoli welcome path",
        caption: "Gruha pravesh flower rangoli welcome path",
        kind: "video",
        poster: "/posters/housewarming-gruha-pravesh-flower-rangoli.jpg",
      },
    ],
  },
  {
    slug: "thread-ceremony",
    name: "Thread ceremony",
    local: "Munj · Upanayana",
    summary:
      "Thread ceremony (munj) planner in Nanded City and on Sinhgad Road, Pune — mandap, elder seating, and a long morning. WhatsApp +91 89757 60707.",
    story:
      "Munj asks for precision: mandap, fire, seating for priests and grandparents, and a meal that holds a long morning.",
    image: work.namingPalna,
    guests: "80–200",
    includes: ["Mandap", "Ritual map", "Elder seating", "Traditional meal", "Invites"],
    metaTitle:
      "Thread Ceremony (Munj) Planner in Nanded City & Sinhgad Road | Sonali Events",
    h1: "Thread ceremony (munj) planner in Nanded City & Sinhgad Road",
    detail: [
      "Munj in the Nanded City township usually sits on a society lawn: a mandap, fire the priest can hold, chairs for grandparents, and a morning that does not rush the boy. We ask the society’s curfew and power point before we promise a dhol.",
      "When the list needs a larger floor, the same ritual map moves to a Sinhgad Road banquet. The wedding-week crew is not borrowed for this day. Thread ceremony has its own team — mandap, meal, invites, and elder seating as one file.",
      "Maharashtrian munj and South Indian upanayana ask for different objects and a different pace. We do not dress a temple cliché over the priest’s work. WhatsApp the date and the custom. We reply in Marathi, Hindi, or English.",
    ],
    faqs: [
      {
        q: "Can munj be held on a Nanded City society lawn?",
        a: "Yes. Many thread ceremonies we hold are on Nanded City society lawns or in a clubhouse. We set the mandap, the fire, and seating for priests and grandparents around the rules of that society.",
      },
      {
        q: "Do you hold thread ceremonies in Sinhgad Road halls?",
        a: "Yes, when the guest list leaves the lawn. A Sinhgad Road banquet keeps the same ritual map — we do not rebuild the day because the floor changed.",
      },
      {
        q: "What size of thread ceremony do you hold?",
        a: "Typical gatherings are 80–200 guests. The plan includes mandap, ritual map, elder seating, a traditional meal, and invites. Final scale follows the lawn or hall you book.",
      },
    ],
    relatedThemes: ["maharashtrian", "south-indian"],
    relatedEvents: ["naming-ceremony", "marriages"],
    nandedAnchor: "thread ceremony in Nanded City",
    sinhgadAnchor: "munj planner on Sinhgad Road",
    footerAnchor: "Thread ceremony in Nanded City",
  },
  {
    slug: "office-parties",
    name: "Office parties",
    local: "Annual day · offsite night",
    summary:
      "Office party and corporate event planner on Sinhgad Road, Pune — stage, lights, food, games, and a host for the night. WhatsApp +91 89757 60707.",
    story:
      "Office annual days and offsite nights in a Sinhgad Road banquet or nearby hall: stage, lights, food, games, and an anchor.",
    image: work.birthdayAyaan,
    guests: "40–200",
    includes: ["Venue", "Stage & lights", "Entertainment", "Games", "F&B"],
    metaTitle:
      "Office Party and Corporate Event Planner on Sinhgad Road, Pune | Sonali Events",
    h1: "Office party and corporate event planner on Sinhgad Road, Pune",
    detail: [
      "Office annual days and offsite nights on this corridor usually sit in a Sinhgad Road banquet: a stage the speeches can use, lights the camera phones can live with, food that lands between awards, and an anchor who can hold a room of colleagues.",
      "Smaller team nights can stay in a Nanded City clubhouse or society hall when the headcount does not need a banquet. We still give the hall manager one name, a load-in time, and a load-out time — the HR group chat should watch the night, not run it.",
      "Tell us the date, the headcount, the branding you must show, and the hour the room must be empty. We hold venue, stage, entertainment, games, and food so the office is not collecting vendors from four chats.",
    ],
    faqs: [
      {
        q: "Do you plan office annual days on Sinhgad Road?",
        a: "Yes. Most office nights we hold are in a Sinhgad Road banquet or a nearby hall. Stage, lights, food, games, and an anchor sit in one file.",
      },
      {
        q: "Can a smaller team night stay in Nanded City?",
        a: "Yes. A clubhouse or society hall in the Nanded City township works when the list is closer to 40 than 200. We still run the floor so one person answers the manager.",
      },
      {
        q: "What does the office party plan usually include?",
        a: "Venue, stage and lights, entertainment, games, and food. Typical gatherings are 40–200. Send the date, headcount, and any branding that must appear on the night.",
      },
    ],
    relatedEvents: ["celebration-parties", "marriages"],
    nandedAnchor: "office party in Nanded City",
    sinhgadAnchor: "corporate event planner on Sinhgad Road",
    footerAnchor: "Office party on Sinhgad Road",
  },
  {
    slug: "anniversary",
    name: "Anniversary",
    local: "Silver jubilee · 50th · surprise",
    summary:
      "Anniversary decoration in Nanded City, Sinhgad Road, Pune — silver jubilee, 50th, surprise at home, hall, or restaurant. WhatsApp +91 89757 60707.",
    story:
      "An anniversary in Nanded City, Pune, is a party with a number of years behind it. Sonali Events plans and decorates that evening in the township on Sinhgad Road — Sinhagad Road on many maps — not in Nanded district, Nanded Town, or PIN 431601. A silver jubilee, a 50th, or a surprise at home uses the same crew as a society hall or a restaurant along this road.",
    image: "/posters/anniversary-25th-red-gold-balloon-ring.jpg",
    guests: "40–150",
    includes: [
      "Balloon ring",
      "Stage",
      "Cake table",
      "Anchor, via vendors",
      "Music, via vendors",
    ],
    metaTitle:
      "Anniversary Decoration in Nanded City, Sinhgad Road, Pune | Sonali Events",
    h1: "Anniversary decoration and party planning in Nanded City, Pune",
    sections: [
      {
        heading: "Silver jubilee, a 50th, and a surprise",
        paragraphs: [
          "The years change the build, not the house. A silver jubilee — the 25th — often wants a ring people can read the number on, and a cake table the photograph will use. A 50th is the same file with a quieter brief when elders are the room, or a larger one when the children have invited their own list. A surprise has to be dressed in the time the family can actually clear the flat, which is often the same day, after someone has taken the person being celebrated out of the house. We ask which of the three it is before we promise a dawn install.",
          "The film on this page is a 25th anniversary we held: a red and gold balloon ring with fairy lights. That is one evening, not a package. Tell us the year you are marking and the one object the photograph has to include.",
        ],
      },
      {
        heading: "At home, in the society hall, or at a restaurant",
        paragraphs: [
          "A surprise and many 25th evenings stay in a Nanded City flat: a ring, a cake table, and enough floor left to walk. When the list leaves the passage, the society hall is the next room — a written curfew, a power point, and a manager who wants one name for load-in and load-out. A restaurant along Sinhgad Road is the third floor, usually for a 50th or a silver jubilee that wants a meal the house is not cooking. We dress the corner the restaurant will give us, and we work to the hour their service starts. We do not publish a restaurant we have not stood in. If you already have the booking, send the name and the slot.",
          "Nanded City here is the Pune township, postal code 411068. It is not Nanded district. If the invite already says Sinhagad Road, it is the same stretch.",
        ],
      },
      {
        heading: "Balloon ring, stage, and the cake table",
        paragraphs: [
          "The decoration is concrete. A balloon ring — red and gold on the film here, or the colours you name. A stage when the room has a wall that can take it and a reason to stand on it: a short speech, a photograph, the number of years. A cake table set where people can stand with a phone, not where a catalogue put a plinth. In a flat the ring has to clear the fan and the door. In a society hall it can be larger, and it still has to come down before the curfew. In a restaurant it has to leave the service path clear.",
          "Decoration can be the whole brief, or it can sit inside the party: invitations, the meal, and the hour the evening actually peaks. Both are the same team. We still need the date, the floor, and the hour guests arrive.",
        ],
      },
      {
        heading: "Anchor and music, through vendors",
        paragraphs: [
          "When the evening needs a voice or a playlist, the anchor and the music come through vendors we already work with. They sit in the same brief as the ring and the cake table. You are not opening a second search the week of the party, and you are not passing notes to a stranger during a speech. A surprise in a flat often does not need an anchor. A society hall or a restaurant with a mixed age of guests often does. Say which you want. We do not add a mic to fill a list.",
          "Tell us the date, the year you are marking, and whether it is home, society hall, or restaurant. We reply in Marathi, Hindi, or English. The phone is +91 89757 60707, Monday to Sunday, 10:00 to 20:00.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is this Nanded City in Pune, or Nanded district?",
        a: "Pune. Nanded City is the township on Sinhgad Road — also spelled Sinhagad Road — postal code 411068. It is not Nanded district, Nanded Town, or PIN 431601. Sonali Events decorates anniversaries in the township and along this road.",
      },
      {
        q: "Do you decorate a silver jubilee and a 50th?",
        a: "Yes. A silver jubilee is the 25th. A 50th uses the same file — balloon ring, stage if the room needs one, and a cake table — scaled to the people who will actually be there. The film on this page is a 25th.",
      },
      {
        q: "Can a surprise anniversary stay at home?",
        a: "Yes. Many surprises we are asked for are in a Nanded City flat, dressed in the hours the family can clear the room. Tell us when the person will be out, and what the society allows that afternoon.",
      },
      {
        q: "Do you also use a society hall or a restaurant?",
        a: "Yes. When the list leaves the flat, we use the society hall. A restaurant along Sinhgad Road is the room when you want their meal and our decoration. Send the booking if you already have it. We dress the slot they give us.",
      },
      {
        q: "Who provides the anchor and the music?",
        a: "Through vendors we already work with, in the same brief as the decoration. A small surprise at home often needs neither. A hall or a restaurant usually does. We do not print a rate for them on this page.",
      },
    ],
    relatedEvents: ["celebration-parties", "birthdays"],
    nandedAnchor: "anniversary decoration in Nanded City",
    sinhgadAnchor: "anniversary decoration on Sinhgad Road",
    footerAnchor: "Anniversary decoration in Nanded City",
    floor: [
      {
        src: work.anniversaryFilm,
        alt: "25th anniversary red and gold balloon ring with fairy lights",
        caption: "25th anniversary red and gold balloon ring with fairy lights",
        kind: "video",
        poster: "/posters/anniversary-25th-red-gold-balloon-ring.jpg",
      },
    ],
  },
  {
    slug: "celebration-parties",
    name: "Celebration parties",
    local: "Anniversary, baby shower, success",
    summary:
      "Party planner in Nanded City, Pune — the Sinhgad Road township. Anniversaries, baby showers, and success evenings. WhatsApp +91 89757 60707.",
    story:
      "A party planner in Nanded City, Pune — the township on Sinhgad Road, also spelled Sinhagad Road, not Nanded district. Anniversaries, baby showers, promotions, house-full evenings. Same team as a wedding, scaled to the home or hall you actually have.",
    image: work.birthdaySixteen,
    guests: "40–150",
    includes: ["Styled décor", "Host & games", "Music", "Invites", "Food"],
    metaTitle: "Party planner in Nanded City, Pune",
    h1: "Party planner in Nanded City, Pune",
    detail: [
      "Nanded City here is the Pune township, not Nanded district. Anniversaries, baby showers, and quieter success evenings often stay in a home or on a society lawn: styled décor the photographs can use, a host when games need one, and a meal that fits the rooms you have.",
      "House-full nights and larger promotions move to a Sinhgad Road banquet — Sinhagad Road on many maps. The crew is the same one that runs a wedding week, scaled to the hall you actually booked — not a catalogue evening dropped onto the floor.",
      "Maharashtrian and North Indian houses ask for different colours and a different meal. Tell us the reason, the date, and whether it is home, lawn, or hall. We hold décor, music, invites, and food.",
    ],
    faqs: [
      {
        q: "Do you hold baby showers and anniversaries at home in Nanded City?",
        a: "Yes. Many celebration parties we hold are in Nanded City flats or society lawns — baby showers, anniversaries, and smaller success evenings. Décor and food follow the rooms you have.",
      },
      {
        q: "Can a celebration party use a Sinhgad Road banquet?",
        a: "Yes. Larger house-full nights and promotions typically sit in a Sinhgad Road hall. The same team runs both floors so you do not collect a new set of vendors.",
      },
      {
        q: "What kinds of celebration parties do you plan?",
        a: "Anniversaries, baby showers, promotions, and other evenings with a clear reason. Typical gatherings are 40–150 guests. The plan includes styled décor, host and games, music, invites, and food.",
      },
    ],
    relatedThemes: ["maharashtrian", "north-indian"],
    relatedEvents: ["anniversary", "baby-shower", "birthdays", "engagements", "housewarming"],
    nandedAnchor: "celebration party in Nanded City",
    sinhgadAnchor: "party planner on Sinhgad Road",
    footerAnchor: "Party planner in Nanded City",
    floor: [
      {
        src: work.babyShowerFilm,
        alt: "Baby shower decoration: balloon walkway, floral arches, and a wooden swing in a hall",
        caption: "Baby shower decoration",
        kind: "video",
        poster: "/posters/baby-shower-decoration.jpg",
      },
    ],
  },
];

export function getEvent(slug: string) {
  return events.find((item) => item.slug === slug);
}

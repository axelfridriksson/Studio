export const SERVICES = [
  { id: 1, name: "Cut & Style", duration: "60 min", price: "8.500 kr", category: "Cut" },
  { id: 2, name: "Buzz Cut", duration: "30 min", price: "4.500 kr", category: "Cut" },
  { id: 3, name: "Color Full", duration: "120 min", price: "22.000 kr", category: "Color" },
  { id: 4, name: "Highlights", duration: "90 min", price: "18.000 kr", category: "Color" },
  { id: 5, name: "Balayage", duration: "150 min", price: "28.000 kr", category: "Color" },
  { id: 6, name: "Scalp Treatment", duration: "45 min", price: "7.000 kr", category: "Treatment" },
  { id: 7, name: "Deep Condition", duration: "60 min", price: "9.000 kr", category: "Treatment" },
  { id: 8, name: "Bridal Package", duration: "240 min", price: "55.000 kr", category: "Special" },
];

export const STYLISTS = [
  { id: 1, name: "Hxlgi", role: "Barber", specialty: "Sharp Fades", avatar: "H", studios: ["101"] },
  { id: 2, name: "Uppercutz", role: "Barber", specialty: "Classic Cuts", avatar: "U", studios: ["101"] },
  { id: 3, name: "Catarino", role: "Barber", specialty: "Precision Lineups", avatar: "C", studios: ["101"] },
  { id: 4, name: "Kr1zto_cutz", role: "Barber", specialty: "Modern Texture", avatar: "K", studios: ["101"] },
  { id: 5, name: "Stone Blendz", role: "Barber", specialty: "Blend Work", avatar: "S", studios: ["101"] },
  { id: 6, name: "EAcutz", role: "Junior Barber", specialty: "Clean Crop Cuts", avatar: "E", studios: ["101"] },
  { id: 7, name: "LiljanBlurrz", role: "Barber", specialty: "Skin Fades", avatar: "L", studios: ["101"] },
  { id: 8, name: "BBcutz", role: "Barber", specialty: "Scissor Cuts", avatar: "B", studios: ["101"] },
  { id: 9, name: "Magnus Breki", role: "Barber", specialty: "Statement Cuts", avatar: "M", studios: ["109"] },
  { id: 10, name: "Johnny", role: "Barber", specialty: "Clean Fades", avatar: "J", studios: ["109"] },
  { id: 11, name: "Siggi Blendz", role: "Barber", specialty: "Soft Blends", avatar: "S", studios: ["109"] },
  { id: 12, name: "Ronni", role: "Barber", specialty: "Textured Styles", avatar: "R", studios: ["109"] },
  { id: 13, name: "GlacierCutz", role: "Barber", specialty: "Sharp Line Work", avatar: "G", studios: ["109"] },
  { id: 14, name: "Kristin Egils", role: "Stylist", specialty: "Long Hair Styling", avatar: "K", studios: ["109"] },
  { id: 15, name: "Klipparinn", role: "Barber", specialty: "Creative Shapes", avatar: "K", studios: ["109"] },
  { id: 16, name: "Arni", role: "Barber", specialty: "Classic Scissor Work", avatar: "A", studios: ["109"] },
];

export const STUDIOS = [
  {
    id: "101",
    number: "101",
    name: { en: "Studio 101", is: "Studio 101" },
    area: { en: "Downtown Reykjavik", is: "Miðbær Reykjavíkur" },
    address: { en: "Laugavegur 44, 101 Reykjavik", is: "Laugavegur 44, 101 Reykjavík" },
    eyebrow: { en: "Laugavegur, Reykjavik 101", is: "Laugavegur, Reykjavík 101" },
    subtitle: {
      en: "The downtown room for sharp cuts, cool color, and late-city energy.",
      is: "Rýmið í miðbænum fyrir beittar klippingar, kaldan lit og orku borgarinnar.",
    },
    intro: {
      en: "Born in the center of the city, Studio 101 is the flagship room where precision and Reykjavík edge meet.",
      is: "Studio 101 fæddist í hjarta borgarinnar og er flaggskipið þar sem nákvæmni og reykvískur kraftur mætast.",
    },
    mood: { en: "Urban Craft", is: "Borgarleg fagmennska" },
  },
  {
    id: "109",
    number: "109",
    name: { en: "Studio 109", is: "Studio 109" },
    area: { en: "Harbor District", is: "Hafnarsvæði" },
    address: { en: "Grandagardur 12, 101 Reykjavik", is: "Grandagarður 12, 101 Reykjavík" },
    eyebrow: { en: "Grandi, Reykjavik Harbor", is: "Grandi, Reykjavíkurhöfn" },
    subtitle: {
      en: "A colder, quieter studio shaped by harbor light, texture, and slower appointments.",
      is: "Kaldari og rólegri stofa mótuð af hafnarljósinu, áferð og hægari tímum.",
    },
    intro: {
      en: "Studio 109 leans into texture, atmosphere, and a more reflective version of the brand.",
      is: "Studio 109 leggur áherslu á áferð, stemningu og íhugulari útgáfu af vörumerkinu.",
    },
    mood: { en: "Harbor Atmosphere", is: "Hafnarstemning" },
  },
  {
    id: "213",
    number: "LAUGAR",
    name: { en: "Studio Laugar", is: "Studio Laugar" },
    area: { en: "Laugardalur", is: "Laugardalur" },
    address: { en: "Laugarvegur 2, 104 Reykjavik", is: "Laugarvegur 2, 104 Reykjavík" },
    eyebrow: { en: "Laugardalur, Reykjavik", is: "Laugardalur, Reykjavík" },
    subtitle: {
      en: "A brighter east-side studio built for regulars, everyday polish, and a calmer rhythm.",
      is: "Bjartari stofa austan megin í borginni byggð fyrir fastagesti, hversdagslegt yfirbragð og rólegri takt.",
    },
    intro: {
      en: "Studio Laugar is the neighborhood room for clients who want the same standard in a more relaxed local setting.",
      is: "Studio Laugar er nærstofa fyrir gesti sem vilja sömu gæði í afslappaðra hverfisumhverfi.",
    },
    mood: { en: "East Side Routine", is: "Austurbæjartaktur" },
  },
];

export const TIMES = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"];

/* =====================================================================
   WEDDING DETAILS (bride's side) — edit this file only.
   Everything on the site is filled from here.
   ===================================================================== */
window.INVITE_CONFIG = {
  bride: { name: "Fatima" },
  groom: { name: "Ayan", parents: "S/O Mrs. Rahin and Mr. Raees Abdulgani Qudsi" },

  blessingsLine: "With the cherished blessings of",
  elders: [
    "Mrs. Jamila Bano and Late Mr. Jansahab Sayyed",
    "Mrs. Gulafroz and Mr. Ashfaque Ahmed Sayyed (Naeem)"
  ],
  invitationLine: "Request the honour of your presence at the wedding ceremony of their beloved daughter",
  tagline: "Celebrating Love and Happiness",
  from: "Mr. Ashfaque Ahmed Sayyed (Naeem)",
  familyMessage: "With love & duas, the Sayyed Family",

  // {bride} and {groom} are replaced automatically
  story: "In the Name of Allah, the Most Gracious, the Most Merciful — with the cherished blessings of our elders, we joyfully invite you to the Nikah of {bride} & {groom}, as they begin their journey together in faith and love.",

  // Personal links: add ?to=Name to the link (e.g. …/?to=Khan%20Family) and the envelope says "To, Khan Family".

  // events[0] is the Nikah, events[1] is the Nikah Dinner — both at Kausar Baugh
  events: [
    {
      id: "nikah", name: "Nikah", art: "mosque",
      day: "Saturday", date: "19th December 2026", hijri: "10th Rajab 1448 Hijri",
      time: "After Namaz-e-Asar",
      venue: "Kausar Baugh Masjid",
      address: "Kausar Baugh, Kondhwa, Pune 411048",
      // exact pin (Google place "Masjid-e-Kausar", Plus Code FVFV+53X)
      lat: 18.47299, lng: 73.89273, placeId: "ChIJPVIcGGPqwjsRrKNTG7yD_PE",
      dress: "", colour: "", colourHex: "",            // optional — leave empty to hide
      start: "2026-12-19T16:30:00+05:30", end: "2026-12-19T18:30:00+05:30"
    },
    {
      id: "nikah-dinner", name: "Nikah Dinner", art: "dinner",
      day: "Saturday", date: "19th December 2026", hijri: "10th Rajab 1448 Hijri",
      time: "7:30 PM onwards",
      venue: "Kausar Baugh Lawns",
      address: "Kausar Baugh, Kondhwa, Pune",
      // TODO: exact pin not found online — paste the lawns' Google Maps coordinates here (lat/lng); until then the map searches by name
      lat: null, lng: null, placeId: "",
      dress: "", colour: "", colourHex: "",
      start: "2026-12-19T19:30:00+05:30", end: "2026-12-19T22:30:00+05:30"
    }
  ],

  // the countdown counts down to the Nikah (Asr in Pune in mid-December is around 4:15–4:30 PM)
  countdownTo: "2026-12-19T16:30:00+05:30",
  countdownLabel: "Counting down to the Nikah",

  music: {
    file: "",           // to use your own song: add song.mp3 next to index.html and set this to "song.mp3"
    softSong: true,     // otherwise the built-in soft piano piece plays (false = no music)
    youtube: ""
  }
};

/*
  WEDDING WEBSITE CONTENT
  Update the values in this file when your wedding details are ready.
  Dates use YYYY-MM-DD. Countdown dateTime uses local time, e.g. YYYY-MM-DDTHH:MM:SS.
  Add photos to the assets/ folder and reference them as "assets/your-photo.jpg".
*/
window.WEDDING_CONFIG = {
  groomName: "Groom Name",
  brideName: "Bride Name",
  familyName: "THE FAMILY",
  welcomeEyebrow: "WITH THE BLESSINGS OF OUR FAMILIES",
  weddingDate: "2027-01-01",
  weddingDateTime: "2027-01-01T18:00:00",
  weddingLocationShort: "Wedding Venue · City",
  introMessage: "With joyful hearts and the love of our families, we invite you to join us as we begin a beautiful new chapter together. Your presence will make our celebration truly special.",
  couplePhoto: "", // e.g. "assets/couple.jpg"
  whatsappNumber: "910000000000", // Country code + number, digits only. Replace this.
  whatsappFamilyLabel: "the family",
  events: [
    {
      name: "Haldi Ceremony",
      date: "2026-12-30",
      time: "10:00 AM onwards",
      description: "An intimate gathering filled with sunshine, laughter and blessings.",
      venueId: "family-home"
    },
    {
      name: "Mehendi & Sangeet",
      date: "2026-12-30",
      time: "6:00 PM onwards",
      description: "An evening of music, dance and joyful celebration.",
      venueId: "celebration-hall"
    },
    {
      name: "Wedding Ceremony",
      date: "2027-01-01",
      time: "6:00 PM onwards",
      description: "Together with our loved ones, we begin our forever.",
      venueId: "wedding-venue"
    }
  ],
  venues: [
    {
      id: "family-home",
      name: "Family Residence",
      address: "Add the complete address here, City, State, PIN",
      mapQuery: "Family Residence, City, India",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Family+Residence+City+India",
      photo: ""
    },
    {
      id: "celebration-hall",
      name: "Celebration Hall",
      address: "Add the complete address here, City, State, PIN",
      mapQuery: "Celebration Hall, City, India",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Celebration+Hall+City+India",
      photo: ""
    },
    {
      id: "wedding-venue",
      name: "The Wedding Venue",
      address: "Add the complete address here, City, State, PIN",
      mapQuery: "Wedding Venue, City, India",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Wedding+Venue+City+India",
      photo: ""
    }
  ]
};

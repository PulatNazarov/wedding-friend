// SWAP POINT — the single source of truth for every placeholder value.
// weddingIso is anchored to Tashkent (+05:00) so the countdown is identical
// for every viewer regardless of their own timezone.
export const config = {
  couple: {
    bride: 'Malika',
    groom: 'Aziz',
    display: 'Aziz & Malika',
  },

  weddingIso: '2027-09-18T17:00:00+05:00',

  venue: {
    name: 'Grand Mirzo',
    city: 'Tashkent',
    address: 'Tashkent, Uzbekistan',
  },

  coords: {
    lat: 41.2995,
    lon: 69.2401,
    zoom: 16,
  },

  palette: {
    sand: '#D9CDB8',
    ivory: '#F2ECE0',
    charcoal: '#2E2B27',
    sage: '#AEB4A3',
  },

  rsvp: {
    // Empty string -> placeholder mode (no network call, simulated success).
    // Paste a Formspree endpoint (e.g. 'https://formspree.io/f/xxxx') to go live.
    endpoint: '',
  },

  gift: {
    account: '',
  },

  event: {
    title: 'Aziz & Malika — Wedding',
    start: '2027-09-18T17:00:00+05:00',
    end: '2027-09-18T23:00:00+05:00',
    location: 'Grand Mirzo, Tashkent',
    description: 'Wedding celebration of Aziz & Malika at Grand Mirzo, Tashkent.',
  },
}

// =====================================================================
//  EDIT THIS FILE ONLY — both the website and the admin page read it.
//  Put your pictures in the "images" folder and write their names here.
//  Leave a picture as '' (empty) if you don't have it — it will just be hidden.
// =====================================================================
window.FEST = {
  API_URL: 'https://script.google.com/macros/s/AKfycbythqt7SzjQRg1PeQpXMQoQ7z1eQF0AqAX5RbC5LHPo1yQn3xugwJY01MmQzS-508LJKw/exec',   // Apps Script → Deploy → Web app URL (ends in /exec)

  /* ---------- Basic details ---------- */
  NAME:         'Culfest 2026 - समन्वय',
  TAGLINE:      'Three days of code, music, dance and chaos.',
  DATES:        '21, 22, 23 December 2026',
  VENUE:        'Main Campus, Your College',
  COLLEGE_NAME: 'Your College of Engineering',
  CONTACT:      '+91 98765 43210',
  ABOUT:        'TechFest is our annual inter-college festival with tech, cultural and gaming events. Come compete, perform, or just have the best three days of the semester.',

  /* ---------- Logos & pictures (files inside the images folder) ---------- */
  LOGO:         'images/fest-logo.png',      // your fest logo. Square or wide PNG with a transparent background looks best
  COLLEGE_LOGO: 'images/college-logo.png',   // shown in the top bar and footer
  HERO_IMAGE:   '',                          // optional big background photo, e.g. 'images/hero.jpg'
  SHOW_NAME_WITH_LOGO: true,                 // false = show only the logo in the top bar, not the text

  /* ---------- Colours (any hex colour — pick from your poster) ---------- */
  COLORS: {
    primary:    '#ff3d8b',   // main buttons, gradient start
    secondary:  '#7c4dff',   // gradient end, highlights
    accent:     '#22d3ee',   // small highlights (event times)
    background: '#0b0a1a'    // page background. Keep it dark for this design
  },

  /* ---------- Events ----------
     image is optional. If you give one, it replaces the emoji.
     Don't rename events after registrations start (existing passes keep the old name). */
  EVENTS: [
    { name: 'Hackathon',       emoji: '💻', image: '', when: '15 Jan · 10:00 AM', desc: '24-hour build sprint. Teams of up to 4.' },
    { name: 'Battle of Bands', emoji: '🎸', image: '', when: '15 Jan · 6:00 PM',  desc: 'Live band face-off on the main stage.' },
    { name: 'Dance Battle',    emoji: '💃', image: '', when: '16 Jan · 4:00 PM',  desc: 'Solo and crew rounds, all styles welcome.' },
    { name: 'Gaming Arena',    emoji: '🎮', image: '', when: '16 Jan · 11:00 AM', desc: 'Valorant and FIFA tournaments.' },
    { name: 'Robo Race',       emoji: '🤖', image: '', when: '17 Jan · 10:00 AM', desc: 'Build it, drive it, race it.' },
    { name: 'DJ Night',        emoji: '🎧', image: '', when: '17 Jan · 7:00 PM',  desc: 'The closing night. Do not miss it.' }
  ],

  /* ---------- Sponsors (delete all lines inside [] to hide the section) ---------- */
  SPONSORS: [
    // { name: 'Sponsor Name', logo: 'images/sponsor1.png', link: 'https://example.com' },
  ],

  /* ---------- Social links (leave '' to hide) ---------- */
  SOCIAL: {
    instagram: '',   // e.g. 'https://instagram.com/yourfest'
    youtube:   '',
    website:   ''    // your college website
  }
};

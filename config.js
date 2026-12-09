// =====================================================================
//  EDIT THIS FILE — both the website and the admin page read it.
//  Keep every ' quote and , comma. If the page goes blank, one is missing.
// =====================================================================
window.FEST = {
  API_URL: 'https://script.google.com/macros/s/AKfycbwv3uo4T3cjzL2fpHgpcZ86T07TACmYd97EJadpTl2XmYUqyBQCTVF8InJ8x35Enj5ZQw/exec',

  /* ---------- Basic details ---------- */
  NAME:         'Culfest 2026',
  SUBTITLE:     'समन्वय',
  TAGLINE:      'Inter University Cultural Festival',
  ORGANISER:    'Organised by the Extra Curricular Committee (ECC)',
  DATES:        '21 – 23 December 2026',
  COLLEGE_NAME: "St. Xavier's College (Autonomous), Ahmedabad",   // double quotes because the name has an apostrophe
  CONTACT:      'Rohan : 9428226016',
  PARTICIPANT_NOTE: 'Registration is only for students taking part in events. If you are coming to watch, you do not need to register.',
  CREDIT:       'Gokhale Rohan',              // footer: "Designed & Developed by ..."
  ABOUT:        'Culfest is more than an annual gathering. It is a platform where art, culture and talent converge. It celebrates the spirit of creativity, collaboration and youthful energy, creating unforgettable experiences for both participants and audience.',

  /* ---------- Logos ---------- */
  LOGO:         'images/fest-logo.png',
  COLLEGE_LOGO: 'images/college-logo.png',

  /* ---------- Background collage (4–8 photos, under 300 KB each) ---------- */
  COLLAGE_PHOTOS: [
     'images/photo1.jpg',
     'images/photo2.jpg',
     'images/photo3.jpg',
     'images/photo4.jpg',
  ],

  /* ---------- Timetable ----------
     Put your timetable picture in the images folder (JPG or PNG) and write its name here.
     Leave it '' to show "Timetable will be announced soon". */
  TIMETABLE_IMAGE: 'images/timetable.jpg',

  /* ---------- Colours ---------- */
  COLORS: {
    background: '#f8f0e1',   // beige page background
    maroon:     '#7a1c1f',   // headings, form panel, buttons
    gold:       '#c9a15a'    // lines and highlights
  },

  /* ---------- Department codes (dropdown in the form) ----------
     Replace these with your real codes. Format: 'CODE - Full name' or just 'CODE'. */
  DEPARTMENTS: [
    'DEPT01',
    'DEPT02',
    'DEPT03',
    'DEPT04',
    'DEPT05'
  ],

  /* ---------- The 5 venues ---------- */
  VENUES: [
    { name: 'OAT (Open Air Theatre)' },
    { name: 'H.D. Hall' },
    { name: 'SAH (Siddharth Assembly Hall)' },
    { name: 'XICA Library' },
    { name: 'XICA Auditorium' }
  ],

  /* ---------- Categories (in this order) ---------- */
  CATEGORIES: ['Literary', 'Dance', 'Music', 'Dramatics', 'Fine Arts'],

  /* ---------- 27 Events ----------
     category must match one of CATEGORIES exactly.
     Don't rename an event after registrations start. */
  EVENTS: [
    // LITERARY
    { name: 'Debate',                                  category: 'Literary' },
    { name: 'Spill Poetry',                            category: 'Literary' },
    { name: 'Quiz',                                    category: 'Literary' },
    { name: 'Elocution',                               category: 'Literary' },
    { name: 'Spell-Bee',                               category: 'Literary' },
    // DANCE
    { name: 'Indian Folk Dance',                       category: 'Dance' },
    { name: 'Western Group Dance',                     category: 'Dance' },
    { name: 'Indian Classical Dance',                  category: 'Dance' },
    { name: 'Jugalbandi',                              category: 'Dance' },
    // MUSIC
    { name: 'Indian Solo',                             category: 'Music' },
    { name: 'Indian Group Song',                       category: 'Music' },
    { name: 'Western Solo',                            category: 'Music' },
    { name: 'Western Group Song',                      category: 'Music' },
    { name: 'Jugalbandi (Two Different Instruments)',  category: 'Music' },
    // DRAMATICS
    { name: 'Skit',                                    category: 'Dramatics' },
    { name: 'Mimicry',                                 category: 'Dramatics' },
    { name: 'Mime',                                    category: 'Dramatics' },
    { name: 'Standup Comedy',                          category: 'Dramatics' },
    { name: 'Mono Acting',                             category: 'Dramatics' },
    { name: 'Short Film',                              category: 'Dramatics' },
    // FINE ARTS
    { name: 'Poster-Making',                           category: 'Fine Arts' },
    { name: 'On-The-Spot Painting',                    category: 'Fine Arts' },
    { name: 'Collage Making',                          category: 'Fine Arts' },
    { name: 'Rangoli',                                 category: 'Fine Arts' },
    { name: 'Sketching',                               category: 'Fine Arts' },
    { name: 'Cartooning',                              category: 'Fine Arts' },
    { name: 'Mehndi',                                  category: 'Fine Arts' }
  ],

  /* ---------- Sponsors (leave [] empty to hide) ---------- */
  SPONSORS: [
    // { name: 'Sponsor Name', logo: 'images/sponsor1.png', link: 'https://example.com' },
  ],

  /* ---------- Social links (leave '' to hide) ---------- */
  SOCIAL: { instagram: 'https://www.instagram.com/eccsxca/', youtube: '', website: 'https://sxca.edu.in/' }
};

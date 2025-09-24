export type Course = {
  slug: string;
  title: string;
  desc: string;
  img: string;
  content: string;
};

export const courses: Course[] = [
  {
    slug: "guitar-fundamentals",
    title: "Guitar Fundamentals",
    desc: "Learn the basics of playing guitar with our comprehensive beginner's course.",
    img: "/assest/guitar.jpeg",
    content:
      "This course covers posture, tuning, basic chords, rhythm patterns, and your first songs. You'll practice daily routines and get feedback on fingering and strumming technique.",
  },
  {
    slug: "piano-for-beginners",
    title: "Piano for Beginners",
    desc: "Start your musical journey with foundational piano skills taught by expert instructors.",
    img: "/assest/piano.jpg",
    content:
      "Learn hand position, reading notes, simple pieces, and pedal basics. By the end you'll play with two hands and understand core music theory.",
  },
  {
    slug: "music-theory-essentials",
    title: "Music Theory Essentials",
    desc: "Understand scales, chords, and harmony to elevate your musicianship.",
    img: "/assest/musical.jpeg",
    content:
      "Intervals, triads, circle of fifths, cadences, and functional harmony explained with practical exercises and songwriting applications.",
  },
  {
    slug: "vocal-training-101",
    title: "Vocal Training 101",
    desc: "Improve pitch, tone, and performance with step-by-step vocal exercises.",
    img: "/assest/vocal.jpeg",
    content:
      "Warm-ups, breath support, resonance, registers, and performance tips to expand your range and control.",
  },
  {
    slug: "beat-making-basics",
    title: "Beat Making Basics",
    desc: "Create catchy beats and learn fundamentals of production in your DAW.",
    img: "/assest/beat.jpeg",
    content:
      "Drum programming, groove design, arrangement, and mix balance using accessible plugins and samples.",
  },
  {
    slug: "live-performance-skills",
    title: "Live Performance Skills",
    desc: "Master stage presence, set building, and performing with confidence.",
    img: "/assest/live.jpeg",
    content:
      "Learn pacing, transitions, audience engagement, and tech setup to deliver memorable shows.",
  },
  {
    slug: "songwriting-workshop",
    title: "Songwriting Workshop",
    desc: "Craft lyrics and melodies with contemporary structures and hooks.",
    img: "/assest/songwriting.jpg",
    content:
      "Study forms, prosody, rhyme schemes, and melody writing with weekly assignments.",
  },
  {
    slug: "mixing-foundations",
    title: "Mixing Foundations",
    desc: "EQ, compression, reverb, and stereo image for clean, punchy mixes.",
    img: "/assest/mixing.jpg",
    content:
      "A/B referencing, gain staging, bus processing, and finishing a mix for release.",
  },
  {
    slug: "ear-training-boost",
    title: "Ear Training Boost",
    desc: "Intervals, chords, and rhythm dictation to sharpen your ears.",
    img: "/assest/ear.png",
    content:
      "Daily drills and practical transcription to accelerate learning and arranging.",
  },
  {
    slug: "advanced-guitar-rhythm",
    title: "Advanced Guitar Rhythm",
    desc: "Syncopation, funk patterns, and hybrid picking for modern rhythm guitar.",
    img: "/assest/rhythm.jpg",
    content:
      "Right-hand accuracy, groove, and tone shaping across pop, rock, and funk styles.",
  },
];



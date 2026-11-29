// =====================================================================
//  ★ THE ONE FILE YOU EDIT ★
//  Everything personal lives here. Anything in [PLACEHOLDER ...] is a
//  stand-in: replace it with your own words. Photos go in public/photos/
//  and music in public/music/ (paths below are relative to public/,
//  e.g. "photos/memory01.jpg").
//  TIP: keep photos under ~1.5 MB each; the app auto-shrinks them for phones.
// =====================================================================
const content = {
  herName: '[Shanuuuu]',
  yourName: '[Kaviiiii]',
  birthday: '[2005-11-30]',

  // Optional. If this file is missing, a soft built-in melody plays instead.
  music: 'music/romantic.mp3',

  // Five galleries. type: 'photos' | 'reasons' | 'dreams'
  // Photos/dreams: 3 per gallery looks best (max 4). Reasons: up to 6.
  galleries: [
    {
      title: 'WHERE IT ALL BEGAN', type: 'photos',
      items: [
        { src: 'photos/memory01.jpg', caption: '[My Glowing Gulab Jamun]', message: '[If glow is a human defenitly that was youuu!!]' },
        { src: 'photos/memory02.jpg', caption: 'A Little Moment, A Lot of Love', message: 'Every moment with you becomes a memory I want to keep close. I feel lucky that our paths crossed and that I get to share this little universe with you.' },
        { src: 'photos/memory03.jpg', caption: 'My Favourite Place Is Beside You', message: 'Wherever we are, everything feels warmer when I get to share it with you. I hope we make a lifetime of moments just like this.' },
      ],
    },
    {
      title: 'MY FAVOURITE HUMAN', type: 'photos',
      items: [
        { src: 'photos/memory04.jpg', caption: 'The Smile I Fell For', message: 'Your smile has a way of making even an ordinary day feel special. I hope I get to be one of the reasons behind it, today and always.' },
        { src: 'photos/memory05.jpg', caption: 'My Favourite Human', message: 'You make life sweeter just by being you. I love your kind heart, your little quirks, and all the ways you make my world feel brighter.' },
        { src: 'photos/memory06.jpg', caption: 'Lucky to Call You Mine', message: 'Out of all the people in the world, I found you. I will never stop being grateful for your love, your laughter, and the beautiful person you are.' },
      ],
    },
    {
      title: 'OUR LITTLE MOMENTS', type: 'photos',
      items: [
        { src: 'photos/memory07.jpg', caption: 'The Little Things Are Everything', message: 'It is the small moments with you that stay in my heart the longest. Thank you for filling my days with memories I never want to forget.' },
        { src: 'photos/memory08.jpg', caption: 'A Memory I Will Always Keep', message: 'Whenever I look back at this, I remember how special it feels to have you in my life. I hope there are countless more moments like this ahead of us.' },
        { src: 'photos/memory09.jpg', caption: 'Here Is to All Our Tomorrows', message: 'This is one beautiful page in our story. I cannot wait for all the laughter, adventures, and quiet happy moments we still have waiting for us.' },
      ],
    },
    {
      title: 'THINGS I LOVE ABOUT YOU', type: 'reasons',
      items: [
        { text: `[The Day You Entered My Life ❤️: "Out of all the people I could have met in this world, somehow our paths crossed. I don't know what I did to deserve someone like you, but I'm grateful that life brought you into mine. You became a beautiful part of my story without even knowing how much you would mean to me."]` },
        { text: `[Your Smile 🌷: "If there's one thing I wish I could keep looking at forever, it's your smile. Even on my difficult days, the thought of you can make everything feel a little lighter. I hope I always give you reasons to smile, because your happiness means more to me than you know."]` },
        { text: `[My Favourite Person 🥺: "I love all your sides. Your cute side, your playful side, your emotional side, your stubborn side, and even those little things you probably think nobody notices. I don't want a perfect person. I want you, with all the little things that make you who you are."]` },
        { text: `[Miles Apart, Hearts Together 🌍: "Sometimes I wish I could magically disappear from where I am and appear right beside you. I wish I could hold your hand, hug you when you're sad, celebrate your happiness and be there for every little moment. Distance isn't easy, but you're someone worth waiting for. Until we meet, a part of my heart is always with you."]` },
        { text: `[One Year, Countless Memories 💗: "One year might sound like just a number, but to me, it's a collection of conversations, laughter, silly moments, emotions, memories and a thousand little reasons to love you more. I don't know what every tomorrow will look like, but I know I want to keep making memories with you."]` },
        { text: `[My Forever Begins With You 💍: "If I could make one wish today, it wouldn't be for expensive things or a perfect life. It would be for more birthdays with you, more silly conversations, more hugs, more adventures and more ordinary days spent together. I want to be there for your achievements, your dreams, your difficult days and your happiest moments. I hope someday I won't have to express my love through a screen. I'll simply turn around, hold you close and tell you how much you mean to me."]` },
      ],
    },
    {
      title: 'OUR DREAMS', type: 'dreams',
      items: [
        { src: 'photos/jagannath.jpg', caption: 'A Journey Blessed by Love', message: 'Someday, I want us to stand before Lord Jagannath together, seek blessings, and make a beautiful memory that stays with us forever.' },
        { src: 'photos/adventure.jpg', caption: 'Our Switzerland Dream 🇨🇭', message: 'I imagine us exploring Switzerland, surrounded by mountains, snow, and beautiful views, making memories in a place we have always dreamed of visiting.' },
        { src: 'photos/us.jpg', caption: 'Our Little Bench 🌅', message: 'I do not need a fancy destination. I just want to sit beside you on a bench, hold your hand, and talk about everything and nothing.' },
        { src: 'photos/australia.jpg', caption: 'A New Country, Our Little World', message: 'One day, I hope we get to explore Australia together, build our dreams, and create a beautiful life filled with adventures.' },
      ],
    },
  ],

  corridorMessages: [
    'Different places, one heart.',
    'Every conversation became a memory.',
    'Every memory became something I never want to lose.',
    'One year down. So many beautiful chapters waiting for us.',
    "There's one more place I want to show you...",
  ],

  proposal: {
    intro: 'I travelled through all our memories to reach this moment...',
    saving: "There's one question I've been saving for you.",
    question: 'Will you choose me, again and again, in every lifetime? ❤️',
    noMessages: [
      'Are you really sure? 🥺',
      'My heart is requesting reconsideration.',
      'Think about all our memories! ❤️',
      'The universe is gently crying right now… 🌌',
      'That button looks shy. The other one looks very confident 😌',
      'Plot twist: YES keeps growing because it believes in us.',
      'Okay, but what if you just press YES? 🥹',
      "I'll wait. I have all the time in the world ❤️",
    ],
  },

  celebration: {
    title: 'YOU MADE MY UNIVERSE COMPLETE ❤️',
    lines: [
      'Distance may keep us in different places, but my heart will always find its way to you.',
      'Happy Birthday, my favourite human.',
      "Here's to us, our memories, and everything waiting for us.",
    ],
    replay: 'PLAY OUR STORY AGAIN ❤️',
  },
};

export default content;

// ---- helpers (no need to edit) ----
export const assetUrl = (p) => (/^(https?:|data:|blob:)/.test(p) ? p : import.meta.env.BASE_URL + p.replace(/^\//, ''));
export const allPhotos = () => content.galleries.filter((g) => g.type === 'photos').flatMap((g) => g.items);
export function itemInfo(g, item) {
  if (!item) return { title: '', message: '' };
  if (g.type === 'photos') return { title: item.caption, message: item.message };
  if (g.type === 'reasons') return { title: 'Something I love about you', message: item.text };
  return { title: item.title ?? item.caption ?? '', message: item.note ?? item.message ?? '' };
}

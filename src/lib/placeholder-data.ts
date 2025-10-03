import { PlaceHolderImages } from './placeholder-images';

export type Review = {
  id: number;
  author: string;
  avatar: string;
  rating: number;
  comment: string;
  createdAt: string;
};

export type Anime = {
  id: number;
  title: string;
  synopsis: string;
  imageUrl: string;
  imageHint: string;
  genres: string[];
  studio: string;
  releaseYear: number;
  reviews: Review[];
  avgRating: number;
  trendingScore: number;
};

const getImageUrl = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';
const getImageHint = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageHint || '';

export const animeData: Anime[] = [
  {
    id: 1,
    title: 'Echoes of Arcadia',
    synopsis: 'In a world where magic is fading, a young sorceress embarks on a quest to find the mythical land of Arcadia, a place said to hold the last vestiges of true magic. Along the way, she joins a band of adventurers, each with their own secrets.',
    imageUrl: getImageUrl('anime_poster_1'),
    imageHint: getImageHint('anime_poster_1'),
    genres: ['Fantasy', 'Adventure', 'Magic'],
    studio: 'Studio Ghibli-esque',
    releaseYear: 2023,
    reviews: [
      { id: 1, author: 'AnimeFan101', avatar: 'https://i.pravatar.cc/150?u=af101', rating: 5, comment: 'A masterpiece of storytelling and animation!', createdAt: '2023-10-26' },
      { id: 2, author: 'IsekaiLover', avatar: 'https://i.pravatar.cc/150?u=ilover', rating: 4, comment: 'Great world-building, but the pacing is a bit slow.', createdAt: '2023-10-25' },
    ],
    avgRating: 4.5,
    trendingScore: 92,
  },
  {
    id: 2,
    title: 'Cosmic Drifters',
    synopsis: 'Decades after humanity colonized the stars, a ragtag crew of a freighter ship, "The Comet", stumbles upon an ancient alien artifact that could change the fate of the galaxy. They must outrun powerful corporations and military forces who want it for themselves.',
    imageUrl: getImageUrl('anime_poster_2'),
    imageHint: getImageHint('anime_poster_2'),
    genres: ['Sci-Fi', 'Mecha', 'Space Opera'],
    studio: 'Sunrise Inc.',
    releaseYear: 2022,
    reviews: [
      { id: 3, author: 'MechaHead', avatar: 'https://i.pravatar.cc/150?u=mhead', rating: 5, comment: 'The robot designs are incredible! A must-watch for any mecha fan.', createdAt: '2023-09-15' },
    ],
    avgRating: 5,
    trendingScore: 88,
  },
  {
    id: 3,
    title: 'Sakura High Love Tune',
    synopsis: 'A shy, aspiring musician and the popular student council president are brought together by their shared secret love for a niche indie band. They form a secret bond, navigating the challenges of high school life and their budding romance.',
    imageUrl: getImageUrl('anime_poster_3'),
    imageHint: getImageHint('anime_poster_3'),
    genres: ['Romance', 'School', 'Music'],
    studio: 'Kyoto Animation',
    releaseYear: 2024,
    reviews: [],
    avgRating: 0,
    trendingScore: 75,
  },
  {
    id: 4,
    title: 'Café Whimsy',
    synopsis: 'Follows the daily lives of the eccentric staff and quirky customers of a small, charming café in a quiet corner of Tokyo. Each episode is a warm, comforting story about friendship, coffee, and finding joy in the little things.',
    imageUrl: getImageUrl('anime_poster_4'),
    imageHint: getImageHint('anime_poster_4'),
    genres: ['Slice of Life', 'Comedy'],
    studio: 'Doga Kobo',
    releaseYear: 2021,
    reviews: [
      { id: 4, author: 'SliceOfLifeGuru', avatar: 'https://i.pravatar.cc/150?u=solguru', rating: 4, comment: 'So heartwarming and relaxing.', createdAt: '2023-05-20' },
    ],
    avgRating: 4,
    trendingScore: 85,
  },
  {
    id: 5,
    title: 'Blade of the Crimson Sun',
    synopsis: 'In a world plagued by demons, a young warrior with a cursed sword seeks revenge on the demon lord who destroyed his village. He must master his cursed power without losing his humanity.',
    imageUrl: getImageUrl('anime_poster_5'),
    imageHint: getImageHint('anime_poster_5'),
    genres: ['Action', 'Shonen', 'Supernatural'],
    studio: 'Ufotable',
    releaseYear: 2023,
    reviews: [
      { id: 5, author: 'ActionJunkie', avatar: 'https://i.pravatar.cc/150?u=ajunkie', rating: 5, comment: 'Animation is god-tier! The fights are insane.', createdAt: '2023-11-01' },
      { id: 6, author: 'ShonenFan', avatar: 'https://i.pravatar.cc/150?u=sfan', rating: 4, comment: 'Classic shonen but executed perfectly.', createdAt: '2023-10-30' },
    ],
    avgRating: 4.5,
    trendingScore: 95,
  },
  {
    id: 6,
    title: 'The Ashen Veil',
    synopsis: 'A city is shrouded in a perpetual, toxic fog that twists living things into monstrous creatures. A young "Veil Diver" scours the depths of the fog for old-world relics, hoping to find a cure for his afflicted sister and uncover the origin of the fog.',
    imageUrl: getImageUrl('anime_poster_6'),
    imageHint: getImageHint('anime_poster_6'),
    genres: ['Dark Fantasy', 'Horror', 'Mystery'],
    studio: 'MAPPA',
    releaseYear: 2024,
    reviews: [
      { id: 7, author: 'HorrorBuff', avatar: 'https://i.pravatar.cc/150?u=hbuff', rating: 5, comment: 'Genuinely unsettling and atmospheric. A new horror classic.', createdAt: '2024-03-10' },
    ],
    avgRating: 5,
    trendingScore: 91,
  },
  {
    id: 7,
    title: 'Chronicles of the Last Shogun',
    synopsis: 'Set during the turbulent Bakumatsu period, a stoic ronin gets entangled in the political schemes between the declining Shogunate and the rising imperial loyalists. He must choose a side while protecting an orphan girl who holds a key to a new era.',
    imageUrl: getImageUrl('anime_poster_7'),
    imageHint: getImageHint('anime_poster_7'),
    genres: ['Historical', 'Samurai', 'Action'],
    studio: 'Wit Studio',
    releaseYear: 2022,
    reviews: [],
    avgRating: 0,
    trendingScore: 82,
  },
  {
    id: 8,
    title: 'Limit Break Spike!',
    synopsis: 'A high school volleyball team of underdogs and misfits, led by a passionate but short-statured captain, aims for the national championship. Through grueling training and intense matches, they learn the meaning of teamwork and perseverance.',
    imageUrl: getImageUrl('anime_poster_8'),
    imageHint: getImageHint('anime_poster_8'),
    genres: ['Sports', 'School', 'Shonen'],
    studio: 'Production I.G',
    releaseYear: 2020,
    reviews: [
      { id: 8, author: 'SportsAnimeFan', avatar: 'https://i.pravatar.cc/150?u=safan', rating: 5, comment: 'Haikyuu-level hype! The matches are so well animated.', createdAt: '2022-08-08' },
    ],
    avgRating: 5,
    trendingScore: 89,
  },
  {
    id: 9,
    title: 'The Enigma of Clockwork Mansion',
    synopsis: 'A brilliant but eccentric detective and his logical assistant are invited to a remote, automaton-filled mansion to solve a seemingly impossible murder. Every guest is a suspect, and the mansion itself seems to be playing a deadly game.',
    imageUrl: getImageUrl('anime_poster_9'),
    imageHint: getImageHint('anime_poster_9'),
    genres: ['Mystery', 'Detective', 'Psychological'],
    studio: 'CloverWorks',
    releaseYear: 2023,
    reviews: [
        { id: 9, author: 'MysteryMaven', avatar: 'https://i.pravatar.cc/150?u=mmaven', rating: 4, comment: 'A clever whodunnit with a great twist.', createdAt: '2023-07-19' },
    ],
    avgRating: 4,
    trendingScore: 84,
  },
  {
    id: 10,
    title: 'Starlight Dreamers',
    synopsis: 'A clumsy middle school girl discovers a magical brooch that allows her to transform into the dazzling hero "Starlight Dreamer". She must team up with other magical girls to protect the city from nightmare monsters born from peoples\' anxieties.',
    imageUrl: getImageUrl('anime_poster_10'),
    imageHint: getImageHint('anime_poster_10'),
    genres: ['Magical Girl', 'Fantasy'],
    studio: 'Toei Animation',
    releaseYear: 2022,
    reviews: [],
    avgRating: 0,
    trendingScore: 78,
  },
  {
    id: 11,
    title: 'Reborn as a Slime in Another World... Again?!',
    synopsis: 'A corporate drone, after being reincarnated as an overpowered slime in a fantasy world, finally defeats the demon king and achieves peace. Just as he\'s about to relax, he\'s hit by a truck-kun again and reincarnated into a *different* fantasy world, back to level 1, but this time as a goblin.',
    imageUrl: getImageUrl('anime_poster_11'),
    imageHint: getImageHint('anime_poster_11'),
    genres: ['Isekai', 'Comedy', 'Fantasy'],
    studio: 'Studio Bind',
    releaseYear: 2024,
    reviews: [],
    avgRating: 0,
    trendingScore: 80,
  },
  {
    id: 12,
    title: 'Mind Dive',
    synopsis: 'In the future, detectives can enter the subconscious of criminals to find clues. A rookie "Mind Diver" with a traumatic past takes on a case involving a serial killer who creates inescapable mental labyrinths, forcing the detective to confront his own demons.',
    imageUrl: getImageUrl('anime_poster_12'),
    imageHint: getImageHint('anime_poster_12'),
    genres: ['Psychological', 'Thriller', 'Sci-Fi'],
    studio: 'Madhouse',
    releaseYear: 2021,
    reviews: [
        { id: 10, author: 'PsychoFan', avatar: 'https://i.pravatar.cc/150?u=pfan', rating: 5, comment: 'Inception meets anime. Absolutely mind-bending!', createdAt: '2021-12-12' },
    ],
    avgRating: 5,
    trendingScore: 87,
  }
];

export const allGenres = [...new Set(animeData.flatMap(a => a.genres))];
export const allStudios = [...new Set(animeData.map(a => a.studio))];
export const allReleaseYears = [...new Set(animeData.map(a => a.releaseYear))].sort((a, b) => b - a);

export const watchlist = {
    watching: [animeData[1], animeData[4]],
    completed: [animeData[0], animeData[7], animeData[11]],
    planned: [animeData[2], animeData[5], animeData[6]],
};

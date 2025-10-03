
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

export const animeData: Anime[] = [
  {
    id: 1,
    title: 'Jujutsu Kaisen',
    synopsis: 'A boy swallows a cursed talisman - the finger of a demon - and becomes cursed himself. He enters a shaman\'s school to be able to locate the demon\'s other body parts and thus exorcise himself.',
    imageUrl: 'https://m.media-amazon.com/images/M/MV5BNGY4MTg3MjgtMmFkMS00ZGNjLWI3NDEtMTVlMWFiMWRhYWNlXkEyXkFqcGdeQXVyMzgxODM4NjM@._V1_FMjpg_UX1000_.jpg',
    imageHint: 'action supernatural',
    genres: ['Action', 'Supernatural', 'Shonen'],
    studio: 'MAPPA',
    releaseYear: 2020,
    reviews: [
      { id: 1, author: 'CursedEnergyFan', avatar: 'https://i.pravatar.cc/150?u=af101', rating: 5, comment: 'Peak fiction. The animation is just breathtaking.', createdAt: '2023-10-26' },
      { id: 2, author: 'GojoSatoru', avatar: 'https://i.pravatar.cc/150?u=ilover', rating: 5, comment: 'Domain Expansion!', createdAt: '2023-10-25' },
    ],
    avgRating: 5.0,
    trendingScore: 98,
  },
  {
    id: 2,
    title: 'Frieren: Beyond Journey\'s End',
    synopsis: 'An elf mage, who has lived for over a thousand years, begins a new journey to understand humanity after the death of her former adventuring companion, the hero Himmel.',
    imageUrl: 'https://m.media-amazon.com/images/M/MV5BZWZjYjMyODMtOThhYi00MDIyLThhYzctZjBiODFiMGM0MDYyXkEyXkFqcGdeQXVyMzgxODM4NjM@._V1_FMjpg_UX1000_.jpg',
    imageHint: 'fantasy adventure',
    genres: ['Adventure', 'Drama', 'Fantasy'],
    studio: 'Madhouse',
    releaseYear: 2023,
    reviews: [
      { id: 3, author: 'ElfEnjoyer', avatar: 'https://i.pravatar.cc/150?u=mhead', rating: 5, comment: 'A beautiful and melancholic story about time and relationships. A true masterpiece.', createdAt: '2023-09-15' },
    ],
    avgRating: 5,
    trendingScore: 97,
  },
  {
    id: 3,
    title: 'Oshi no Ko',
    synopsis: 'A doctor and his recently-deceased patient are reborn as twins to a famous Japanese pop idol and navigate the highs and lows of the Japanese entertainment industry as they grow up.',
    imageUrl: 'https://m.media-amazon.com/images/M/MV5BODgzY2YwY2EtY2ZhYi00Zjc5LTg3ZjItM2I5YWiteracyMDc2XkEyXkFqcGdeQXVyMTI3MDBmMzI2._V1_FMjpg_UX1000_.jpg',
    imageHint: 'drama supernatural',
    genres: ['Drama', 'Supernatural', 'Reincarnation'],
    studio: 'Doga Kobo',
    releaseYear: 2023,
    reviews: [],
    avgRating: 0,
    trendingScore: 95,
  },
  {
    id: 4,
    title: 'Attack on Titan',
    synopsis: 'In a world where humanity resides within enormous walled cities to protect themselves from giant man-eating humanoids known as Titans, a young man vows to exterminate the Titans after they bring about the destruction of his hometown and the death of his mother.',
    imageUrl: 'https://m.media-amazon.com/images/M/MV5BNDFmZjgyMTEtYTk5MC00NmY0LWJhZjktOWY2MzI5YjkzODNlXkEyXkFqcGdeQXVyMTI3MDBmMzI2._V1_FMjpg_UX1000_.jpg',
    imageHint: 'action dark',
    genres: ['Action', 'Dark Fantasy', 'Post-apocalyptic'],
    studio: 'Wit Studio & MAPPA',
    releaseYear: 2013,
    reviews: [
      { id: 4, author: 'ScoutRegiment', avatar: 'https://i.pravatar.cc/150?u=solguru', rating: 5, comment: 'An absolute epic from start to finish. A must-watch.', createdAt: '2023-05-20' },
    ],
    avgRating: 5,
    trendingScore: 94,
  },
  {
    id: 5,
    title: 'Chainsaw Man',
    synopsis: 'Following a betrayal, a young man left for dead is reborn as a powerful devil-human hybrid after merging with his pet devil and is soon enlisted into an organization dedicated to hunting devils.',
    imageUrl: 'https://m.media-amazon.com/images/M/MV5BZjY5MDFhZTgtOGVhMi00NTg5LWFmY2EtYmQ2YjUzMDE0NjE5XkEyXkFqcGdeQXVyMTI3MDBmMzI2._V1_FMjpg_UX1000_.jpg',
    imageHint: 'action horror',
    genres: ['Action', 'Dark Fantasy', 'Comedy Horror'],
    studio: 'MAPPA',
    releaseYear: 2022,
    reviews: [
      { id: 5, author: 'PochitaFan', avatar: 'https://i.pravatar.cc/150?u=ajunkie', rating: 5, comment: 'Wild, bloody, and hilarious. There\'s nothing else like it.', createdAt: '2023-11-01' },
      { id: 6, author: 'MakimaSimp', avatar: 'https://i.pravatar.cc/150?u=sfan', rating: 4, comment: 'Great action, but the story is chaotic.', createdAt: '2023-10-30' },
    ],
    avgRating: 4.5,
    trendingScore: 96,
  },
  {
    id: 6,
    title: 'Spy x Family',
    synopsis: 'A spy on an undercover mission gets married and adopts a child, not knowing that the woman he married is an assassin, and the child he\'s adopted is a telepath.',
    imageUrl: 'https://m.media-amazon.com/images/M/MV5BZWMy5Y2U2My0zZTNhLTg2MmYtYjY1M2MyZmQ3N2RjXkEyXkFqcGdeQXVyMzgxODM4NjM@._V1_FMjpg_UX1000_.jpg',
    imageHint: 'comedy spy',
    genres: ['Action', 'Comedy', 'Spy'],
    studio: 'Wit Studio & CloverWorks',
    releaseYear: 2022,
    reviews: [
      { id: 7, author: 'WakuWaku', avatar: 'https://i.pravatar.cc/150?u=hbuff', rating: 5, comment: 'The most wholesome and hilarious show I have ever seen. Anya is a treasure.', createdAt: '2024-03-10' },
    ],
    avgRating: 5,
    trendingScore: 93,
  },
  {
    id: 7,
    title: 'Demon Slayer: Kimetsu no Yaiba',
    synopsis: 'A young man becomes a demon slayer after his family is slaughtered and his younger sister is turned into a demon.',
    imageUrl: 'https://m.media-amazon.com/images/M/MV5BNG7FMDM3ZTItZWMPhilLTg5NzAtUDEyVisualZDA3MDM0XkEyXkFqcGdeQXVyMzgxODM4NjM@._V1_FMjpg_UX1000_.jpg',
    imageHint: 'action fantasy',
    genres: ['Action', 'Dark Fantasy', 'Adventure'],
    studio: 'Ufotable',
    releaseYear: 2019,
    reviews: [],
    avgRating: 0,
    trendingScore: 92,
  },
  {
    id: 8,
    title: 'Mushoku Tensei: Jobless Reincarnation',
    synopsis: 'A 34-year-old underachiever gets reincarnated into a fantasy world as a newborn baby. He retains his memories and knowledge from his past life and resolves to live a fulfilling life without regrets.',
    imageUrl: 'https://m.media-amazon.com/images/M/MV5BMGRkOGDManageYjEtM2U5YS00N2YyLTg3YjktOThlNmVjOThlMmRiXkEyXkFqcGdeQXVyMzgxODM4NjM@._V1_FMjpg_UX1000_.jpg',
    imageHint: 'isekai fantasy',
    genres: ['Isekai', 'Fantasy', 'Adventure'],
    studio: 'Studio Bind',
    releaseYear: 2021,
    reviews: [
      { id: 8, author: 'IsekaiFanatic', avatar: 'https://i.pravatar.cc/150?u=safan', rating: 5, comment: 'The gold standard for isekai anime. World-building is top-notch.', createdAt: '2022-08-08' },
    ],
    avgRating: 5,
    trendingScore: 89,
  },
  {
    id: 9,
    title: 'Vinland Saga',
    synopsis: 'A young boy named Thorfinn finds himself in a quest for revenge against his father\'s killer. The story is set in Dane-controlled England in the early 11th century, and it features the Danish invaders of England, commonly known as Vikings.',
    imageUrl: 'https://m.media-amazon.com/images/M/MV5BMWYwMWQxMmUtNjU3MS00Y2ZkLThjVerifyY2EtYjY4YjFladvancemsXkEyXkFqcGdeQXVyMzgxODM4NjM@._V1_FMjpg_UX1000_.jpg',
    imageHint: 'historical adventure',
    genres: ['Historical', 'Adventure', 'Seinen'],
    studio: 'Wit Studio & MAPPA',
    releaseYear: 2019,
    reviews: [
        { id: 9, author: 'VikingEnjoyer', avatar: 'https://i.pravatar.cc/150?u=mmaven', rating: 5, comment: 'A profound story about revenge, peace, and what it means to be a true warrior. Season 2 is a masterpiece.', createdAt: '2023-07-19' },
    ],
    avgRating: 5,
    trendingScore: 88,
  },
  {
    id: 10,
    title: 'Bocchi the Rock!',
    synopsis: 'A lonely and socially anxious girl starts learning to play the guitar in hopes of making friends. Her life begins to change after she is invited to join a band.',
    imageUrl: 'https://m.media-amazon.com/images/M/MV5BZDg0MDM0OGItZjM4Yy00OTU0LWI5ODYtMGUxYjdlMississippiXkEyXkFqcGdeQXVyMzgxODM4NjM@._V1_FMjpg_UX1000_.jpg',
    imageHint: 'music comedy',
    genres: ['Comedy', 'Music', 'Slice of Life'],
    studio: 'CloverWorks',
    releaseYear: 2022,
    reviews: [],
    avgRating: 0,
    trendingScore: 85,
  },
  {
    id: 11,
    title: 'Cyberpunk: Edgerunners',
    synopsis: 'In a dystopia riddled with corruption and cybernetic implants, a talented but reckless street kid strives to become a mercenary outlaw — an edgerunner.',
    imageUrl: 'https://m.media-amazon.com/images/M/MV5BYzRjOTHandE0Yy00jYaaLTg2MDYtYjRjY2RjMGVkMGIwXkEyXkFqcGdeQXVyMzgxODM4NjM@._V1_FMjpg_UX1000_.jpg',
    imageHint: 'cyberpunk action',
    genres: ['Action', 'Sci-Fi', 'Cyberpunk'],
    studio: 'Studio Trigger',
    releaseYear: 2022,
    reviews: [],
    avgRating: 0,
    trendingScore: 90,
  },
  {
    id: 12,
    title: 'Solo Leveling',
    synopsis: 'In a world where hunters, humans with magical abilities, must battle deadly monsters to protect the human race from certain annihilation, a notoriously weak hunter named Sung Jinwoo finds himself in a seemingly endless struggle for survival.',
    imageUrl: 'https://m.media-amazon.com/images/M/MV5BYjFmMjI5ZGQtYmE0NC00MTM2LWE3OTYtM2JmNTM2YjU3ZDAxXkEyXkFqcGdeQXVyMzgxODM4NjM@._V1_FMjpg_UX1000_.jpg',
    imageHint: 'action fantasy',
    genres: ['Action', 'Fantasy', 'Adventure'],
    studio: 'A-1 Pictures',
    releaseYear: 2024,
    reviews: [
        { id: 10, author: 'HunterJinwoo', avatar: 'https://i.pravatar.cc/150?u=pfan', rating: 5, comment: 'The hype is real! The power fantasy I needed.', createdAt: '2024-03-12' },
    ],
    avgRating: 5,
    trendingScore: 91,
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

    
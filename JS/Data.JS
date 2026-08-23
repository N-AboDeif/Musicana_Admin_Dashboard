const DATA = {
  tracks: [
    { id: 1, title: "Midnight Dreams", artist: "Luna Ray", album: "Nocturnal", genre: "Electronic", mood: "Chill", language: "English", duration: "4:12", plays: 245890, status: "published", cover: "http://static.photos/abstract/200x200/1" },
    { id: 2, title: "Neon Lights", artist: "Synthwave", album: "Retro Future", genre: "Synthwave", mood: "Energetic", language: "English", duration: "3:45", plays: 189340, status: "published", cover: "http://static.photos/red/200x200/2" },
    { id: 3, title: "عشق لیلی", artist: "محمد رضا", album: "غزل", genre: "Persian Pop", mood: "Romantic", language: "Persian", duration: "5:01", plays: 98210, status: "published", cover: "http://static.photos/nature/200x200/3" },
    { id: 4, title: "Amor Eterno", artist: "Carlos Vega", album: "Corazón", genre: "Latin", mood: "Passionate", language: "Spanish", duration: "3:58", plays: 312450, status: "published", cover: "http://static.photos/vintage/200x200/4" },
    { id: 5, title: "Rainy Days", artist: "Cloud Nine", album: "Horizons", genre: "Indie", mood: "Melancholy", language: "English", duration: "4:30", plays: 56780, status: "draft", cover: "http://static.photos/blue/200x200/5" },
    { id: 6, title: "Fuego", artist: "DJ Blaze", album: "Inferno", genre: "EDM", mood: "Energetic", language: "English", duration: "6:15", plays: 478900, status: "published", cover: "http://static.photos/education/200x200/6" },
    { id: 7, title: "Moonlit Sonata", artist: "Classical Dreams", album: "Nocturne", genre: "Classical", mood: "Calm", language: "Instrumental", duration: "7:42", plays: 34120, status: "published", cover: "http://static.photos/minimal/200x200/7" },
    { id: 8, title: "星空之下", artist: "李明", album: "夜曲", genre: "C-Pop", mood: "Dreamy", language: "Chinese", duration: "4:05", plays: 156780, status: "published", cover: "http://static.photos/travel/200x200/8" },
  ],
  albums: [
    { id: 1, title: "Nocturnal", artist: "Luna Ray", tracks: 12, genre: "Electronic", released: "2024-01-15", status: "published", cover: "http://static.photos/abstract/320x240/10" },
    { id: 2, title: "Retro Future", artist: "Synthwave", tracks: 10, genre: "Synthwave", released: "2024-02-20", status: "published", cover: "http://static.photos/red/320x240/11" },
    { id: 3, title: "Corazón", artist: "Carlos Vega", tracks: 14, genre: "Latin", released: "2024-03-10", status: "published", cover: "http://static.photos/vintage/320x240/12" },
    { id: 4, title: "Horizons", artist: "Cloud Nine", tracks: 8, genre: "Indie", released: "2024-04-01", status: "draft", cover: "http://static.photos/blue/320x240/13" },
    { id: 5, title: "Inferno", artist: "DJ Blaze", tracks: 15, genre: "EDM", released: "2024-03-25", status: "published", cover: "http://static.photos/technology/320x240/14" },
  ],
  artists: [
    { id: 1, name: "Luna Ray", country: "USA", genres: ["Electronic", "Ambient"], tracks: 45, monthlyListeners: 1.2, verified: true, avatar: "http://static.photos/people/200x200/20" },
    { id: 2, name: "Synthwave", country: "UK", genres: ["Synthwave", "Retro"], tracks: 32, monthlyListeners: 0.8, verified: true, avatar: "http://static.photos/people/200x200/21" },
    { id: 3, name: "Carlos Vega", country: "Spain", genres: ["Latin", "Pop"], tracks: 67, monthlyListeners: 2.1, verified: true, avatar: "http://static.photos/people/200x200/22" },
    { id: 4, name: "Cloud Nine", country: "Canada", genres: ["Indie", "Alternative"], tracks: 18, monthlyListeners: 0.3, verified: false, avatar: "http://static.photos/people/200x200/23" },
    { id: 5, name: "DJ Blaze", country: "Netherlands", genres: ["EDM", "House"], tracks: 89, monthlyListeners: 3.5, verified: true, avatar: "http://static.photos/people/200x200/24" },
    { id: 6, name: "محمد رضا", country: "Iran", genres: ["Persian Pop"], tracks: 54, monthlyListeners: 1.8, verified: true, avatar: "http://static.photos/people/200x200/25" },
  ],
  playlists: [
    { id: 1, name: "Chill Vibes", curator: "Musicana", tracks: 45, followers: 12500, type: "public", cover: "http://static.photos/nature/320x240/30" },
    { id: 2, name: "Workout Energy", curator: "Musicana", tracks: 60, followers: 28900, type: "public", cover: "http://static.photos/sport/320x240/31" },
    { id: 3, name: "Late Night Jazz", curator: "Admin", tracks: 30, followers: 5600, type: "private", cover: "http://static.photos/vintage/320x240/32" },
    { id: 4, name: "Discover Weekly", curator: "System", tracks: 30, followers: 89000, type: "public", cover: "http://static.photos/abstract/320x240/33" },
    { id: 5, name: "Romantic Evening", curator: "Musicana", tracks: 25, followers: 9800, type: "public", cover: "http://static.photos/red/320x240/34" },
  ],
  categories: {
    genres: ["Electronic", "Synthwave", "Latin", "Indie", "EDM", "Classical", "C-Pop", "Persian Pop", "Hip-Hop", "R&B", "Jazz", "Rock", "Country", "K-Pop", "Ambient"],
    moods: ["Chill", "Energetic", "Romantic", "Melancholy", "Passionate", "Calm", "Dreamy", "Happy", "Dark", "Uplifting", "Focus", "Nostalgic"],
    languages: ["English", "Spanish", "Persian", "Chinese", "Korean", "French", "Arabic", "Portuguese", "Japanese", "Hindi", "Instrumental"]
  },
  users: [
    { id: 1, name: "Alice Johnson", email: "alice@example.com", role: "Admin", status: "active", subscription: "Premium", joined: "2023-06-15", avatar: "http://static.photos/people/200x200/40", listened: 1240 },
    { id: 2, name: "Bob Smith", email: "bob@example.com", role: "Artist", status: "active", subscription: "Premium", joined: "2023-08-22", avatar: "http://static.photos/people/200x200/41", listened: 890 },
    { id: 3, name: "Carlos Mendez", email: "carlos@example.com", role: "Listener", status: "active", subscription: "Free", joined: "2024-01-10", avatar: "http://static.photos/people/200x200/42", listened: 345 },
    { id: 4, name: "Diana Prince", email: "diana@example.com", role: "Listener", status: "banned", subscription: "Free", joined: "2023-11-05", avatar: "http://static.photos/people/200x200/43", listened: 67 },
    { id: 5, name: "Erik Nordström", email: "erik@example.com", role: "Artist", status: "active", subscription: "Premium", joined: "2023-09-18", avatar: "http://static.photos/people/200x200/44", listened: 2100 },
    { id: 6, name: "Fatima Al-Rashid", email: "fatima@example.com", role: "Listener", status: "active", subscription: "Premium", joined: "2024-02-28", avatar: "http://static.photos/people/200x200/45", listened: 560 },
    { id: 7, name: "George Kim", email: "george@example.com", role: "Listener", status: "active", subscription: "Free", joined: "2024-03-12", avatar: "http://static.photos/people/200x200/46", listened: 120 },
    { id: 8, name: "Hannah Lee", email: "hannah@example.com", role: "Admin", status: "active", subscription: "Premium", joined: "2023-04-01", avatar: "http://static.photos/people/200x200/47", listened: 3400 },
],
};
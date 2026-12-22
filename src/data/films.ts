export type Film = {
  id: string;
  title: string;
  channel: "DoctorTale" | "Stillora Films";
  youtubeId: string;
  /** Horizontal focus of the artwork when only a slice of it is showing. */
  focus: string;
  /** From YouTube Studio, as last exported on 11 December 2026. */
  views?: number;
  averageWatched?: number;
};

export const films: Film[] = [
  { id: "aairpass", title: "The Banker Who Flew First Class Like a Bus", channel: "DoctorTale", youtubeId: "xJuwIaj9Urk", focus: "74%", views: 23792, averageWatched: 84 },
  { id: "platform-9", title: "The Last Song at Platform 9", channel: "Stillora Films", youtubeId: "pFXOS4hvTbQ", focus: "14%" },
  { id: "zebra-cows", title: "Why This Farmer Painted His Cows Like Zebras", channel: "DoctorTale", youtubeId: "x6-5Urjymi0", focus: "96%", views: 16900, averageWatched: 92 },
  { id: "press-your-luck", title: "The Ice Cream Driver Who Beat a “Random” Game Show", channel: "DoctorTale", youtubeId: "WcGTRMTUPDc", focus: "76%", views: 2293, averageWatched: 75 },
  { id: "biased-wheel", title: "A Family Beat the Casino Without Cheating. The Wheel Did.", channel: "DoctorTale", youtubeId: "qGKk00qLjsE", focus: "50%", views: 1458, averageWatched: 77 },
  { id: "pudding-miles", title: "Why 25-Cent Pudding Was Worth 31 Trips to Europe", channel: "DoctorTale", youtubeId: "HE8iLBKtUaY", focus: "48%", views: 4024, averageWatched: 75 },
  { id: "monopoly-scam", title: "The Security Guard Who Rigged McDonald’s Monopoly Game", channel: "DoctorTale", youtubeId: "S0w5gwZH16Y", focus: "10%" },
  { id: "storm-cone", title: "Parliament Laughed at Weather Forecasts. Then the Storm Came.", channel: "DoctorTale", youtubeId: "lxU2TH1RAYc", focus: "66%" },
  { id: "rocket-fool", title: "A Newspaper Called Him a Fool. Then His Rocket Flew.", channel: "DoctorTale", youtubeId: "d1z8EU9qlbY", focus: "6%" },
];

export const measuredFilms = films.filter((film) => film.views !== undefined);
export const measuredViews = measuredFilms.reduce((sum, film) => sum + (film.views ?? 0), 0);

export type EarlyFilm = { id: string; title: string };

export const earlyFilms: EarlyFilm[] = [
  { id: "oil-rig", title: "The Day an Oil Rig Drained an Entire Lake" },
  { id: "sea", title: "The Day the Sea Changed Sides" },
  { id: "river", title: "The River That Split an Army" },
  { id: "lock", title: "The Lock That Lied" },
  { id: "cart", title: "Nobody Wanted the First Shopping Cart" },
  { id: "ninety-nine", title: "Why Every Price Ends in 99" },
  { id: "toast", title: "Why Your Toast Always Lands Butter-Side Down" },
  { id: "fence", title: "The Millionaire Who Walled In His Neighbor" },
  { id: "microwave", title: "The Microwave That Fooled a Space Telescope" },
];

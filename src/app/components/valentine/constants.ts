export const TITLE = "Julia,";

export const AUDIO_SRC =
  "/baile_mp3/BAD BUNNY - BAILE INoLVIDABLE (Lyrics Spanish & English).mp3";
export const AUDIO_START_TIME = 132; // 2:12 (3s of music before first lyric)

export const INTRO_VIDEOS = [
  "/videos/ScreenRecording_02-06-2026 19-55-37_1.mp4",
  "/videos/ScreenRecording_02-06-2026 19-59-48_1.mp4",
  "/videos/ScreenRecording_02-06-2026 20-32-54_1.mp4",
  "/videos/ScreenRecording_02-06-2026 20-38-59_1.mp4",
];

// Timestamps are relative to AUDIO_START_TIME (0 = 2:12)
// First 3s: heart transition, then lyrics begin
// videos: indices into INTRO_VIDEOS shown with each lyric
export const INTRO_LYRICS = [
  {
    start: 3,   // 2:15
    end: 8,     // 2:20
    spanish: "La vida es una fiesta que un día termina",
    english: "Life is a party that one day ends",
    videos: [0],
  },
  {
    start: 8,   // 2:20
    end: 13,    // 2:25
    spanish: "Y fuiste tú mi baile inolvidable",
    english: "And you were my unforgettable dance",
    videos: [1],
  },
  // 2:25–2:34: music / beat break (no lyrics)
  {
    start: 22,  // 2:34
    end: 25,    // 2:37
    spanish: "No, no te puedo olvidar",
    english: "No, I can't forget you",
    videos: [2],
  },
  {
    start: 25,  // 2:37
    end: 28,    // 2:40
    spanish: "No, no te puedo borrar",
    english: "No, I can't erase you",
    videos: [3],
  },
  {
    start: 28,  // 2:40
    end: 31,    // 2:43
    spanish: "Tú me enseñaste a querer",
    english: "You taught me how to love",
    videos: [0, 1],
  },
  {
    start: 31,  // 2:43
    end: 34,    // 2:46
    spanish: "Me enseñaste a bailar",
    english: "You taught me how to dance",
    videos: [0, 1, 2, 3],
  },
] as const;

export const LINES = [
  "雖然我哋可能好遠, 雖然我好掛住你",
  "knowing that one day I'll be back by your side",
  "keeps me counting down to our next baile inolvidable.",
];

export const HIGHLIGHT_PHRASE = "baile inolvidable";

export const IMAGE_SRCS = [
  "/images/us-1.jpg",
  "/images/us-2.jpg",
  "/images/ju.MOV",
];

export const CELEBRATION_DURATION_MS = 2000;

export const STICKER_ENVELOPE_MESSAGE =
  "A little something for you to add to your sticker collection";

export const STICKER_SRCS = [
  "/images/sticker2.jpeg",
  "/images/sticker3.jpg",
  "/images/sapocancho.jpeg",
];

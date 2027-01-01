export type VideoSlot = {
  id: string;
  kind: "short" | "avatar";
  title: string;
  description: string;
  youtubeId?: string;
};

/** Placeholder slots for YouTube Shorts and AI avatar presenter videos. Add a youtubeId to embed. */
export const videoSlots: VideoSlot[] = [
  {
    id: "short-set-position",
    kind: "short",
    title: "Set position in 20 seconds",
    description: "A Shorts slot for the stance before the shot. Drop in a YouTube Shorts ID when the clip is ready.",
  },
  {
    id: "short-glove-care",
    kind: "short",
    title: "Keep the palm tacky",
    description: "Gear-care Shorts for keepers: wash, dry, and a light grip spray before kickoff.",
  },
  {
    id: "short-first-step",
    kind: "short",
    title: "First step, then the dive",
    description: "Footwork before the save. Built for a vertical YouTube Short.",
  },
  {
    id: "avatar-sharp-keeper",
    kind: "avatar",
    title: "The Sharp Keeper desk",
    description: "AI avatar presenter slot for the goalkeeper news brief. Embed the finished video here.",
  },
  {
    id: "avatar-aleks",
    kind: "avatar",
    title: "AleksDynamo training desk",
    description: "Presenter slot for the women's section: gear, sessions, and match notes.",
  },
  {
    id: "avatar-fantasy-tools",
    kind: "avatar",
    title: "Fantasy tools, no noise",
    description: "Presenter slot for free-league prep, lineup tools, and training gear.",
  },
];

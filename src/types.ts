export interface Sermon {
  id: string;
  title: string;
  topic: string;
  speaker: string;
  date: string;
  duration: string;
  audioUrl: string;
  bibleVerse: string;
  description: string;
}

export interface MinistryEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  type: 'Local' | 'Digital' | 'Community';
  description: string;
}

export interface NavLink {
  href: string;
  label: string;
}

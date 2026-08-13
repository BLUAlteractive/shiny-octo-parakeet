/**
 * The ten universes a customer can be dropped into.
 *
 * `ink` / `wash` drive the card gradient, `accent` is the foil/badge colour,
 * and `paper` is the text colour that has to sit on top of the accent.
 */
const UNIVERSES = [
  {
    id: 'rockstar',
    emoji: '🎸',
    label: 'Rock Star',
    series: 'STADIUM SERIES',
    ink: '#2a0333', wash: '#7b0f4e', accent: '#ff2d95', paper: '#12000c',
    defaultTitle: 'WORLD TOUR EDITION'
  },
  {
    id: 'athlete',
    emoji: '🏀',
    label: 'Pro Athlete',
    series: 'ROOKIE SERIES',
    ink: '#04182f', wash: '#0b4fa0', accent: '#ff8a1e', paper: '#131000',
    defaultTitle: 'ROOKIE CARD'
  },
  {
    id: 'gamer',
    emoji: '🎮',
    label: 'Video Game',
    series: 'LEVEL 99 SERIES',
    ink: '#02160f', wash: '#0a5c3a', accent: '#4dff9e', paper: '#00150c',
    defaultTitle: 'FINAL BOSS EDITION'
  },
  {
    id: 'hero',
    emoji: '🦸',
    label: 'Superhero',
    series: 'ORIGIN SERIES',
    ink: '#2b0409', wash: '#a01220', accent: '#ffc32b', paper: '#1a0d00',
    defaultTitle: 'ORIGIN STORY'
  },
  {
    id: 'movie',
    emoji: '🎬',
    label: 'Movie Star',
    series: 'MARQUEE SERIES',
    ink: '#0c0b09', wash: '#3a3227', accent: '#e8c87a', paper: '#14100a',
    defaultTitle: 'LEADING ROLE'
  },
  {
    id: 'anime',
    emoji: '🥷',
    label: 'Anime Hero',
    series: 'ARC ONE SERIES',
    ink: '#1b0630', wash: '#6b1fa8', accent: '#33e6ff', paper: '#04121a',
    defaultTitle: 'SEASON ONE'
  },
  {
    id: 'western',
    emoji: '🤠',
    label: 'Western',
    series: 'FRONTIER SERIES',
    ink: '#20100a', wash: '#7c3d1c', accent: '#e0a13c', paper: '#1a0f04',
    defaultTitle: 'MOST WANTED'
  },
  {
    id: 'seventies',
    emoji: '🕺',
    label: '70s',
    series: 'GOLD RECORD SERIES',
    ink: '#241004', wash: '#8a4310', accent: '#ffb347', paper: '#1c0d00',
    defaultTitle: 'GREATEST HITS'
  },
  {
    id: 'scifi',
    emoji: '🤖',
    label: 'Sci-Fi',
    series: 'UNIT 001 SERIES',
    ink: '#020d1c', wash: '#0d3f75', accent: '#5ee7ff', paper: '#00131c',
    defaultTitle: 'PROTOTYPE UNIT'
  },
  {
    id: 'royalty',
    emoji: '👑',
    label: 'Royalty',
    series: 'CROWN SERIES',
    ink: '#1a0629', wash: '#4b1d7a', accent: '#f2cf5b', paper: '#170f00',
    defaultTitle: 'HEIR TO THE THRONE'
  }
];

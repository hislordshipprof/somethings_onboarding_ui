import React from 'react';
import { SvgProps } from 'react-native-svg';

export type ImageSource = number | string | React.FC<SvgProps>;

// ─── Reveal Phase (Screen 2 two-stage orchestration) ─────
export enum RevealPhase {
  TextOnly = 0,
  FullContent = 1,
}

// ─── Audio Player ────────────────────────────────────────
export type AudioPlayerState = 'idle' | 'playing' | 'paused';

// ─── Shared Traits ───────────────────────────────────────
export type TraitIconKey =
  | 'moon'
  | 'heart'
  | 'music'
  | 'family'
  | 'nature';

export interface SharedTrait {
  iconKey: TraitIconKey;
  label: string;
}

// ─── Listening To (Spotify-style card) ───────────────────
export interface ListeningToData {
  title: string;
  artist: string;
  albumArtUri: number | string;
}

// ─── Weekends Card ───────────────────────────────────────
export interface WeekendsData {
  text: string;
  imageUri: number | string;
}

// ─── Mentor Profile (complete data model) ────────────────
export interface MentorProfile {
  name: string;
  subtitle: string;
  avatarUri: ImageSource;
  audioUri: number | string;
  audioDurationLabel: string;
  sharedTraits: SharedTrait[];
  workingOn: string;
  talkAboutTags: string[];
  advice: string;
  listeningTo: ListeningToData;
  upTo: string;
  weekends: WeekendsData;
}

// ─── Component Props ─────────────────────────────────────
export interface AudioPlayerProps {
  audioUri: number | string;
  durationLabel: string;
}

export interface SharedTraitsProps {
  traits: SharedTrait[];
}

export interface TagChipsProps {
  tags: string[];
}

export interface ContentCardProps {
  title: string;
  body: string;
}

export interface WeekendPhotoProps {
  text: string;
  imageUri: number | string;
}

export interface ListeningToProps {
  data: ListeningToData;
}

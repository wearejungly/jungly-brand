/*! Jungly · Copyright (c) 2026 Zarema Khalilova. Use unchanged to refer to Jungly; all other rights reserved. See LICENSE. */
// The shape of the brand data in brand.ts. The YAML files and their schemas in _tools/schemas/ are the source.

export type HueSteps = {
  means: string;
  soft: string;
  light: string;
  bright: string;
  rim: string;
  edge: string;
  deep: string;
  dark: { soft: string; deep: string };
};

export type Colors = {
  hues: Record<string, HueSteps>;
  neutral: { paper: string; surface: string; sand: string; stone: string; edge: string; muted: string; ink: string };
  neutral_dark: { night: string; surface: string; raised: string; edge: string; muted: string; text: string };
};

export type TypeStep = {
  name: string;
  rem: number;
  px: number;
  weight: number;
  line: number;
  tracking?: number;
  use: string;
};

export type TypeScale = {
  family: string;
  fallback: string[];
  weights: { body: number; bold: number; heading: number };
  files: { file: string; range: string }[];
  scale: TypeStep[];
};

export type Shadow = { y: number; blur: number; light: string; dark: string };

// Sizes are px at the default text size.
export type UI = {
  radius: { card: number; bubble: number; field: number };
  space: { section: number; cards: number; card: number; buttons: number; rows: number; chips: number };
  border: number;
  floor: number;
  target: number;
  button: number;
  shadow: { soft: Shadow; float: Shadow };
  glass: { light: number; dark: number; rim: { light: number; dark: number }; blur: number };
  glass_fill: { light: number; dark: number };
  glass_chip: number;
  blobs: { hue: string; light: string }[];
  quote: string;
};

export type Light = 'fine' | 'low' | 'high';
export type Watering = 'fine' | 'dry' | 'watered';

// A container's points are [x, y] on the 64 × 64 canvas. svg is the drawing without its <svg> element.
export type Container = {
  media: string[];
  soil: [number, number];
  face: [number, number];
  plant_scale: number;
  pot_color: boolean;
  tile: string;
  svg: string;
};

export type Brand = {
  colors: Colors;
  type: TypeScale;
  ui: UI;
  containers: Record<string, Container>;
  faces: {
    eyes: Record<string, string>;
    mouths: Record<string, string>;
    default: { light: Light; watering: Watering; eyes: string; mouth: string }[];
  };
  // base is the [x, y] point of the drawing that sits on a container's soil point.
  plants: Record<string, { look: string; base: [number, number]; svg: string }>;
  accessories: Record<string, string>;
};

/*! Jungly · Copyright (c) 2026 Zarema Khalilova. Use unchanged to refer to Jungly; all other rights reserved. See LICENSE. */
// @wearejungly/brand: the brand's data and the character builder. CSS and files are in the package's other exports.
import { BRAND } from './brand.ts';

export { BRAND, type Accessory, type ContainerName, type Hue, type PlantShape } from './brand.ts';
export { character, characterLayers, tileColor, tileHue, type CharacterProps } from './character.ts';
export type * from './types.ts';

export const colors = BRAND.colors;
export const type = BRAND.type;
export const ui = BRAND.ui;

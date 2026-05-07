/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Candidate {
  id: string;
  name: string;
  party: string;
  profession: string;
  influence: string;
  ideology: string;
  experience: string;
  biography: string;
  image: string;
  partyImage: string;
  color: string;
  secondaryColor: string;
  proposals: {
    economy: string[];
    security: string[];
    health: string[];
    education: string[];
  };
  history: {
    title: string;
    period?: string;
    description: string;
  }[];
  controversies: {
    title: string;
    description: string;
    period?: string;
    details?: string;
  }[];
}

export type View = 'inicio' | 'candidatos' | 'encuesta' | 'nosotros';

export interface Question {
  id: number;
  text: string;
}

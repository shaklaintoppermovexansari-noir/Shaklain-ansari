/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ClassLevel, Note, Quiz, ForumPost } from './types';

export const CLASSES: { value: ClassLevel; label: string; color: string }[] = [
  { value: '8', label: 'Middle School', color: 'bg-blue-500' },
  { value: '9', label: 'Foundation', color: 'bg-indigo-500' },
  { value: '10', label: 'Secondary', color: 'bg-purple-500' },
  { value: '11', label: 'Intermediate', color: 'bg-cyan-500' },
  { value: '12', label: 'Senior Secondary', color: 'bg-rose-500' },
  { value: 'NEET', label: 'Medical Track', color: 'bg-emerald-500' },
  { value: 'JEE', label: 'Engineering Main', color: 'bg-orange-500' },
  { value: 'JEE_ADVANCE', label: 'Advanced Track', color: 'bg-amber-500' },
];

export const MOCK_NOTES: Note[] = [
  {
    id: '1',
    title: 'Modern Physics - Dual Nature',
    description: 'Comprehensive notes on Wave-Particle Duality and Photoelectric effect.',
    subject: 'Physics',
    classLevel: '12',
    format: 'pdf',
    url: '#',
    pages: 42
  },
  {
    id: '2',
    title: 'Organic Chemistry: Hydrocarbons',
    description: 'Digital interactive notes for alkanes, alkenes and alkynes.',
    subject: 'Chemistry',
    classLevel: '11',
    format: 'digital',
    url: '#',
  },
  {
    id: '3',
    title: 'H.C. Verma - Concepts of Physics',
    description: 'Reference book for JEE and NEET preparation.',
    subject: 'Physics',
    classLevel: 'JEE',
    format: 'book',
    url: '#',
  }
];

export const MOCK_POSTS: ForumPost[] = [
  {
    id: '1',
    authorName: 'Aryan Sharma',
    title: 'Stuck on Rotational Dynamics problem',
    content: 'How to calculate the moment of inertia for a non-uniform rod?',
    tags: ['Physics', 'JEE', 'Class 11'],
    solved: false,
    createdAt: new Date().toISOString(),
    replyCount: 5
  },
  {
    id: '2',
    authorName: 'Sneha Gupta',
    title: 'Best strategy for NEET Biology',
    content: 'Should I focus more on NCERT or reference books?',
    tags: ['NEET', 'Biology', 'Strategy'],
    solved: true,
    createdAt: new Date().toISOString(),
    replyCount: 12
  }
];

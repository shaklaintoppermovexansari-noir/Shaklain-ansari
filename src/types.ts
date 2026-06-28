/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ClassLevel = '8' | '9' | '10' | '11' | '12' | 'NEET' | 'JEE' | 'JEE_ADVANCE';

export type MaterialFormat = 'pdf' | 'digital' | 'book';

export interface Note {
  id: string;
  title: string;
  description: string;
  subject: string;
  classLevel: ClassLevel;
  format: MaterialFormat;
  url: string;
  thumbnail?: string;
  pages?: number;
}

export interface Quiz {
  id: string;
  title: string;
  subject: string;
  classLevel: ClassLevel;
  questionCount: number;
  duration: number; // in minutes
}

export interface ForumPost {
  id: string;
  authorName: string;
  authorAvatar?: string;
  title: string;
  content: string;
  tags: string[];
  solved: boolean;
  createdAt: string;
  replyCount: number;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  class: ClassLevel;
  progress: {
    syllabus: number; // 0-100
    mockRank?: number;
    forumActivity: number;
  };
}

import { en } from './en';
import { zh } from './zh';
import { vi } from './vi';
import { ja } from './ja';
import { ko } from './ko';

export type Language = 'en' | 'zh' | 'vi' | 'ja' | 'ko';

export const translations: Record<Language, Record<string, string>> = {
  en,
  zh,
  vi,
  ja,
  ko,
};

export const languages = [
  { code: 'en' as const, label: 'English', fullLabel: 'English' },
  { code: 'zh' as const, label: '中文', fullLabel: '中文' },
  { code: 'vi' as const, label: 'Tiếng Việt', fullLabel: 'Tiếng Việt' },
  { code: 'ja' as const, label: '日本語', fullLabel: '日本語' },
  { code: 'ko' as const, label: '한국어', fullLabel: '한국어' },
];

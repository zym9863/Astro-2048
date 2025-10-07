// i18n 配置和工具函数
import zh from './zh.json';
import en from './en.json';

/**
 * 支持的语言列表
 */
export const languages = {
  zh: '中文',
  en: 'English'
};

/**
 * 默认语言
 */
export const defaultLang = 'zh';

/**
 * 所有翻译内容
 */
export const translations = {
  zh,
  en
};

/**
 * 获取指定语言的翻译内容
 * @param lang 语言代码
 * @returns 翻译对象
 */
export function getTranslations(lang: string) {
  return translations[lang as keyof typeof translations] || translations[defaultLang];
}

/**
 * 获取翻译文本的辅助函数
 * @param lang 语言代码
 * @param key 翻译键(支持点分隔的嵌套键)
 * @param params 用于替换占位符的参数
 * @returns 翻译后的文本
 */
export function t(lang: string, key: string, params?: Record<string, string | number>) {
  const trans = getTranslations(lang);
  const keys = key.split('.');
  
  let value: any = trans;
  for (const k of keys) {
    value = value?.[k];
    if (value === undefined) break;
  }
  
  if (typeof value !== 'string') {
    return key;
  }
  
  // 替换参数占位符
  if (params) {
    return Object.entries(params).reduce((text, [param, val]) => {
      return text.replace(new RegExp(`\\{${param}\\}`, 'g'), String(val));
    }, value);
  }
  
  return value;
}

/**
 * 检查语言代码是否有效
 * @param lang 语言代码
 * @returns 是否有效
 */
export function isValidLang(lang: string): boolean {
  return lang in languages;
}

/**
 * 获取语言切换的 URL
 * @param currentLang 当前语言
 * @param targetLang 目标语言
 * @returns 切换后的 URL
 */
export function getLangUrl(targetLang: string): string {
  return `/${targetLang}`;
}

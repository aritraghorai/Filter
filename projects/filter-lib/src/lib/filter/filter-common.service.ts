/**
 * Common utility functions for the filter library
 */
export class FilterCommonService {
  /**
   * Try to parse JSON string, return null if parsing fails
   */
  static tryParseJson<T>(jsonString: string): T | null {
    try {
      return JSON.parse(jsonString) as T;
    } catch {
      return null;
    }
  }

  /**
   * Try to stringify an object to JSON, return empty string if fails
   */
  static tryStringifyJson(value: any): string {
    try {
      return JSON.stringify(value);
    } catch {
      return '';
    }
  }

  /**
   * Deep clone an object
   */
  static deepClone<T>(obj: T): T {
    return JSON.parse(JSON.stringify(obj));
  }

  /**
   * Check if value is null or undefined
   */
  static isNullOrUndefined(value: any): value is null | undefined {
    return value === null || value === undefined;
  }

  /**
   * Check if string is null, undefined, or empty
   */
  static isNullOrEmpty(value: string | null | undefined): value is null | undefined | '' {
    return this.isNullOrUndefined(value) || value === '';
  }
}

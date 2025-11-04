import { DftFilterItem } from "./filter.model";

/**
 * Basic utility functions for filter management
 */

/**
 * Check if a filter should be disabled based on its basic disabled state
 * @param filter The filter to check
 * @returns true if the filter should be disabled
 */
export function isFilterDisabled(filter: DftFilterItem): boolean {
  return filter.disabled || false;
}

/**
 * Check if a value is considered "empty" or "has no value"
 * @param value The value to check
 * @returns true if value is empty/null/undefined
 */
export function hasValue(value: any): boolean {
  if (value == null || value === undefined) return false;
  if (typeof value === "string") return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === "object") return Object.keys(value).length > 0;
  return true;
}

/**
 * Format filter value for display or comparison
 * @param value The value to format
 * @returns Formatted string representation
 */
export function formatFilterValue(value: any): string {
  if (!hasValue(value)) return "";

  if (Array.isArray(value)) {
    return value.map(v => v?.label || v?.value || v).join(", ");
  }

  if (typeof value === "object" && value !== null) {
    return value.label || value.value || String(value);
  }

  return String(value);
}

/**
 * Deep clone a filter item to avoid reference issues
 * @param filter The filter to clone
 * @returns Cloned filter item
 */
export function cloneFilter(filter: DftFilterItem): DftFilterItem {
  return JSON.parse(JSON.stringify(filter));
}

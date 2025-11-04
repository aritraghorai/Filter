import { ValidatorFn } from '@angular/forms';
import { Observable } from 'rxjs';
import { TemplateRef } from '@angular/core';

export declare type DftFilterType = 'none' | 'text' | 'options' | 'compare';

export enum DftFilterCompareType {
  Eq = 'EQUAL',
  Ne = 'NOT_EQUAL',
  Gt = 'GREATER',
  Gte = 'GREATER_EQUAL',
  Lt = 'LESS',
  Lte = 'LESS_EQUAL',
  Btw = 'BETWEEN',
}

export declare type DftFilterOption = {
  value: string | number | DftFilterCompareType;
  label?: string;
  tagLabel?: string;
  order?: number;
  selected?: boolean;
  extras?: { [key: string]: any };
  parentValue?: string | number;
};

export declare type DftFilterOptionFilter = {
  pageIndex?: number;
  searchTerm?: string;
  values?: (string | number)[];
};

export declare type DftFilterItem = {
  name: string;
  type: DftFilterType;
  label: string;
  value?: any;
  tagLabel?: string;
  headerLabel?: string;
  options?: DftFilterOption[];
  stickySearch?: boolean;
  disabled?: boolean;
  hidden?: boolean;
  applied?: boolean;
  appliedOrder?: number;
  parentName?: string;
  parentValue?: string | number;
  controlMinWidth?: string;
  controlMaxWidth?: string;
  controlMinHeight?: string;
  controlMaxHeight?: string;
  inputLabel?: string;
  datePicker?: boolean;
  validators?: ValidatorFn | ValidatorFn[];
  isDynamicOptions?: boolean;
  getOptions?: (filter: DftFilterOptionFilter) => Observable<DftFilterOption[]>;
  optionsSearchable?: boolean;
  optionsPaginated?: boolean;
  optionsMultiple?: boolean;
  optionsFilter?: DftFilterOptionFilter;
  optionsPreservedSelection?: boolean;
  optionsItemTemplateRef?: TemplateRef<{
    $implicit: DftFilterOption;
    index: number;
    selected: boolean;
  }>;
  compareSelectWidth?: string;
  compareInputMaxWidth?: string;

  // Note: Dependencies and mutually exclusive filters are available as extensions
  // See filter-extensions.md for implementation requirements
};

export declare type DftFilterApplyModel = {
  name: string;
  value: any;
};

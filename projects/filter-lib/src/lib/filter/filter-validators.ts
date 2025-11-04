import { AbstractControl, ValidatorFn, ValidationErrors } from '@angular/forms';

/**
 * Custom validators for the filter library
 */
export class FilterValidators {
  /**
   * Validator that requires the control's value to be a valid number
   */
  static number(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (control.value == null || control.value === '') {
        return null; // Don't validate empty values
      }

      const value = Number(control.value);
      if (isNaN(value)) {
        return { number: { value: control.value } };
      }

      return null;
    };
  }

  /**
   * Validator that requires the control's value to be a valid integer
   */
  static integer(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (control.value == null || control.value === '') {
        return null; // Don't validate empty values
      }

      const value = Number(control.value);
      if (isNaN(value) || !Number.isInteger(value)) {
        return { integer: { value: control.value } };
      }

      return null;
    };
  }

  /**
   * Validator that requires the control's value to be greater than the specified minimum
   */
  static min(min: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (control.value == null || control.value === '') {
        return null; // Don't validate empty values
      }

      const value = Number(control.value);
      if (isNaN(value) || value < min) {
        return { min: { min, actual: control.value } };
      }

      return null;
    };
  }

  /**
   * Validator that requires the control's value to be less than the specified maximum
   */
  static max(max: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (control.value == null || control.value === '') {
        return null; // Don't validate empty values
      }

      const value = Number(control.value);
      if (isNaN(value) || value > max) {
        return { max: { max, actual: control.value } };
      }

      return null;
    };
  }

  /**
   * Validator that requires the control's value to be within a range
   */
  static range(min: number, max: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (control.value == null || control.value === '') {
        return null; // Don't validate empty values
      }

      const value = Number(control.value);
      if (isNaN(value) || value < min || value > max) {
        return { range: { min, max, actual: control.value } };
      }

      return null;
    };
  }

  /**
   * Validator that requires the control's value to be a valid date
   */
  static date(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (control.value == null || control.value === '') {
        return null; // Don't validate empty values
      }

      const date = new Date(control.value);
      if (isNaN(date.getTime())) {
        return { date: { value: control.value } };
      }

      return null;
    };
  }

  /**
   * Range validator for form groups (used for between filters)
   * @param inputOneKey - Key for the first input control
   * @param inputTwoKey - Key for the second input control
   * @param isDate - Whether the values are dates
   */
  static rangeGroup(inputOneKey: string, inputTwoKey: string, isDate = false): ValidatorFn {
    return (formGroup: AbstractControl): ValidationErrors | null => {
      const inputOne = formGroup.get(inputOneKey);
      const inputTwo = formGroup.get(inputTwoKey);

      if (!inputOne || !inputTwo || inputOne.value == null || inputTwo.value == null) {
        return null; // Don't validate if controls or values are missing
      }

      let value1: number | Date;
      let value2: number | Date;

      if (isDate) {
        value1 = new Date(inputOne.value);
        value2 = new Date(inputTwo.value);

        if (isNaN(value1.getTime()) || isNaN(value2.getTime())) {
          return null; // Let individual date validators handle invalid dates
        }
      } else {
        value1 = Number(inputOne.value);
        value2 = Number(inputTwo.value);

        if (isNaN(value1) || isNaN(value2)) {
          return null; // Let individual number validators handle invalid numbers
        }
      }

      if (value1 >= value2) {
        return { rangeGroup: { from: inputOne.value, to: inputTwo.value } };
      }

      return null;
    };
  }
}

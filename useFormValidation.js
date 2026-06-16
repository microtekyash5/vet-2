import { useState, useCallback } from 'react';

/**
 * Custom hook for form validation in the veterinary appointment booking system.
 * 
 * @param {Object} initialState - The initial values for the form fields
 * @returns {Object} Form state and handlers (values, errors, touched, handleChange, handleBlur, hasErrors)
 */
export const useFormValidation = (initialState) => {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Centralized validation logic, can be expanded for more fields
  const validateField = (name, value) => {
    let error = '';
    
    switch (name) {
      case 'phone':
        // Phone number must be exactly 10 digits
        if (!/^\d{10}$/.test(value)) {
          error = 'Phone number must be exactly 10 digits.';
        }
        break;
      case 'date':
        // Appointment date must not be in the past
        if (value) {
          const selectedDate = new Date(value);
          const today = new Date();
          // Reset time to midnight for accurate day comparison
          today.setHours(0, 0, 0, 0);
          
          if (selectedDate < today) {
            error = 'Appointment date cannot be in the past.';
          }
        } else {
          error = 'Appointment date is required.';
        }
        break;
      default:
        break;
    }
    
    return error;
  };

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    
    // Update the values state
    setValues(prevValues => ({
      ...prevValues,
      [name]: value
    }));

    // Perform validation immediately on change
    const error = validateField(name, value);
    
    // Update the errors state independently 
    setErrors(prevErrors => {
      const newErrors = { ...prevErrors };
      if (error) {
        newErrors[name] = error;
      } else {
        delete newErrors[name];
      }
      return newErrors;
    });
  }, []);

  const handleBlur = useCallback((e) => {
    const { name } = e.target;
    // Set the touched state when the field loses focus
    setTouched(prevTouched => ({
      ...prevTouched,
      [name]: true
    }));
  }, []);

  // Compute a boolean flag to disable the Submit button if any errors exist
  const hasErrors = Object.keys(errors).length > 0;

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    hasErrors
  };
};

export default useFormValidation;

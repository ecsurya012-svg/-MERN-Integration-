import { useState } from 'react';
import { getErrorMessage, getFieldErrors } from '../api/api.js';

/**
 * Form state, validation and submit handling shared by all three forms.
 * `rules` maps a field name to a function that returns an error message or ''.
 */
export default function useForm(initialValues, rules, onSubmit) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const check = (field, allValues) => rules[field]?.(allValues[field], allValues) || '';

  const handleChange = (event) => {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);
    setFormError('');

    // Once an error is showing, re-check while the user types.
    setErrors((current) => {
      const next = { ...current };
      if (next[name]) next[name] = check(name, nextValues);
      if (name === 'password' && next.confirmPassword) {
        next.confirmPassword = check('confirmPassword', nextValues);
      }
      return next;
    });
  };

  // Check a field when the user leaves it, but not if they left it empty.
  const handleBlur = (event) => {
    const { name, value } = event.target;
    if (value) setErrors((current) => ({ ...current, [name]: check(name, values) }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;

    const found = {};
    Object.keys(rules).forEach((field) => {
      const message = check(field, values);
      if (message) found[field] = message;
    });
    setErrors(found);
    setFormError('');

    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      form.elements.namedItem(firstInvalid)?.focus();
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit(values);
    } catch (error) {
      // Show messages sent back by the server.
      setErrors(getFieldErrors(error));
      setFormError(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  // Props every input needs.
  const field = (name) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: handleChange,
    onBlur: handleBlur,
  });

  return { field, handleSubmit, formError, submitting };
}

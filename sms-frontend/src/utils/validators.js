// Frontend validation. Every function returns an error message,
// or an empty string "" when the value is valid.

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_REGEX = /^[A-Za-z][A-Za-z\s.'-]{1,99}$/;
const PHONE_REGEX = /^[0-9+\-\s]{7,20}$/;
const COURSE_CODE_REGEX = /^[A-Za-z0-9-]{2,20}$/;

export const validateName = (value) => {
  const v = value.trim();
  if (!v) return "Name is required";
  if (!NAME_REGEX.test(v)) return "Name must be 2 to 100 letters (spaces, . ' - allowed)";
  return "";
};

export const validateEmail = (value) => {
  const v = value.trim();
  if (!v) return "Email is required";
  if (!EMAIL_REGEX.test(v)) return "Please enter a valid email address";
  return "";
};

export const validatePassword = (value) => {
  if (!value) return "Password is required";
  if (value.length < 6) return "Password must be at least 6 characters";
  if (!/[A-Za-z]/.test(value) || !/\d/.test(value)) return "Password must contain at least one letter and one number";
  return "";
};

export const validatePhone = (value) => {
  const v = value.trim();
  if (v && !PHONE_REGEX.test(v)) return "Phone must be 7 to 20 digits (+, - and spaces allowed)";
  return "";
};

export const validateCourseName = (value) => {
  const v = value.trim();
  if (!v) return "Course name is required";
  if (v.length < 2 || v.length > 150) return "Course name must be 2 to 150 characters";
  return "";
};

export const validateCourseCode = (value) => {
  const v = value.trim();
  if (!v) return "Course code is required";
  if (!COURSE_CODE_REGEX.test(v)) return "Course code must be 2 to 20 letters, numbers or -";
  return "";
};

// Remove empty messages so we only keep the fields that have an error
export const onlyErrors = (errors) =>
  Object.fromEntries(Object.entries(errors).filter(([, message]) => message));

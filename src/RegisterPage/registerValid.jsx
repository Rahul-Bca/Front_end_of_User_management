export function validateRegister(name, email, mobile) {
  const errors = {};

  // Name validation
  if (!name.trim()) {
    errors.name = "Full name is required.";
  }

  // Email validation
  if (!email.trim()) {
    errors.email = "Email is required.";
  } else if (!/\S+@\S+\.\S+/.test(email)) {
    errors.email = "Email is invalid.";
  }

  // Mobile number validation
  if (!mobile.trim()) {
    errors.mobile = "Mobile number is required.";
  } else if (!/^\d{10}$/.test(mobile)) {
    errors.mobile = "Mobile number must be exactly 10 digits.";
  }

  return errors;
}

const validateLead = ({ name, phone }) => {
  const errors = [];

  if (!name || name.trim().length < 2) {
    errors.push('Name must be at least 2 characters');
  }

  if (!phone) {
    errors.push('Phone number is required');
  } else {
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      errors.push('Phone number must be between 7 and 15 digits');
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

module.exports = { validateLead };

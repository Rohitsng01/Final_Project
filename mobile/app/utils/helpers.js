/**
 * Validation Functions
 */

export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const validatePassword = (password) => {
  return password.length >= 6;
};

export const validatePhone = (phone) => {
  const regex = /^[0-9]{10}$/;
  return regex.test(phone.replace(/[^\d]/g, ''));
};

export const validateForm = (data, fields) => {
  const errors = {};

  fields.forEach(field => {
    if (field === 'email' && !validateEmail(data.email)) {
      errors.email = 'Please enter a valid email address';
    }
    if (field === 'password' && !validatePassword(data.password)) {
      errors.password = 'Password must be at least 6 characters';
    }
    if (field === 'phone' && !validatePhone(data.phone)) {
      errors.phone = 'Please enter a valid phone number';
    }
    if (!data[field] || data[field].trim() === '') {
      errors[field] = `${field.charAt(0).toUpperCase() + field.slice(1)} is required`;
    }
  });

  return errors;
};

/**
 * String Formatting Functions
 */

export const formatPrice = (price) => {
  return `₹${Number(price).toFixed(2)}`;
};

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const formatDateTime = (date) => {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

/**
 * Array/Object Utilities
 */

export const groupBy = (array, key) => {
  return array.reduce((result, item) => {
    const group = item[key];
    if (!result[group]) {
      result[group] = [];
    }
    result[group].push(item);
    return result;
  }, {});
};

export const calculateTotal = (items, priceKey = 'price', quantityKey = 'quantity') => {
  return items.reduce((total, item) => {
    return total + (item[priceKey] * item[quantityKey]);
  }, 0);
};

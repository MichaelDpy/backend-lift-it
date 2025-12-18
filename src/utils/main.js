// File: src/utils/main.js
export const validasiEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validasiPassword = (password) => {
  return password.length >= 8;
};
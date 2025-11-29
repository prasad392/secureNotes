
import CryptoJS from 'crypto-js';

const SECRET_KEY = CryptoJS.enc.Utf8.parse('12345678901234567890123456789012'); // 32 chars for AES-256
const IV = CryptoJS.enc.Utf8.parse('1234567890123456'); // 16 chars for AES block size

export const encryptText = (text: string): string => {
  const encrypted = CryptoJS.AES.encrypt(text, SECRET_KEY, { iv: IV });
  return encrypted.toString();
};

export const decryptText = (cipherText: string): string => {
  const bytes = CryptoJS.AES.decrypt(cipherText, SECRET_KEY, { iv: IV });
  return bytes.toString(CryptoJS.enc.Utf8);
};

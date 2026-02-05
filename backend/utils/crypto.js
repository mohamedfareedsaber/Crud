const CryptoJS = require('crypto-js');

const encryptText = (text, secret) => CryptoJS.AES.encrypt(text, secret).toString();
const decryptText = (cipher, secret) => CryptoJS.AES.decrypt(cipher, secret).toString(CryptoJS.enc.Utf8);

module.exports = { encryptText, decryptText };

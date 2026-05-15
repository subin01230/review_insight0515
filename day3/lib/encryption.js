/**
 * =========================================
 * lib/encryption.js
 * =========================================
 * 사용자의 민감한 데이터를 데이터베이스에 저장하기 전 
 * AES-256-CBC 알고리즘으로 암호화하는 유틸리티입니다.
 */

const crypto = require('crypto');
require('dotenv').config();

// 환경변수에서 암호화 키를 가져옵니다.
const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY; 
const IV_LENGTH = 16; // AES 알고리즘을 위한 초기화 벡터(IV) 길이

/**
 * 텍스트를 암호화하는 함수입니다.
 * @param {string} text - 암호화할 원본 텍스트
 * @returns {string} - "iv:암호화된데이터" 형태의 문자열
 */
function encrypt(text) {
  if (!ENCRYPTION_KEY) {
    throw new Error('ENCRYPTION_KEY가 .env 파일에 설정되어 있지 않습니다.');
  }

  // 매번 새로운 IV를 생성하여 보안성을 높입니다.
  const iv = crypto.randomBytes(IV_LENGTH);
  
  // 암호화 객체 생성
  const cipher = crypto.createCipheriv('aes-256-cbc', Buffer.from(ENCRYPTION_KEY, 'hex'), iv);
  
  // 데이터 암호화
  let encrypted = cipher.update(text);
  encrypted = Buffer.concat([encrypted, cipher.final()]);

  // "IV:데이터" 형태로 저장해야 나중에 복호화할 때 IV를 알 수 있습니다.
  return iv.toString('hex') + ':' + encrypted.toString('hex');
}

/**
 * 암호화된 텍스트를 다시 원본으로 복구하는 함수입니다. (필요 시 사용)
 * @param {string} text - 암호화된 데이터 (iv:data 형태)
 * @returns {string} - 복호화된 원본 텍스트
 */
function decrypt(text) {
  const textParts = text.split(':');
  const iv = Buffer.from(textParts.shift(), 'hex');
  const encryptedText = Buffer.from(textParts.join(':'), 'hex');
  
  const decipher = crypto.createDecipheriv('aes-256-cbc', Buffer.from(ENCRYPTION_KEY, 'hex'), iv);
  
  let decrypted = decipher.update(encryptedText);
  decrypted = Buffer.concat([decrypted, decipher.final()]);

  return decrypted.toString();
}

module.exports = { encrypt, decrypt };

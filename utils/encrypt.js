const crypto = require('crypto');

const ALGORITHM = 'aes-256-gcm';
// IMPORTANT: Store this key securely. Use a 32-byte (256-bit) key.
// It's best to load this from environment variables.
const key = Buffer.from(process.env.ENCRYPTION_KEY, 'hex');

if (key.length !== 32) {
    throw new Error('Invalid key length. ENCRYPTION_KEY must be a 64-character hex string (32 bytes).');
}

function encrypt(text) {
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv(ALGORITHM, key, iv);
    const encrypted = Buffer.concat([cipher.update(text, 'utf8'), cipher.final()]);
    const authTag = cipher.getAuthTag();

    return {
        iv: iv.toString('hex'),
        encryptedData: encrypted.toString('hex'),
        authTag: authTag.toString('hex'),
    };
}

module.exports = encrypt;
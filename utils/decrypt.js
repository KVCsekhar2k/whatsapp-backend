const crypto = require('crypto');

const ALGORITHM = 'aes-256-gcm';
const key = Buffer.from(process.env.ENCRYPTION_KEY, 'hex');

if (key.length !== 32) {
    throw new Error('Invalid key length. ENCRYPTION_KEY must be a 64-character hex string (32 bytes).');
}

function decrypt(encryptedData, iv, authTag) {
    const decipher = crypto.createDecipheriv(ALGORITHM, key, Buffer.from(iv, 'hex'));
    decipher.setAuthTag(Buffer.from(authTag, 'hex'));
    const decrypted = Buffer.concat([decipher.update(Buffer.from(encryptedData, 'hex')), decipher.final()]);
    return decrypted.toString('utf8');
}

module.exports = decrypt;
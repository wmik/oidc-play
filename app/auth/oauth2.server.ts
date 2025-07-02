import crypto from 'node:crypto';

export function generateClientId(): string {
  return crypto.randomBytes(16).toString('hex');
}

export function generateClientSecret(): string {
  return crypto.randomBytes(64).toString('base64url');
}

export function generateToken(length: number = 256): string {
  return crypto.randomBytes(length).toString('base64url');
}

export function generateCode(length: number = 32): string {
  return crypto.randomBytes(length).toString('hex').slice(0, length);
}

export function generateVerifier(length: number = 32): string {
  return crypto.randomBytes(length).toString('base64url');
}

export function generateChallenge(verifier: string, method = 'S256'): string {
  if (method === 'S256') {
    return crypto
      .createHash('sha256')
      .update(verifier, 'utf8')
      .digest('base64url');
  }

  if (method === 'plain') {
    return verifier;
  }

  throw new Error(`Unsupported method: ${method}`);
}

export function generateState(length: number = 16): string {
  return crypto.randomBytes(length).toString('hex').slice(0, length);
}

export function generateNonce(length: number = 16): string {
  return crypto.randomBytes(length).toString('hex').slice(0, length);
}

export function verifyChallenge(
  verifier: string,
  challenge: string,
  method = 'S256'
): boolean {
  return generateChallenge(verifier, method) === challenge;
}

export function generateRSAJWK() {
  let { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
    modulusLength: 2048,
    publicKeyEncoding: {
      type: 'spki',
      format: 'pem'
    },
    privateKeyEncoding: {
      type: 'pkcs8',
      format: 'pem'
    }
  });

  // Convert to JWK format
  let publicJWK = crypto.createPublicKey(publicKey).export({ format: 'jwk' });
  let privateJWK = crypto
    .createPrivateKey(privateKey)
    .export({ format: 'jwk' });

  // Add additional JWK properties
  let keyId = crypto.randomBytes(16).toString('hex');

  publicJWK.kid = keyId;
  publicJWK.use = 'sig';
  publicJWK.alg = 'RS256';

  privateJWK.kid = keyId;
  privateJWK.use = 'sig';
  privateJWK.alg = 'RS256';

  return { publicJWK, privateJWK };
}

export function generateECJWK() {
  let { publicKey, privateKey } = crypto.generateKeyPairSync('ec', {
    namedCurve: 'prime256v1', // P-256
    publicKeyEncoding: {
      type: 'spki',
      format: 'pem'
    },
    privateKeyEncoding: {
      type: 'pkcs8',
      format: 'pem'
    }
  });

  let publicJWK = crypto.createPublicKey(publicKey).export({ format: 'jwk' });
  let privateJWK = crypto
    .createPrivateKey(privateKey)
    .export({ format: 'jwk' });

  let keyId = crypto.randomBytes(16).toString('hex');

  publicJWK.kid = keyId;
  publicJWK.use = 'sig';
  publicJWK.alg = 'ES256';

  privateJWK.kid = keyId;
  privateJWK.use = 'sig';
  privateJWK.alg = 'ES256';

  return { publicJWK, privateJWK };
}

export function generateJWKS() {
  let { publicJWK: rsaPublic } = generateRSAJWK();
  let { publicJWK: ecPublic } = generateECJWK();

  return {
    keys: [rsaPublic, ecPublic]
  };
}

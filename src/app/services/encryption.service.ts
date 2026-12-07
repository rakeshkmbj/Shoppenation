
import { Injectable } from '@angular/core';
import * as forge from 'node-forge';

@Injectable({
  providedIn: 'root'
})
export class EncryptionService {

  private publicKeyPem = `-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAm9pOiYKDmbmtykto5X7f
U7sMl6XHdZWrEL6qrlnFJq3879SToG6MF3fB4NPKNs8Ycxet9n7nn0kMLOmJawy3
938cknxqNUcvn8Xi6sDKJgKzMNdncv+60s+dUBs6CaMoOfzhVFTgaG0KNMRtVyuX
9T8DTRF+oweHkELYo4Wgoc++2IkXK4FRWv/qn2LMEiuBfOTUmwYqByGFYhxa4sbe
rpXJ9HCZUPEYR3/pRYcgxLQYzkWb4VQnwIf4vqRDOOfQMo8BMVM8pJ2F/k+mWmaL
KOOKDUfcvhm4bEFxCl2hMM4f7r0zA52kdSvUrplsTG3X2lPoogC/agqh1IqSXqZ7
WwIDAQAB
-----END PUBLIC KEY-----`;

  encryptPassword(password: string): string {

    const publicKey = forge.pki.publicKeyFromPem(
      this.publicKeyPem
    );

    const encrypted = publicKey.encrypt(
      forge.util.encodeUtf8(password),
      'RSA-OAEP',
      {
        md: forge.md.sha256.create(),
        mgf1: {
          md: forge.md.sha256.create()
        }
      }
    );

    return forge.util.encode64(encrypted);
  }
}

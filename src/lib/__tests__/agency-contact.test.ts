/// <reference types="bun" />
import { describe, expect, test } from 'bun:test';
import { SITE } from '../seo';
import { toLangPath } from '../i18n';

describe('agency contact rules', () => {
  test('agency phone is the owner-required number', () => {
    expect(SITE.phone).toBe('+17027663394');
  });
  test('Las Vegas office uses the owner-required number', () => {
    expect(SITE.addresses[0]?.telephone).toBe('+17027663394');
  });
  test('agency email is the owner-required email', () => {
    expect(SITE.email).toBe('roni@xprtinsurance.com');
  });
  test('Privacy Policy has an English/Spanish mirror', () => {
    expect(toLangPath('/privacy-policy', 'es')).toBe('/es/privacy-policy');
    expect(toLangPath('/es/privacy-policy', 'en')).toBe('/privacy-policy');
  });
  test('Terms and Conditions has an English/Spanish mirror', () => {
    expect(toLangPath('/terms-and-conditions', 'es')).toBe('/es/terms-and-conditions');
    expect(toLangPath('/es/terms-and-conditions', 'en')).toBe('/terms-and-conditions');
  });
});

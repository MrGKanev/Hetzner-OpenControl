// NOTE: Biometrics is temporarily disabled (stubbed out) while the crash is investigated.
// The full implementation tests will be restored when biometrics is re-enabled.
// See src/services/biometrics.ts for the TEMP stubs.

import { getBiometricType, authenticateWithBiometrics } from '../../src/services/biometrics';

describe('getBiometricType (stub)', () => {
  it('always returns "none" while biometrics is disabled', async () => {
    expect(await getBiometricType()).toBe('none');
  });
});

describe('authenticateWithBiometrics (stub)', () => {
  it('always returns false while biometrics is disabled', async () => {
    expect(await authenticateWithBiometrics('Unlock')).toBe(false);
  });
});

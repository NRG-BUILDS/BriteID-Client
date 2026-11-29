import type { VerifyKind } from '../types';

export const verificationKinds: VerifyKind[] = ['NIN', 'Share code', 'Phone', 'Demography'];

export const endpoints: Record<VerifyKind, string> = {
  NIN: '/v1/verify/raw-nin',
  'Share code': '/v1/verify/sharecode',
  Phone: '/v1/verify/phone-verification',
  Demography: '/v1/verify/demography-search',
};


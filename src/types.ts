export type VerifyKind = 'NIN' | 'Share code' | 'Phone' | 'Demography';
export type KeyMode = 'Sandbox' | 'Live';

export type ApiKey = {
  id: string;
  name: string;
  prefix: string;
  mode: KeyMode;
  scopes: VerifyKind[];
  created: string;
  lastUsed: string;
  active: boolean;
};

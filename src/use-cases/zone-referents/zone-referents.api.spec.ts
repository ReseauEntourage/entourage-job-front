// eslint-disable-next-line import-x/no-named-as-default
import expect from 'expect';
import { getInvalidField, ZoneReferentSaveError } from './zone-referents.api';

describe('getInvalidField', () => {
  it('points at the contact email on INVALID_CONTACT_EMAIL', () => {
    expect(getInvalidField('INVALID_CONTACT_EMAIL')).toBe(
      ZoneReferentSaveError.INVALID_EMAIL
    );
  });

  it('points at the referent on INVALID_REFERENT', () => {
    expect(getInvalidField('INVALID_REFERENT')).toBe(
      ZoneReferentSaveError.INVALID_REFERENT
    );
  });

  it('reports an unknown line or a missing code as a failure', () => {
    expect(getInvalidField('UNKNOWN_LINE')).toBe(ZoneReferentSaveError.FAILED);
    expect(getInvalidField(undefined)).toBe(ZoneReferentSaveError.FAILED);
  });
});

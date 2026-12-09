import { useEffect, useState } from 'react';
import { PasswordPolicy } from '@/src/api/types';
import { getLoadedPasswordPolicy, loadPasswordPolicy } from './passwordPolicy';

export type PasswordPolicyStatus = 'loading' | 'loaded' | 'unavailable';

/** The password rule served by the API, fetched once per session */
export function usePasswordPolicy(): {
  policy: PasswordPolicy | null;
  status: PasswordPolicyStatus;
} {
  const [policy, setPolicy] = useState(getLoadedPasswordPolicy);
  const [status, setStatus] = useState<PasswordPolicyStatus>(
    policy ? 'loaded' : 'loading'
  );

  useEffect(() => {
    if (policy) {
      return;
    }
    let isMounted = true;
    loadPasswordPolicy().then((loaded) => {
      if (isMounted) {
        setPolicy(loaded);
        setStatus(loaded ? 'loaded' : 'unavailable');
      }
    });
    return () => {
      isMounted = false;
    };
  }, [policy]);

  return { policy, status };
}

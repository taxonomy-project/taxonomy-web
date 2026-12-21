import { cookies } from 'next/headers';
import { webAuthClient } from '@/lib/supabase-auth';
import { ROUTES } from '@/lib/routes';
import {
  returnCookie,
  shoppingReturn,
  successPath,
  withReturn,
} from '@/features/account/navigation';

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const jar = await cookies();
  const target = shoppingReturn(jar.get(returnCookie)?.value);
  const code = params.get('code');
  const flowId = params.get('sb_flow_id');
  let destination = withReturn(ROUTES.ACCOUNT, target);
  let reason = 'invalid';
  if (code && !params.has('error')) {
    try {
      const client = await webAuthClient();
      if (client) {
        const { data, error } = await client.auth.exchangeCodeForSession(
          code,
          flowId ? { flowId } : undefined,
        );
        if (!error && data.session && data.user) {
          jar.delete(returnCookie);
          destination = withReturn(successPath, target);
          reason = '';
        } else if (
          error?.code === 'pkce_code_verifier_not_found' ||
          error?.name === 'AuthPKCECodeVerifierMissingError'
        )
          reason = 'browser';
      }
    } catch {
      reason = 'retry';
    }
  }
  if (reason)
    destination +=
      (destination.includes('?') ? '&' : '?') + 'confirmation=' + reason;
  return new Response(null, {
    status: 303,
    headers: {
      Location: destination,
      'Cache-Control': 'private, no-store',
      'Referrer-Policy': 'no-referrer',
    },
  });
}

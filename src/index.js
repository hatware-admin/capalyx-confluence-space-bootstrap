// src/index.js
import Resolver from '@forge/resolver';
import api, { route } from '@forge/api';

const resolver = new Resolver();

resolver.define('runBootstrap', async ({ payload }) => {
  const mode = payload?.mode || 'dry';
  const dryRun = mode === 'dry';

  // TODO: plug in your full Capalyx space/page logic here
  // (create space, upsert Home + child pages, labels, etc.)

  return {
    ok: true,
    dryRun,
    spaceKey: 'CPX',
    actions: [
      { page: 'Home', action: dryRun ? 'would-update' : 'updated' },
      // add more actions later when you wire real logic
    ]
  };
});

export const handler = resolver.getDefinitions();
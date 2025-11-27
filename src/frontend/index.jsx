// src/frontend/index.jsx
import React, { useState } from 'react';
import ForgeReconciler, {
  Stack,
  Heading,
  Text,
  Button,
  SectionMessage,
} from '@forge/react';
import { invoke } from '@forge/bridge';

const App = () => {
  const [mode, setMode] = useState('dry'); // 'dry' or 'real'
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const run = async () => {
    setLoading(true);
    setError(null);

    try {
      // This must match your resolver key
      const res = await invoke('runBootstrap', { mode });
      setResult(res);
    } catch (e) {
      setError(e.message || String(e));
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const modeLabel =
    mode === 'dry'
      ? 'Dry run (no changes will be written)'
      : 'Real run (changes will be applied to the space)';

  const buttonLabel =
    loading ? 'Running…' : mode === 'dry' ? 'Run DRY bootstrap' : 'Run REAL bootstrap';

  return (
    <Stack space="space.400">
      <Heading as="h1">Capalyx Space Bootstrap v2</Heading>

      <Text>
        This tool calls a Forge resolver that bootstraps the Capalyx Confluence space. Use
        DRY mode first to preview actions, then REAL mode to apply them.
      </Text>

      <SectionMessage title="Mode" appearance="information">
        <Text>Current mode: {modeLabel}</Text>
        <Button appearance="primary" onClick={() => setMode(mode === 'dry' ? 'real' : 'dry')}>
          Switch to {mode === 'dry' ? 'REAL run' : 'DRY run'}
        </Button>
      </SectionMessage>

      <Button appearance="primary" isDisabled={loading} onClick={run}>
        {buttonLabel}
      </Button>

      {error && (
        <SectionMessage title="Error" appearance="error">
          <Text>{error}</Text>
        </SectionMessage>
      )}

      {result && (
        <SectionMessage
          title={result.ok ? 'Bootstrap result' : 'Bootstrap failed'}
          appearance={result.ok ? 'success' : 'warning'}
        >
          <Text>Dry run: {String(result.dryRun)}</Text>
          <Text>Space: {result.spaceKey}</Text>
          <Text>Actions:</Text>
          <Text>
            {JSON.stringify(result.actions || [], null, 2)}
          </Text>
        </SectionMessage>
      )}
    </Stack>
  );
};

// Important: render the component, don't export it as a component for Forge
ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
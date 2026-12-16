import { TerminusOptions } from '@godaddy/terminus';
import { DependencyContainer } from 'tsyringe';

const LIVENESS_PATH = '/liveness';

export const getTerminusOptions = (container: DependencyContainer): TerminusOptions => {
  const stubHealthcheck = async (): Promise<void> => Promise.resolve();

  return {
    healthChecks: { [LIVENESS_PATH]: stubHealthcheck },
    onSignal: container.resolve('onSignal'),
  };
};

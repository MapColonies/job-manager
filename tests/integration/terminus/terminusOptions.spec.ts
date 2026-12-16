import { container } from 'tsyringe';
import { tracing } from '../../../src/common/tracing';
import { registerExternalValues } from '../../../src/containerConfig';
import { getTerminusOptions } from '../../../src/terminusOptions';

describe('terminus options', function () {
  beforeAll(function () {
    registerExternalValues();
  });

  it('should register only the health check paths', function () {
    const options = getTerminusOptions(container);

    expect(Object.keys(options.healthChecks ?? {})).toEqual(['/liveness']);
  });

  it('should stop tracing when terminus calls onSignal', async function () {
    const stopTracing = jest.spyOn(tracing, 'stop').mockResolvedValue(undefined);
    const options = getTerminusOptions(container);

    await options.onSignal?.();

    expect(stopTracing).toHaveBeenCalledTimes(1);
  });
});

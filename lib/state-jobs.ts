import { INITIAL_JOBS } from '@/lib/jobs-data';
import type { StateData } from '@/lib/states-data';

// Jobs shown on a state page: same rule the page has always used.
export function getJobsForState(state: Pick<StateData, 'code' | 'name'>) {
  return INITIAL_JOBS.filter(job =>
    job.state?.toUpperCase() === state.code.toUpperCase() ||
    (job.location && job.location.includes(state.name))
  );
}

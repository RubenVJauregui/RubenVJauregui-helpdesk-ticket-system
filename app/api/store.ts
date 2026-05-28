import type { WorkflowJob } from '../components/StatusPanel';
const g = globalThis as typeof globalThis & { __HELPDESK_JOBS?: Map<string, WorkflowJob> };
export const jobs = g.__HELPDESK_JOBS || (g.__HELPDESK_JOBS = new Map<string, WorkflowJob>());
export function makeJobId(){return `job_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,8)}`}

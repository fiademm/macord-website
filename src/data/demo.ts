export type VerificationStatus = 'demo' | 'pending_verification' | 'verified' | 'approved';
export interface ContentRecord { id:string; title:string; status:VerificationStatus; source?:string; }
export const demoEvents:ContentRecord[] = [{id:'event-demo-001',title:'Innovation Discovery Day (fictional)',status:'demo'}];

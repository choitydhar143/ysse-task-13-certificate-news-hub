const certificates = [
{id:'YSSE-2026-001',name:'Demo Student A',course:'Web Development Internship',organization:'YSSE',issueDate:'2026-12-15',type:'Internship Certificate',status:'Verified'},
{id:'YSSE-2026-002',name:'Demo Student B',course:'Leadership Development',organization:'YSSE',issueDate:'2026-10-20',type:'Training Certificate',status:'Revoked'},
{id:'YSSE-2026-003',name:'Demo Student C',course:'Digital Skills Training',organization:'YSSE',issueDate:'2025-06-10',type:'Training Certificate',status:'Expired'}];
export default certificates;
export function verifyCertificate(input){const id=input.trim().toUpperCase(); if(!id)return {kind:'empty'}; const certificate=certificates.find(c=>c.id===id); return certificate?{kind:'found',certificate}:{kind:'missing',id};}

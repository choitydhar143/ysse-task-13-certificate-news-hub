const styles={Verified:'bg-emerald-100 text-emerald-800',Revoked:'bg-red-100 text-red-800',Expired:'bg-amber-100 text-amber-900','Not Found':'bg-red-100 text-red-800'};
const icons={Verified:'✓',Revoked:'×',Expired:'◷','Not Found':'!'};
export default function StatusBadge({status}){return <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-bold ${styles[status]}`}><span aria-hidden="true">{icons[status]}</span>{status}</span>}

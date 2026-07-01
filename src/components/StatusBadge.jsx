export default function StatusBadge({ status }) {
  const styles = {
    lost: 'bg-red-100 text-red-700 border-red-200',
    found: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${styles[status]}`}>
      {status === 'lost' ? '🔴 Lost' : '🟢 Found'}
    </span>
  )
}

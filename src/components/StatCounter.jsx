export default function StatCounter({ value, label, icon: Icon, color = 'green' }) {
  const colorMap = {
    green: 'text-primary-600',
    blue: 'text-sky-600',
    orange: 'text-accent-600',
  }

  return (
    <div className="text-center">
      {Icon && <Icon className={`w-8 h-8 mx-auto mb-3 ${colorMap[color]}`} />}
      <div className={`text-4xl md:text-5xl font-black mb-1 ${colorMap[color]}`} style={{ fontFamily: 'Playfair Display, serif' }}>
        {value}
      </div>
      <p className="text-gray-600 font-medium text-sm uppercase tracking-wider">{label}</p>
    </div>
  )
}

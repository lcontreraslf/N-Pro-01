import { format } from "date-fns"
import { es } from "date-fns/locale"
import { CalendarDays } from "lucide-react"

function capitalizeFirstLetter(value: string) {
  return value.length > 0 ? value.charAt(0).toUpperCase() + value.slice(1) : value
}

export function CurrentDatePill() {
  const dateLabel = format(new Date(), "d 'de' MMMM yyyy", { locale: es })
  const currentDate = capitalizeFirstLetter(dateLabel)

  return (
    <div className="flex items-center gap-3 bg-slate-800/50 border border-white/5 p-2 rounded-xl">
      <CalendarDays className="text-primary w-5 h-5" />
      <span className="text-sm font-medium text-slate-200">{currentDate}</span>
    </div>
  )
}


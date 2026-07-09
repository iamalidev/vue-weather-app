export function hPaToMmHg(hPa: number): number {
  return Math.round(hPa * 0.750062)
}

export function getPressureLabel(mmHg: number): string {
  if (mmHg < 740) return 'низкое'
  if (mmHg > 780) return 'высокое'
  return 'нормальное'
}

export function getWindDirection(deg: number): string {
  const dirs = ['север', 'северо-восток', 'восток', 'юго-восток', 'юг', 'юго-запад', 'запад', 'северо-запад']
  return dirs[Math.round(deg / 45) % 8]
}

export function getWindLabel(speed: number): string {
  if (speed < 2) return 'штиль'
  if (speed < 5) return 'легкий ветер'
  if (speed < 10) return 'умеренный ветер'
  return 'сильный ветер'
}

export function getPrecipitationLabel(rain?: number, snow?: number): string {
  if (snow && snow > 0) return 'Снег'
  if (rain && rain > 0) return 'Дождь'
  return 'Без осадков'
}

export function formatTime(date: Date): string {
  return date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
}

export function formatForecastDate(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' }).replace('.', '')
}

export function getDayName(dateStr: string, index: number): string {
  if (index === 0) return 'Сегодня'
  if (index === 1) return 'Завтра'
  const date = new Date(dateStr)
  const name = date.toLocaleDateString('ru-RU', { weekday: 'short' })
  return name.charAt(0).toUpperCase() + name.slice(1)
}

const WMO_DESCRIPTIONS: Record<number, string> = {
  0: 'Ясно',
  1: 'Преимущественно ясно',
  2: 'Переменная облачность',
  3: 'Пасмурно',
  45: 'Туман',
  48: 'Изморозь',
  51: 'Морось',
  53: 'Морось',
  55: 'Сильная морось',
  61: 'Небольшой дождь',
  63: 'Дождь',
  65: 'Сильный дождь',
  71: 'Небольшой снег',
  73: 'Снег',
  75: 'Сильный снег',
  77: 'Снежная крупа',
  80: 'Ливень',
  81: 'Ливень',
  82: 'Сильный ливень',
  85: 'Снегопад',
  86: 'Сильный снегопад',
  95: 'Гроза',
  96: 'Гроза с градом',
  99: 'Гроза с градом',
}

export function wmoToDescription(code: number): string {
  return WMO_DESCRIPTIONS[code] ?? 'Облачно'
}

export function wmoToIcon(code: number): string {
  if (code === 0) return '01d'
  if (code <= 3) return '02d'
  if (code <= 48) return '50d'
  if (code <= 55) return '09d'
  if (code <= 65) return '10d'
  if (code <= 77) return '13d'
  if (code <= 82) return '09d'
  if (code <= 86) return '13d'
  return '11d'
}

export function mapIconToAsset(icon: string): string {
  if (icon === '01d') return 'sun'
  if (icon === '02d') return 'mainly_cloudy'
  if (icon === '09d') return 'small_rain'
  if (icon === '10d') return 'rain'
  if (icon === '11d') return 'small_rain_sun'
  return 'mainly_cloudy'
}

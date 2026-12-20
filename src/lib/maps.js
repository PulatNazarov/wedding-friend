export function yandexUrl(lat, lon, zoom = 16) {
  return `https://yandex.com/maps/?pt=${lon},${lat}&z=${zoom}&l=map`
}

export function googleUrl(lat, lon) {
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`
}

function toUtcStamp(iso) {
  return new Date(iso).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
}

export function googleCalendarUrl(evt) {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: evt.title,
    dates: `${toUtcStamp(evt.start)}/${toUtcStamp(evt.end)}`,
    details: evt.description,
    location: evt.location,
  })
  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

function escapeText(s) {
  return String(s)
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r\n|\n/g, '\\n')
}

export function buildIcs(evt) {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//wedding-invite-2//RU',
    'BEGIN:VEVENT',
    `UID:${Date.now()}@wedding-invite-2`,
    `DTSTAMP:${toUtcStamp(new Date().toISOString())}`,
    `DTSTART:${toUtcStamp(evt.start)}`,
    `DTEND:${toUtcStamp(evt.end)}`,
    `SUMMARY:${escapeText(evt.title)}`,
    `LOCATION:${escapeText(evt.location)}`,
    `DESCRIPTION:${escapeText(evt.description)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  return lines.join('\r\n')
}

export function downloadIcs(evt, filename = 'wedding.ics') {
  const blob = new Blob([buildIcs(evt)], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

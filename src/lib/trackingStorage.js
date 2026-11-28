const STORAGE_KEY = "nutrivie_tracking"

export function getLocalDateKey(date = new Date()) {
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${date.getFullYear()}-${month}-${day}`
}

function normalizeTrackingData(data) {
  const entries = Array.isArray(data?.entries)
    ? data.entries
        .filter((entry) => typeof entry?.date === "string")
        .map((entry) => ({ ...entry }))
        .sort((a, b) => a.date.localeCompare(b.date))
    : []

  return { entries }
}

export function getTrackingData() {
  if (typeof window === "undefined") {
    return { entries: [] }
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return { entries: [] }
    }

    return normalizeTrackingData(JSON.parse(raw))
  } catch {
    return { entries: [] }
  }
}

function saveLocalTrackingData(data) {
  if (typeof window === "undefined") {
    return
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(normalizeTrackingData(data)))
}

export function getTodayEntry() {
  const today = getLocalDateKey()
  return getTrackingData().entries.find((entry) => entry.date === today) || null
}

export function saveTodayEntry(entry) {
  const today = getLocalDateKey()
  const data = getTrackingData()
  const fullEntry = { ...entry, date: today, updatedAt: new Date().toISOString() }
  saveLocalTrackingData({
    entries: [...data.entries.filter((currentEntry) => currentEntry.date !== today), fullEntry],
  })
  return fullEntry
}

export function getWeekEntries(today = new Date()) {
  const { entries } = getTrackingData()
  const byDate = new Map(entries.map((entry) => [entry.date, entry]))
  const week = []

  for (let i = 6; i >= 0; i -= 1) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    const dateString = getLocalDateKey(date)

    week.push({
      ...byDate.get(dateString),
      date: dateString,
      dayLabel: date.toLocaleDateString("fr-FR", { weekday: "short" }),
      fullLabel: date.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }),
    })
  }

  return week
}

export function countSavedDays() {
  return getTrackingData().entries.filter((entry) => entry.saved).length
}

export function getConstancyScore(week = getWeekEntries()) {
  const filledDays = week.filter((entry) => entry.saved).length
  return Math.round((filledDays / 7) * 100)
}

export function generateTimeSlots(startHour, startMin, endHour, endMin) {
  const slots = []
  let hour = startHour
  let minute = startMin

  while (hour < endHour || (hour === endHour && minute <= endMin)) {
    slots.push(`${String(hour % 24).padStart(2, "0")}:${String(minute).padStart(2, "0")}`)
    minute += 15

    if (minute >= 60) {
      minute = 0
      hour += 1
    }
  }

  return slots
}

export function calcSleepDuration(bedtime, waketime) {
  if (!bedtime || !waketime) {
    return null
  }

  const [bedHour, bedMinute] = bedtime.split(":").map(Number)
  const [wakeHour, wakeMinute] = waketime.split(":").map(Number)

  let bedTotalMinutes = (bedHour % 24) * 60 + bedMinute
  let wakeTotalMinutes = (wakeHour % 24) * 60 + wakeMinute

  if (wakeTotalMinutes <= bedTotalMinutes) {
    wakeTotalMinutes += 24 * 60
  }

  return ((wakeTotalMinutes - bedTotalMinutes) / 60).toFixed(1)
}

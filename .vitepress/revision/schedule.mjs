import { fsrs, createEmptyCard } from 'ts-fsrs'

// Use a fixed UTC instant for each local calendar date. No intraday repeats.
const scheduler = fsrs({enable_fuzz: false, enable_short_term: false})
export function day(date = new Date()) {
  return [date.getFullYear(), date.getMonth()+1, date.getDate()]
    .map(n => String(n).padStart(2,'0')).join('-')
}
export function next(card, grade, today) {
  const now = new Date(today + 'T12:00:00Z')
  const prior = card ? {...card, due:new Date(card.due), last_review:new Date(card.last_review)} : createEmptyCard(now)
  const result = scheduler.next(prior, now, grade).card
  return {...result, due:result.due.toISOString(), last_review:now.toISOString()}
}
export function restore(json) {
  const {version, records} = JSON.parse(json)
  if (version !== 'study-notes/1' || !Array.isArray(records)) throw Error()
  const unique = new Map()
  for (const [id, record] of records) {
    if (typeof id !== 'string' || !/^(id:|\/)/.test(id) || unique.has(id)
        || !['auto','manual','paused'].includes(record.mode)) throw Error()
    const c = record.card
    if (c) {
      if (!['due','last_review'].every(k => typeof c[k] === 'string' && new Date(c[k]).toISOString() === c[k])
        || !['stability','difficulty','scheduled_days','reps','lapses','learning_steps','state']
          .every(k => Number.isFinite(c[k]) && c[k] >= 0)
        || c.difficulty > 10 || c.stability <= 0 || c.state !== 2) throw Error()
      next(c,3,c.due.slice(0,10))
    }
    unique.set(id,{mode:record.mode,card:c || null})
  }
  return [...unique]
}

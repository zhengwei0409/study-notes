import { createClient } from '@supabase/supabase-js'
import { projectUrl, publishableKey } from './project.mjs'

let client

export function connect() {
  if (!projectUrl || !publishableKey.startsWith('sb_publishable_')) return null
  return client ??= createClient(projectUrl, publishableKey, {
    auth: {persistSession:true, detectSessionInUrl:false}
  })
}

export async function readPlan(client, userId) {
  const {data,error} = await client.from('study_revision')
    .select('revision,records').eq('user_id',userId).maybeSingle()
  if (error) throw error
  return data || {revision:null,records:[]}
}

// Conditional writes prevent an older device from replacing newer progress.
export async function writePlan(client,userId,revision,records) {
  const table = client.from('study_revision')
  const query = revision
    ? table.update({records,revision:crypto.randomUUID()})
      .eq('user_id',userId).eq('revision',revision)
    : table.insert({records})
  const {data,error} = await query.select('revision').maybeSingle()
  if (error) throw error
  if (!data) throw Error('stale')
  return data.revision
}

// Read legacy idb-keyval data only on an explicit import. Never create a store.
export function legacyRecords() {
  return new Promise((resolve,reject) => {
    const open = indexedDB.open('keyval-store')
    open.onupgradeneeded = () => open.transaction.abort()
    open.onerror = () => reject(open.error)
    open.onsuccess = () => {
      const db = open.result
      try {
        const request = db.transaction('keyval').objectStore('keyval').get('study-notes/revision/v1')
        request.onerror = () => reject(request.error)
        request.onsuccess = () => resolve(request.result)
      } catch (error) { reject(error) }
      finally { db.close() }
    }
  })
}

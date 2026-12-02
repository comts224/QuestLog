import { readFileSync } from 'node:fs'
import { beforeAll, afterAll, beforeEach, describe, it } from 'vitest'
import { initializeTestEnvironment, assertFails, assertSucceeds } from '@firebase/rules-unit-testing'

let env
const projectId = 'demo-questlog-security'
const alice = () => env.authenticatedContext('alice').firestore()
const bob = () => env.authenticatedContext('bob').firestore()
const guest = () => env.unauthenticatedContext().firestore()
const quest = (db, uid = 'alice', id = 'q1') => db.doc(`users/${uid}/quests/${id}`)
const basic = () => ({
  title: '테스트 퀘스트', category: '공부·독서', difficulty: '보통', dateKey: '2026-11-29',
  completed: false, completedAt: null, createdAt: new Date('2026-11-29T02:00:00Z'),
})

beforeAll(async () => {
  env = await initializeTestEnvironment({
    projectId,
    firestore: { host: '127.0.0.1', port: 8080, rules: readFileSync('firestore.rules', 'utf8') },
  })
})
afterAll(async () => { if (env) await env.cleanup() })
beforeEach(async () => { await env.clearFirestore() })

async function seedQuest(data = basic()) {
  await env.withSecurityRulesDisabled(async (context) => {
    await quest(context.firestore()).set(data)
  })
}

async function seedDiary() {
  await env.withSecurityRulesDisabled(async (context) => {
    await context.firestore().doc('users/alice/diaries/2026-11-29').set({ quests: [], dateKey: '2026-11-29' })
  })
}

describe('QuestLog Firestore rules - local emulator only', () => {
  it('blocks guests and other users', async () => {
    await seedQuest()
    await assertFails(quest(guest()).get())
    await assertFails(quest(bob()).get())
    await assertFails(quest(bob()).update({title: '변조'}))
    await assertSucceeds(quest(alice()).get())
  })
  it('allows a valid new quest', async () => {
    await assertSucceeds(quest(alice()).set(basic()))
  })
  it('rejects a malformed difficulty and an oversized title', async () => {
    await assertFails(quest(alice(), 'alice', 'bad1').set({...basic(), difficulty: '무한'}))
    await assertFails(quest(alice(), 'alice', 'bad2').set({...basic(), title: '가'.repeat(101)}))
  })
  it('allows editing title of an incomplete quest', async () => {
    await seedQuest()
    await assertSucceeds(quest(alice()).update({title: '변경한 퀘스트', updatedAt: new Date()}))
  })
  it('rejects changing immutable dateKey', async () => {
    await seedQuest()
    await assertFails(quest(alice()).update({dateKey: '2026-11-30'}))
  })
  it('allows completion and cancellation with timestamp/null', async () => {
    await seedQuest()
    await assertSucceeds(quest(alice()).update({completed: true, completedAt: new Date()}))
    await assertSucceeds(quest(alice()).update({completed: false, completedAt: null}))
  })
  it('rejects changes after diary closure', async () => {
    await seedQuest()
    await seedDiary()
    await assertFails(quest(alice()).update({completed: true, completedAt: new Date()}))
    await assertFails(quest(alice()).delete())
    await assertFails(quest(alice(), 'alice', 'another').set(basic()))
  })
  it('prevents diary deletion and alteration', async () => {
    await seedDiary()
    const doc = alice().doc('users/alice/diaries/2026-11-29')
    await assertFails(doc.delete())
    await assertFails(doc.update({dateKey:'2030-01-01'}))
  })
  it('limits counter value range but NOT the actual number of documents', async () => {
    const ref = alice().doc('users/alice/dailyQuestCounts/2026-11-29')
    await assertSucceeds(ref.set({count: 15}))
    await assertFails(ref.set({count: 16}))
    await assertFails(ref.set({count: -1}))
  })
})

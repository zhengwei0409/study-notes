<script setup>
import { ref, computed, onMounted, onUnmounted, shallowRef } from 'vue'
import { withBase } from 'vitepress'
import { connect, readPlan, writePlan, legacyRecords } from './cloud.mjs'
import { data as topics } from './topics.data.mts'
import { next, day, restore } from './schedule.mjs'

const email = ref(''), password = ref(''), user = shallowRef(null)
const configured = ref(null)
let client, revision = null
const saved = shallowRef(new Map())
const today = ref(''), tab = ref('today'), query = ref(''), subject = ref('')
const limit = ref(30), activeOnly = ref(false), busy = ref(false)
const notice = ref(''), error = ref(''), undo = shallowRef(null)
const grades = ['Again', 'Hard', 'Good', 'Easy']
const subjects = [...new Set(topics.map(t => t.subject))]
const dateLabel = iso => new Date(iso+'T12:00:00').toLocaleDateString('zh-CN',{month:'short',day:'numeric',weekday:'short'})
const items = computed(() => topics.map(t => {
  const {mode='auto',card} = saved.value.get(t.id) || {}
  const active = mode === 'manual' || (mode === 'auto' && t.tagged)
  return {...t,active,card,due:card?.due.slice(0,10) || today.value}
}))
const plan = computed(() => items.value.filter(t => t.active).sort((a,b) =>
  a.due.localeCompare(b.due) || Number(!a.card)-Number(!b.card)))
const due = computed(() => plan.value.filter(t => t.due <= today.value))
const future = computed(() => plan.value.slice(due.value.length))
const done = computed(() => future.value.filter(t => t.card.last_review.startsWith(today.value)).length)
const list = computed(() => {
  if (tab.value === 'today') return due.value
  if (tab.value === 'future') return future.value
  return items.value.filter(t => (!activeOnly.value || t.active) && (!subject.value || t.subject === subject.value)
    && (t.title+' '+t.context).toLowerCase().includes(query.value.toLowerCase().trim()))
})
function switchTab(value) {
  tab.value=value
  limit.value=30
}
let timer, subscription, refreshTimer
async function login() {
  if (busy.value) return
  busy.value=true
  error.value=''
  try {
    const {error:failure} = await client.auth.signInWithPassword({
      email:email.value.trim(),password:password.value
    })
    if (failure) throw failure
  } catch { error.value='登录失败，请检查邮箱、密码和网络。' }
  finally { busy.value=false; password.value='' }
}
async function logout() {
  if (busy.value) return
  busy.value=true
  try {
    const {error:failure}=await client.auth.signOut({scope:'local'})
    if (failure) throw failure
  } catch { error.value='退出失败，请检查网络后重试。' }
  finally { busy.value=false }
}
function updateSession(event, session) {
  configured.value=true
  const account=session?.user ?? null
  if (account?.id === user.value?.id) return
  user.value=account
  revision=null
  saved.value=new Map()
  today.value=notice.value=error.value=''
  undo.value=null
  switchTab('today')
  clearTimeout(refreshTimer)
  // Run database calls after Supabase releases its auth lock.
  if (account) refreshTimer=setTimeout(refresh,0)
}
async function refresh() {
  if (busy.value || !user.value) return
  const account=user.value
  busy.value=true
  error.value=''
  try {
    const plan = await readPlan(client,account.id)
    if (user.value !== account) return
    if (plan.revision !== revision) {
      undo.value=null
      notice.value=''
      saved.value=new Map(plan.records)
      revision=plan.revision
    }
    today.value=day()
  } catch { error.value='无法读取云端进度。请检查网络并重试，或重新登录。' }
  finally { busy.value=false }
}
onMounted(() => {
  client=connect()
  if (!client) {
    configured.value=false
    return
  }
  subscription=client.auth.onAuthStateChange(updateSession).data.subscription
  timer=setInterval(() => { if (today.value && day() !== today.value) refresh() },30000)
  window.addEventListener('focus',refresh)
})
onUnmounted(() => {
  clearInterval(timer)
  window.removeEventListener('focus',refresh)
  clearTimeout(refreshTimer)
  subscription?.unsubscribe()
})

async function save(records, message, reversible=true) {
  if (busy.value || !user.value) return
  const account=user.value
  busy.value=true
  error.value=''
  const before=saved.value
  try {
    const updated=await writePlan(client,account.id,revision,[...records])
    if (user.value !== account) return
    revision=updated
    saved.value=records
    undo.value=reversible ? before : null
    notice.value=message
  } catch (e) {
    notice.value=''
    error.value=e.message==='stale' || e.code==='23505'
      ? '其他设备已更新进度。请同步后重试。'
      : '未能确认保存结果，请检查网络后同步。'
  } finally { busy.value=false }
}
async function migrate() {
  try {
    const records=await legacyRecords()
    if (!records?.length) throw Error()
    const entries=restore(JSON.stringify({version:'study-notes/1',records}))
    if (confirm('将旧版的 '+entries.length+' 条记录导入 '+user.value.email+'，保留已有云端记录？'))
      await save(new Map([...entries,...saved.value]),'旧进度已导入')
  } catch {error.value='未找到有效记录。请在原来的浏览器和网址导入，或使用 JSON 备份。'}
}
function change(t, grade) {
  if (day() !== today.value) return refresh()
  const mode = grade ? saved.value.get(t.id)?.mode || 'auto' :
    t.active ? 'paused' : t.tagged ? 'auto' : 'manual'
  const card = grade ? next(t.card,grade,today.value) : t.card
  const message = grade ? '下次复习 '+dateLabel(card.due.slice(0,10)) : t.active ? '已暂停' : '已加入计划'
  save(new Map(saved.value).set(t.id,{mode,card}), t.title+' · '+message)
}
function backup() {
  const content = JSON.stringify({version:'study-notes/1',records:[...saved.value]})
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob([content],{type:'application/json'}))
  link.download = 'revision-'+today.value+'.json'
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href),1000)
}
async function loadFile(event) {
  const file = event.target.files[0]
  event.target.value=''
  if (!file) return
  try {
    const entries = restore(await file.text())
    if (confirm('将用备份中的 '+entries.length+' 条记录替换当前账号的云端复习记录。继续吗？'))
      await save(new Map(entries),'已恢复备份')
  } catch { error.value='无法导入，请选择从此页面导出的 JSON 备份。' }
}
</script>

<template>
<div class="revision">
  <p v-if="error" role="alert">{{error}}</p>
  <section v-if="configured===false" class="empty">
    <h2>还未连接 Supabase</h2>
    <p>配置项目后即可登录。旧版浏览器进度会保留，可在登录后导入。</p>
  </section>
  <form v-else-if="configured && !user" class="login" @submit.prevent="login">
    <h1>今日复习</h1>
    <p>登录后，手机和电脑可以共用一份复习计划。</p>
    <label>邮箱<input type="email" v-model="email" autocomplete="username" required></label>
    <label>密码<input type="password" v-model="password" autocomplete="current-password" required></label>
    <button class="primary" :disabled="busy">{{busy?'登录中…':'登录'}}</button>
    <small>此浏览器会保持登录。使用共享设备时，请在用完后退出。</small>
  </form>
  <div v-if="user" class="storage">
    <span>{{user.email}}</span>
    <button :disabled="busy" @click="refresh">{{busy?'处理中…':'同步'}}</button>
    <button :disabled="busy" @click="logout">退出</button>
  </div>
  <template v-if="today && user">
    <header>
      <div>
        <span>{{dateLabel(today)}}</span>
        <h1>今日复习</h1>
      </div>
      <button class="primary" @click="activeOnly=false; switchTab('all')">＋ 添加主题</button>
    </header>
    <div v-if="plan.length" class="progress">
      <span>待复习 <b>{{due.length}}</b></span>
      <progress :value="done" :max="done+due.length || 1" aria-label="今日进度"/>
      <span>已完成 {{done}}</span>
    </div>
    <nav aria-label="复习视图">
      <button v-for="[id,label] in [['today','今天'],['future','接下来'],['all','主题库']]" :key="id"
        :aria-pressed="tab===id" @click="switchTab(id)">{{label}}</button>
    </nav>
    <div v-if="tab==='all'" class="filters">
      <input v-model="query" type="search" placeholder="搜索标题或章节" aria-label="搜索标题或章节">
      <select v-model="subject" aria-label="学科">
        <option value="">全部学科</option><option v-for="s in subjects" :key="s">{{s}}</option>
      </select>
      <label><input type="checkbox" v-model="activeOnly"> 仅看已加入 ({{plan.length}})</label>
    </div>
    <div role="status" v-if="notice" class="notice">
      <span>{{notice}}</span>
      <button v-if="undo" :disabled="busy" @click="save(undo,'已撤销',false)">撤销</button>
      <button aria-label="关闭提示" @click="notice=''">×</button>
    </div>
    <section v-if="tab==='today' && !plan.length" class="empty">
      <svg width="50" height="50" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
        <rect x="6" y="9" width="36" height="33" rx="6"/><path d="M6 19h36M15 5v8M33 5v8M17 30l5 5 10-10"/>
      </svg>
      <h2>选几个想记住的主题</h2>
      <p>从笔记目录里选一个章节或小节，今天就能开始复习。</p>
      <button class="primary" @click="activeOnly=false; switchTab('all')">浏览笔记目录</button>
    </section>
    <section v-else-if="!list.length" class="empty">
      <h2>{{tab==='today'?'今天的复习已完成':tab==='all'?'没有符合条件的主题':'还没有后续安排'}}</h2>
      <p v-if="tab==='today' && future.length">下次复习 · {{dateLabel(future[0].due)}}</p>
      <p v-if="tab==='future'">完成一次复习后，就能看到下次日期。</p>
    </section>
    <template v-else>
      <p class="hint" v-if="tab==='today'">先回忆，再点标题核对笔记。按记忆程度选择评分，下方天数是下次复习间隔。</p>
      <p class="hint" v-if="tab==='all'">{{list.length}} 个标题 · 加入后在「今天」复习，暂停会保留进度。</p>
      <article v-for="t in list.slice(0,limit)" :key="t.id">
        <div class="info">
          <small>{{t.subject}} · {{t.context}}</small>
          <a :href="withBase(t.href)" target="_blank" rel="noopener">{{t.title}} <span>↗</span></a>
          <small v-if="tab==='today'">{{!t.card?'首次复习':t.due<today?'逾期 · '+t.due:'今天到期'}}</small>
        </div>
        <div v-if="tab==='today'" class="ratings">
          <button v-for="(g,i) in grades" :key="g" :disabled="busy" @click="change(t,i+1)">
            {{g}}<small>{{next(t.card,i+1,today).scheduled_days}} 天</small>
          </button>
        </div>
        <button v-else-if="tab==='all'" class="add" :aria-label="(t.active?'暂停 ':'加入 ')+t.title"
          :disabled="busy" @click="change(t,0)">{{t.active?'暂停':'＋ 加入'}}</button>
        <b v-else>{{dateLabel(t.due)}}</b>
      </article>
      <button v-if="limit<list.length" class="more" @click="limit+=30">显示更多</button>
    </template>
    <footer>
      <details>
        <summary>如何自动加入新笔记？</summary>
        在 Markdown 标题末尾加 <code>&lt;!-- review --&gt;</code>，保存后本地自动更新，发布版需重新构建。
        如果标题可能改名，从一开始就用唯一标识，例如 <code>### Cookies &lt;!-- review:http-cookies --&gt;</code>。
        普通标题按文件路径和锚点识别。删除标记会暂停自动加入的主题。
      </details>
      <div class="storage">
        <span>进度存于 Supabase。</span>
        <button :disabled="busy" @click="migrate">导入旧版进度</button>
        <button @click="backup">导出备份</button>
        <button @click="$refs.file.click()">导入备份</button>
        <input ref="file" hidden type="file" accept=".json" @change="loadFile">
      </div>
    </footer>
  </template>
  <p v-else-if="user && !error">正在读取复习计划…</p>
</div>
</template>
<style scoped src="./dashboard.css"></style>

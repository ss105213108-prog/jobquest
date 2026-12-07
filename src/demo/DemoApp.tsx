import { useEffect, useMemo, useState } from 'react'
import { JobList } from '../components/jobs/JobList'
import { ResumePanel } from '../components/resume/ResumePanel'
import { matchingService } from '../services/matchingService'
import type { JobActionHandlers, JobStatus, JobWithMatch, StatusMap } from '../types'
import { demoJobs, demoResumes } from './demoData'

function updateStatus(store: StatusMap, jobId: string, status: JobStatus): StatusMap {
  const current = store[jobId] ?? []
  const exclusive: JobStatus[] = status === 'applied' || status === 'rejected' ? ['applied', 'rejected'] : []
  const withoutExclusive = current.filter(item => !exclusive.includes(item))
  const next = current.includes(status) ? current.filter(item => item !== status) : [...withoutExclusive, status]
  return { ...store, [jobId]: next }
}

export function DemoApp() {
  const [selectedId, setSelectedId] = useState(demoResumes[0].id)
  const [matches, setMatches] = useState<JobWithMatch[]>([])
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [statuses, setStatuses] = useState<StatusMap>({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const selected = useMemo(() => demoResumes.find(item => item.id === selectedId) ?? demoResumes[0], [selectedId])

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)
    setExpandedId(null)
    void matchingService.matchJobs(selected.resume, demoJobs).then(result => {
      if (active) setMatches(result)
    }).catch(() => {
      if (active) setError('範例配對暫時無法計算，請重新整理後再試。')
    }).finally(() => {
      if (active) setLoading(false)
    })
    return () => { active = false }
  }, [selected])

  const setStatus = (jobId: string, status: JobStatus) => setStatuses(current => updateStatus(current, jobId, status))
  const actions: JobActionHandlers = {
    toggleFavorite: id => setStatus(id, 'favorite'),
    markViewed: id => setStatus(id, 'viewed'),
    markApplied: id => setStatus(id, 'applied'),
    markRejected: id => setStatus(id, 'rejected'),
  }

  return <div className="app-shell demo-shell">
    <header className="guild-header demo-header">
      <div className="brand-lockup"><span className="guild-seal">JQ</span><div><strong>Job Quest Guild</strong><span>求職冒險者公會</span></div></div>
      <div className="demo-title"><span>展示模式</span><h1>職缺配對試玩</h1></div>
      <div className="demo-data-badge">範例資料・免登入</div>
    </header>

    <div className="app-grid demo-grid">
      <aside className="guild-sidebar demo-resume-picker" aria-label="切換範例履歷">
        <p className="sidebar-heading">範例履歷</p>
        <p className="demo-sidebar-copy">選擇不同技能組合，觀察配對分數、排序與技能缺口如何改變。</p>
        <div className="demo-resume-options">
          {demoResumes.map(option => <button key={option.id} className={option.id === selected.id ? 'active' : ''} aria-pressed={option.id === selected.id} onClick={() => setSelectedId(option.id)}>
            <strong>{option.label}</strong><small>{option.summary}</small>
          </button>)}
        </div>
        <div className="demo-privacy-note"><strong>展示模式</strong><p>此頁只使用內建範例資料，不讀取會員資料，也不會保存至雲端。</p></div>
      </aside>

      <main className="parchment-main demo-main">
        <div className="section-title-row"><div><span className="eyebrow">DEMO QUEST BOARD</span><h1>{selected.label}的配對任務</h1></div><span className="wax-mark">試</span></div>
        <p className="section-intro">以下公司、履歷與職缺皆為展示用範例。分數由 JobQuest 現有配對引擎依技能、職涯方向、年資與專案佐證計算。</p>
        <div className="job-summary demo-summary" aria-live="polite">
          <div><strong>{matches.length}</strong><span>範例職缺</span></div>
          <div><strong>{matches.filter(item => item.match.matchScore >= 70).length}</strong><span>70 分以上</span></div>
          <div><strong>{matches[0]?.match.matchScore ?? '—'}</strong><span>最高分</span></div>
          <div><strong>{selected.resume.skills.length}</strong><span>履歷技能</span></div>
        </div>
        {loading ? <div className="async-state loading-state" role="status"><span className="spinner" /><strong>正在計算範例配對…</strong></div>
          : error ? <div className="async-state error-state" role="alert"><span>!</span><p>{error}</p></div>
            : <JobList jobs={matches} expandedId={expandedId} statuses={statuses} actions={actions} onExpand={setExpandedId} />}
        <p className="match-disclaimer"><b>展示說明</b>收藏、已投遞等操作只存在目前頁面記憶體，重新整理即清除；不會建立帳號或寫入 Supabase。</p>
      </main>

      <ResumePanel resume={selected.resume} />
    </div>
    <div className="mock-ribbon">展示模式／範例資料</div>
  </div>
}

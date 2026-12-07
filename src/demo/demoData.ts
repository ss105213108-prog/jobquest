import { mockJobs } from '../data/mockJobs'
import type { ResumeProfile } from '../types'

export interface DemoResumeOption {
  id: string
  label: string
  summary: string
  resume: ResumeProfile
}

const shared = {
  education: { school: '範例學院', department: '數位應用', graduationStatus: '範例資料' },
  updatedAt: '2026-09-19T10:00:00.000Z',
}

export const demoResumes: DemoResumeOption[] = [
  {
    id: 'frontend',
    label: '前端開發履歷',
    summary: 'React／TypeScript 專案經驗，適合比較前端與全端職缺。',
    resume: {
      ...shared,
      id: 'demo-resume-frontend',
      name: '前端冒險者（範例）',
      careerDirections: ['前端開發', '網頁開發'],
      level: 7,
      skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Git', 'REST API'],
      projects: [
        { name: '範例元件庫', description: '建立可重用介面元件與互動文件。', skills: ['React', 'TypeScript', 'CSS', 'Git'] },
        { name: '範例職缺平台', description: '串接公開 API 並完成響應式介面。', skills: ['React', 'REST API', 'JavaScript'] },
      ],
      workExperiences: [{ company: '範例工作室', title: '前端開發實習', durationText: '1 年', description: '範例資料，非真實任職紀錄。' }],
      abilities: [
        { label: '前端開發', value: 84 },
        { label: 'API 串接', value: 76 },
        { label: '協作與版本控制', value: 70 },
      ],
    },
  },
  {
    id: 'data',
    label: '資料工程履歷',
    summary: 'Python／SQL／資料管線經驗，切換後可看到排序與技能缺口改變。',
    resume: {
      ...shared,
      id: 'demo-resume-data',
      name: '資料冒險者（範例）',
      careerDirections: ['資料工程', '後端開發'],
      level: 6,
      skills: ['Python', 'SQL', 'PostgreSQL', 'Docker', 'Linux', 'Git', 'REST API'],
      projects: [
        { name: '範例資料管線', description: '整理排程、資料品質檢查與報表資料集。', skills: ['Python', 'SQL', 'Docker'] },
        { name: '範例 API 服務', description: '設計資料查詢 API 與 PostgreSQL schema。', skills: ['Python', 'PostgreSQL', 'REST API'] },
      ],
      workExperiences: [{ company: '範例研究室', title: '資料助理', durationText: '2 年', description: '範例資料，非真實任職紀錄。' }],
      abilities: [
        { label: '資料處理', value: 82 },
        { label: '後端與資料庫', value: 74 },
        { label: '部署基礎', value: 66 },
      ],
    },
  },
]

export const demoJobs = mockJobs.slice(0, 12)

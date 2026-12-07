import { describe, expect, it } from 'vitest'
import { demoJobs, demoResumes } from '../src/demo/demoData'
import { getEntryMode } from '../src/entryMode'
import { analyzeJobRequirements } from '../src/matching/jobRequirementAnalyzer'
import { calculateJobMatch, prepareResumeForMatching } from '../src/matching/scoreCalculator'

describe('standalone demo entry', () => {
  it('routes only the exact demo path outside the member entry', () => {
    expect(getEntryMode('/demo')).toBe('demo')
    expect(getEntryMode('/demo/')).toBe('demo')
    expect(getEntryMode('/')).toBe('member')
    expect(getEntryMode('/demo-preview')).toBe('member')
  })

  it('changes real matching output when the sample resume changes', () => {
    const [frontend, data] = demoResumes.map(option => prepareResumeForMatching(option.resume))
    const frontendScores = demoJobs.map(job => calculateJobMatch(frontend, analyzeJobRequirements(job)).matchScore)
    const dataScores = demoJobs.map(job => calculateJobMatch(data, analyzeJobRequirements(job)).matchScore)

    expect(frontendScores).not.toEqual(dataScores)
    expect(frontendScores.some((score, index) => score !== dataScores[index])).toBe(true)
  })

  it('uses explicitly synthetic resume records', () => {
    expect(demoResumes.every(option => option.resume.id.startsWith('demo-resume-'))).toBe(true)
    expect(demoResumes.every(option => option.resume.name.includes('範例'))).toBe(true)
  })
})

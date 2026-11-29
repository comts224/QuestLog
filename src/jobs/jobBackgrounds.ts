import type { JobId } from './starterEquipment'

/** 직업별 배경은 화면 스타일만 구분하며, 게임/저장 데이터에는 영향을 주지 않습니다. */
export const JOB_BACKGROUND_CLASSES: Record<JobId, string> = {
  farmer: 'ql-bg-farmer',
  mage: 'ql-bg-mage',
  knight: 'ql-bg-knight',
  doctor: 'ql-bg-doctor',
  cleric: 'ql-bg-cleric',
}

export function getJobBackgroundClass(job: JobId | null): string {
  return job ? JOB_BACKGROUND_CLASSES[job] : 'ql-bg-farmer'
}

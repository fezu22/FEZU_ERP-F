import { localDateString } from './businessLogic.js'

export const DEFAULT_BRANCH_ID = 'default'
export const normalizeBranchId = (value) => String(value || DEFAULT_BRANCH_ID)

// The day never blocks a sale. Counting cash is optional.
export function getSaleDayStatus(database, { date = localDateString(), branchId = DEFAULT_BRANCH_ID } = {}) {
  const branch = normalizeBranchId(branchId)
  const done = (type) => (database?.dailyClosings || []).some((entry) => entry.date === date && entry.type === type && normalizeBranchId(entry.branchId) === branch)
  return { date, branchId: branch, openingCompleted: done('opening'), closingCompleted: done('closing'), canCreateSale: true, reason: '' }
}

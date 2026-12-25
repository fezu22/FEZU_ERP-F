export function canEditDailyOpening(user) {
  return user?.role === 'admin' || user?.permissions?.admin === true
}

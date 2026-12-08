let checkModeFlag: boolean | null = null
export function isCheckMode(): boolean {
  checkModeFlag ??=
    process.argv.includes('check') || process.argv.includes('sync')
  return checkModeFlag
}

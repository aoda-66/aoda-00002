export const setStorage = <T>(key: string, value: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (e) {
    console.error('Storage set error:', e)
  }
}

export const getStorage = <T>(key: string, defaultValue?: T): T | undefined => {
  try {
    const value = localStorage.getItem(key)
    if (value === null) return defaultValue
    return JSON.parse(value) as T
  } catch (e) {
    console.error('Storage get error:', e)
    return defaultValue
  }
}

export const removeStorage = (key: string): void => {
  try {
    localStorage.removeItem(key)
  } catch (e) {
    console.error('Storage remove error:', e)
  }
}

export const clearStorage = (): void => {
  try {
    localStorage.clear()
  } catch (e) {
    console.error('Storage clear error:', e)
  }
}

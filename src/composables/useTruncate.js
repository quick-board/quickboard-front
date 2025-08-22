/**
 * 문자열을 잘라내는 함수
 * @param {string} text - 잘라낼 문자열
 * @param {number} limit - 최대 길이 (0보다 커야 함)
 * @returns {string} 잘린 문자열
 */
export default function useTruncate(text, limit) {
  if (typeof text !== 'string') {
    throw new TypeError('text must be a string')
  }
  if (typeof limit !== 'number') {
    throw new TypeError('limit must be a number')
  }
  if (limit <= 0) {
    throw new RangeError('invalid limit:', limit)
  }

  if (text.length <= limit) {
    return text
  }

  if (limit <= 3) {
    return text.slice(0, limit)
  }

  return text.slice(0, limit - 3) + '...'
}

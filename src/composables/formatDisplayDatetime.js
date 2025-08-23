import { differenceInSeconds } from 'date-fns'
import { format, toZonedTime } from 'date-fns-tz'

export default function formatDisplayDatetime(datetime, timezone) {
  const now = toZonedTime(new Date(), timezone)
  const date = toZonedTime(datetime, timezone)

  const diffSec = differenceInSeconds(now, date)

  if (diffSec <= 60) {
    //1분이내
    return `${diffSec}초 전`
  } else if (diffSec <= 3600) {
    //1시간 이내
    return `${Math.floor(diffSec / 60)}분 전`
  } else if (diffSec <= 86400) {
    //하루 이내
    return format(date, 'HH:mm')
  } else if (now.getFullYear() === date.getFullYear()) {
    //동일년도
    return format(date, 'MM-dd')
  } else {
    return format(date, 'yy-MM-dd')
  }
}

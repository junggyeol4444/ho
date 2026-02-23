import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format } from 'date-fns'
import { ko } from 'date-fns/locale'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string) {
  return format(new Date(date), 'yyyy.MM.dd', { locale: ko })
}

export function formatDateTime(date: Date | string) {
  return format(new Date(date), 'yyyy.MM.dd HH:mm', { locale: ko })
}

export function formatPoints(points: number) {
  return points.toLocaleString('ko-KR') + 'P'
}

export function getMembershipColor(tier: string) {
  switch (tier) {
    case 'BRONZE': return '#cd7f32'
    case 'SILVER': return '#c0c0c0'
    case 'GOLD': return '#ffd700'
    case 'DIAMOND': return '#b9f2ff'
    default: return '#9ca3af'
  }
}

export function getMembershipLabel(tier: string) {
  switch (tier) {
    case 'BRONZE': return '브론즈'
    case 'SILVER': return '실버'
    case 'GOLD': return '골드'
    case 'DIAMOND': return '다이아'
    default: return '일반'
  }
}

export function getCategoryLabel(category: string) {
  const labels: Record<string, string> = {
    NOTICE: '공지',
    FREE: '자유',
    FANART: '팬아트',
    REVIEW: '방송후기',
    MEME: '짤',
    QUESTION: '질문',
    MEMBERSHIP: '멤버십',
    CLOTHING: '의류',
    ACCESSORY: '악세사리',
    DIGITAL: '디지털',
    LIMITED: '한정판',
    FANART_GALLERY: '팬아트',
    CAPTURE: '캡처',
    MEME_GALLERY: '짤',
    MEMBERSHIP_GALLERY: '멤버십',
    OPENING: '오프닝',
    ENDING: '엔딩',
    BGM: 'BGM',
    POPULAR: '인기곡',
  }
  return labels[category] || category
}

export type MembershipTier = 'NONE' | 'BRONZE' | 'SILVER' | 'GOLD' | 'DIAMOND'
export type Role = 'ADMIN' | 'USER'
export type PointType = 'EARN' | 'SPEND'
export type PaymentStatus = 'PENDING' | 'COMPLETED' | 'FAILED' | 'REFUNDED'
export type PostCategory = 'NOTICE' | 'FREE' | 'FANART' | 'REVIEW' | 'MEME' | 'QUESTION' | 'MEMBERSHIP'
export type ProductCategory = 'CLOTHING' | 'ACCESSORY' | 'DIGITAL' | 'LIMITED'
export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED'
export type EventType = 'RAFFLE' | 'QUIZ' | 'ANNIVERSARY' | 'OTHER'
export type GalleryCategory = 'FANART' | 'CAPTURE' | 'MEME' | 'MEMBERSHIP'
export type GameType = 'ATTENDANCE' | 'ROULETTE' | 'QUIZ' | 'RANDOM_BOX'
export type MusicCategory = 'OPENING' | 'ENDING' | 'BGM' | 'POPULAR'
export type ShopItemCategory = 'NICKNAME_COLOR' | 'BADGE' | 'PROFILE_FRAME' | 'COUPON' | 'GAME_PLAY'

export interface User {
  id: string
  username?: string
  email: string
  nickname?: string
  profileImage?: string
  nicknameColor?: string
  membershipTier: MembershipTier
  membershipExpire?: Date
  points: number
  badges: string[]
  role: Role
  createdAt: Date
}

export interface Post {
  id: string
  userId: string
  category: PostCategory
  title: string
  content: string
  images: string[]
  views: number
  likes: number
  isMembershipOnly: boolean
  isPinned: boolean
  createdAt: Date
  updatedAt: Date
  user?: User
  comments?: Comment[]
  _count?: { comments: number; likedBy: number }
}

export interface Comment {
  id: string
  postId: string
  userId: string
  content: string
  parentId?: string
  createdAt: Date
  user?: User
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  images: string[]
  category: ProductCategory
  stock: number
  options?: Record<string, string[]>
  isActive: boolean
  createdAt: Date
}

export interface CartItem {
  id: string
  userId: string
  productId: string
  quantity: number
  options?: Record<string, string>
  product?: Product
}

export interface Order {
  id: string
  userId: string
  totalAmount: number
  pointsUsed: number
  status: OrderStatus
  createdAt: Date
}

export interface Schedule {
  id: string
  dayOfWeek: number
  startTime: string
  endTime: string
  title: string
  description?: string
  isMembershipOnly: boolean
  isDayOff: boolean
}

export interface Event {
  id: string
  title: string
  description: string
  type: EventType
  startDate: Date
  endDate: Date
  isActive: boolean
  createdAt: Date
}

export interface GalleryItem {
  id: string
  userId: string
  imageUrl: string
  description?: string
  tags: string[]
  category: GalleryCategory
  likes: number
  isMembershipOnly: boolean
  createdAt: Date
  user?: User
}

export interface Poll {
  id: string
  title: string
  options: PollOption[]
  endDate: Date
  createdAt: Date
}

export interface PollOption {
  id: string
  text: string
  votes: number
}

export interface Music {
  id: string
  title: string
  artist: string
  fileUrl: string
  albumCover?: string
  category: MusicCategory
  isMembershipOnly: boolean
  playCount: number
  lyrics?: string
  createdAt: Date
}

export interface Notification {
  id: string
  userId: string
  type: string
  message: string
  isRead: boolean
  link?: string
  createdAt: Date
}

export interface ShopItem {
  id: string
  name: string
  description: string
  price: number
  category: ShopItemCategory
  imageUrl?: string
  isActive: boolean
  createdAt: Date
}

export interface PointHistory {
  id: string
  userId: string
  amount: number
  type: PointType
  description: string
  createdAt: Date
  expireDate?: Date
}

export interface GameHistory {
  id: string
  userId: string
  gameType: GameType
  result?: string
  pointsEarned: number
  createdAt: Date
}

export interface MembershipPayment {
  id: string
  userId: string
  tier: MembershipTier
  amount: number
  paymentMethod: string
  status: PaymentStatus
  createdAt: Date
}

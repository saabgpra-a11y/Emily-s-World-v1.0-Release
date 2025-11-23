export interface User {
  id: string;
  username: string;
  walletBalance: number;
  lastDailyClaim: number | null; // Timestamp
  lastLoginDate: string | null; // YYYY-MM-DD
  referralCode: string;
  referredBy: string | null; // Referrer's ID
  totalDeposits: number;
  isFirstDepositMade: boolean;
  earnedBadges: BadgeId[];
  depositHistory: Deposit[];
  withdrawalHistory: Withdrawal[];
  lastDailyLoginBonusClaim: number | null; // Timestamp
}

export interface Deposit {
  id: string;
  userId: string;
  amount: number;
  bonusAmount: number;
  timestamp: number;
}

export interface Withdrawal {
  id: string;
  userId: string;
  amount: number;
  method: WithdrawalMethod;
  status: 'pending' | 'completed' | 'failed';
  timestamp: number;
  kycRequired: boolean;
  kycStatus?: 'pending' | 'completed' | 'failed'; // Optional, only present if kycRequired is true
  accountDetails: string; // Added account details for withdrawal
}

export enum WithdrawalMethod {
  BANK = 'Bank Transfer',
  EASYPAISA = 'EasyPaisa',
  JAZZCASH = 'JazzCash',
  CRYPTO = 'Crypto',
}

export interface Achievement {
  id: BadgeId;
  name: string;
  description: string;
  iconPath: string; // SVG path data 'd' attribute
  iconClass: string; // Tailwind CSS classes for the SVG
  threshold?: number; // For achievements with a quantitative threshold
}

export enum BadgeId {
  FIRST_DEPOSIT = 'first_deposit',
  FIVE_DEPOSITS = 'five_deposits',
  TEN_DEPOSITS = 'ten_deposits',
  FIRST_REFERRAL = 'first_referral',
  FIVE_REFERRALS = 'five_referrals',
  TEN_REFERRALS = 'ten_referrals',
  SEVEN_DAY_STREAK = 'seven_day_streak',
  THIRTY_DAY_STREAK = 'thirty_day_streak',
  FIFTY_THOUSAND_WALLET = 'fifty_thousand_wallet',
  HUNDRED_THOUSAND_WALLET = 'hundred_thousF_wallet',
}

export interface Notification {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  timestamp: number;
}

export interface Referral {
  referrerId: string;
  referredUserId: string;
  timestamp: number;
  firstDepositMade: boolean;
  bonusAwarded: boolean;
}

// Global App State
export interface AppState {
  currentUser: User | null;
  users: User[]; // All simulated users
  referrals: Referral[]; // All referral links
  notifications: Notification[];
}
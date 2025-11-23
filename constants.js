// Redefining WithdrawalMethod as a simple JS object for constants, since enums are not valid JS.
export const WithdrawalMethod = {
  BANK: 'Bank Transfer',
  EASYPAISA: 'EasyPaisa',
  JAZZCASH: 'JazzCash',
  CRYPTO: 'Crypto',
};

// Redefining BadgeId as a simple JS object for constants, since enums are not valid JS.
export const BadgeId = {
  FIRST_DEPOSIT: 'first_deposit',
  FIVE_DEPOSITS: 'five_deposits',
  TEN_DEPOSITS: 'ten_deposits',
  FIRST_REFERRAL: 'first_referral',
  FIVE_REFERRALS: 'five_referrals',
  TEN_REFERRALS: 'ten_referrals',
  SEVEN_DAY_STREAK: 'seven_day_streak',
  THIRTY_DAY_STREAK: 'thirty_day_streak',
  FIFTY_THOUSAND_WALLET: 'fifty_thousand_wallet',
  HUNDRED_THOUSAND_WALLET: 'hundred_thousF_wallet',
};

// Leaderboard Categories
export const LeaderboardCategory = {
  TOP_CLAIMERS: 'top_claimers',
  TOP_REFERRERS: 'top_referrers',
  RICHEST_USERS: 'richest_users',
};

export const DAILY_REWARD_PERCENTAGE = 0.02; // 2% of wallet balance
export const MAX_DAILY_REWARD_CAP = 500; // Max daily reward in currency units
export const DAILY_CLAIM_COOLDOWN_MS = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

export const FIRST_DEPOSIT_BONUS_PERCENTAGE = 0.03; // 3% first deposit bonus
export const MIN_DEPOSIT_AMOUNT = 10;

export const REFERRAL_BONUS_FIRST_DEPOSIT_AMOUNT = 100; // Flat bonus for referrer when referred user makes first deposit

export const MIN_WITHDRAWAL_THRESHOLD = 50;
export const KYC_WITHDRAWAL_THRESHOLD = 1000; // KYC required for withdrawals >= 1000

export const DAILY_LOGIN_BONUS_AMOUNT = 5; // Fixed amount for daily login bonus

export const WITHDRAWAL_METHODS = [
  WithdrawalMethod.BANK,
  WithdrawalMethod.EASYPAISA,
  WithdrawalMethod.JAZZCASH,
  WithdrawalMethod.CRYPTO,
];

// Achievement Badges
export const ACHIEVEMENTS = [
  {
    id: BadgeId.FIRST_DEPOSIT,
    name: 'First Deposit',
    description: 'Made your first deposit!',
    iconPath: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z",
    iconClass: "h-6 w-6 text-yellow-500",
  },
  {
    id: BadgeId.FIVE_DEPOSITS,
    name: 'Frequent Depositor',
    description: 'Made 5 deposits!',
    iconPath: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8V9m0 3v2m0 3.5V18m0-11.5H9.5m3.5 0H14M12 12h-1m1 0h1m-7.5 3h10M12 9v6M10 20l4-4m-4 0l4 4",
    iconClass: "h-6 w-6 text-gray-400",
    threshold: 5,
  },
  {
    id: BadgeId.FIRST_REFERRAL,
    name: 'First Referrer',
    description: 'Referred your first friend!',
    iconPath: "M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM12 14c-1.472-0.655-2.812-1-4-1s-2.528 0.345-4 1v4h8v-4z",
    iconClass: "h-6 w-6 text-purple-500",
    threshold: 1,
  },
  {
    id: BadgeId.FIVE_REFERRALS,
    name: 'Social Butterfly',
    description: 'Referred 5 friends!',
    iconPath: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H2m2-2a4 4 0 104-4H4V2a4 4 0 00-4 4v2m7 12v-6A4 4 0 005 10H2.5",
    iconClass: "h-6 w-6 text-purple-400",
    threshold: 5,
  },
  {
    id: BadgeId.SEVEN_DAY_STREAK,
    name: '7-Day Streak',
    description: 'Claimed daily bonus 7 days in a row!',
    iconPath: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
    iconClass: "h-6 w-6 text-red-500",
    threshold: 7, // Placeholder, requires more complex streak tracking
  },
  {
    id: BadgeId.FIFTY_THOUSAND_WALLET,
    name: 'Wealth Builder',
    description: 'Reached a wallet balance of 50,000!',
    iconPath: "M9 8h6m-5 0v3M9 17h6m-5 0v3M4 14v6a2 2 0 002 2h12a2 2 0 002-2v-6M4 14H2a2 2 0 00-2 2v6a2 2 0 002 2h2V14zm16 0h2a2 2 0 012 2v6a2 2 0 01-2 2h-2V14zM4 14V4a2 2 0 012-2h12a2 2 0 012 2v10m-5-4h-2a2 2 0 00-2 2v2a2 2 0 002 2h2V10z",
    iconClass: "h-6 w-6 text-green-500",
    threshold: 50000,
  }
];

export const LEADERBOARD_CATEGORIES = [
  { id: LeaderboardCategory.TOP_CLAIMERS, name: 'Top Claimers' },
  { id: LeaderboardCategory.TOP_REFERRERS, name: 'Top Referrers' },
  { id: LeaderboardCategory.RICHEST_USERS, name: 'Richest Users' },
];

export const MOCK_LEADERBOARD_USERS = [
  { id: 'user1', username: 'CryptoKing', value: 125000 },
  { id: 'user2', username: 'DailyMiner', value: 98000 },
  { id: 'user3', username: 'ReferralMaster', value: 75000 },
  { id: 'user4', username: 'EmilyFanboy', value: 60000 },
  { id: 'user5', username: 'LuckyDepositor', value: 45000 },
];
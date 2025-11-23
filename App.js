import React, { useState, useEffect, useCallback } from 'react';
// Removed all type imports as they are not valid JavaScript.
// User, AppState, Deposit, Withdrawal, Notification, Referral, WithdrawalMethod, BadgeId, Achievement
import { saveAppState, loadAppState } from './services/localStorageService.js';
import { generateUniqueId, generateReferralCode } from './utils/idGenerator.js';
import { hasCooldownPassed, getTodayDateString, isNewDayLogin } from './utils/dateTime.js';
import {
  DAILY_CLAIM_COOLDOWN_MS,
  DAILY_REWARD_PERCENTAGE,
  MAX_DAILY_REWARD_CAP,
  FIRST_DEPOSIT_BONUS_PERCENTAGE,
  REFERRAL_BONUS_FIRST_DEPOSIT_AMOUNT,
  MIN_DEPOSIT_AMOUNT,
  MIN_WITHDRAWAL_THRESHOLD,
  KYC_WITHDRAWAL_THRESHOLD,
  DAILY_LOGIN_BONUS_AMOUNT,
  ACHIEVEMENTS,
  BadgeId, // Re-imported BadgeId as a JS object
} from './constants.js';
import Notifications from './components/Notifications.js';
import AuthScreen from './components/AuthScreen.js';
import Dashboard from './components/Dashboard.js';
import Header from './components/Header.js';
import DepositForm from './components/DepositForm.js';
import WithdrawalForm from './components/WithdrawalForm.js';
import Profile from './components/Profile.js';
import ReferralSystem from './components/ReferralSystem.js';
import Leaderboard from './components/Leaderboard.js';
import { LeaderboardCategory } from './constants.js'; // Re-imported LeaderboardCategory as a JS object
import MiniGames from './components/MiniGames.js';
import Staking from './components/Staking.js';
import VIPMembership from './components/VIPMembership.js';

const App = () => {
  const [appState, setAppState] = useState(() => {
    const storedState = loadAppState();
    if (storedState) {
      // Ensure all new fields are initialized for existing users
      const updatedUsers = storedState.users.map((user) => ({
        ...user,
        lastDailyLoginBonusClaim: user.lastDailyLoginBonusClaim ?? null,
        isFirstDepositMade: user.isFirstDepositMade ?? false,
        earnedBadges: user.earnedBadges ?? [],
        // Ensure kycStatus is initialized for existing withdrawals if kycRequired is true
        withdrawalHistory: user.withdrawalHistory.map(w => ({
          ...w,
          kycStatus: w.kycStatus ?? (w.kycRequired ? 'pending' : undefined),
          accountDetails: w.accountDetails ?? '', // Initialize accountDetails
        })),
      }));
      return {
        ...storedState,
        users: updatedUsers,
        notifications: storedState.notifications || [],
        referrals: storedState.referrals || [],
      };
    }
    return {
      currentUser: null,
      users: [],
      referrals: [],
      notifications: [],
    };
  });

  const [activeRoute, setActiveRoute] = useState('dashboard');
  const [isClaimingDailyReward, setIsClaimingDailyReward] = useState(false);
  const [isProcessingDeposit, setIsProcessingDeposit] = useState(false);
  const [isProcessingWithdrawal, setIsProcessingWithdrawal] = useState(false);

  useEffect(() => {
    saveAppState(appState);
  }, [appState]);

  // Handle daily login bonus and check for daily reward cooldown on app load
  useEffect(() => {
    if (appState.currentUser) {
      const today = getTodayDateString();
      if (isNewDayLogin(appState.currentUser.lastLoginDate)) {
        console.log(`New day login for ${appState.currentUser.username}`);
        // Award daily login bonus
        let updatedUser = { ...appState.currentUser };
        const lastLoginTimestamp = updatedUser.lastDailyLoginBonusClaim;
        const now = Date.now();
        const twentyFourHoursAgo = now - DAILY_CLAIM_COOLDOWN_MS;

        if (!lastLoginTimestamp || lastLoginTimestamp < twentyFourHoursAgo) {
          updatedUser = {
            ...updatedUser,
            walletBalance: updatedUser.walletBalance + DAILY_LOGIN_BONUS_AMOUNT,
            lastDailyLoginBonusClaim: now,
          };
          addNotification(
            'success',
            `Daily login bonus of $${DAILY_LOGIN_BONUS_AMOUNT} awarded!`
          );
        }

        // Update last login date
        updatedUser.lastLoginDate = today;

        setAppState((prevState) => {
          const users = prevState.users.map((u) =>
            u.id === updatedUser.id ? updatedUser : u
          );
          return {
            ...prevState,
            currentUser: updatedUser,
            users,
          };
        });
      }
    }
  }, [appState.currentUser, appState.users]); // Removed addNotification from dependencies

  const addNotification = useCallback((type, message) => {
    setAppState((prevState) => ({
      ...prevState,
      notifications: [
        ...prevState.notifications,
        { id: generateUniqueId(), message, type, timestamp: Date.now() },
      ],
    }));
  }, []); // Empty dependency array means this function is stable

  const dismissNotification = useCallback((id) => {
    setAppState((prevState) => ({
      ...prevState,
      notifications: prevState.notifications.filter((n) => n.id !== id),
    }));
  }, []);

  const updateCurrentUser = useCallback((updatedUser) => {
    setAppState((prevState) => {
      const updatedUsers = prevState.users.map((user) =>
        user.id === updatedUser.id ? updatedUser : user
      );
      return {
        ...prevState,
        currentUser: updatedUser,
        users: updatedUsers,
      };
    });
  }, []);

  const checkAndAwardBadge = useCallback(
    (userId, badgeId, threshold, value) => {
      setAppState((prevState) => {
        const userIndex = prevState.users.findIndex((u) => u.id === userId);
        if (userIndex === -1) return prevState;

        const user = { ...prevState.users[userIndex] };
        if (user.earnedBadges.includes(badgeId)) {
          return prevState; // User already has this badge
        }

        let shouldAward = false;
        if (threshold !== undefined && value !== undefined) {
          shouldAward = value >= threshold;
        } else if (badgeId === BadgeId.FIRST_DEPOSIT) {
          shouldAward = user.depositHistory.length >= 1;
        } else if (badgeId === BadgeId.FIRST_REFERRAL) {
          shouldAward =
            prevState.referrals.filter((r) => r.referrerId === userId).length >= 1;
        }

        if (shouldAward) {
          user.earnedBadges = [...user.earnedBadges, badgeId];
          const badge = ACHIEVEMENTS.find((a) => a.id === badgeId);
          if (badge) {
            addNotification('success', `Achievement Unlocked: ${badge.name}!`);
          }

          const updatedUsers = [...prevState.users];
          updatedUsers[userIndex] = user;

          return {
            ...prevState,
            currentUser: user.id === prevState.currentUser?.id ? user : prevState.currentUser,
            users: updatedUsers,
          };
        }
        return prevState;
      });
    },
    [addNotification]
  );

  const handleLogin = useCallback((user) => {
    const today = getTodayDateString();
    let updatedUser = { ...user };

    // Handle daily login bonus
    if (isNewDayLogin(updatedUser.lastLoginDate)) {
      const lastLoginTimestamp = updatedUser.lastDailyLoginBonusClaim;
      const now = Date.now();
      const twentyFourHoursAgo = now - DAILY_CLAIM_COOLDOWN_MS; // Using same cooldown for simplicity

      if (!lastLoginTimestamp || lastLoginTimestamp < twentyFourHoursAgo) {
        updatedUser = {
          ...updatedUser,
          walletBalance: updatedUser.walletBalance + DAILY_LOGIN_BONUS_AMOUNT,
          lastDailyLoginBonusClaim: now,
        };
        addNotification(
          'success',
          `Daily login bonus of $${DAILY_LOGIN_BONUS_AMOUNT} awarded!`
        );
      }
      updatedUser.lastLoginDate = today;
    }

    setAppState((prevState) => {
      const users = prevState.users.map((u) =>
        u.id === updatedUser.id ? updatedUser : u
      );
      return {
        ...prevState,
        currentUser: updatedUser,
        users,
      };
    });
    setActiveRoute('dashboard');
    addNotification('success', `Welcome back, ${updatedUser.username}!`);
  }, [addNotification]);

  const handleRegister = useCallback((username, referralCode) => {
    const newUserId = generateUniqueId();
    const newUserReferralCode = generateReferralCode();
    const newUser = {
      id: newUserId,
      username,
      walletBalance: 0,
      lastDailyClaim: null,
      lastLoginDate: getTodayDateString(),
      referralCode: newUserReferralCode,
      referredBy: null,
      totalDeposits: 0,
      isFirstDepositMade: false,
      earnedBadges: [],
      depositHistory: [],
      withdrawalHistory: [],
      lastDailyLoginBonusClaim: Date.now(),
    };

    let referringUser;
    if (referralCode) {
      referringUser = appState.users.find((u) => u.referralCode === referralCode);
      if (referringUser) {
        newUser.referredBy = referringUser.id;
        const newReferral = {
          referrerId: referringUser.id,
          referredUserId: newUser.id,
          timestamp: Date.now(),
          firstDepositMade: false,
          bonusAwarded: false,
        };
        setAppState((prevState) => ({
          ...prevState,
          referrals: [...prevState.referrals, newReferral],
        }));
        addNotification('info', `You were referred by ${referringUser.username}!`);
      } else {
        addNotification('warning', 'Invalid referral code, proceeding without it.');
      }
    }

    setAppState((prevState) => ({
      ...prevState,
      users: [...prevState.users, newUser],
      currentUser: newUser,
    }));
    setActiveRoute('dashboard');
    addNotification('success', `Account created for ${username}!`);
  }, [appState.users, addNotification]);

  const handleLogout = useCallback(() => {
    setAppState((prevState) => ({ ...prevState, currentUser: null }));
    setActiveRoute('auth');
    addNotification('info', 'Logged out successfully.');
  }, [addNotification]);

  const handleClaimDailyReward = useCallback(async () => {
    if (!appState.currentUser) return;

    setIsClaimingDailyReward(true);
    try {
      if (!hasCooldownPassed(appState.currentUser.lastDailyClaim, DAILY_CLAIM_COOLDOWN_MS)) {
        addNotification('error', 'You can only claim daily rewards once every 24 hours.');
        return;
      }

      const rewardAmount = Math.min(
        appState.currentUser.walletBalance * DAILY_REWARD_PERCENTAGE,
        MAX_DAILY_REWARD_CAP
      );

      if (rewardAmount <= 0) {
        addNotification('info', 'Your wallet balance is too low to earn a daily reward.');
        return;
      }

      const updatedUser = {
        ...appState.currentUser,
        walletBalance: appState.currentUser.walletBalance + rewardAmount,
        lastDailyClaim: Date.now(),
      };
      updateCurrentUser(updatedUser);
      addNotification('success', `Claimed $${rewardAmount.toLocaleString()} daily reward!`);
      checkAndAwardBadge(updatedUser.id, BadgeId.FIFTY_THOUSAND_WALLET, 50000, updatedUser.walletBalance);
      checkAndAwardBadge(updatedUser.id, BadgeId.HUNDRED_THOUSAND_WALLET, 100000, updatedUser.walletBalance); // Assuming this badge exists
    } catch (error) {
      addNotification('error', 'Failed to claim daily reward. Please try again.');
      console.error('Daily reward claim error:', error);
    } finally {
      setIsClaimingDailyReward(false);
    }
  }, [appState.currentUser, addNotification, updateCurrentUser, checkAndAwardBadge]);

  const handleDeposit = useCallback(async (depositData) => {
    if (!appState.currentUser) return;
    setIsProcessingDeposit(true);
    try {
      if (depositData.amount < MIN_DEPOSIT_AMOUNT) {
        addNotification('error', `Minimum deposit amount is $${MIN_DEPOSIT_AMOUNT}.`);
        return;
      }

      const newDeposit = {
        ...depositData,
        id: generateUniqueId(),
        userId: appState.currentUser.id,
        timestamp: Date.now(),
      };

      let updatedUser = {
        ...appState.currentUser,
        walletBalance: appState.currentUser.walletBalance + newDeposit.amount + newDeposit.bonusAmount,
        depositHistory: [...appState.currentUser.depositHistory, newDeposit],
        totalDeposits: appState.currentUser.totalDeposits + newDeposit.amount,
      };

      // Check for first deposit bonus and update flag
      if (!updatedUser.isFirstDepositMade) {
        updatedUser.isFirstDepositMade = true;
        addNotification('success', `First deposit bonus of $${newDeposit.bonusAmount.toLocaleString()} applied!`);
      }

      updateCurrentUser(updatedUser);
      addNotification('success', `Deposited $${newDeposit.amount.toLocaleString()} successfully! Total: $${(newDeposit.amount + newDeposit.bonusAmount).toLocaleString()}`);

      // Check and award badges related to deposits
      checkAndAwardBadge(updatedUser.id, BadgeId.FIRST_DEPOSIT);
      checkAndAwardBadge(updatedUser.id, BadgeId.FIVE_DEPOSITS, 5, updatedUser.depositHistory.length);
      checkAndAwardBadge(updatedUser.id, BadgeId.TEN_DEPOSITS, 10, updatedUser.depositHistory.length);
      checkAndAwardBadge(updatedUser.id, BadgeId.FIFTY_THOUSAND_WALLET, 50000, updatedUser.walletBalance);
      checkAndAwardBadge(updatedUser.id, BadgeId.HUNDRED_THOUSAND_WALLET, 100000, updatedUser.walletBalance);

      // Handle referral bonus for referrer
      setAppState((prevState) => {
        const updatedReferrals = prevState.referrals.map((r) => {
          if (r.referredUserId === updatedUser.id && !r.firstDepositMade && !r.bonusAwarded) {
            const referrer = prevState.users.find((u) => u.id === r.referrerId);
            if (referrer) {
              const updatedReferrer = {
                ...referrer,
                walletBalance: referrer.walletBalance + REFERRAL_BONUS_FIRST_DEPOSIT_AMOUNT,
              };
              updateCurrentUser(updatedReferrer); // Update referrer's balance
              addNotification(
                'info',
                `${referrer.username} earned a referral bonus of $${REFERRAL_BONUS_FIRST_DEPOSIT_AMOUNT.toLocaleString()} from ${updatedUser.username}'s first deposit!`
              );
              checkAndAwardBadge(referrer.id, BadgeId.FIRST_REFERRAL);
              checkAndAwardBadge(
                referrer.id,
                BadgeId.FIVE_REFERRALS,
                5,
                prevState.referrals.filter((ref) => ref.referrerId === referrer.id && ref.bonusAwarded).length + 1
              );
            }
            return { ...r, firstDepositMade: true, bonusAwarded: true };
          }
          return r;
        });
        return { ...prevState, referrals: updatedReferrals };
      });
    } catch (error) {
      addNotification('error', 'Failed to process deposit. Please try again.');
      console.error('Deposit error:', error);
    } finally {
      setIsProcessingDeposit(false);
    }
  }, [appState.currentUser, addNotification, updateCurrentUser, checkAndAwardBadge]);

  const handleWithdrawal = useCallback(async (withdrawalData) => {
    if (!appState.currentUser) return;
    setIsProcessingWithdrawal(true);
    try {
      if (withdrawalData.amount < MIN_WITHDRAWAL_THRESHOLD) {
        addNotification('error', `Minimum withdrawal amount is $${MIN_WITHDRAWAL_THRESHOLD}.`);
        return;
      }
      if (appState.currentUser.walletBalance < withdrawalData.amount) {
        addNotification('error', 'Insufficient wallet balance for this withdrawal.');
        return;
      }

      const kycRequired = typeof withdrawalData.amount === 'number' && withdrawalData.amount >= KYC_WITHDRAWAL_THRESHOLD;
      const kycStatus = kycRequired ? 'pending' : undefined;

      const newWithdrawal = {
        ...withdrawalData,
        id: generateUniqueId(),
        userId: appState.currentUser.id,
        status: kycRequired ? 'pending' : 'completed', // Simulate immediate completion for non-KYC
        timestamp: Date.now(),
        kycRequired: kycRequired,
        kycStatus: kycStatus, // Set kycStatus
      };

      const updatedUser = {
        ...appState.currentUser,
        walletBalance: appState.currentUser.walletBalance - newWithdrawal.amount,
        withdrawalHistory: [...appState.currentUser.withdrawalHistory, newWithdrawal],
      };
      updateCurrentUser(updatedUser);

      addNotification(
        'success',
        `Withdrawal of $${newWithdrawal.amount.toLocaleString()} ${kycRequired ? 'pending KYC verification' : 'completed'}.`
      );
    } catch (error) {
      addNotification('error', 'Failed to process withdrawal. Please try again.');
      console.error('Withdrawal error:', error);
    } finally {
      setIsProcessingWithdrawal(false);
    }
  }, [appState.currentUser, addNotification, updateCurrentUser]);

  // Render the appropriate screen based on currentUser and activeRoute
  const renderContent = () => {
    if (!appState.currentUser) {
      return React.createElement(AuthScreen, { onLogin: handleLogin, onRegister: handleRegister, users: appState.users });
    }

    switch (activeRoute) {
      case 'dashboard':
        return (
          React.createElement(Dashboard, {
            currentUser: appState.currentUser,
            onClaimDailyReward: handleClaimDailyReward,
            isClaiming: isClaimingDailyReward
          })
        );
      case 'deposit':
        return (
          React.createElement(DepositForm, {
            currentUser: appState.currentUser,
            onDeposit: handleDeposit,
            isProcessing: isProcessingDeposit
          })
        );
      case 'withdraw':
        return (
          React.createElement(WithdrawalForm, {
            currentUser: appState.currentUser,
            onWithdrawal: handleWithdrawal,
            isProcessing: isProcessingWithdrawal
          })
        );
      case 'profile':
        return (
          React.createElement(Profile, {
            currentUser: appState.currentUser,
            earnedBadges: ACHIEVEMENTS.filter((badge) =>
              appState.currentUser?.earnedBadges.includes(badge.id)
            )
          })
        );
      case 'referrals':
        return (
          React.createElement(ReferralSystem, {
            currentUser: appState.currentUser,
            referrals: appState.referrals.filter((r) => r.referrerId === appState.currentUser?.id)
          })
        );
      case 'leaderboard':
        return (
          React.createElement(
            'div',
            { className: 'container mx-auto p-4 sm:p-6 lg:p-8' },
            React.createElement(
              'h2',
              { className: 'text-3xl font-bold text-gray-800 mb-6' },
              'Leaderboards'
            ),
            React.createElement(Leaderboard, { category: LeaderboardCategory.RICHEST_USERS }),
            React.createElement(Leaderboard, { category: LeaderboardCategory.TOP_CLAIMERS }),
            React.createElement(Leaderboard, { category: LeaderboardCategory.TOP_REFERRERS })
          )
        );
      case 'mini-games':
        return React.createElement(MiniGames, null);
      case 'staking':
        return React.createElement(Staking, null);
      case 'vip':
        return React.createElement(VIPMembership, null);
      default:
        return React.createElement(Dashboard, {
          currentUser: appState.currentUser,
          onClaimDailyReward: handleClaimDailyReward,
          isClaiming: isClaimingDailyReward
        });
    }
  };

  return React.createElement(
    'div',
    { className: 'min-h-screen bg-gray-100' },
    appState.currentUser && (
      React.createElement(Header, {
        currentUser: appState.currentUser,
        onLogout: handleLogout,
        onNavigate: setActiveRoute,
        activeRoute: activeRoute
      })
    ),
    React.createElement(
      'main',
      { className: 'py-6' },
      renderContent()
    ),
    React.createElement(Notifications, { notifications: appState.notifications, onDismissNotification: dismissNotification })
  );
};

export default App;
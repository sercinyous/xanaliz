'use client'

import React, { useState, useEffect } from 'react'
import Header from './Header'
import ApiTokenManager from './ApiTokenManager'
import AccountAnalysis from './AccountAnalysis'
import styles from './Dashboard.module.css'

interface AccountData {
  username: string
  name: string
  description: string
  verified: boolean
  profileImage: string
  followers: number
  following: number
  totalTweets: number
  dailyTweets: Record<string, number>
  dailyLikes: Record<string, number>
  dailyViews: Record<string, number>
  totals: {
    likes: number
    views: number
    retweets: number
    replies: number
  }
  weeklyData: Array<{ week: string; tweets: number; likes: number; views: number }>
  monthlyData: Array<{ month: string; tweets: number; likes: number; views: number }>
}

const Dashboard = () => {
  const [apiToken, setApiToken] = useState<string>('')
  const [accounts, setAccounts] = useState<AccountData[]>([])

  useEffect(() => {
    // LocalStorage'dan token'ı yükle
    const savedToken = localStorage.getItem('x_api_token')
    if (savedToken) {
      setApiToken(savedToken)
    }

    // LocalStorage'dan hesapları yükle
    const savedAccounts = localStorage.getItem('x_accounts')
    if (savedAccounts) {
      setAccounts(JSON.parse(savedAccounts))
    }
  }, [])

  const handleTokenSave = (token: string) => {
    setApiToken(token)
    localStorage.setItem('x_api_token', token)
  }

  const handleAccountAdd = (accountData: AccountData) => {
    const updatedAccounts = [...accounts, accountData]
    setAccounts(updatedAccounts)
    localStorage.setItem('x_accounts', JSON.stringify(updatedAccounts))
  }

  const handleAccountRemove = (username: string) => {
    const updatedAccounts = accounts.filter(acc => acc.username !== username)
    setAccounts(updatedAccounts)
    localStorage.setItem('x_accounts', JSON.stringify(updatedAccounts))
  }

  return (
    <div className={styles.dashboard}>
      <Header />
      <div className={styles.content}>
        <ApiTokenManager 
          token={apiToken} 
          onTokenSave={handleTokenSave} 
        />
        
        {apiToken && (
          <AccountAnalysis
            apiToken={apiToken}
            accounts={accounts}
            onAccountAdd={handleAccountAdd}
            onAccountRemove={handleAccountRemove}
          />
        )}

        {!apiToken && (
          <div className={styles.emptyState}>
            <p>X API token'ınızı ekleyerek başlayın</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard
'use client'

import React, { useState } from 'react'
import { Search, X, Loader2, Calendar, Heart, Eye, MessageSquare } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import styles from './AccountAnalysis.module.css'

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

interface AccountAnalysisProps {
  apiToken: string
  accounts: AccountData[]
  onAccountAdd: (account: AccountData) => void
  onAccountRemove: (username: string) => void
}

const AccountAnalysis: React.FC<AccountAnalysisProps> = ({
  apiToken,
  accounts,
  onAccountAdd,
  onAccountRemove,
}) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchAccountData = async (username: string) => {
    if (!username.trim()) {
      setError('Lütfen bir kullanıcı adı girin')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/x-api', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: username.replace('@', ''),
          bearerToken: apiToken,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Veri alınamadı')
      }

      onAccountAdd(data)
      setSearchTerm('')
    } catch (err: any) {
      setError(err.message || 'Bir hata oluştu')
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    fetchAccountData(searchTerm)
  }

  // Günlük verileri grafik formatına çevir
  const getDailyChartData = (account: AccountData) => {
    const dates = Object.keys(account.dailyTweets).sort()
    return dates.map(date => ({
      date: new Date(date).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' }),
      tweets: account.dailyTweets[date] || 0,
      likes: account.dailyLikes[date] || 0,
      views: account.dailyViews[date] || 0,
    }))
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Hesap Analizi</h2>
        <p>X hesaplarını ekleyin ve analiz edin</p>
      </div>

      <form onSubmit={handleSearch} className={styles.searchForm}>
        <div className={styles.searchInput}>
          <Search size={20} />
          <input
            type="text"
            placeholder="@kullaniciadi şeklinde girin"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value.replace('@', ''))}
            disabled={loading}
          />
        </div>
        <button type="submit" disabled={loading} className={styles.searchButton}>
          {loading ? <Loader2 size={20} className={styles.spinner} /> : 'Analiz Et'}
        </button>
      </form>

      {error && <div className={styles.error}>{error}</div>}

      {accounts.length === 0 && !loading && (
        <div className={styles.emptyState}>
          <Search size={48} />
          <p>Analiz etmek için bir X kullanıcı adı girin</p>
        </div>
      )}

      {accounts.map((account) => {
        const dailyData = getDailyChartData(account)

        return (
          <div key={account.username} className={styles.accountCard}>
            <div className={styles.accountHeader}>
              <div className={styles.profileInfo}>
                {account.profileImage && (
                  <img src={account.profileImage} alt={account.name} className={styles.profileImage} />
                )}
                <div>
                  <h3>
                    {account.name}
                    {account.verified && <span className={styles.verified}>✓</span>}
                  </h3>
                  <p className={styles.username}>@{account.username}</p>
                </div>
              </div>
              <button
                onClick={() => onAccountRemove(account.username)}
                className={styles.removeButton}
              >
                <X size={20} />
              </button>
            </div>

            <div className={styles.metrics}>
              <div className={styles.metric}>
                <Calendar size={20} />
                <div>
                  <span className={styles.metricValue}>{account.totalTweets.toLocaleString('tr-TR')}</span>
                  <span className={styles.metricLabel}>Toplam Tweet</span>
                </div>
              </div>
              <div className={styles.metric}>
                <Heart size={20} />
                <div>
                  <span className={styles.metricValue}>{account.totals.likes.toLocaleString('tr-TR')}</span>
                  <span className={styles.metricLabel}>Toplam Beğeni</span>
                </div>
              </div>
              <div className={styles.metric}>
                <Eye size={20} />
                <div>
                  <span className={styles.metricValue}>{account.totals.views.toLocaleString('tr-TR')}</span>
                  <span className={styles.metricLabel}>Toplam Görüntülenme</span>
                </div>
              </div>
            </div>

            <div className={styles.charts}>
              <div className={styles.chartCard}>
                <h4>Günlük Tweet Sayıları</h4>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={dailyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="date" stroke="#64748b" />
                    <YAxis stroke="#64748b" />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="tweets" stroke="#3b82f6" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className={styles.chartCard}>
                <h4>Günlük Beğeni Sayıları</h4>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={dailyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="date" stroke="#64748b" />
                    <YAxis stroke="#64748b" />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="likes" stroke="#ef4444" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className={styles.chartCard}>
                <h4>Günlük Görüntülenme Sayıları</h4>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={dailyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="date" stroke="#64748b" />
                    <YAxis stroke="#64748b" />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="views" stroke="#10b981" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className={styles.chartCard}>
                <h4>Haftalık Rapor</h4>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={account.weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="week" stroke="#64748b" />
                    <YAxis stroke="#64748b" />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="tweets" fill="#3b82f6" name="Tweet" />
                    <Bar dataKey="likes" fill="#ef4444" name="Beğeni" />
                    <Bar dataKey="views" fill="#10b981" name="Görüntülenme" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className={styles.chartCard}>
                <h4>Aylık Rapor</h4>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={account.monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="month" stroke="#64748b" />
                    <YAxis stroke="#64748b" />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="tweets" fill="#3b82f6" name="Tweet" />
                    <Bar dataKey="likes" fill="#ef4444" name="Beğeni" />
                    <Bar dataKey="views" fill="#10b981" name="Görüntülenme" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default AccountAnalysis
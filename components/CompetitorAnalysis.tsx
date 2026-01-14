'use client'

import React, { useState, useEffect } from 'react'
import { Search, TrendingUp, Users, MessageSquare, Heart, Repeat2, Loader2 } from 'lucide-react'
import ChartCard from './ChartCard'
import styles from './CompetitorAnalysis.module.css'

interface CompetitorData {
  username: string
  name: string
  description: string
  verified: boolean
  profileImage: string
  followers: number
  following: number
  tweets: number
  listed: number
  engagement: {
    average: number
    totalLikes: number
    totalRetweets: number
    totalReplies: number
  }
  engagementRate: string
}

const CompetitorAnalysis = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [competitors, setCompetitors] = useState<CompetitorData[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Örnek rakip verileri (başlangıç için)
  useEffect(() => {
    // Varsayılan rakipler - gerçek verilerle değiştirilebilir
    const defaultCompetitors = [
      {
        username: 'rakip1',
        name: 'Rakip 1',
        followers: 50000,
        tweets: 1200,
        engagementRate: '2.5',
      },
      {
        username: 'rakip2',
        name: 'Rakip 2',
        followers: 75000,
        tweets: 2100,
        engagementRate: '3.2',
      },
    ]
  }, [])

  const fetchCompetitorData = async (username: string) => {
    if (!username.trim()) {
      setError('Lütfen bir kullanıcı adı girin')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const response = await fetch(`/api/x-api?username=${encodeURIComponent(username)}`)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Veri alınamadı')
      }

      // Mevcut rakiplere ekle (duplicate kontrolü)
      setCompetitors((prev) => {
        const exists = prev.find((c) => c.username === data.username)
        if (exists) {
          return prev.map((c) =>
            c.username === data.username ? data : c
          )
        }
        return [...prev, data]
      })

      setSearchTerm('')
    } catch (err: any) {
      setError(err.message || 'Bir hata oluştu')
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    fetchCompetitorData(searchTerm)
  }

  const removeCompetitor = (username: string) => {
    setCompetitors((prev) => prev.filter((c) => c.username !== username))
  }

  // Karşılaştırma grafik verileri
  const comparisonData = competitors.map((comp) => ({
    name: comp.name.length > 10 ? comp.name.substring(0, 10) + '...' : comp.name,
    followers: comp.followers,
    tweets: comp.tweets,
    engagement: parseFloat(comp.engagementRate),
  }))

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Rakip Analizi</h2>
        <p>X (Twitter) hesaplarını karşılaştırın ve analiz edin</p>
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

      {competitors.length > 0 && (
        <>
          <div className={styles.comparisonCharts}>
            <ChartCard
              title="Takipçi Karşılaştırması"
              type="bar"
              data={comparisonData}
              dataKey="followers"
            />
            <ChartCard
              title="Etkileşim Oranı (%)"
              type="bar"
              data={comparisonData}
              dataKey="engagement"
            />
          </div>

          <div className={styles.competitorsGrid}>
            {competitors.map((competitor) => (
              <div key={competitor.username} className={styles.competitorCard}>
                <div className={styles.cardHeader}>
                  <div className={styles.profileInfo}>
                    {competitor.profileImage && (
                      <img
                        src={competitor.profileImage}
                        alt={competitor.name}
                        className={styles.profileImage}
                      />
                    )}
                    <div>
                      <h3>
                        {competitor.name}
                        {competitor.verified && (
                          <span className={styles.verified}>✓</span>
                        )}
                      </h3>
                      <p className={styles.username}>@{competitor.username}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeCompetitor(competitor.username)}
                    className={styles.removeButton}
                  >
                    ×
                  </button>
                </div>

                {competitor.description && (
                  <p className={styles.description}>{competitor.description}</p>
                )}

                <div className={styles.metrics}>
                  <div className={styles.metric}>
                    <Users size={18} />
                    <div>
                      <span className={styles.metricValue}>
                        {competitor.followers.toLocaleString('tr-TR')}
                      </span>
                      <span className={styles.metricLabel}>Takipçi</span>
                    </div>
                  </div>
                  <div className={styles.metric}>
                    <MessageSquare size={18} />
                    <div>
                      <span className={styles.metricValue}>
                        {competitor.tweets.toLocaleString('tr-TR')}
                      </span>
                      <span className={styles.metricLabel}>Tweet</span>
                    </div>
                  </div>
                  <div className={styles.metric}>
                    <TrendingUp size={18} />
                    <div>
                      <span className={styles.metricValue}>
                        %{competitor.engagementRate}
                      </span>
                      <span className={styles.metricLabel}>Etkileşim</span>
                    </div>
                  </div>
                </div>

                <div className={styles.engagementDetails}>
                  <div className={styles.engagementItem}>
                    <Heart size={14} />
                    <span>{competitor.engagement.totalLikes.toLocaleString('tr-TR')}</span>
                  </div>
                  <div className={styles.engagementItem}>
                    <Repeat2 size={14} />
                    <span>{competitor.engagement.totalRetweets.toLocaleString('tr-TR')}</span>
                  </div>
                  <div className={styles.engagementItem}>
                    <MessageSquare size={14} />
                    <span>{competitor.engagement.totalReplies.toLocaleString('tr-TR')}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {competitors.length === 0 && !loading && (
        <div className={styles.emptyState}>
          <Search size={48} />
          <p>Rakip analizi yapmak için bir X kullanıcı adı girin</p>
        </div>
      )}
    </div>
  )
}

export default CompetitorAnalysis
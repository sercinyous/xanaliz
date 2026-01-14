import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { username, bearerToken } = body

    // Bearer token'ı request body'den veya environment variable'dan al
    const token = bearerToken || process.env.X_API_BEARER_TOKEN

    if (!username) {
      return NextResponse.json(
        { error: 'Username gerekli' },
        { status: 400 }
      )
    }

    if (!token) {
      return NextResponse.json(
        { error: 'Bearer Token gerekli. Lütfen token ekleyin veya environment variable olarak ayarlayın.' },
        { status: 400 }
      )
    }

    // X API v2 - Kullanıcı bilgilerini al
    const userResponse = await fetch(
      `https://api.x.com/2/users/by/username/${username}?user.fields=public_metrics,description,verified,profile_image_url`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    if (!userResponse.ok) {
      const errorData = await userResponse.json()
      return NextResponse.json(
        { error: errorData.detail || 'Kullanıcı bulunamadı' },
        { status: userResponse.status }
      )
    }

    const userData = await userResponse.json()
    const userId = userData.data?.id

    if (!userId) {
      return NextResponse.json(
        { error: 'Kullanıcı ID alınamadı' },
        { status: 500 }
      )
    }

    // Son 30 günün tweet'lerini al (maksimum 100 tweet)
    const tweetsResponse = await fetch(
      `https://api.x.com/2/users/${userId}/tweets?max_results=100&tweet.fields=public_metrics,created_at,impression_count`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    let tweetsData = null
    if (tweetsResponse.ok) {
      tweetsData = await tweetsResponse.json()
    }

    // Günlük tweet sayılarını hesapla
    const dailyTweets: Record<string, number> = {}
    const dailyLikes: Record<string, number> = {}
    const dailyViews: Record<string, number> = {}
    
    let totalLikes = 0
    let totalViews = 0
    let totalRetweets = 0
    let totalReplies = 0

    if (tweetsData?.data) {
      tweetsData.data.forEach((tweet: any) => {
        const date = new Date(tweet.created_at).toISOString().split('T')[0]
        
        // Günlük tweet sayısı
        dailyTweets[date] = (dailyTweets[date] || 0) + 1
        
        // Günlük beğeni sayısı
        const likes = tweet.public_metrics?.like_count || 0
        dailyLikes[date] = (dailyLikes[date] || 0) + likes
        totalLikes += likes
        
        // Günlük görüntülenme sayısı
        const views = tweet.public_metrics?.impression_count || 0
        dailyViews[date] = (dailyViews[date] || 0) + views
        totalViews += views
        
        totalRetweets += tweet.public_metrics?.retweet_count || 0
        totalReplies += tweet.public_metrics?.reply_count || 0
      })
    }

    // Haftalık ve aylık verileri hesapla
    const weeklyData: Array<{ week: string; tweets: number; likes: number; views: number }> = []
    const monthlyData: Array<{ month: string; tweets: number; likes: number; views: number }> = []

    // Haftalık veriler (son 4 hafta)
    const now = new Date()
    for (let i = 3; i >= 0; i--) {
      const weekStart = new Date(now)
      weekStart.setDate(now.getDate() - (i + 1) * 7)
      weekStart.setHours(0, 0, 0, 0)
      
      const weekEnd = new Date(weekStart)
      weekEnd.setDate(weekStart.getDate() + 7)
      
      let weekTweets = 0
      let weekLikes = 0
      let weekViews = 0
      
      Object.keys(dailyTweets).forEach(date => {
        const tweetDate = new Date(date)
        if (tweetDate >= weekStart && tweetDate < weekEnd) {
          weekTweets += dailyTweets[date]
          weekLikes += dailyLikes[date] || 0
          weekViews += dailyViews[date] || 0
        }
      })
      
      weeklyData.push({
        week: `Hafta ${4 - i}`,
        tweets: weekTweets,
        likes: weekLikes,
        views: weekViews
      })
    }

    // Aylık veriler (son 3 ay)
    for (let i = 2; i >= 0; i--) {
      const monthStart = new Date(now.getFullYear(), now.getMonth() - i, 1)
      const monthEnd = new Date(now.getFullYear(), now.getMonth() - i + 1, 0)
      
      let monthTweets = 0
      let monthLikes = 0
      let monthViews = 0
      
      Object.keys(dailyTweets).forEach(date => {
        const tweetDate = new Date(date)
        if (tweetDate >= monthStart && tweetDate <= monthEnd) {
          monthTweets += dailyTweets[date]
          monthLikes += dailyLikes[date] || 0
          monthViews += dailyViews[date] || 0
        }
      })
      
      const monthNames = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 
                         'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık']
      monthlyData.push({
        month: monthNames[monthStart.getMonth()],
        tweets: monthTweets,
        likes: monthLikes,
        views: monthViews
      })
    }

    const metrics = userData.data?.public_metrics || {}

    return NextResponse.json({
      username: userData.data?.username,
      name: userData.data?.name,
      description: userData.data?.description,
      verified: userData.data?.verified || false,
      profileImage: userData.data?.profile_image_url,
      followers: metrics.followers_count || 0,
      following: metrics.following_count || 0,
      totalTweets: metrics.tweet_count || 0,
      dailyTweets,
      dailyLikes,
      dailyViews,
      totals: {
        likes: totalLikes,
        views: totalViews,
        retweets: totalRetweets,
        replies: totalReplies,
      },
      weeklyData,
      monthlyData,
    })
  } catch (error: any) {
    console.error('X API Error:', error)
    return NextResponse.json(
      { error: error.message || 'API hatası oluştu' },
      { status: 500 }
    )
  }
}
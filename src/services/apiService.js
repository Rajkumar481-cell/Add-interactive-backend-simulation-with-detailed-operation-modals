// Backend simulation service
// Simulates API calls and real-time backend actions with detailed operation tracking

export const apiService = {
  // Simulate API delay
  delay: (ms) => new Promise(resolve => setTimeout(resolve, ms)),

  // User actions
  user: {
    signup: async (data) => {
      await apiService.delay(1500);
      return {
        success: true,
        action: 'User Signup',
        endpoint: 'user/signup',
        userId: Math.random().toString(36).substr(2, 9),
        message: `Welcome ${data.email}! Your account has been created.`,
        timestamp: new Date(),
        request: data,
        response: {
          status: 201,
          userId: Math.random().toString(36).substr(2, 9),
          email: data.email,
          username: data.email.split('@')[0],
          created_at: new Date().toISOString(),
          verified: false
        },
        recordsAffected: 1,
        dbChanges: `INSERT INTO users (email, username, created_at) VALUES ('${data.email}', '${data.email.split('@')[0]}', NOW())`
      }
    },

    login: async (email) => {
      await apiService.delay(1200);
      return {
        success: true,
        action: 'User Login',
        endpoint: 'user/login',
        token: 'jwt_' + Math.random().toString(36).substr(2, 20),
        user: {
          id: Math.random().toString(36).substr(2, 9),
          email,
          username: email.split('@')[0],
          profileImage: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`,
        },
        message: `Logged in as ${email}`,
        request: { email },
        response: {
          status: 200,
          token: 'jwt_...',
          user_id: Math.random().toString(36).substr(2, 9),
          expires_in: 86400
        },
        recordsAffected: 1,
        dbChanges: `UPDATE users SET last_login = NOW() WHERE email = '${email}'`
      }
    },

    updateProfile: async (userData) => {
      await apiService.delay(800);
      return {
        success: true,
        action: 'Update Profile',
        endpoint: 'user/profile',
        message: 'Profile updated successfully',
        data: userData,
        request: userData,
        response: { status: 200, updated: true },
        recordsAffected: 1,
        dbChanges: `UPDATE user_profiles SET ${Object.keys(userData).join(', ')} WHERE user_id = ?`
      }
    },

    logout: async () => {
      await apiService.delay(500);
      return {
        success: true,
        action: 'User Logout',
        endpoint: 'user/logout',
        message: 'Logged out successfully',
        request: {},
        response: { status: 200, logged_out: true },
        recordsAffected: 0,
        dbChanges: `DELETE FROM sessions WHERE user_id = ?`
      }
    },
  },

  // Social interactions
  social: {
    follow: async (userId) => {
      await apiService.delay(600);
      return {
        success: true,
        action: 'Follow User',
        endpoint: 'social/follow',
        userId,
        followers: Math.floor(Math.random() * 50000) + 1000,
        message: `You are now following this user`,
        request: { user_id: userId },
        response: { 
          status: 201,
          follower_id: Math.random().toString(36).substr(2, 9),
          user_id: userId,
          followed_at: new Date().toISOString()
        },
        recordsAffected: 1,
        dbChanges: `INSERT INTO followers (follower_id, user_id) VALUES (?, '${userId}')`
      }
    },

    unfollow: async (userId) => {
      await apiService.delay(600);
      return {
        success: true,
        action: 'Unfollow User',
        endpoint: 'social/unfollow',
        userId,
        followers: Math.floor(Math.random() * 50000) + 1000,
        message: `You unfollowed this user`,
        request: { user_id: userId },
        response: { status: 200, unfollowed: true },
        recordsAffected: 1,
        dbChanges: `DELETE FROM followers WHERE user_id = '${userId}' AND follower_id = ?`
      }
    },

    like: async (postId) => {
      await apiService.delay(300);
      return {
        success: true,
        action: 'Like Post',
        endpoint: 'social/like',
        postId,
        likes: Math.floor(Math.random() * 100000) + 100,
        message: `Post liked! ❤️`,
        request: { post_id: postId },
        response: { status: 201, like_id: Math.random().toString(36).substr(2, 9) },
        recordsAffected: 1,
        dbChanges: `INSERT INTO likes (post_id, user_id) VALUES ('${postId}', ?)`
      }
    },

    comment: async (postId, comment) => {
      await apiService.delay(1000);
      return {
        success: true,
        action: 'Post Comment',
        endpoint: 'social/comment',
        postId,
        commentId: Math.random().toString(36).substr(2, 9),
        comment,
        message: 'Comment posted successfully',
        request: { post_id: postId, text: comment },
        response: { status: 201, comment_id: Math.random().toString(36).substr(2, 9) },
        recordsAffected: 1,
        dbChanges: `INSERT INTO comments (post_id, user_id, text) VALUES ('${postId}', ?, '${comment}')`
      }
    },

    share: async (postId, platform) => {
      await apiService.delay(800);
      return {
        success: true,
        action: 'Share Post',
        endpoint: 'social/share',
        postId,
        platform,
        shares: Math.floor(Math.random() * 10000) + 100,
        message: `Shared on ${platform}`,
        request: { post_id: postId, platform },
        response: { status: 200, share_count: Math.floor(Math.random() * 10000) },
        recordsAffected: 1,
        dbChanges: `INSERT INTO shares (post_id, platform) VALUES ('${postId}', '${platform}')`
      }
    },
  },

  // Content actions
  content: {
    createPost: async (content) => {
      await apiService.delay(1200);
      const postId = Math.random().toString(36).substr(2, 9);
      return {
        success: true,
        action: 'Create Post',
        endpoint: 'content/create',
        postId,
        message: 'Post created successfully',
        request: { text: content },
        response: {
          status: 201,
          post_id: postId,
          content,
          timestamp: new Date().toISOString(),
          likes: 0,
          comments: 0,
          shares: 0
        },
        recordsAffected: 1,
        data: {
          content,
          timestamp: new Date(),
          likes: 0,
          comments: 0,
          shares: 0,
        },
        dbChanges: `INSERT INTO posts (user_id, content, created_at) VALUES (?, '${content}', NOW())`
      }
    },

    deletePost: async (postId) => {
      await apiService.delay(800);
      return {
        success: true,
        action: 'Delete Post',
        endpoint: 'content/delete',
        message: 'Post deleted',
        postId,
        request: { post_id: postId },
        response: { status: 200, deleted: true },
        recordsAffected: 1,
        dbChanges: `DELETE FROM posts WHERE post_id = '${postId}'`
      }
    },

    editPost: async (postId, newContent) => {
      await apiService.delay(900);
      return {
        success: true,
        action: 'Edit Post',
        endpoint: 'content/edit',
        message: 'Post updated',
        postId,
        content: newContent,
        request: { post_id: postId, content: newContent },
        response: { status: 200, updated: true },
        recordsAffected: 1,
        dbChanges: `UPDATE posts SET content = '${newContent}', updated_at = NOW() WHERE post_id = '${postId}'`
      }
    },

    uploadMedia: async (file) => {
      await apiService.delay(2000);
      const mediaId = Math.random().toString(36).substr(2, 9);
      return {
        success: true,
        action: 'Upload Media',
        endpoint: 'content/upload',
        url: `https://via.placeholder.com/600x400?text=${encodeURIComponent(file.name)}`,
        message: 'Media uploaded successfully',
        mediaId,
        request: { filename: file.name },
        response: { 
          status: 201,
          media_id: mediaId,
          url: `https://cdn.connecthub.com/media/${mediaId}`,
          size: Math.floor(Math.random() * 5000000) + 1000000
        },
        recordsAffected: 1,
        dbChanges: `INSERT INTO media (id, filename, url, size) VALUES ('${mediaId}', '${file.name}', ..., ...)`
      }
    },
  },

  // Messages & Notifications
  messaging: {
    sendMessage: async (recipientId, message) => {
      await apiService.delay(700);
      const messageId = Math.random().toString(36).substr(2, 9);
      return {
        success: true,
        action: 'Send Message',
        endpoint: 'messaging/send',
        messageId,
        recipientId,
        message,
        sent: new Date(),
        request: { recipient_id: recipientId, text: message },
        response: {
          status: 201,
          message_id: messageId,
          sent_at: new Date().toISOString(),
          read: false
        },
        recordsAffected: 1,
        dbChanges: `INSERT INTO messages (sender_id, recipient_id, text, sent_at) VALUES (?, '${recipientId}', '${message}', NOW())`
      }
    },

    sendNotification: async (userId, notification) => {
      await apiService.delay(300);
      const notifyId = Math.random().toString(36).substr(2, 9);
      return {
        success: true,
        action: 'Send Notification',
        endpoint: 'messaging/notify',
        notificationId: notifyId,
        userId,
        ...notification,
        request: { user_id: userId, ...notification },
        response: { status: 201, notification_id: notifyId },
        recordsAffected: 1,
        dbChanges: `INSERT INTO notifications (user_id, type, data) VALUES ('${userId}', ...)`
      }
    },

    markAsRead: async (notificationId) => {
      await apiService.delay(200);
      return {
        success: true,
        action: 'Mark as Read',
        endpoint: 'messaging/read',
        notificationId,
        request: { notification_id: notificationId },
        response: { status: 200, read: true },
        recordsAffected: 1,
        dbChanges: `UPDATE notifications SET read = true WHERE id = '${notificationId}'`
      }
    },
  },

  // Analytics & Stats
  analytics: {
    trackEvent: async (eventName, data) => {
      await apiService.delay(100);
      return {
        success: true,
        action: 'Track Event',
        endpoint: 'analytics/track',
        event: eventName,
        tracked: new Date(),
        request: { event: eventName, data },
        response: { status: 200, tracked: true },
        recordsAffected: 1,
        dbChanges: `INSERT INTO events (name, data, timestamp) VALUES ('${eventName}', ..., NOW())`
      }
    },

    getStats: async () => {
      await apiService.delay(1000);
      return {
        success: true,
        action: 'Get Statistics',
        endpoint: 'analytics/stats',
        request: {},
        response: {
          status: 200,
          pageViews: Math.floor(Math.random() * 100000) + 10000,
          uniqueUsers: Math.floor(Math.random() * 50000) + 5000,
          engagementRate: (Math.random() * 10 + 2).toFixed(2),
          avgSessionDuration: Math.floor(Math.random() * 300) + 60,
        },
        recordsAffected: 0,
        stats: {
          pageViews: Math.floor(Math.random() * 100000) + 10000,
          uniqueUsers: Math.floor(Math.random() * 50000) + 5000,
          engagementRate: (Math.random() * 10 + 2).toFixed(2),
          avgSessionDuration: Math.floor(Math.random() * 300) + 60,
        },
        dbChanges: `SELECT COUNT(*) as pageviews, COUNT(DISTINCT user_id) as users FROM page_views WHERE date > NOW()-7`
      }
    },
  },

  // Subscriptions & Payments
  payments: {
    subscribe: async (planId, paymentMethod) => {
      await apiService.delay(2000);
      const subId = Math.random().toString(36).substr(2, 9);
      return {
        success: true,
        action: 'Subscribe Plan',
        endpoint: 'payments/subscribe',
        subscriptionId: subId,
        plan: planId,
        message: `Subscription to ${planId} plan activated`,
        nextBillingDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        request: { plan_id: planId, payment_method: paymentMethod },
        response: {
          status: 201,
          subscription_id: subId,
          plan: planId,
          status: 'active',
          renewal_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
        },
        recordsAffected: 1,
        dbChanges: `INSERT INTO subscriptions (user_id, plan_id, status, created_at) VALUES (?, '${planId}', 'active', NOW())`
      }
    },

    cancelSubscription: async (subscriptionId) => {
      await apiService.delay(1000);
      return {
        success: true,
        action: 'Cancel Subscription',
        endpoint: 'payments/cancel',
        message: 'Subscription cancelled',
        subscriptionId,
        request: { subscription_id: subscriptionId },
        response: { status: 200, status: 'cancelled' },
        recordsAffected: 1,
        dbChanges: `UPDATE subscriptions SET status = 'cancelled', cancelled_at = NOW() WHERE id = '${subscriptionId}'`
      }
    },

    processPayment: async (amount, paymentMethod) => {
      await apiService.delay(1500);
      const transId = Math.random().toString(36).substr(2, 9);
      const success = Math.random() > 0.1;
      return {
        success: success,
        action: 'Process Payment',
        endpoint: 'payments/process',
        transactionId: transId,
        amount,
        method: paymentMethod,
        message: success ? 'Payment processed successfully' : 'Payment failed',
        request: { amount, payment_method: paymentMethod },
        response: {
          status: success ? 200 : 400,
          transaction_id: transId,
          amount,
          status: success ? 'succeeded' : 'failed'
        },
        recordsAffected: success ? 1 : 0,
        dbChanges: `INSERT INTO transactions (id, amount, method, status) VALUES ('${transId}', ${amount}, '${paymentMethod}', '${success ? 'succeeded' : 'failed'}')`
      }
    },
  },

  // Search & Recommendations
  discovery: {
    search: async (query) => {
      await apiService.delay(1300);
      const results = [
        { id: 1, title: `Result for "${query}" - User 1`, type: 'user' },
        { id: 2, title: `Result for "${query}" - Post 1`, type: 'post' },
        { id: 3, title: `Result for "${query}" - Community`, type: 'community' },
        { id: 4, title: `Result for "${query}" - Hashtag`, type: 'hashtag' },
      ];
      return {
        success: true,
        action: 'Search Content',
        endpoint: 'discovery/search',
        query,
        results: results.slice(0, Math.floor(Math.random() * 4) + 1),
        message: `Found ${results.length} results`,
        request: { q: query },
        response: {
          status: 200,
          results: results.slice(0, Math.floor(Math.random() * 4) + 1),
          total: results.length
        },
        recordsAffected: 0,
        dbChanges: `SELECT * FROM posts WHERE text LIKE '%${query}%' LIMIT 10`
      }
    },

    getRecommendations: async () => {
      await apiService.delay(1500);
      return {
        success: true,
        action: 'Get Recommendations',
        endpoint: 'discovery/recommendations',
        recommendations: [
          { id: 1, type: 'user', name: 'Tech Influencer', followers: 50000 },
          { id: 2, type: 'community', name: 'React Lovers', members: 10000 },
          { id: 3, type: 'post', title: 'Amazing CSS Tips', likes: 5000 },
        ],
        message: 'Recommendations loaded',
        request: {},
        response: {
          status: 200,
          recommendations: [
            { id: 1, type: 'user', name: 'Tech Influencer', followers: 50000 },
            { id: 2, type: 'community', name: 'React Lovers', members: 10000 },
            { id: 3, type: 'post', title: 'Amazing CSS Tips', likes: 5000 },
          ]
        },
        recordsAffected: 0,
        dbChanges: `SELECT * FROM recommendations WHERE user_id = ? AND created_at > NOW()-7 LIMIT 10`
      }
    },
  },
}

export default apiService

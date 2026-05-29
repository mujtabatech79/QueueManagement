import { useEffect, useState } from 'react';
import {
  RefreshControl,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function HomeScreen() {
  const [activeQueues, setActiveQueues] = useState(8);
  const [completedToday, setCompletedToday] = useState(24);
  const [averageWaitTime, setAverageWaitTime] = useState(12);
  const [isJoining, setIsJoining] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update current time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const handleJoinQueue = () => {
    setIsJoining(true);
    setTimeout(() => {
      setActiveQueues(prev => prev + 1);
      setIsJoining(false);
      alert('Successfully joined the queue! 🎉');
      // Add new activity
      recentActivities.unshift({
        id: Date.now().toString(),
        title: 'You joined the Premium Queue',
        time: 'Just now',
        type: 'join',
      });
    }, 1000);
  };

  const handleCompleteQueue = () => {
    if (activeQueues > 0) {
      setActiveQueues(prev => prev - 1);
      setCompletedToday(prev => prev + 1);
      alert('Queue completed! ✅');
    } else {
      alert('No active queues to complete!');
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    // Simulate fetching new data
    setTimeout(() => {
      setActiveQueues(prev => prev);
      setCompletedToday(prev => prev);
      setAverageWaitTime(prev => prev);
      setRefreshing(false);
    }, 1500);
  };

  const [recentActivities, setRecentActivities] = useState([
    { id: '1', title: 'Customer #1842 completed', time: '2 min ago', type: 'complete' },
    { id: '2', title: 'New customer joined Premium Queue', time: '5 min ago', type: 'join' },
    { id: '3', title: 'Average wait time updated', time: '12 min ago', type: 'update' },
    { id: '4', title: 'Customer #1839 completed', time: '18 min ago', type: 'complete' },
    { id: '5', title: 'System maintenance completed', time: '25 min ago', type: 'update' },
    { id: '6', title: 'New record: 50 customers served', time: '1 hour ago', type: 'complete' },
  ]);

  const formatTime = () => {
    return currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = () => {
    return currentTime.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />
      
      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#6366f1']} />
        }
      >
        {/* Header Section with Time */}
        <View style={styles.headerSection}>
          <View>
            <Text style={styles.greeting}>Welcome back 👋</Text>
            <Text style={styles.userName}>Mujtaba Ahmed</Text>
            <Text style={styles.dateTime}>{formatDate()} • {formatTime()}</Text>
          </View>
          <TouchableOpacity style={styles.profileBtn}>
            <View style={styles.profileGradient}>
              <Text style={styles.profileIcon}>👤</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={[styles.statCard, styles.statCardPurple]}>
            <Text style={styles.statIcon}>👥</Text>
            <Text style={styles.statNumber}>{activeQueues}</Text>
            <Text style={styles.statLabel}>Active Queues</Text>
            <View style={styles.statTrend}>
              <Text style={styles.trendUp}>↑ 2</Text>
              <Text style={styles.trendText}> vs yesterday</Text>
            </View>
          </View>

          <View style={[styles.statCard, styles.statCardGreen]}>
            <Text style={styles.statIcon}>✓</Text>
            <Text style={styles.statNumber}>{completedToday}</Text>
            <Text style={styles.statLabel}>Completed Today</Text>
            <View style={styles.statTrend}>
              <Text style={styles.trendUp}>↑ 5</Text>
              <Text style={styles.trendText}> vs yesterday</Text>
            </View>
          </View>

          <View style={[styles.statCard, styles.statCardOrange]}>
            <Text style={styles.statIcon}>⏱</Text>
            <Text style={styles.statNumber}>{averageWaitTime}</Text>
            <Text style={styles.statLabel}>Avg Wait (min)</Text>
            <View style={styles.statTrend}>
              <Text style={styles.trendDown}>↓ 2</Text>
              <Text style={styles.trendText}> vs yesterday</Text>
            </View>
          </View>
        </View>

        {/* Peak Hours Card */}
        <View style={styles.peakHoursCard}>
          <Text style={styles.peakHoursTitle}>📊 Peak Hours Today</Text>
          <View style={styles.peakHoursBars}>
            <View style={styles.peakHourItem}>
              <Text style={styles.peakHourLabel}>9AM</Text>
              <View style={[styles.peakHourBar, { width: '40%', backgroundColor: '#6366f1' }]} />
            </View>
            <View style={styles.peakHourItem}>
              <Text style={styles.peakHourLabel}>12PM</Text>
              <View style={[styles.peakHourBar, { width: '75%', backgroundColor: '#f59e0b' }]} />
            </View>
            <View style={styles.peakHourItem}>
              <Text style={styles.peakHourLabel}>3PM</Text>
              <View style={[styles.peakHourBar, { width: '90%', backgroundColor: '#ef4444' }]} />
            </View>
            <View style={styles.peakHourItem}>
              <Text style={styles.peakHourLabel}>6PM</Text>
              <View style={[styles.peakHourBar, { width: '60%', backgroundColor: '#10b981' }]} />
            </View>
          </View>
        </View>

        {/* Main Queue Card */}
        <View style={styles.mainCard}>
          <View style={styles.mainGradient}>
            <View style={styles.mainHeader}>
              <Text style={styles.musicIcon}>🎵</Text>
              <View style={styles.liveBadge}>
                <View style={styles.liveDot} />
                <Text style={styles.liveText}>LIVE</Text>
              </View>
            </View>
            <Text style={styles.mainTitle}>Premium Queue Access</Text>
            <Text style={styles.mainSubtitle}>
              Skip the line and get priority service
            </Text>
            <View style={styles.waitTimeContainer}>
              <Text style={styles.clockIcon}>⏰</Text>
              <Text style={styles.waitTimeText}>Est. wait time: 8-12 minutes</Text>
            </View>
            <View style={styles.queuePosition}>
              <Text style={styles.queuePositionText}>Your position: #{activeQueues + 1}</Text>
            </View>
            <TouchableOpacity
              style={[styles.joinButton, isJoining && styles.joinButtonDisabled]}
              onPress={handleJoinQueue}
              disabled={isJoining}
            >
              <View style={styles.joinGradient}>
                <Text style={styles.joinIcon}>{isJoining ? '⏳' : '→'}</Text>
                <Text style={[styles.joinButtonText, isJoining && styles.joinButtonTextDisabled]}>
                  {isJoining ? 'Joining...' : 'Join Queue Now'}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Action Buttons Row */}
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.actionBtn} onPress={handleCompleteQueue}>
            <View style={[styles.actionGradient, styles.actionGradientRed]}>
              <Text style={styles.actionIcon}>✓</Text>
              <Text style={styles.actionBtnText}>Complete Next</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn}>
            <View style={[styles.actionGradient, styles.actionGradientBlue]}>
              <Text style={styles.actionIcon}>📋</Text>
              <Text style={styles.actionBtnText}>View All Queues</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Recent Activity Section */}
        <View style={styles.activitySection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Activity</Text>
            <TouchableOpacity onPress={() => setRecentActivities(recentActivities.slice(0, 4))}>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>

          {recentActivities.slice(0, 5).map((activity) => (
            <View key={activity.id} style={styles.activityItem}>
              <View style={styles.activityIcon}>
                <Text style={styles.activityIconText}>
                  {activity.type === 'complete' ? '✓' : activity.type === 'join' ? '+' : '⏰'}
                </Text>
              </View>
              <View style={styles.activityContent}>
                <Text style={styles.activityTitle}>{activity.title}</Text>
                <Text style={styles.activityTime}>{activity.time}</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </View>
          ))}
        </View>

        {/* Quick Stats Footer */}
        <View style={styles.footerStats}>
          <View style={styles.footerStatItem}>
            <Text style={styles.footerStatNumber}>98%</Text>
            <Text style={styles.footerStatLabel}>Satisfaction Rate</Text>
          </View>
          <View style={styles.footerDivider} />
          <View style={styles.footerStatItem}>
            <Text style={styles.footerStatNumber}>4.8</Text>
            <Text style={styles.footerStatLabel}>Avg Rating</Text>
          </View>
          <View style={styles.footerDivider} />
          <View style={styles.footerStatItem}>
            <Text style={styles.footerStatNumber}>1.2k</Text>
            <Text style={styles.footerStatLabel}>Total Served</Text>
          </View>
        </View>

        {/* Tips Card */}
        <View style={styles.tipsCard}>
          <Text style={styles.tipsTitle}>💡 Pro Tips</Text>
          <Text style={styles.tipsText}>• Join during off-peak hours for faster service</Text>
          <Text style={styles.tipsText}>• Premium members get priority access</Text>
          <Text style={styles.tipsText}>• Average wait time updates every 5 minutes</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
    paddingTop: 10,
  },
  headerSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginTop: 10,
    marginBottom: 24,
  },
  greeting: {
    fontSize: 14,
    color: '#64748b',
    fontWeight: '500',
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0f172a',
    marginTop: 4,
  },
  dateTime: {
    fontSize: 12,
    color: '#94a3b8',
    marginTop: 4,
  },
  profileBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    overflow: 'hidden',
  },
  profileGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#6366f1',
  },
  profileIcon: {
    fontSize: 20,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    gap: 12,
  },
  statCard: {
    flex: 1,
    borderRadius: 20,
    padding: 14,
    alignItems: 'center',
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statCardPurple: {
    backgroundColor: '#6366f1',
  },
  statCardGreen: {
    backgroundColor: '#10b981',
  },
  statCardOrange: {
    backgroundColor: '#f59e0b',
  },
  statIcon: {
    fontSize: 24,
    color: 'white',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '800',
    color: 'white',
  },
  statLabel: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.9)',
    fontWeight: '500',
  },
  statTrend: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  trendUp: {
    fontSize: 10,
    color: '#a7f3d0',
    fontWeight: '600',
  },
  trendDown: {
    fontSize: 10,
    color: '#fecaca',
    fontWeight: '600',
  },
  trendText: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.7)',
  },
  peakHoursCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  peakHoursTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 12,
  },
  peakHoursBars: {
    gap: 8,
  },
  peakHourItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  peakHourLabel: {
    fontSize: 12,
    color: '#64748b',
    width: 35,
  },
  peakHourBar: {
    height: 8,
    borderRadius: 4,
  },
  mainCard: {
    marginBottom: 24,
    borderRadius: 28,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  mainGradient: {
    padding: 24,
    backgroundColor: '#1e1b4b',
  },
  mainHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  musicIcon: {
    fontSize: 28,
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    gap: 6,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ef4444',
  },
  liveText: {
    color: 'white',
    fontSize: 10,
    fontWeight: '700',
  },
  mainTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: 'white',
    marginBottom: 8,
  },
  mainSubtitle: {
    fontSize: 14,
    color: '#c4b5fd',
    marginBottom: 16,
  },
  waitTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  clockIcon: {
    fontSize: 20,
  },
  waitTimeText: {
    color: '#a78bfa',
    fontSize: 13,
    fontWeight: '500',
  },
  queuePosition: {
    marginBottom: 20,
  },
  queuePositionText: {
    color: '#c4b5fd',
    fontSize: 12,
  },
  joinButton: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  joinButtonDisabled: {
    opacity: 0.7,
  },
  joinGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 16,
    backgroundColor: 'white',
  },
  joinIcon: {
    fontSize: 20,
  },
  joinButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#7c3aed',
  },
  joinButtonTextDisabled: {
    color: '#64748b',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 28,
  },
  actionBtn: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  actionGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
  },
  actionGradientRed: {
    backgroundColor: '#f43f5e',
  },
  actionGradientBlue: {
    backgroundColor: '#3b82f6',
  },
  actionIcon: {
    fontSize: 22,
    color: 'white',
  },
  actionBtnText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  activitySection: {
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
  },
  seeAllText: {
    fontSize: 13,
    color: '#6366f1',
    fontWeight: '500',
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  activityIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#eef2ff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  activityIconText: {
    fontSize: 18,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#0f172a',
  },
  activityTime: {
    fontSize: 12,
    color: '#94a3b8',
    marginTop: 2,
  },
  chevron: {
    fontSize: 18,
    color: '#cbd5e1',
  },
  footerStats: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: 16,
  },
  footerStatItem: {
    flex: 1,
    alignItems: 'center',
  },
  footerStatNumber: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0f172a',
  },
  footerStatLabel: {
    fontSize: 11,
    color: '#64748b',
    marginTop: 4,
  },
  footerDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#e2e8f0',
  },
  tipsCard: {
    backgroundColor: '#fef3c7',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#fde68a',
  },
  tipsTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#92400e',
    marginBottom: 8,
  },
  tipsText: {
    fontSize: 12,
    color: '#78350f',
    marginBottom: 4,
    lineHeight: 18,
  },
});
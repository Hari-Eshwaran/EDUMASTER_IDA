import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  Bell, 
  CheckCircle, 
  Clock, 
  BookOpen, 
  Award,
  MessageSquare,
  AlertCircle,
  Settings,
  Trash2,
  ChevronLeft,
  Filter,
  Search,
  MoreVertical,
  Star,
  Calendar,
  Users,
  TrendingUp
} from 'lucide-react';

interface NotificationsPageProps {
  onBack: () => void;
}

export function NotificationsPage({ onBack }: NotificationsPageProps) {
  const [selectedTab, setSelectedTab] = useState('all');

  const notifications = [
    {
      id: 1,
      type: 'course_completion',
      title: 'Course Completed!',
      message: 'Congratulations! You\'ve successfully completed "React Fundamentals"',
      time: '2 hours ago',
      read: false,
      icon: <Award className="w-5 h-5 text-green-500" />,
      action: 'View Certificate'
    },
    {
      id: 2,
      type: 'assignment_due',
      title: 'Assignment Due Soon',
      message: 'Your React project submission is due in 2 days',
      time: '4 hours ago',
      read: false,
      icon: <Clock className="w-5 h-5 text-orange-500" />,
      action: 'Start Assignment'
    },
    {
      id: 3,
      type: 'new_message',
      title: 'New Message from Instructor',
      message: 'John Smith replied to your question in the Q&A section',
      time: '6 hours ago',
      read: true,
      icon: <MessageSquare className="w-5 h-5 text-blue-500" />,
      action: 'View Message'
    },
    {
      id: 4,
      type: 'course_update',
      title: 'Course Updated',
      message: 'New lesson added to "Advanced JavaScript" course',
      time: '1 day ago',
      read: true,
      icon: <BookOpen className="w-5 h-5 text-purple-500" />,
      action: 'View Lesson'
    },
    {
      id: 5,
      type: 'achievement',
      title: 'New Achievement Unlocked!',
      message: 'You\'ve earned the "Speed Learner" badge for completing 5 courses this month',
      time: '2 days ago',
      read: true,
      icon: <Star className="w-5 h-5 text-yellow-500" />,
      action: 'View Achievement'
    },
    {
      id: 6,
      type: 'system',
      title: 'System Maintenance',
      message: 'Scheduled maintenance on Sunday from 2:00 AM to 4:00 AM EST',
      time: '3 days ago',
      read: true,
      icon: <AlertCircle className="w-5 h-5 text-red-500" />,
      action: null
    },
    {
      id: 7,
      type: 'live_session',
      title: 'Live Q&A Session Starting',
      message: 'Join the live session for "UI/UX Design Principles" in 30 minutes',
      time: '1 week ago',
      read: true,
      icon: <Calendar className="w-5 h-5 text-green-500" />,
      action: 'Join Session'
    },
    {
      id: 8,
      type: 'community',
      title: 'Discussion Reply',
      message: 'Someone replied to your post in the React community forum',
      time: '1 week ago',
      read: true,
      icon: <Users className="w-5 h-5 text-indigo-500" />,
      action: 'View Discussion'
    }
  ];

  const activityFeed = [
    {
      id: 1,
      type: 'course_progress',
      title: 'Course Progress',
      message: 'You completed 3 lessons in "Node.js Backend Development"',
      time: '2 hours ago',
      icon: <TrendingUp className="w-5 h-5 text-green-500" />
    },
    {
      id: 2,
      type: 'quiz_score',
      title: 'Quiz Completed',
      message: 'Scored 95% on JavaScript Fundamentals Quiz',
      time: '5 hours ago',
      icon: <CheckCircle className="w-5 h-5 text-blue-500" />
    },
    {
      id: 3,
      type: 'new_enrollment',
      title: 'New Enrollment',
      message: 'Successfully enrolled in "Python for Data Science"',
      time: '1 day ago',
      icon: <BookOpen className="w-5 h-5 text-purple-500" />
    },
    {
      id: 4,
      type: 'streak_milestone',
      title: 'Learning Streak',
      message: 'Achieved 7-day learning streak! Keep it up!',
      time: '2 days ago',
      icon: <Award className="w-5 h-5 text-orange-500" />
    }
  ];

  const announcements = [
    {
      id: 1,
      title: 'New Course Launch: Machine Learning Fundamentals',
      message: 'We\'re excited to announce our latest course on Machine Learning, featuring hands-on projects and real-world applications.',
      time: '1 day ago',
      priority: 'high',
      category: 'Course Launch'
    },
    {
      id: 2,
      title: 'Platform Update: Enhanced Video Player',
      message: 'We\'ve improved the video player with new features including playback speed control and better mobile experience.',
      time: '3 days ago',
      priority: 'medium',
      category: 'Feature Update'
    },
    {
      id: 3,
      title: 'Community Event: Virtual Career Fair',
      message: 'Join our virtual career fair next month where you can connect with hiring partners and showcase your skills.',
      time: '1 week ago',
      priority: 'medium',
      category: 'Event'
    }
  ];

  const unreadCount = notifications.filter(n => !n.read).length;

  const getNotificationsByType = (type: string) => {
    if (type === 'all') return notifications;
    if (type === 'unread') return notifications.filter(n => !n.read);
    return notifications.filter(n => n.type === type);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={onBack}>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Bell className="w-6 h-6 text-[#003366]" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </div>
                <h1 className="text-xl font-semibold text-[#003366]">Notifications</h1>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs value={selectedTab} onValueChange={setSelectedTab}>
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="all" className="relative">
                  All
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                  )}
                </TabsTrigger>
                <TabsTrigger value="unread">
                  Unread ({unreadCount})
                </TabsTrigger>
                <TabsTrigger value="announcements">Announcements</TabsTrigger>
                <TabsTrigger value="activity">Activity</TabsTrigger>
              </TabsList>
              
              <TabsContent value="all" className="mt-6">
                <Card className="card-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-[#003366]">All Notifications</CardTitle>
                      <Button variant="outline" size="sm">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Mark All Read
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {getNotificationsByType('all').map((notification) => (
                        <div
                          key={notification.id}
                          className={`p-4 border rounded-lg transition-colors ${
                            !notification.read ? 'border-[#008080] bg-[#008080]/5' : 'border-gray-200'
                          }`}
                        >
                          <div className="flex items-start gap-4">
                            <div className="mt-1">{notification.icon}</div>
                            <div className="flex-1">
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <h3 className="font-medium text-[#003366] mb-1">
                                    {notification.title}
                                    {!notification.read && (
                                      <span className="ml-2 w-2 h-2 bg-[#008080] rounded-full inline-block"></span>
                                    )}
                                  </h3>
                                  <p className="text-gray-600 mb-2">{notification.message}</p>
                                  <p className="text-sm text-gray-500">{notification.time}</p>
                                </div>
                                <div className="flex items-center gap-2">
                                  {notification.action && (
                                    <Button variant="outline" size="sm">
                                      {notification.action}
                                    </Button>
                                  )}
                                  <Button variant="ghost" size="sm">
                                    <MoreVertical className="w-4 h-4" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="unread" className="mt-6">
                <Card className="card-shadow">
                  <CardHeader>
                    <CardTitle className="text-[#003366]">Unread Notifications</CardTitle>
                    <CardDescription>You have {unreadCount} unread notifications</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {getNotificationsByType('unread').map((notification) => (
                        <div
                          key={notification.id}
                          className="p-4 border border-[#008080] bg-[#008080]/5 rounded-lg"
                        >
                          <div className="flex items-start gap-4">
                            <div className="mt-1">{notification.icon}</div>
                            <div className="flex-1">
                              <h3 className="font-medium text-[#003366] mb-1">{notification.title}</h3>
                              <p className="text-gray-600 mb-2">{notification.message}</p>
                              <p className="text-sm text-gray-500">{notification.time}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              {notification.action && (
                                <Button variant="outline" size="sm">
                                  {notification.action}
                                </Button>
                              )}
                              <Button variant="ghost" size="sm">
                                <CheckCircle className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="announcements" className="mt-6">
                <Card className="card-shadow">
                  <CardHeader>
                    <CardTitle className="text-[#003366]">Platform Announcements</CardTitle>
                    <CardDescription>Stay updated with the latest news and updates</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {announcements.map((announcement) => (
                        <div key={announcement.id} className="p-6 border border-gray-200 rounded-lg">
                          <div className="flex items-start justify-between mb-3">
                            <h3 className="font-semibold text-[#003366]">{announcement.title}</h3>
                            <div className="flex items-center gap-2">
                              <Badge 
                                variant={announcement.priority === 'high' ? 'destructive' : 'secondary'}
                                className="text-xs"
                              >
                                {announcement.priority}
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                {announcement.category}
                              </Badge>
                            </div>
                          </div>
                          <p className="text-gray-600 mb-3">{announcement.message}</p>
                          <p className="text-sm text-gray-500">{announcement.time}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="activity" className="mt-6">
                <Card className="card-shadow">
                  <CardHeader>
                    <CardTitle className="text-[#003366]">Learning Activity</CardTitle>
                    <CardDescription>Your recent learning activities and milestones</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {activityFeed.map((activity) => (
                        <div key={activity.id} className="p-4 border border-gray-200 rounded-lg">
                          <div className="flex items-start gap-4">
                            <div className="mt-1">{activity.icon}</div>
                            <div className="flex-1">
                              <h3 className="font-medium text-[#003366] mb-1">{activity.title}</h3>
                              <p className="text-gray-600 mb-2">{activity.message}</p>
                              <p className="text-sm text-gray-500">{activity.time}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366]">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Mark All as Read
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Clear All Notifications
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Settings className="w-4 h-4 mr-2" />
                    Notification Settings
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Notification Summary */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366]">Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Total Notifications</span>
                    <span className="font-medium text-[#003366]">{notifications.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Unread</span>
                    <span className="font-medium text-[#008080]">{unreadCount}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">This Week</span>
                    <span className="font-medium text-[#003366]">
                      {notifications.filter(n => n.time.includes('day') || n.time.includes('hour')).length}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Achievements */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366]">Recent Achievements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <Star className="w-5 h-5 text-yellow-500" />
                    <div>
                      <p className="text-sm font-medium text-[#003366]">Speed Learner</p>
                      <p className="text-xs text-gray-600">2 days ago</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <Award className="w-5 h-5 text-green-500" />
                    <div>
                      <p className="text-sm font-medium text-[#003366]">Course Master</p>
                      <p className="text-xs text-gray-600">1 week ago</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
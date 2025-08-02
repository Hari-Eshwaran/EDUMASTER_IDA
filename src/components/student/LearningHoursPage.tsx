import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { 
  ChevronLeft, 
  Clock, 
  TrendingUp, 
  Calendar,
  Target,
  Award,
  BarChart3,
  PieChart,
  Activity,
  Flame,
  Zap
} from 'lucide-react';

interface LearningHoursPageProps {
  onBack: () => void;
}

export function LearningHoursPage({ onBack }: LearningHoursPageProps) {
  const totalHours = 248;
  const weeklyGoal = 10;
  const currentWeekHours = 8.5;
  const monthlyHours = 32;
  const streak = 7;

  const weeklyData = [
    { day: 'Mon', hours: 2.5, date: '2024-03-18' },
    { day: 'Tue', hours: 1.5, date: '2024-03-19' },
    { day: 'Wed', hours: 3.0, date: '2024-03-20' },
    { day: 'Thu', hours: 0, date: '2024-03-21' },
    { day: 'Fri', hours: 1.5, date: '2024-03-22' },
    { day: 'Sat', hours: 0, date: '2024-03-23' },
    { day: 'Sun', hours: 0, date: '2024-03-24' }
  ];

  const monthlyData = [
    { month: 'Oct', hours: 28 },
    { month: 'Nov', hours: 35 },
    { month: 'Dec', hours: 42 },
    { month: 'Jan', hours: 38 },
    { month: 'Feb', hours: 45 },
    { month: 'Mar', hours: 32 }
  ];

  const categoryData = [
    { category: 'Web Development', hours: 85, percentage: 34, color: 'bg-blue-500' },
    { category: 'Data Science', hours: 62, percentage: 25, color: 'bg-green-500' },
    { category: 'Design', hours: 48, percentage: 19, color: 'bg-purple-500' },
    { category: 'Marketing', hours: 35, percentage: 14, color: 'bg-orange-500' },
    { category: 'Business', hours: 18, percentage: 8, color: 'bg-pink-500' }
  ];

  const achievements = [
    { title: '100 Hours Milestone', description: 'Reached 100 hours of learning', icon: '🎯', earned: true },
    { title: 'Consistent Learner', description: '7-day learning streak', icon: '🔥', earned: true },
    { title: 'Night Owl', description: 'Studied after 10 PM for 5 days', icon: '🦉', earned: true },
    { title: 'Weekend Warrior', description: 'Learn 5+ hours on weekends', icon: '⚡', earned: false }
  ];

  const recentSessions = [
    { 
      course: 'React Fundamentals', 
      duration: '2.5 hours', 
      date: '2024-03-20', 
      time: '2:00 PM - 4:30 PM',
      topics: ['State Management', 'Props', 'Event Handling']
    },
    { 
      course: 'Python Data Science', 
      duration: '1.5 hours', 
      date: '2024-03-19', 
      time: '7:00 PM - 8:30 PM',
      topics: ['Pandas DataFrames', 'Data Cleaning']
    },
    { 
      course: 'UI/UX Design', 
      duration: '3.0 hours', 
      date: '2024-03-18', 
      time: '10:00 AM - 1:00 PM',
      topics: ['Color Theory', 'Typography', 'Layout Design']
    }
  ];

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
                <Clock className="w-6 h-6 text-[#3B82F6]" />
                <h1 className="text-xl font-semibold text-[#003366]">Learning Hours Analytics</h1>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Select defaultValue="this-month">
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="this-week">This Week</SelectItem>
                  <SelectItem value="this-month">This Month</SelectItem>
                  <SelectItem value="last-month">Last Month</SelectItem>
                  <SelectItem value="this-year">This Year</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="card-shadow">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#003366]">{totalHours}</p>
                  <p className="text-sm text-gray-600">Total Hours</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-shadow">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <Target className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#003366]">{currentWeekHours}h</p>
                  <p className="text-sm text-gray-600">This Week ({weeklyGoal}h goal)</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-shadow">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#003366]">{monthlyHours}h</p>
                  <p className="text-sm text-gray-600">This Month</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-shadow">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <Flame className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#003366]">{streak}</p>
                  <p className="text-sm text-gray-600">Day Streak</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Weekly Progress */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366] flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  This Week's Progress
                </CardTitle>
                <CardDescription>Daily learning hours with weekly goal tracking</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Weekly Goal Progress</span>
                    <span className="text-sm text-[#003366]">{currentWeekHours}h / {weeklyGoal}h</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full transition-all duration-300" 
                      style={{ width: `${(currentWeekHours / weeklyGoal) * 100}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className="mt-8 space-y-4">
                  {weeklyData.map((day) => (
                    <div key={day.day} className="flex items-center gap-4">
                      <div className="w-12 text-sm font-medium text-gray-600">{day.day}</div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-gray-200 rounded-full h-3">
                            <div 
                              className={`h-3 rounded-full transition-all duration-300 ${
                                day.hours > 0 ? 'bg-blue-500' : 'bg-gray-200'
                              }`}
                              style={{ width: `${(day.hours / 4) * 100}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium text-[#003366] w-12">{day.hours}h</span>
                        </div>
                      </div>
                      <div className="text-xs text-gray-500">{day.date}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Monthly Trends */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366] flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Monthly Trends
                </CardTitle>
                <CardDescription>Learning hours over the past 6 months</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {monthlyData.map((month) => (
                    <div key={month.month} className="flex items-center gap-4">
                      <div className="w-12 text-sm font-medium text-gray-600">{month.month}</div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-gray-200 rounded-full h-4">
                            <div 
                              className="bg-purple-500 h-4 rounded-full transition-all duration-300"
                              style={{ width: `${(month.hours / 50) * 100}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium text-[#003366] w-12">{month.hours}h</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Learning Sessions */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366] flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Recent Learning Sessions
                </CardTitle>
                <CardDescription>Your latest study sessions with detailed breakdown</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentSessions.map((session, index) => (
                    <div key={index} className="p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-medium text-[#003366]">{session.course}</h3>
                          <p className="text-sm text-gray-600">{session.time}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-[#003366]">{session.duration}</p>
                          <p className="text-sm text-gray-500">{session.date}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {session.topics.map((topic, i) => (
                          <Badge key={i} variant="secondary" className="text-xs">
                            {topic}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Category Breakdown */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366] flex items-center gap-2">
                  <PieChart className="w-5 h-5" />
                  Learning by Category
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {categoryData.map((category) => (
                    <div key={category.category} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{category.category}</span>
                        <div className="text-right">
                          <span className="text-sm font-medium text-[#003366]">{category.hours}h</span>
                          <span className="text-xs text-gray-500 ml-1">({category.percentage}%)</span>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`${category.color} h-2 rounded-full transition-all duration-300`}
                          style={{ width: `${category.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Learning Achievements */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366] flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  Learning Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {achievements.map((achievement, index) => (
                    <div 
                      key={index} 
                      className={`p-3 rounded-lg border ${
                        achievement.earned ? 'border-green-200 bg-green-50' : 'border-gray-200'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">{achievement.icon}</div>
                        <div className="flex-1">
                          <h4 className={`font-medium text-sm ${
                            achievement.earned ? 'text-green-800' : 'text-gray-600'
                          }`}>
                            {achievement.title}
                          </h4>
                          <p className={`text-xs ${
                            achievement.earned ? 'text-green-600' : 'text-gray-500'
                          }`}>
                            {achievement.description}
                          </p>
                        </div>
                        {achievement.earned && (
                          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs">✓</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366]">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button className="w-full justify-start bg-[#059669] hover:bg-[#047857]">
                    <Target className="w-4 h-4 mr-2" />
                    Set Weekly Goal
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule Study Time
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Zap className="w-4 h-4 mr-2" />
                    View Study Tips
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
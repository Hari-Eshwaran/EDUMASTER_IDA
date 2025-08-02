import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { 
  ChevronLeft, 
  DollarSign,
  TrendingUp,
  TrendingDown,
  Calendar,
  CreditCard,
  BarChart3,
  PieChart,
  Download,
  Target,
  Clock,
  Users,
  BookOpen,
  ArrowUpRight,
  ArrowDownRight,
  Wallet
} from 'lucide-react';

interface RevenuePageProps {
  onBack: () => void;
  onNavigate: (page: string) => void;
}

export function RevenuePage({ onBack, onNavigate }: RevenuePageProps) {
  const [selectedTimeframe, setSelectedTimeframe] = useState('this-month');

  const revenueData = {
    total: 6190,
    thisMonth: 6190,
    lastMonth: 5240,
    growth: 18.1,
    avgPerStudent: 24.50,
    totalStudents: 310,
    projectedNext: 7200
  };

  const monthlyRevenue = [
    { month: 'Oct', revenue: 4200, students: 180, courses: 2 },
    { month: 'Nov', revenue: 4850, students: 220, courses: 3 },
    { month: 'Dec', revenue: 5240, students: 250, courses: 3 },
    { month: 'Jan', revenue: 5680, students: 280, courses: 3 },
    { month: 'Feb', revenue: 5940, students: 295, courses: 3 },
    { month: 'Mar', revenue: 6190, students: 310, courses: 3 }
  ];

  const courseRevenue = [
    {
      id: 1,
      title: "React Fundamentals",
      revenue: 2890,
      students: 145,
      price: 19.99,
      growth: 12.5,
      trend: 'up',
      enrollments: 12,
      refunds: 2
    },
    {
      id: 2,
      title: "Advanced JavaScript",
      revenue: 1960,
      students: 98,
      price: 24.99,
      growth: -3.2,
      trend: 'down',
      enrollments: 8,
      refunds: 1
    },
    {
      id: 3,
      title: "Node.js Backend Development",
      revenue: 1340,
      students: 67,
      price: 29.99,
      growth: 25.8,
      trend: 'up',
      enrollments: 5,
      refunds: 0
    }
  ];

  const paymentMethods = [
    { method: 'Credit Card', percentage: 68, amount: 4209 },
    { method: 'PayPal', percentage: 22, amount: 1362 },
    { method: 'Bank Transfer', percentage: 10, amount: 619 }
  ];

  const upcomingPayouts = [
    { date: '2024-04-01', amount: 5571, courses: 3, status: 'pending' },
    { date: '2024-04-15', amount: 2800, courses: 2, status: 'scheduled' },
    { date: '2024-05-01', amount: 6400, courses: 3, status: 'estimated' }
  ];

  const revenueGoals = [
    { goal: 'Monthly Target', target: 7000, current: 6190, progress: 88 },
    { goal: 'Quarterly Target', target: 20000, current: 17830, progress: 89 },
    { goal: 'Student Milestone', target: 350, current: 310, progress: 89 }
  ];

  const topEarningDays = [
    { date: '2024-03-15', revenue: 450, enrollments: 18, reason: 'Weekend promotion' },
    { date: '2024-03-08', revenue: 380, enrollments: 15, reason: 'New course launch' },
    { date: '2024-03-22', revenue: 320, enrollments: 13, reason: 'Student referrals' }
  ];

  const getTrendIcon = (trend: string) => {
    return trend === 'up' ? (
      <ArrowUpRight className="w-4 h-4 text-green-500" />
    ) : (
      <ArrowDownRight className="w-4 h-4 text-red-500" />
    );
  };

  const getTrendColor = (trend: string) => {
    return trend === 'up' ? 'text-green-600' : 'text-red-600';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-500';
      case 'scheduled': return 'bg-blue-500';
      case 'estimated': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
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
                <DollarSign className="w-6 h-6 text-[#10B981]" />
                <h1 className="text-xl font-semibold text-[#003366]">Revenue Dashboard</h1>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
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
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Revenue Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="card-shadow">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#003366]">${revenueData.thisMonth.toLocaleString()}</p>
                  <p className="text-sm text-gray-600">This Month</p>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="w-3 h-3 text-green-500" />
                    <span className="text-sm text-green-600">+{revenueData.growth}%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-shadow">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#003366]">${revenueData.avgPerStudent}</p>
                  <p className="text-sm text-gray-600">Avg per Student</p>
                  <p className="text-xs text-gray-500">{revenueData.totalStudents} total students</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-shadow">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Target className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#003366]">${revenueData.projectedNext.toLocaleString()}</p>
                  <p className="text-sm text-gray-600">Projected Next</p>
                  <p className="text-xs text-gray-500">Based on trends</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-shadow">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <Wallet className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#003366]">${(revenueData.thisMonth * 0.9).toFixed(0)}</p>
                  <p className="text-sm text-gray-600">Net Earnings</p>
                  <p className="text-xs text-gray-500">After platform fees</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <Tabs defaultValue="overview" className="space-y-6">
              <TabsList>
                <TabsTrigger value="overview">Revenue Overview</TabsTrigger>
                <TabsTrigger value="courses">By Course</TabsTrigger>
                <TabsTrigger value="payments">Payment Analytics</TabsTrigger>
              </TabsList>

              <TabsContent value="overview">
                <div className="space-y-6">
                  <Card className="card-shadow">
                    <CardHeader>
                      <CardTitle className="text-[#003366] flex items-center gap-2">
                        <BarChart3 className="w-5 h-5" />
                        Monthly Revenue Trends
                      </CardTitle>
                      <CardDescription>Revenue performance over the past 6 months</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {monthlyRevenue.map((month, index) => (
                          <div key={index} className="flex items-center gap-4">
                            <div className="w-12 text-sm font-medium text-gray-600">{month.month}</div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium">${month.revenue.toLocaleString()}</span>
                                <div className="text-sm text-gray-600">
                                  {month.students} students • {month.courses} courses
                                </div>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-3">
                                <div 
                                  className="bg-green-500 h-3 rounded-full transition-all duration-300"
                                  style={{ width: `${(month.revenue / 7000) * 100}%` }}
                                ></div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="card-shadow">
                    <CardHeader>
                      <CardTitle className="text-[#003366] flex items-center gap-2">
                        <Calendar className="w-5 h-5" />
                        Top Earning Days
                      </CardTitle>
                      <CardDescription>Your highest revenue days this month</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {topEarningDays.map((day, index) => (
                          <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                            <div>
                              <p className="font-medium text-[#003366]">{day.date}</p>
                              <p className="text-sm text-gray-600">{day.reason}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-green-600">${day.revenue}</p>
                              <p className="text-sm text-gray-600">{day.enrollments} enrollments</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="courses">
                <Card className="card-shadow">
                  <CardHeader>
                    <CardTitle className="text-[#003366] flex items-center gap-2">
                      <BookOpen className="w-5 h-5" />
                      Revenue by Course
                    </CardTitle>
                    <CardDescription>Performance breakdown for each course</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {courseRevenue.map((course) => (
                        <div key={course.id} className="p-6 border border-gray-200 rounded-lg">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <h3 className="text-lg font-semibold text-[#003366]">{course.title}</h3>
                              <p className="text-sm text-gray-600">${course.price} per enrollment</p>
                            </div>
                            <div className="text-right">
                              <p className="text-xl font-bold text-[#003366]">${course.revenue.toLocaleString()}</p>
                              <div className="flex items-center gap-1">
                                {getTrendIcon(course.trend)}
                                <span className={`text-sm ${getTrendColor(course.trend)}`}>
                                  {course.growth > 0 ? '+' : ''}{course.growth}%
                                </span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-3 gap-4 mb-4">
                            <div className="text-center p-3 bg-gray-50 rounded-lg">
                              <p className="text-lg font-bold text-[#003366]">{course.students}</p>
                              <p className="text-xs text-gray-600">Total Students</p>
                            </div>
                            <div className="text-center p-3 bg-gray-50 rounded-lg">
                              <p className="text-lg font-bold text-green-600">{course.enrollments}</p>
                              <p className="text-xs text-gray-600">This Month</p>
                            </div>
                            <div className="text-center p-3 bg-gray-50 rounded-lg">
                              <p className="text-lg font-bold text-red-600">{course.refunds}</p>
                              <p className="text-xs text-gray-600">Refunds</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">
                              Revenue per student: ${(course.revenue / course.students).toFixed(2)}
                            </span>
                            <Button variant="outline" size="sm">
                              View Details
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="payments">
                <div className="space-y-6">
                  <Card className="card-shadow">
                    <CardHeader>
                      <CardTitle className="text-[#003366] flex items-center gap-2">
                        <CreditCard className="w-5 h-5" />
                        Payment Methods
                      </CardTitle>
                      <CardDescription>How students are paying for your courses</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {paymentMethods.map((method, index) => (
                          <div key={index} className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="font-medium text-[#003366]">{method.method}</span>
                              <div className="text-right">
                                <span className="font-bold">${method.amount.toLocaleString()}</span>
                                <span className="text-sm text-gray-600 ml-2">({method.percentage}%)</span>
                              </div>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-blue-500 h-2 rounded-full"
                                style={{ width: `${method.percentage}%` }}
                              ></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Revenue Goals */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366] flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Revenue Goals
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {revenueGoals.map((goal, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-sm">{goal.goal}</span>
                        <span className="text-sm text-[#003366]">{goal.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-500 h-2 rounded-full"
                          style={{ width: `${goal.progress}%` }}
                        ></div>
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-600">
                        <span>${goal.current.toLocaleString()}</span>
                        <span>${goal.target.toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Payouts */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366] flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Upcoming Payouts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {upcomingPayouts.map((payout, index) => (
                    <div key={index} className="p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-[#003366]">${payout.amount.toLocaleString()}</span>
                        <Badge className={`${getStatusColor(payout.status)} text-white text-xs`}>
                          {payout.status}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <span>{payout.date}</span>
                        <span>{payout.courses} courses</span>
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
                  <Button className="w-full justify-start bg-[#10B981] hover:bg-[#059669]">
                    <DollarSign className="w-4 h-4 mr-2" />
                    Request Payout
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Revenue Report
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Target className="w-4 h-4 mr-2" />
                    Set New Goals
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
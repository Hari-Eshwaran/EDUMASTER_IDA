import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { 
  ChevronLeft, 
  BookOpen,
  Users,
  TrendingUp,
  TrendingDown,
  Clock,
  Target,
  BarChart3,
  PieChart,
  Activity,
  Star,
  PlayCircle,
  CheckCircle,
  AlertCircle,
  DollarSign,
  Calendar,
  Filter
} from 'lucide-react';

interface CourseAnalyticsPageProps {
  onBack: () => void;
  onNavigate: (page: string) => void;
}

export function CourseAnalyticsPage({ onBack, onNavigate }: CourseAnalyticsPageProps) {
  const [selectedTimeframe, setSelectedTimeframe] = useState('this-month');
  const [selectedCourse, setSelectedCourse] = useState('all');

  const courseData = [
    {
      id: 1,
      title: "React Fundamentals",
      students: 145,
      completionRate: 78,
      avgProgress: 65,
      rating: 4.8,
      revenue: 2890,
      enrollments: 12,
      dropoutRate: 15,
      avgTimeToComplete: "4.2 weeks",
      lastUpdated: "2024-03-15",
      status: "Active",
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=300&h=200&fit=crop"
    },
    {
      id: 2,
      title: "Advanced JavaScript",
      students: 98,
      completionRate: 65,
      avgProgress: 58,
      rating: 4.6,
      revenue: 1960,
      enrollments: 8,
      dropoutRate: 22,
      avgTimeToComplete: "5.1 weeks",
      lastUpdated: "2024-03-10",
      status: "Active",
      thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=300&h=200&fit=crop"
    },
    {
      id: 3,
      title: "Node.js Backend Development",
      students: 67,
      completionRate: 45,
      avgProgress: 35,
      rating: 4.9,
      revenue: 1340,
      enrollments: 5,
      dropoutRate: 28,
      avgTimeToComplete: "6.3 weeks",
      lastUpdated: "2024-03-12",
      status: "Active",
      thumbnail: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=300&h=200&fit=crop"
    }
  ];

  const engagementData = [
    { week: "Week 1", views: 1250, engagement: 85, assignments: 95 },
    { week: "Week 2", views: 1180, engagement: 82, assignments: 88 },
    { week: "Week 3", views: 1050, engagement: 78, assignments: 82 },
    { week: "Week 4", views: 950, engagement: 74, assignments: 75 }
  ];

  const topPerformingLessons = [
    { title: "Introduction to React", views: 1450, completion: 92, avgRating: 4.9 },
    { title: "State Management", views: 1320, completion: 87, avgRating: 4.7 },
    { title: "Props and Components", views: 1280, completion: 89, avgRating: 4.8 },
    { title: "Event Handling", views: 1180, completion: 85, avgRating: 4.6 }
  ];

  const strugglingAreas = [
    { topic: "Advanced Hooks", completionRate: 45, avgAttempts: 3.2, helpRequests: 28 },
    { topic: "Context API", completionRate: 52, avgAttempts: 2.8, helpRequests: 22 },
    { topic: "Custom Hooks", completionRate: 48, avgAttempts: 3.1, helpRequests: 25 }
  ];

  const overallStats = {
    totalStudents: courseData.reduce((sum, course) => sum + course.students, 0),
    avgCompletionRate: Math.round(courseData.reduce((sum, course) => sum + course.completionRate, 0) / courseData.length),
    totalRevenue: courseData.reduce((sum, course) => sum + course.revenue, 0),
    avgRating: (courseData.reduce((sum, course) => sum + course.rating, 0) / courseData.length).toFixed(1)
  };

  const getPerformanceColor = (value: number, type: 'completion' | 'rating' | 'dropout') => {
    switch (type) {
      case 'completion':
        return value >= 80 ? 'text-green-600' : value >= 60 ? 'text-yellow-600' : 'text-red-600';
      case 'rating':
        return value >= 4.5 ? 'text-green-600' : value >= 4.0 ? 'text-yellow-600' : 'text-red-600';
      case 'dropout':
        return value <= 15 ? 'text-green-600' : value <= 25 ? 'text-yellow-600' : 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const getTrendIcon = (current: number, threshold: number) => {
    return current >= threshold ? (
      <TrendingUp className="w-4 h-4 text-green-500" />
    ) : (
      <TrendingDown className="w-4 h-4 text-red-500" />
    );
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
                <BarChart3 className="w-6 h-6 text-[#3B82F6]" />
                <h1 className="text-xl font-semibold text-[#003366]">Course Analytics</h1>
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
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#003366]">{overallStats.totalStudents}</p>
                  <p className="text-sm text-gray-600">Total Students</p>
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
                  <p className="text-2xl font-bold text-[#003366]">{overallStats.avgCompletionRate}%</p>
                  <p className="text-sm text-gray-600">Avg Completion</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-shadow">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#003366]">${overallStats.totalRevenue.toLocaleString()}</p>
                  <p className="text-sm text-gray-600">Total Revenue</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-shadow">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                  <Star className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#003366]">{overallStats.avgRating}</p>
                  <p className="text-sm text-gray-600">Avg Rating</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <Tabs defaultValue="courses" className="space-y-6">
              <TabsList>
                <TabsTrigger value="courses">Course Performance</TabsTrigger>
                <TabsTrigger value="engagement">Student Engagement</TabsTrigger>
                <TabsTrigger value="content">Content Analytics</TabsTrigger>
              </TabsList>

              <TabsContent value="courses">
                <Card className="card-shadow">
                  <CardHeader>
                    <CardTitle className="text-[#003366] flex items-center gap-2">
                      <BookOpen className="w-5 h-5" />
                      Course Performance Overview
                    </CardTitle>
                    <CardDescription>Detailed analytics for each of your courses</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {courseData.map((course) => (
                        <div key={course.id} className="p-6 border border-gray-200 rounded-lg">
                          <div className="flex items-start gap-4 mb-4">
                            <img 
                              src={course.thumbnail} 
                              alt={course.title}
                              className="w-20 h-16 rounded-lg object-cover"
                            />
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h3 className="text-lg font-semibold text-[#003366]">{course.title}</h3>
                                <Badge className="bg-green-500 text-white">
                                  {course.status}
                                </Badge>
                              </div>
                              <p className="text-sm text-gray-600">Last updated: {course.lastUpdated}</p>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                            <div className="text-center p-3 bg-gray-50 rounded-lg">
                              <p className="text-lg font-bold text-[#003366]">{course.students}</p>
                              <p className="text-xs text-gray-600">Students</p>
                            </div>
                            <div className="text-center p-3 bg-gray-50 rounded-lg">
                              <p className={`text-lg font-bold ${getPerformanceColor(course.completionRate, 'completion')}`}>
                                {course.completionRate}%
                              </p>
                              <p className="text-xs text-gray-600">Completion</p>
                            </div>
                            <div className="text-center p-3 bg-gray-50 rounded-lg">
                              <p className={`text-lg font-bold ${getPerformanceColor(course.rating, 'rating')}`}>
                                {course.rating}
                              </p>
                              <p className="text-xs text-gray-600">Rating</p>
                            </div>
                            <div className="text-center p-3 bg-gray-50 rounded-lg">
                              <p className="text-lg font-bold text-[#003366]">${course.revenue.toLocaleString()}</p>
                              <p className="text-xs text-gray-600">Revenue</p>
                            </div>
                          </div>
                          
                          <div className="space-y-3">
                            <div>
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-sm font-medium">Average Progress</span>
                                <span className="text-sm text-[#003366]">{course.avgProgress}%</span>
                              </div>
                              <Progress value={course.avgProgress} className="h-2" />
                            </div>
                            
                            <div className="flex items-center justify-between text-sm text-gray-600">
                              <span>New enrollments this month: {course.enrollments}</span>
                              <span className={getPerformanceColor(course.dropoutRate, 'dropout')}>
                                Dropout rate: {course.dropoutRate}%
                              </span>
                            </div>
                            
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-600">
                                Avg completion time: {course.avgTimeToComplete}
                              </span>
                              <div className="flex items-center gap-2">
                                <Button variant="outline" size="sm">
                                  View Details
                                </Button>
                                <Button size="sm" className="bg-[#7C3AED] hover:bg-[#6D28D9]">
                                  Improve Course
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="engagement">
                <Card className="card-shadow">
                  <CardHeader>
                    <CardTitle className="text-[#003366] flex items-center gap-2">
                      <Activity className="w-5 h-5" />
                      Student Engagement Trends
                    </CardTitle>
                    <CardDescription>Track student activity and engagement over time</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {engagementData.map((week, index) => (
                          <div key={index} className="p-4 border border-gray-200 rounded-lg">
                            <h3 className="font-medium text-[#003366] mb-3">{week.week}</h3>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600">Video Views</span>
                                <span className="font-medium">{week.views}</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600">Engagement</span>
                                <span className="font-medium">{week.engagement}%</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600">Assignments</span>
                                <span className="font-medium">{week.assignments}%</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="content">
                <div className="space-y-6">
                  <Card className="card-shadow">
                    <CardHeader>
                      <CardTitle className="text-[#003366] flex items-center gap-2">
                        <CheckCircle className="w-5 h-5" />
                        Top Performing Content
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {topPerformingLessons.map((lesson, index) => (
                          <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                            <div>
                              <h4 className="font-medium text-[#003366]">{lesson.title}</h4>
                              <p className="text-sm text-gray-600">{lesson.views} views • {lesson.completion}% completion</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <Star className="w-4 h-4 text-yellow-500" />
                              <span className="font-medium">{lesson.avgRating}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="card-shadow">
                    <CardHeader>
                      <CardTitle className="text-[#003366] flex items-center gap-2">
                        <AlertCircle className="w-5 h-5" />
                        Areas Needing Attention
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {strugglingAreas.map((area, index) => (
                          <div key={index} className="p-4 border border-red-200 bg-red-50 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-medium text-red-800">{area.topic}</h4>
                              <span className="text-sm text-red-600">{area.completionRate}% completion</span>
                            </div>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <span className="text-red-600">Avg attempts: {area.avgAttempts}</span>
                              <span className="text-red-600">Help requests: {area.helpRequests}</span>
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
            {/* Quick Actions */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366]">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button className="w-full justify-start bg-[#7C3AED] hover:bg-[#6D28D9]">
                    <PlayCircle className="w-4 h-4 mr-2" />
                    Create New Course
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Export Analytics
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule Review
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Performance Insights */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366]">Performance Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-4 h-4 text-green-600" />
                      <span className="font-medium text-green-800">Best Performer</span>
                    </div>
                    <p className="text-sm text-green-700">React Fundamentals has the highest completion rate this month</p>
                  </div>
                  
                  <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertCircle className="w-4 h-4 text-yellow-600" />
                      <span className="font-medium text-yellow-800">Needs Attention</span>
                    </div>
                    <p className="text-sm text-yellow-700">Node.js course has higher than average dropout rate</p>
                  </div>
                  
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="w-4 h-4 text-blue-600" />
                      <span className="font-medium text-blue-800">Opportunity</span>
                    </div>
                    <p className="text-sm text-blue-700">Consider creating intermediate-level content based on student feedback</p>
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
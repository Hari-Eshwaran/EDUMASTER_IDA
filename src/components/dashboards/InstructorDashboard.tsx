import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { 
  Users, 
  BookOpen, 
  TrendingUp, 
  MessageSquare, 
  Plus,
  BarChart3,
  Clock,
  Star,
  Edit,
  Eye,
  Calendar,
  Bell,
  User,
  Settings,
  LogOut
} from 'lucide-react';

interface InstructorDashboardProps {
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

export function InstructorDashboard({ onNavigate, onLogout }: InstructorDashboardProps) {
  const courses = [
    {
      id: 1,
      title: "React Fundamentals",
      students: 145,
      rating: 4.8,
      revenue: "$2,890",
      status: "Active",
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop",
      completion: 78
    },
    {
      id: 2,
      title: "Advanced JavaScript",
      students: 98,
      rating: 4.6,
      revenue: "$1,960",
      status: "Active",
      thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=250&fit=crop",
      completion: 65
    },
    {
      id: 3,
      title: "Node.js Backend Development",
      students: 67,
      rating: 4.9,
      revenue: "$1,340",
      status: "Draft",
      thumbnail: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=250&fit=crop",
      completion: 45
    }
  ];

  const recentActivity = [
    { id: 1, type: "new_enrollment", message: "Sarah Johnson enrolled in React Fundamentals", time: "2 hours ago" },
    { id: 2, type: "question", message: "Mike Wilson asked a question in Advanced JavaScript", time: "4 hours ago" },
    { id: 3, type: "review", message: "New 5-star review on React Fundamentals", time: "1 day ago" },
    { id: 4, type: "completion", message: "15 students completed Chapter 3 of Node.js Backend", time: "2 days ago" }
  ];

  const upcomingTasks = [
    { id: 1, title: "Review assignment submissions", course: "React Fundamentals", urgent: true },
    { id: 2, title: "Update course materials", course: "Advanced JavaScript", urgent: false },
    { id: 3, title: "Schedule live Q&A session", course: "Node.js Backend", urgent: false }
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 gradient-purple rounded-xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-semibold text-[#003366]">EduMaster</span>
            </div>
            
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" className="relative" onClick={() => onNavigate('notifications')}>
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
              </Button>
              <Button variant="ghost" size="sm" onClick={() => onNavigate('profile')}>
                <User className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm" onClick={() => onNavigate('settings')}>
                <Settings className="w-5 h-5" />
              </Button>
              <div className="w-px h-6 bg-gray-300 mx-2"></div>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={onLogout}
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl text-[#003366] mb-2">Good morning, Instructor!</h1>
            <p className="text-gray-600">Manage your courses and engage with your students.</p>
          </div>
          <Button className="gradient-purple hover:opacity-90">
            <Plus className="w-4 h-4 mr-2" />
            Create New Course
          </Button>
        </div>

        {/* Stats Cards - Now clickable */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card 
            className="card-shadow hover-lift cursor-pointer transition-all"
            onClick={() => onNavigate('students')}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Students</p>
                  <p className="text-2xl font-bold text-[#003366]">310</p>
                </div>
                <div className="w-12 h-12 bg-[#7C3AED]/10 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-[#7C3AED]" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card 
            className="card-shadow hover-lift cursor-pointer transition-all"
            onClick={() => onNavigate('course-analytics')}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Courses</p>
                  <p className="text-2xl font-bold text-[#003366]">3</p>
                </div>
                <div className="w-12 h-12 bg-[#3B82F6]/10 rounded-full flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-[#3B82F6]" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card 
            className="card-shadow hover-lift cursor-pointer transition-all"
            onClick={() => onNavigate('revenue')}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Monthly Revenue</p>
                  <p className="text-2xl font-bold text-[#003366]">$6,190</p>
                </div>
                <div className="w-12 h-12 bg-[#10B981]/10 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-[#10B981]" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card 
            className="card-shadow hover-lift cursor-pointer transition-all"
            onClick={() => onNavigate('ratings')}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Avg. Rating</p>
                  <p className="text-2xl font-bold text-[#003366]">4.8</p>
                </div>
                <div className="w-12 h-12 bg-[#F59E0B]/10 rounded-full flex items-center justify-center">
                  <Star className="w-6 h-6 text-[#F59E0B]" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Course Management */}
          <div className="lg:col-span-2">
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366] flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  My Courses
                </CardTitle>
                <CardDescription>Manage your course content and track student progress</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {courses.map((course) => (
                    <div key={course.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start gap-4">
                        <img 
                          src={course.thumbnail} 
                          alt={course.title}
                          className="w-20 h-20 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-medium text-[#003366]">{course.title}</h3>
                            <Badge 
                              variant={course.status === 'Active' ? 'default' : 'secondary'}
                              className={course.status === 'Active' ? 'bg-[#10B981] text-white' : ''}
                            >
                              {course.status}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-3">
                            <div className="flex items-center gap-1">
                              <Users className="w-4 h-4" />
                              {course.students} students
                            </div>
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4" />
                              {course.rating} rating
                            </div>
                            <div className="flex items-center gap-1">
                              <TrendingUp className="w-4 h-4" />
                              {course.revenue}
                            </div>
                            <div className="flex items-center gap-1">
                              <BarChart3 className="w-4 h-4" />
                              {course.completion}% avg progress
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button size="sm" variant="outline" className="text-[#7C3AED] border-[#7C3AED]/20">
                              <Edit className="w-4 h-4 mr-1" />
                              Edit
                            </Button>
                            <Button size="sm" variant="outline">
                              <Eye className="w-4 h-4 mr-1" />
                              View
                            </Button>
                            <Button size="sm" variant="outline">
                              <BarChart3 className="w-4 h-4 mr-1" />
                              Analytics
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Activity */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366] flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="p-3 border border-gray-200 rounded-lg">
                      <p className="text-sm text-[#003366] mb-1">{activity.message}</p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Tasks */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366] flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Upcoming Tasks
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {upcomingTasks.map((task) => (
                    <div key={task.id} className="p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-sm text-[#003366]">{task.title}</h4>
                        {task.urgent && (
                          <Badge variant="destructive" className="text-xs">
                            Urgent
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-gray-600">{task.course}</p>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">
                  <Clock className="w-4 h-4 mr-2" />
                  View All Tasks
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
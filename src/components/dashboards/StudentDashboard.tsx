import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';
import { 
  BookOpen, 
  Clock, 
  Trophy, 
  TrendingUp, 
  PlayCircle, 
  Calendar, 
  Bell,
  User,
  Search,
  Settings,
  LogOut
} from 'lucide-react';

interface StudentDashboardProps {
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

export function StudentDashboard({ onNavigate, onLogout }: StudentDashboardProps) {
  const recentCourses = [
    {
      id: 1,
      title: "React Fundamentals",
      instructor: "John Smith",
      progress: 75,
      nextLesson: "State Management",
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop",
      difficulty: "Intermediate"
    },
    {
      id: 2,
      title: "UI/UX Design Principles",
      instructor: "Sarah Johnson",
      progress: 45,
      nextLesson: "Color Theory",
      thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop",
      difficulty: "Beginner"
    },
    {
      id: 3,
      title: "Data Structures & Algorithms",
      instructor: "Mike Wilson",
      progress: 30,
      nextLesson: "Binary Trees",
      thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop",
      difficulty: "Advanced"
    }
  ];

  const upcomingAssignments = [
    { id: 1, title: "React Project Submission", course: "React Fundamentals", due: "2 days", urgent: true },
    { id: 2, title: "Design Portfolio Review", course: "UI/UX Design", due: "1 week", urgent: false },
    { id: 3, title: "Algorithm Implementation", course: "Data Structures", due: "3 days", urgent: false }
  ];

  const achievements = [
    { id: 1, title: "Fast Learner", description: "Completed 5 courses in a month", icon: "⚡" },
    { id: 2, title: "Quiz Master", description: "Scored 95%+ on 10 quizzes", icon: "🎯" },
    { id: 3, title: "Consistent Learner", description: "7-day learning streak", icon: "🔥" }
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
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
        <div className="mb-8">
          <h1 className="text-3xl text-[#003366] mb-2">Welcome back, Student!</h1>
          <p className="text-gray-600">Continue your learning journey and achieve your goals.</p>
        </div>

        {/* Stats Cards - Now clickable */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card 
            className="card-shadow hover-lift cursor-pointer transition-all"
            onClick={() => onNavigate('enrolled-courses')}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Courses Enrolled</p>
                  <p className="text-2xl font-bold text-[#003366]">12</p>
                </div>
                <div className="w-12 h-12 bg-[#059669]/10 rounded-full flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-[#059669]" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card 
            className="card-shadow hover-lift cursor-pointer transition-all"
            onClick={() => onNavigate('learning-hours')}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Hours Learned</p>
                  <p className="text-2xl font-bold text-[#003366]">248</p>
                </div>
                <div className="w-12 h-12 bg-[#3B82F6]/10 rounded-full flex items-center justify-center">
                  <Clock className="w-6 h-6 text-[#3B82F6]" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card 
            className="card-shadow hover-lift cursor-pointer transition-all"
            onClick={() => onNavigate('certificates')}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Certificates</p>
                  <p className="text-2xl font-bold text-[#003366]">8</p>
                </div>
                <div className="w-12 h-12 bg-[#F59E0B]/10 rounded-full flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-[#F59E0B]" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card 
            className="card-shadow hover-lift cursor-pointer transition-all"
            onClick={() => onNavigate('progress')}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Overall Progress</p>
                  <p className="text-2xl font-bold text-[#003366]">78%</p>
                </div>
                <div className="w-12 h-12 bg-[#8B5CF6]/10 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-[#8B5CF6]" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Continue Learning */}
          <div className="lg:col-span-2">
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366] flex items-center gap-2">
                  <PlayCircle className="w-5 h-5" />
                  Continue Learning
                </CardTitle>
                <CardDescription>Pick up where you left off</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {recentCourses.map((course) => (
                    <div key={course.id} className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                      <img 
                        src={course.thumbnail} 
                        alt={course.title}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-medium text-[#003366]">{course.title}</h3>
                          <Badge variant="secondary" className="text-xs">
                            {course.difficulty}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">by {course.instructor}</p>
                        <div className="flex items-center gap-4">
                          <div className="flex-1">
                            <Progress value={course.progress} className="h-2" />
                            <p className="text-xs text-gray-500 mt-1">{course.progress}% Complete</p>
                          </div>
                          <Button 
                            size="sm" 
                            className="bg-[#059669] hover:bg-[#047857] text-white"
                            onClick={() => onNavigate('video')}
                          >
                            Continue
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6">
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => onNavigate('courses')}
                  >
                    <Search className="w-4 h-4 mr-2" />
                    Browse All Courses
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Assignments */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366] flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Upcoming Assignments
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {upcomingAssignments.map((assignment) => (
                    <div key={assignment.id} className="p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-sm text-[#003366]">{assignment.title}</h4>
                        {assignment.urgent && (
                          <Badge variant="destructive" className="text-xs">
                            Urgent
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-gray-600 mb-2">{assignment.course}</p>
                      <p className="text-xs text-gray-500">Due in {assignment.due}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366] flex items-center gap-2">
                  <Trophy className="w-5 h-5" />
                  Recent Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {achievements.map((achievement) => (
                    <div key={achievement.id} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
                      <div className="text-2xl">{achievement.icon}</div>
                      <div>
                        <h4 className="font-medium text-sm text-[#003366]">{achievement.title}</h4>
                        <p className="text-xs text-gray-600">{achievement.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Button 
                  variant="outline" 
                  className="w-full mt-4"
                  onClick={() => onNavigate('profile')}
                >
                  View All Achievements
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
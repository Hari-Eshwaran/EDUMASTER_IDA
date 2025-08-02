import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { 
  ChevronLeft, 
  Search, 
  Filter, 
  BookOpen, 
  PlayCircle, 
  Clock, 
  Calendar,
  TrendingUp,
  Award,
  MoreVertical,
  Download,
  Star,
  Users,
  CheckCircle,
  Pause
} from 'lucide-react';

interface EnrolledCoursesPageProps {
  onBack: () => void;
  onNavigate: (page: string) => void;
}

export function EnrolledCoursesPage({ onBack, onNavigate }: EnrolledCoursesPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  const enrolledCourses = [
    {
      id: 1,
      title: "Complete React Developer Course",
      instructor: "John Smith",
      progress: 75,
      totalLessons: 24,
      completedLessons: 18,
      duration: "45 hours",
      enrolled: "2024-01-15",
      lastAccessed: "2 hours ago",
      rating: 4.8,
      status: "in_progress",
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=300&h=200&fit=crop",
      category: "Web Development",
      difficulty: "Intermediate",
      certificate: false,
      nextLesson: "State Management with Redux"
    },
    {
      id: 2,
      title: "UI/UX Design Principles",
      instructor: "Sarah Johnson",
      progress: 100,
      totalLessons: 16,
      completedLessons: 16,
      duration: "32 hours",
      enrolled: "2024-01-10",
      lastAccessed: "1 week ago",
      rating: 4.9,
      status: "completed",
      thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=300&h=200&fit=crop",
      category: "Design",
      difficulty: "Beginner",
      certificate: true,
      nextLesson: null
    },
    {
      id: 3,
      title: "Python for Data Science",
      instructor: "Mike Wilson",
      progress: 30,
      totalLessons: 32,
      completedLessons: 10,
      duration: "55 hours",
      enrolled: "2024-02-01",
      lastAccessed: "3 days ago",
      rating: 4.7,
      status: "in_progress",
      thumbnail: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=300&h=200&fit=crop",
      category: "Data Science",
      difficulty: "Advanced",
      certificate: false,
      nextLesson: "Pandas Data Manipulation"
    },
    {
      id: 4,
      title: "Digital Marketing Essentials",
      instructor: "Emma Davis",
      progress: 100,
      totalLessons: 12,
      completedLessons: 12,
      duration: "28 hours",
      enrolled: "2023-12-20",
      lastAccessed: "2 weeks ago",
      rating: 4.6,
      status: "completed",
      thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=200&fit=crop",
      category: "Marketing",
      difficulty: "Beginner",
      certificate: true,
      nextLesson: null
    },
    {
      id: 5,
      title: "Node.js Backend Development",
      instructor: "Alex Rodriguez",
      progress: 10,
      totalLessons: 20,
      completedLessons: 2,
      duration: "40 hours",
      enrolled: "2024-02-10",
      lastAccessed: "1 month ago",
      rating: 4.8,
      status: "not_started",
      thumbnail: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=300&h=200&fit=crop",
      category: "Backend",
      difficulty: "Intermediate",
      certificate: false,
      nextLesson: "Introduction to Node.js"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500';
      case 'in_progress': return 'bg-blue-500';
      case 'not_started': return 'bg-gray-400';
      default: return 'bg-gray-400';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return 'Completed';
      case 'in_progress': return 'In Progress';
      case 'not_started': return 'Not Started';
      default: return 'Unknown';
    }
  };

  const filteredCourses = enrolledCourses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || course.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: enrolledCourses.length,
    completed: enrolledCourses.filter(c => c.status === 'completed').length,
    inProgress: enrolledCourses.filter(c => c.status === 'in_progress').length,
    notStarted: enrolledCourses.filter(c => c.status === 'not_started').length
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
                <BookOpen className="w-6 h-6 text-[#059669]" />
                <h1 className="text-xl font-semibold text-[#003366]">My Enrolled Courses</h1>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => onNavigate('courses')}>
                Browse More Courses
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="card-shadow">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#003366]">{stats.total}</p>
                  <p className="text-sm text-gray-600">Total Enrolled</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-shadow">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#003366]">{stats.completed}</p>
                  <p className="text-sm text-gray-600">Completed</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-shadow">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                  <PlayCircle className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#003366]">{stats.inProgress}</p>
                  <p className="text-sm text-gray-600">In Progress</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-shadow">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                  <Pause className="w-6 h-6 text-gray-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#003366]">{stats.notStarted}</p>
                  <p className="text-sm text-gray-600">Not Started</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="card-shadow mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search courses or instructors..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-4">
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="in_progress">In Progress</SelectItem>
                    <SelectItem value="not_started">Not Started</SelectItem>
                  </SelectContent>
                </Select>
                
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="recent">Recent</SelectItem>
                    <SelectItem value="progress">Progress</SelectItem>
                    <SelectItem value="alphabetical">A-Z</SelectItem>
                    <SelectItem value="enrolled">Enrolled Date</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Course List */}
        <div className="space-y-6">
          {filteredCourses.map((course) => (
            <Card key={course.id} className="card-shadow hover-lift">
              <CardContent className="p-6">
                <div className="flex items-start gap-6">
                  <img 
                    src={course.thumbnail} 
                    alt={course.title}
                    className="w-32 h-24 rounded-lg object-cover"
                  />
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-[#003366]">{course.title}</h3>
                          <Badge 
                            className={`${getStatusColor(course.status)} text-white`}
                          >
                            {getStatusText(course.status)}
                          </Badge>
                          {course.certificate && (
                            <Badge variant="outline" className="text-yellow-600 border-yellow-600">
                              <Award className="w-3 h-3 mr-1" />
                              Certified
                            </Badge>
                          )}
                        </div>
                        <p className="text-gray-600 mb-1">by {course.instructor}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {course.duration}
                          </span>
                          <span className="flex items-center gap-1">
                            <BookOpen className="w-4 h-4" />
                            {course.completedLessons}/{course.totalLessons} lessons
                          </span>
                          <span className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            {course.rating}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            Enrolled {course.enrolled}
                          </span>
                        </div>
                      </div>
                      
                      <Button variant="ghost" size="sm">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </div>
                    
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Progress</span>
                        <span className="text-sm font-medium text-[#003366]">{course.progress}%</span>
                      </div>
                      <Progress value={course.progress} className="h-2" />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary">{course.category}</Badge>
                        <Badge variant="outline">{course.difficulty}</Badge>
                        <span className="text-sm text-gray-500">Last accessed: {course.lastAccessed}</span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {course.status === 'completed' ? (
                          <>
                            <Button variant="outline" size="sm">
                              <Download className="w-4 h-4 mr-1" />
                              Certificate
                            </Button>
                            <Button variant="outline" size="sm">
                              Review Course
                            </Button>
                          </>
                        ) : (
                          <>
                            {course.nextLesson && (
                              <div className="text-sm text-gray-600 mr-3">
                                Next: {course.nextLesson}
                              </div>
                            )}
                            <Button 
                              size="sm" 
                              className="bg-[#059669] hover:bg-[#047857]"
                              onClick={() => onNavigate('video')}
                            >
                              <PlayCircle className="w-4 h-4 mr-1" />
                              Continue
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <Card className="card-shadow">
            <CardContent className="p-12 text-center">
              <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-600 mb-2">No courses found</h3>
              <p className="text-gray-500 mb-4">Try adjusting your search or filter criteria</p>
              <Button onClick={() => onNavigate('courses')}>
                Browse Available Courses
              </Button>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
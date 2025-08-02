import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { 
  ChevronLeft, 
  TrendingUp, 
  Target, 
  Calendar,
  Clock,
  BookOpen,
  Award,
  CheckCircle,
  BarChart3,
  PieChart,
  Activity,
  Zap,
  Star,
  Trophy,
  PlayCircle,
  Pause
} from 'lucide-react';

interface ProgressPageProps {
  onBack: () => void;
  onNavigate: (page: string) => void;
}

export function ProgressPage({ onBack, onNavigate }: ProgressPageProps) {
  const overallProgress = 78;
  const completedCourses = 12;
  const totalCourses = 17;
  const skillsAcquired = 24;
  const currentStreak = 7;

  const courseProgress = [
    {
      id: 1,
      title: "Complete React Developer Course",
      progress: 75,
      totalLessons: 24,
      completedLessons: 18,
      timeSpent: "34h",
      lastActivity: "2 hours ago",
      status: "in_progress",
      category: "Web Development",
      difficulty: "Intermediate"
    },
    {
      id: 2,
      title: "Python for Data Science",
      progress: 30,
      totalLessons: 32,
      completedLessons: 10,
      timeSpent: "15h",
      lastActivity: "3 days ago",
      status: "in_progress",
      category: "Data Science",
      difficulty: "Advanced"
    },
    {
      id: 3,
      title: "UI/UX Design Principles",
      progress: 100,
      totalLessons: 16,
      completedLessons: 16,
      timeSpent: "28h",
      lastActivity: "1 week ago",
      status: "completed",
      category: "Design",
      difficulty: "Beginner"
    },
    {
      id: 4,
      title: "Digital Marketing Essentials",
      progress: 100,
      totalLessons: 12,
      completedLessons: 12,
      timeSpent: "22h",
      lastActivity: "2 weeks ago",
      status: "completed",
      category: "Marketing",
      difficulty: "Beginner"
    },
    {
      id: 5,
      title: "Node.js Backend Development",
      progress: 10,
      totalLessons: 20,
      completedLessons: 2,
      timeSpent: "3h",
      lastActivity: "1 month ago",
      status: "not_started",
      category: "Backend",
      difficulty: "Intermediate"
    }
  ];

  const skillProgress = [
    { skill: "React Development", level: 85, category: "Frontend", courses: 3, projects: 5 },
    { skill: "JavaScript", level: 90, category: "Programming", courses: 4, projects: 8 },
    { skill: "UI/UX Design", level: 72, category: "Design", courses: 2, projects: 3 },
    { skill: "Digital Marketing", level: 68, category: "Marketing", courses: 2, projects: 2 },
    { skill: "Python", level: 45, category: "Programming", courses: 1, projects: 1 },
    { skill: "Data Analysis", level: 40, category: "Data Science", courses: 1, projects: 1 }
  ];

  const weeklyGoals = [
    { goal: "Complete 3 React lessons", progress: 100, completed: true },
    { goal: "Study 10 hours this week", progress: 85, completed: false },
    { goal: "Finish Python module 2", progress: 60, completed: false },
    { goal: "Submit design project", progress: 0, completed: false }
  ];

  const learningPath = [
    {
      phase: "Foundation",
      completed: true,
      courses: ["HTML/CSS Basics", "JavaScript Fundamentals"],
      timeSpent: "45h",
      skills: ["HTML", "CSS", "JavaScript"]
    },
    {
      phase: "Frontend Development",
      completed: false,
      inProgress: true,
      courses: ["React Fundamentals", "Advanced JavaScript"],
      timeSpent: "38h",
      skills: ["React", "ES6+", "State Management"]
    },
    {
      phase: "Backend Development",
      completed: false,
      inProgress: false,
      courses: ["Node.js", "Database Design", "API Development"],
      timeSpent: "3h",
      skills: ["Node.js", "MongoDB", "REST APIs"]
    },
    {
      phase: "Full Stack Project",
      completed: false,
      inProgress: false,
      courses: ["Capstone Project"],
      timeSpent: "0h",
      skills: ["Full Stack Development", "Deployment"]
    }
  ];

  const monthlyData = [
    { month: "Oct", hours: 28, courses: 2 },
    { month: "Nov", hours: 35, courses: 2 },
    { month: "Dec", hours: 42, courses: 3 },
    { month: "Jan", hours: 38, courses: 2 },
    { month: "Feb", hours: 45, courses: 3 },
    { month: "Mar", hours: 32, courses: 2 }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600';
      case 'in_progress': return 'text-blue-600';
      case 'not_started': return 'text-gray-400';
      default: return 'text-gray-400';
    }
  };

  const getSkillLevel = (level: number) => {
    if (level >= 80) return { text: 'Expert', color: 'text-green-600' };
    if (level >= 60) return { text: 'Advanced', color: 'text-blue-600' };
    if (level >= 40) return { text: 'Intermediate', color: 'text-yellow-600' };
    return { text: 'Beginner', color: 'text-gray-600' };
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
                <TrendingUp className="w-6 h-6 text-[#8B5CF6]" />
                <h1 className="text-xl font-semibold text-[#003366]">Learning Progress</h1>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Select defaultValue="overall">
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="overall">Overall View</SelectItem>
                  <SelectItem value="courses">By Courses</SelectItem>
                  <SelectItem value="skills">By Skills</SelectItem>
                  <SelectItem value="time">By Time</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="card-shadow">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#003366]">{overallProgress}%</p>
                  <p className="text-sm text-gray-600">Overall Progress</p>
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
                  <p className="text-2xl font-bold text-[#003366]">{completedCourses}/{totalCourses}</p>
                  <p className="text-sm text-gray-600">Courses</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-shadow">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Zap className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#003366]">{skillsAcquired}</p>
                  <p className="text-sm text-gray-600">Skills Acquired</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-shadow">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <Target className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#003366]">{currentStreak}</p>
                  <p className="text-sm text-gray-600">Day Streak</p>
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
                <TabsTrigger value="courses">Course Progress</TabsTrigger>
                <TabsTrigger value="skills">Skill Development</TabsTrigger>
                <TabsTrigger value="path">Learning Path</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
              </TabsList>

              <TabsContent value="courses">
                <Card className="card-shadow">
                  <CardHeader>
                    <CardTitle className="text-[#003366] flex items-center gap-2">
                      <BookOpen className="w-5 h-5" />
                      Course Progress
                    </CardTitle>
                    <CardDescription>Track your progress across all enrolled courses</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {courseProgress.map((course) => (
                        <div key={course.id} className="p-4 border border-gray-200 rounded-lg">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <h3 className="font-medium text-[#003366] mb-1">{course.title}</h3>
                              <div className="flex items-center gap-4 text-sm text-gray-600">
                                <span>{course.completedLessons}/{course.totalLessons} lessons</span>
                                <span>{course.timeSpent} studied</span>
                                <Badge variant="secondary">{course.category}</Badge>
                                <Badge variant="outline">{course.difficulty}</Badge>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className={`font-medium ${getStatusColor(course.status)}`}>
                                {course.progress}%
                              </p>
                              <p className="text-sm text-gray-500">{course.lastActivity}</p>
                            </div>
                          </div>
                          
                          <div className="mb-3">
                            <Progress value={course.progress} className="h-2" />
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-500">
                              Last activity: {course.lastActivity}
                            </span>
                            {course.status === 'completed' ? (
                              <Button variant="outline" size="sm">
                                <Award className="w-4 h-4 mr-1" />
                                View Certificate
                              </Button>
                            ) : (
                              <Button 
                                size="sm" 
                                className="bg-[#059669] hover:bg-[#047857]"
                                onClick={() => onNavigate('video')}
                              >
                                <PlayCircle className="w-4 h-4 mr-1" />
                                Continue
                              </Button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="skills">
                <Card className="card-shadow">
                  <CardHeader>
                    <CardTitle className="text-[#003366] flex items-center gap-2">
                      <Zap className="w-5 h-5" />
                      Skill Development
                    </CardTitle>
                    <CardDescription>Your proficiency across different technical skills</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {skillProgress.map((skill, index) => (
                        <div key={index} className="space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <h3 className="font-medium text-[#003366]">{skill.skill}</h3>
                              <Badge variant="secondary" className="text-xs">{skill.category}</Badge>
                            </div>
                            <div className="text-right">
                              <span className="font-medium text-[#003366]">{skill.level}%</span>
                              <span className={`text-sm ml-2 ${getSkillLevel(skill.level).color}`}>
                                {getSkillLevel(skill.level).text}
                              </span>
                            </div>
                          </div>
                          <Progress value={skill.level} className="h-3" />
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <span>{skill.courses} courses</span>
                            <span>{skill.projects} projects</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="path">
                <Card className="card-shadow">
                  <CardHeader>
                    <CardTitle className="text-[#003366] flex items-center gap-2">
                      <Target className="w-5 h-5" />
                      Learning Path
                    </CardTitle>
                    <CardDescription>Your structured journey to becoming a full-stack developer</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {learningPath.map((phase, index) => (
                        <div key={index} className="relative">
                          {index < learningPath.length - 1 && (
                            <div className={`absolute left-6 top-12 w-0.5 h-16 ${
                              phase.completed ? 'bg-green-500' : 'bg-gray-300'
                            }`}></div>
                          )}
                          
                          <div className="flex items-start gap-4">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                              phase.completed 
                                ? 'bg-green-500' 
                                : phase.inProgress 
                                  ? 'bg-blue-500' 
                                  : 'bg-gray-300'
                            }`}>
                              {phase.completed ? (
                                <CheckCircle className="w-6 h-6 text-white" />
                              ) : phase.inProgress ? (
                                <PlayCircle className="w-6 h-6 text-white" />
                              ) : (
                                <Pause className="w-6 h-6 text-white" />
                              )}
                            </div>
                            
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h3 className="font-medium text-[#003366]">{phase.phase}</h3>
                                {phase.completed && (
                                  <Badge className="bg-green-500 text-white text-xs">Completed</Badge>
                                )}
                                {phase.inProgress && (
                                  <Badge className="bg-blue-500 text-white text-xs">In Progress</Badge>
                                )}
                              </div>
                              
                              <div className="space-y-2">
                                <div className="flex flex-wrap gap-2">
                                  {phase.courses.map((course, i) => (
                                    <Badge key={i} variant="outline" className="text-xs">
                                      {course}
                                    </Badge>
                                  ))}
                                </div>
                                
                                <div className="flex items-center gap-4 text-sm text-gray-600">
                                  <span className="flex items-center gap-1">
                                    <Clock className="w-3 h-3" />
                                    {phase.timeSpent}
                                  </span>
                                  <span>{phase.skills.join(', ')}</span>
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

              <TabsContent value="analytics">
                <div className="space-y-6">
                  <Card className="card-shadow">
                    <CardHeader>
                      <CardTitle className="text-[#003366] flex items-center gap-2">
                        <BarChart3 className="w-5 h-5" />
                        Monthly Learning Trends
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {monthlyData.map((month) => (
                          <div key={month.month} className="flex items-center gap-4">
                            <div className="w-12 text-sm font-medium text-gray-600">{month.month}</div>
                            <div className="flex-1">
                              <div className="flex items-center gap-4">
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className="text-sm text-gray-600">Hours:</span>
                                    <span className="font-medium text-[#003366]">{month.hours}h</span>
                                  </div>
                                  <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div 
                                      className="bg-blue-500 h-2 rounded-full"
                                      style={{ width: `${(month.hours / 50) * 100}%` }}
                                    ></div>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <span className="text-sm text-gray-600">{month.courses} courses</span>
                                </div>
                              </div>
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
            {/* Weekly Goals */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366] flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  This Week's Goals
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {weeklyGoals.map((goal, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className={`text-sm ${goal.completed ? 'line-through text-gray-500' : 'text-[#003366]'}`}>
                          {goal.goal}
                        </span>
                        {goal.completed && (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        )}
                      </div>
                      {!goal.completed && (
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-500 h-2 rounded-full"
                            style={{ width: `${goal.progress}%` }}
                          ></div>
                        </div>
                      )}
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
                    <PlayCircle className="w-4 h-4 mr-2" />
                    Continue Learning
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Target className="w-4 h-4 mr-2" />
                    Set New Goals
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Trophy className="w-4 h-4 mr-2" />
                    View Achievements
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule Study Time
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Achievement Progress */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366]">Next Achievement</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="text-center">
                    <div className="text-3xl mb-2">🏆</div>
                    <h3 className="font-medium text-[#003366]">Course Master</h3>
                    <p className="text-sm text-gray-600">Complete 15 courses</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Progress</span>
                      <span className="font-medium">{completedCourses}/15</span>
                    </div>
                    <Progress value={(completedCourses / 15) * 100} className="h-2" />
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
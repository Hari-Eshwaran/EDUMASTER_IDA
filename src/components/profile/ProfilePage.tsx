import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { 
  User, 
  Trophy, 
  BookOpen, 
  Clock, 
  Star, 
  Award,
  Calendar,
  TrendingUp,
  Download,
  Share2,
  Edit,
  ChevronLeft,
  Target,
  Flame,
  Zap,
  Play
} from 'lucide-react';

interface ProfilePageProps {
  onNavigate: (page: string) => void;
  onBack: () => void;
}

export function ProfilePage({ onNavigate, onBack }: ProfilePageProps) {
  const userProfile = {
    name: "John Doe",
    email: "john.doe@example.com",
    joinDate: "January 2024",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    role: "Student",
    level: "Intermediate Learner",
    totalHours: 248,
    coursesCompleted: 12,
    coursesInProgress: 5,
    averageScore: 87,
    streak: 7,
    rank: "Top 10%"
  };

  const achievements = [
    {
      id: 1,
      title: "First Course Complete",
      description: "Completed your first course",
      icon: "🎯",
      earned: true,
      date: "Feb 15, 2024"
    },
    {
      id: 2,
      title: "Speed Learner",
      description: "Completed 5 courses in a month",
      icon: "⚡",
      earned: true,
      date: "Mar 10, 2024"
    },
    {
      id: 3,
      title: "Quiz Master",
      description: "Scored 95%+ on 10 quizzes",
      icon: "🎯",
      earned: true,
      date: "Mar 20, 2024"
    },
    {
      id: 4,
      title: "Consistent Learner",
      description: "Maintained 7-day learning streak",
      icon: "🔥",
      earned: true,
      date: "Apr 5, 2024"
    },
    {
      id: 5,
      title: "Knowledge Seeker",
      description: "Complete 20 courses",
      icon: "📚",
      earned: false,
      progress: 60
    },
    {
      id: 6,
      title: "Perfect Score",
      description: "Score 100% on a final exam",
      icon: "💎",
      earned: false,
      progress: 0
    }
  ];

  const certificates = [
    {
      id: 1,
      title: "React Fundamentals",
      issuer: "EduMaster",
      date: "March 2024",
      instructor: "John Smith",
      skills: ["React", "JavaScript", "Frontend"],
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=300&h=200&fit=crop"
    },
    {
      id: 2,
      title: "UI/UX Design Principles",
      issuer: "EduMaster",
      date: "February 2024",
      instructor: "Sarah Johnson",
      skills: ["UI Design", "UX Research", "Prototyping"],
      thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=300&h=200&fit=crop"
    },
    {
      id: 3,
      title: "Digital Marketing Essentials",
      issuer: "EduMaster",
      date: "January 2024",
      instructor: "Emma Davis",
      skills: ["SEO", "Social Media", "Analytics"],
      thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=200&fit=crop"
    }
  ];

  const learningProgress = [
    { skill: "React Development", level: 85, courses: 3 },
    { skill: "UI/UX Design", level: 72, courses: 2 },
    { skill: "Digital Marketing", level: 68, courses: 2 },
    { skill: "Data Analysis", level: 45, courses: 1 },
    { skill: "Python Programming", level: 30, courses: 1 }
  ];

  const recentActivity = [
    { id: 1, type: "completed", title: "React State Management", date: "2 days ago" },
    { id: 2, type: "quiz", title: "Scored 95% on JavaScript Quiz", date: "3 days ago" },
    { id: 3, type: "started", title: "Started Node.js Backend Course", date: "1 week ago" },
    { id: 4, type: "certificate", title: "Earned React Fundamentals Certificate", date: "2 weeks ago" }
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
              <h1 className="text-xl font-semibold text-[#003366]">My Profile</h1>
            </div>
            
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share Profile
              </Button>
              <Button variant="outline" size="sm">
                <Edit className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <Card className="card-shadow mb-8">
          <CardContent className="p-6">
            <div className="flex items-start gap-6">
              <div className="relative">
                <img 
                  src={userProfile.avatar} 
                  alt={userProfile.name}
                  className="w-24 h-24 rounded-full object-cover"
                />
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-[#059669] rounded-full flex items-center justify-center">
                  <Trophy className="w-4 h-4 text-white" />
                </div>
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-2xl font-bold text-[#003366]">{userProfile.name}</h1>
                  <Badge className="bg-[#059669] text-white">{userProfile.level}</Badge>
                </div>
                <p className="text-gray-600 mb-4">{userProfile.email}</p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#003366]">{userProfile.totalHours}</div>
                    <div className="text-sm text-gray-600">Hours Learned</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#003366]">{userProfile.coursesCompleted}</div>
                    <div className="text-sm text-gray-600">Courses Completed</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#003366]">{userProfile.averageScore}%</div>
                    <div className="text-sm text-gray-600">Average Score</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#003366] flex items-center justify-center gap-1">
                      <Flame className="w-6 h-6 text-orange-500" />
                      {userProfile.streak}
                    </div>
                    <div className="text-sm text-gray-600">Day Streak</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <Badge variant="outline" className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    Joined {userProfile.joinDate}
                  </Badge>
                  <Badge variant="outline" className="flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    Rank: {userProfile.rank}
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Learning Progress */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366] flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Learning Progress
                </CardTitle>
                <CardDescription>Your skill development across different areas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {learningProgress.map((skill, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium text-[#003366]">{skill.skill}</h3>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-gray-600">{skill.courses} courses</span>
                          <span className="text-sm font-medium text-[#003366]">{skill.level}%</span>
                        </div>
                      </div>
                      <Progress value={skill.level} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Certificates */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366] flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  Certificates
                </CardTitle>
                <CardDescription>Your earned certificates and credentials</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {certificates.map((cert) => (
                    <div key={cert.id} className="border border-gray-200 rounded-lg p-4 hover:border-[#008080] transition-colors">
                      <img 
                        src={cert.thumbnail} 
                        alt={cert.title}
                        className="w-full h-32 object-cover rounded-lg mb-3"
                      />
                      <h3 className="font-medium text-[#003366] mb-1">{cert.title}</h3>
                      <p className="text-sm text-gray-600 mb-2">by {cert.instructor}</p>
                      <div className="flex items-center gap-2 mb-3">
                        <Badge variant="secondary" className="text-xs">{cert.date}</Badge>
                        <Badge variant="outline" className="text-xs">{cert.issuer}</Badge>
                      </div>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {cert.skills.map((skill, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                      <Button variant="outline" size="sm" className="w-full">
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Achievements */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366] flex items-center gap-2">
                  <Trophy className="w-5 h-5" />
                  Achievements
                </CardTitle>
                <CardDescription>Your learning milestones</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {achievements.map((achievement) => (
                    <div key={achievement.id} className={`p-3 rounded-lg border ${
                      achievement.earned ? 'border-green-200 bg-green-50' : 'border-gray-200'
                    }`}>
                      <div className="flex items-start gap-3">
                        <div className="text-2xl">{achievement.icon}</div>
                        <div className="flex-1">
                          <h4 className="font-medium text-[#003366]">{achievement.title}</h4>
                          <p className="text-sm text-gray-600">{achievement.description}</p>
                          {achievement.earned ? (
                            <p className="text-xs text-green-600 mt-1">Earned {achievement.date}</p>
                          ) : (
                            <div className="mt-2">
                              <Progress value={achievement.progress} className="h-1" />
                              <p className="text-xs text-gray-500 mt-1">{achievement.progress}% complete</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366] flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg">
                      <div className="mt-1">
                        {activity.type === 'completed' && <BookOpen className="w-4 h-4 text-green-500" />}
                        {activity.type === 'quiz' && <Star className="w-4 h-4 text-yellow-500" />}
                        {activity.type === 'started' && <Play className="w-4 h-4 text-blue-500" />}
                        {activity.type === 'certificate' && <Award className="w-4 h-4 text-purple-500" />}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-[#003366]">{activity.title}</p>
                        <p className="text-xs text-gray-500">{activity.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
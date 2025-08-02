import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { 
  CheckCircle,
  Download,
  PlayCircle,
  Star,
  Clock,
  Users,
  BookOpen,
  Mail,
  Calendar,
  Award,
  ArrowRight
} from 'lucide-react';

interface PaymentSuccessPageProps {
  onNavigate: (page: string) => void;
  courseData?: {
    id: number;
    title: string;
    instructor: string;
    price: number;
    rating: number;
    students: number;
    duration: string;
    thumbnail: string;
  };
}

export function PaymentSuccessPage({ onNavigate, courseData }: PaymentSuccessPageProps) {
  const defaultCourse = {
    id: 1,
    title: "Complete React Developer Course",
    instructor: "John Smith",
    price: 49.99,
    rating: 4.8,
    students: 12547,
    duration: "42 hours",
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop"
  };

  const course = courseData || defaultCourse;
  const orderNumber = `EDU-${Date.now()}`;
  const purchaseDate = new Date().toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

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
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-[#003366] mb-2">Payment Successful!</h1>
          <p className="text-gray-600 text-lg">Welcome to your new learning journey</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Course Access */}
          <div className="lg:col-span-2 space-y-6">
            {/* Course Details */}
            <Card className="card-shadow">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <img 
                    src={course.thumbnail} 
                    alt={course.title}
                    className="w-24 h-18 object-cover rounded-lg"
                  />
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h2 className="text-xl font-semibold text-[#003366] mb-1">{course.title}</h2>
                        <p className="text-gray-600">by {course.instructor}</p>
                      </div>
                      <Badge className="bg-green-500 text-white">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Enrolled
                      </Badge>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span>{course.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        <span>{course.students.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{course.duration}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <Button 
                        className="bg-[#059669] hover:bg-[#047857]"
                        onClick={() => onNavigate('video')}
                      >
                        <PlayCircle className="w-4 h-4 mr-2" />
                        Start Learning
                      </Button>
                      <Button variant="outline">
                        <Download className="w-4 h-4 mr-2" />
                        Download Materials
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Next Steps */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366]">What's Next?</CardTitle>
                <CardDescription>Get the most out of your learning experience</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-4 border border-gray-200 rounded-lg">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <PlayCircle className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-medium text-[#003366] mb-1">Start with the introduction</h3>
                      <p className="text-sm text-gray-600">Get familiar with the course structure and learning objectives</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4 p-4 border border-gray-200 rounded-lg">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-medium text-[#003366] mb-1">Set a learning schedule</h3>
                      <p className="text-sm text-gray-600">Dedicate 1-2 hours daily to complete the course in 3-4 weeks</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4 p-4 border border-gray-200 rounded-lg">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <Award className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-medium text-[#003366] mb-1">Complete projects</h3>
                      <p className="text-sm text-gray-600">Build real-world projects to reinforce your learning</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Community Access */}
            <Card className="card-shadow border-blue-200 bg-blue-50">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-blue-800 mb-2">Join Our Learning Community</h3>
                    <p className="text-blue-700 mb-4">
                      Connect with thousands of students, ask questions, and share your progress in our exclusive Discord community.
                    </p>
                    <Button variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-100">
                      Join Community
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary & Actions */}
          <div className="space-y-6">
            {/* Order Details */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366] text-lg">Order Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Order Number</span>
                    <span className="font-medium">{orderNumber}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Purchase Date</span>
                    <span className="font-medium">{purchaseDate}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Total Paid</span>
                    <span className="font-medium text-[#003366]">${course.price.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Payment Method</span>
                    <span className="font-medium">•••• 1234</span>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <Button variant="outline" className="w-full">
                    <Download className="w-4 h-4 mr-2" />
                    Download Receipt
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Email Confirmation */}
            <Card className="card-shadow border-green-200 bg-green-50">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-6 h-6 text-green-600" />
                  <div>
                    <p className="font-medium text-green-800">Confirmation Email Sent</p>
                    <p className="text-sm text-green-700">
                      Check your inbox for course access details and receipt
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366] text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button 
                    className="w-full justify-start bg-[#059669] hover:bg-[#047857]"
                    onClick={() => onNavigate('student')}
                  >
                    <BookOpen className="w-4 h-4 mr-2" />
                    Go to Dashboard
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    onClick={() => onNavigate('courses')}
                  >
                    <Users className="w-4 h-4 mr-2" />
                    Browse More Courses
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    onClick={() => onNavigate('profile')}
                  >
                    <Award className="w-4 h-4 mr-2" />
                    Update Profile
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Support */}
            <Card className="card-shadow">
              <CardContent className="p-4 text-center">
                <p className="text-sm text-gray-600 mb-2">Need help getting started?</p>
                <Button variant="outline" size="sm">
                  Contact Support
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { 
  ChevronLeft, 
  Search, 
  Filter, 
  Star, 
  Clock, 
  Users, 
  BookOpen,
  Play,
  Heart,
  Share2,
  TrendingUp,
  Award,
  ShoppingCart
} from 'lucide-react';

interface CourseListingPageProps {
  onNavigate: (page: string, data?: any) => void;
  onBack: () => void;
}

export function CourseListingPage({ onNavigate, onBack }: CourseListingPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [selectedSort, setSelectedSort] = useState('popular');

  const courses = [
    {
      id: 1,
      title: "Complete React Developer Course",
      instructor: "John Smith",
      description: "Master React from basics to advanced concepts. Build real-world projects and become job-ready.",
      price: 49.99,
      originalPrice: 99.99,
      rating: 4.8,
      reviews: 2547,
      students: 12547,
      duration: "42 hours",
      lessons: 156,
      level: "Intermediate",
      category: "Web Development",
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop",
      tags: ["React", "JavaScript", "Frontend"],
      features: [
        "42 hours of video content",
        "15 coding projects", 
        "Certificate of completion",
        "Lifetime access",
        "30-day money-back guarantee"
      ],
      bestseller: true,
      updated: "2024-03-15"
    },
    {
      id: 2,
      title: "Advanced JavaScript Masterclass",
      instructor: "Sarah Johnson",
      description: "Deep dive into modern JavaScript, ES6+, async programming, and advanced concepts.",
      price: 39.99,
      originalPrice: 79.99,
      rating: 4.6,
      reviews: 1823,
      students: 8934,
      duration: "35 hours",
      lessons: 128,
      level: "Advanced",
      category: "Programming",
      thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=250&fit=crop",
      tags: ["JavaScript", "ES6", "Async"],
      features: [
        "35 hours of content",
        "12 real projects",
        "Code challenges",
        "Lifetime access"
      ],
      bestseller: false,
      updated: "2024-03-10"
    },
    {
      id: 3,
      title: "UI/UX Design Fundamentals",
      instructor: "Mike Wilson",
      description: "Learn design principles, user research, wireframing, and prototyping from scratch.",
      price: 34.99,
      originalPrice: 69.99,
      rating: 4.9,
      reviews: 3421,
      students: 15678,
      duration: "28 hours",
      lessons: 94,
      level: "Beginner",
      category: "Design",
      thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop",
      tags: ["UI", "UX", "Design"],
      features: [
        "28 hours of training",
        "Portfolio projects",
        "Design templates",
        "Industry insights"
      ],
      bestseller: true,
      updated: "2024-03-20"
    },
    {
      id: 4,
      title: "Python for Data Science",
      instructor: "Dr. Emily Rodriguez",
      description: "Complete Python course for data analysis, visualization, and machine learning.",
      price: 54.99,
      originalPrice: 109.99,
      rating: 4.7,
      reviews: 1967,
      students: 9876,
      duration: "48 hours",
      lessons: 189,
      level: "Intermediate",
      category: "Data Science",
      thumbnail: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=250&fit=crop",
      tags: ["Python", "Data Science", "ML"],
      features: [
        "48 hours of content",
        "Real datasets",
        "Jupyter notebooks",
        "Career guidance"
      ],
      bestseller: false,
      updated: "2024-03-12"
    },
    {
      id: 5,
      title: "Digital Marketing Bootcamp",
      instructor: "Alex Chen",
      description: "Master SEO, social media marketing, Google Ads, and analytics to grow any business.",
      price: 44.99,
      originalPrice: 89.99,
      rating: 4.5,
      reviews: 2156,
      students: 11234,
      duration: "32 hours",
      lessons: 112,
      level: "Beginner",
      category: "Marketing",
      thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop",
      tags: ["SEO", "Social Media", "Ads"],
      features: [
        "32 hours of training",
        "Live case studies",
        "Marketing templates",
        "Community access"
      ],
      bestseller: false,
      updated: "2024-03-08"
    },
    {
      id: 6,
      title: "Mobile App Development with React Native",
      instructor: "David Park",
      description: "Build cross-platform mobile apps for iOS and Android using React Native.",
      price: 59.99,
      originalPrice: 119.99,
      rating: 4.8,
      reviews: 1456,
      students: 7892,
      duration: "45 hours",
      lessons: 167,
      level: "Intermediate",
      category: "Mobile Development",
      thumbnail: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=250&fit=crop",
      tags: ["React Native", "Mobile", "iOS", "Android"],
      features: [
        "45 hours of content",
        "10 app projects",
        "App Store deployment",
        "Performance optimization"
      ],
      bestseller: true,
      updated: "2024-03-18"
    }
  ];

  const categories = [
    'All Categories',
    'Web Development',
    'Programming', 
    'Design',
    'Data Science',
    'Marketing',
    'Mobile Development'
  ];

  const levels = ['All Levels', 'Beginner', 'Intermediate', 'Advanced'];
  const sortOptions = [
    { value: 'popular', label: 'Most Popular' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'newest', label: 'Newest' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' }
  ];

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    const matchesLevel = selectedLevel === 'all' || course.level === selectedLevel;
    return matchesSearch && matchesCategory && matchesLevel;
  });

  const handleEnrollClick = (course: any) => {
    onNavigate('payment', course);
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
                <h1 className="text-xl font-semibold text-[#003366]">All Courses</h1>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="text-[#003366]">
                {filteredCourses.length} courses found
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <Card className="card-shadow mb-8">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search courses..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Web Development">Web Development</SelectItem>
                  <SelectItem value="Programming">Programming</SelectItem>
                  <SelectItem value="Design">Design</SelectItem>
                  <SelectItem value="Data Science">Data Science</SelectItem>
                  <SelectItem value="Marketing">Marketing</SelectItem>
                  <SelectItem value="Mobile Development">Mobile Development</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                <SelectTrigger>
                  <SelectValue placeholder="Level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="Beginner">Beginner</SelectItem>
                  <SelectItem value="Intermediate">Intermediate</SelectItem>
                  <SelectItem value="Advanced">Advanced</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={selectedSort} onValueChange={setSelectedSort}>
                <SelectTrigger>
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  {sortOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <Card key={course.id} className="card-shadow hover-lift">
              <div className="relative">
                <img 
                  src={course.thumbnail} 
                  alt={course.title}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                {course.bestseller && (
                  <Badge className="absolute top-3 left-3 bg-orange-500 text-white">
                    <Award className="w-3 h-3 mr-1" />
                    Bestseller
                  </Badge>
                )}
                <div className="absolute top-3 right-3 flex gap-2">
                  <Button variant="ghost" size="sm" className="w-8 h-8 p-0 bg-white/80 hover:bg-white">
                    <Heart className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="w-8 h-8 p-0 bg-white/80 hover:bg-white">
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              
              <CardContent className="p-6">
                <div className="mb-3">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary" className="text-xs">
                      {course.category}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {course.level}
                    </Badge>
                  </div>
                  <h3 className="text-lg font-semibold text-[#003366] mb-1 line-clamp-2">
                    {course.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">by {course.instructor}</p>
                  <p className="text-sm text-gray-700 line-clamp-2">{course.description}</p>
                </div>
                
                <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{course.rating}</span>
                    <span>({course.reviews})</span>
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
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-[#003366]">${course.price}</span>
                    {course.originalPrice && course.originalPrice > course.price && (
                      <span className="text-lg text-gray-500 line-through">${course.originalPrice}</span>
                    )}
                  </div>
                  {course.originalPrice && course.originalPrice > course.price && (
                    <Badge variant="destructive" className="text-xs">
                      {Math.round((1 - course.price / course.originalPrice) * 100)}% OFF
                    </Badge>
                  )}
                </div>
                
                <div className="flex gap-2">
                  <Button 
                    className="flex-1 bg-[#059669] hover:bg-[#047857]"
                    onClick={() => handleEnrollClick(course)}
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Enroll Now
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => onNavigate('video')}
                  >
                    <Play className="w-4 h-4" />
                  </Button>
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
              <Button 
                variant="outline" 
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('all');
                  setSelectedLevel('all');
                }}
              >
                Clear Filters
              </Button>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
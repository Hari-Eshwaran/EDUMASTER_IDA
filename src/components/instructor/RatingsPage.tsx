import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';
import { 
  ChevronLeft, 
  Star,
  MessageSquare,
  TrendingUp,
  TrendingDown,
  Filter,
  Search,
  ThumbsUp,
  ThumbsDown,
  Reply,
  Flag,
  MoreVertical,
  Heart,
  Award,
  AlertTriangle,
  CheckCircle,
  Clock
} from 'lucide-react';

interface RatingsPageProps {
  onBack: () => void;
  onNavigate: (page: string) => void;
}

export function RatingsPage({ onBack, onNavigate }: RatingsPageProps) {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedReview, setSelectedReview] = useState<any>(null);

  const ratingsOverview = {
    overallRating: 4.8,
    totalReviews: 1247,
    ratingsDistribution: [
      { stars: 5, count: 892, percentage: 72 },
      { stars: 4, count: 249, percentage: 20 },
      { stars: 3, count: 75, percentage: 6 },
      { stars: 2, count: 19, percentage: 1 },
      { stars: 1, count: 12, percentage: 1 }
    ],
    recentTrend: 0.2,
    responseRate: 94
  };

  const courseRatings = [
    {
      id: 1,
      title: "React Fundamentals",
      rating: 4.8,
      reviews: 587,
      trend: 0.3,
      recentReviews: 42,
      avgResponseTime: "2 hours"
    },
    {
      id: 2,
      title: "Advanced JavaScript",
      rating: 4.6,
      reviews: 394,
      trend: -0.1,
      recentReviews: 28,
      avgResponseTime: "4 hours"
    },
    {
      id: 3,
      title: "Node.js Backend Development",
      rating: 4.9,
      reviews: 266,
      trend: 0.5,
      recentReviews: 18,
      avgResponseTime: "1 hour"
    }
  ];

  const reviews = [
    {
      id: 1,
      student: {
        name: "Sarah Johnson",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
        verified: true
      },
      course: "React Fundamentals",
      rating: 5,
      date: "2024-03-20",
      review: "Absolutely fantastic course! The instructor explains complex concepts in a very clear and understandable way. The hands-on projects were especially helpful in reinforcing the learning. Highly recommend!",
      helpful: 12,
      responded: true,
      responseDate: "2024-03-21",
      response: "Thank you so much for your kind words, Sarah! I'm thrilled that you found the course helpful and enjoyed the practical projects. Best of luck with your React journey!",
      tags: ["clear-explanation", "practical", "engaging"]
    },
    {
      id: 2,
      student: {
        name: "Mike Chen",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
        verified: true
      },
      course: "Advanced JavaScript",
      rating: 4,
      date: "2024-03-18",
      review: "Great course overall. The content is comprehensive and well-structured. Some sections could use more examples, but the instructor is knowledgeable and responsive to questions.",
      helpful: 8,
      responded: false,
      tags: ["comprehensive", "well-structured", "responsive"]
    },
    {
      id: 3,
      student: {
        name: "Emily Rodriguez",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
        verified: false
      },
      course: "Node.js Backend Development",
      rating: 5,
      date: "2024-03-15",
      review: "This course exceeded my expectations! The progression from basics to advanced topics is perfect. The real-world examples and projects make it easy to apply what you learn immediately.",
      helpful: 15,
      responded: true,
      responseDate: "2024-03-16",
      response: "Emily, thank you for taking the time to leave such a detailed review! I'm so happy that the practical approach resonated with you. Keep building amazing things!",
      tags: ["exceeded-expectations", "real-world", "practical"]
    },
    {
      id: 4,
      student: {
        name: "David Park",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
        verified: true
      },
      course: "React Fundamentals",
      rating: 3,
      date: "2024-03-12",
      review: "The course content is good, but I felt it moved a bit too fast for beginners. More practice exercises would be helpful. The instructor does respond to questions though.",
      helpful: 5,
      responded: true,
      responseDate: "2024-03-13",
      response: "Thank you for the feedback, David. I appreciate you pointing this out - I'm working on adding more practice exercises to help with the pacing. Feel free to reach out if you need any clarification!",
      tags: ["fast-paced", "needs-practice", "responsive"]
    },
    {
      id: 5,
      student: {
        name: "Lisa Thompson",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face",
        verified: true
      },
      course: "Advanced JavaScript",
      rating: 2,
      date: "2024-03-10",
      review: "I was expecting more advanced content. Some topics felt too basic for an 'advanced' course. The video quality could also be improved.",
      helpful: 3,
      responded: false,
      flagged: true,
      tags: ["not-advanced", "basic-content", "video-quality"]
    }
  ];

  const sentimentAnalysis = {
    positive: 78,
    neutral: 16,
    negative: 6,
    commonPositive: ["clear", "practical", "helpful", "engaging", "comprehensive"],
    commonNegative: ["fast-paced", "basic", "technical-issues", "needs-examples"],
    improvementAreas: ["Add more practice exercises", "Improve video quality", "Slow down explanations"]
  };

  const renderStars = (rating: number, size: 'sm' | 'md' | 'lg' = 'md') => {
    const sizeClass = size === 'sm' ? 'w-3 h-3' : size === 'lg' ? 'w-6 h-6' : 'w-4 h-4';
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${sizeClass} ${
              star <= rating 
                ? 'fill-yellow-400 text-yellow-400' 
                : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  const getTrendIcon = (trend: number) => {
    return trend >= 0 ? (
      <TrendingUp className="w-4 h-4 text-green-500" />
    ) : (
      <TrendingDown className="w-4 h-4 text-red-500" />
    );
  };

  const filteredReviews = reviews.filter(review => {
    const matchesSearch = review.review.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         review.student.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || 
                         (selectedFilter === 'unanswered' && !review.responded) ||
                         (selectedFilter === 'flagged' && review.flagged) ||
                         (selectedFilter === 'high-rating' && review.rating >= 4) ||
                         (selectedFilter === 'low-rating' && review.rating <= 2);
    return matchesSearch && matchesFilter;
  });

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
                <Star className="w-6 h-6 text-[#F59E0B]" />
                <h1 className="text-xl font-semibold text-[#003366]">Ratings & Reviews</h1>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Flag className="w-4 h-4 mr-2" />
                Report Issue
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Ratings Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="card-shadow">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                  <Star className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#003366]">{ratingsOverview.overallRating}</p>
                  <p className="text-sm text-gray-600">Overall Rating</p>
                  <div className="flex items-center gap-1 mt-1">
                    {getTrendIcon(ratingsOverview.recentTrend)}
                    <span className="text-sm text-green-600">+{ratingsOverview.recentTrend}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-shadow">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#003366]">{ratingsOverview.totalReviews}</p>
                  <p className="text-sm text-gray-600">Total Reviews</p>
                  <p className="text-xs text-gray-500">Across all courses</p>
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
                  <p className="text-2xl font-bold text-[#003366]">{ratingsOverview.responseRate}%</p>
                  <p className="text-sm text-gray-600">Response Rate</p>
                  <p className="text-xs text-gray-500">You're doing great!</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-shadow">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#003366]">{sentimentAnalysis.positive}%</p>
                  <p className="text-sm text-gray-600">Positive Sentiment</p>
                  <p className="text-xs text-gray-500">Student satisfaction</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <Tabs defaultValue="reviews" className="space-y-6">
              <TabsList>
                <TabsTrigger value="reviews">All Reviews</TabsTrigger>
                <TabsTrigger value="analytics">Rating Analytics</TabsTrigger>
                <TabsTrigger value="sentiment">Sentiment Analysis</TabsTrigger>
              </TabsList>

              <TabsContent value="reviews" className="space-y-6">
                {/* Filters */}
                <Card className="card-shadow">
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row gap-4">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input
                          placeholder="Search reviews..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                      <Select value={selectedFilter} onValueChange={setSelectedFilter}>
                        <SelectTrigger className="w-[200px]">
                          <SelectValue placeholder="Filter reviews" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Reviews</SelectItem>
                          <SelectItem value="unanswered">Unanswered</SelectItem>
                          <SelectItem value="flagged">Flagged</SelectItem>
                          <SelectItem value="high-rating">High Rating (4-5★)</SelectItem>
                          <SelectItem value="low-rating">Low Rating (1-2★)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>

                {/* Reviews List */}
                <div className="space-y-6">
                  {filteredReviews.map((review) => (
                    <Card key={review.id} className="card-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <Avatar className="w-12 h-12">
                            <AvatarImage src={review.student.avatar} alt={review.student.name} />
                            <AvatarFallback>{review.student.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-3">
                                <h3 className="font-medium text-[#003366]">{review.student.name}</h3>
                                {review.student.verified && (
                                  <Badge variant="secondary" className="text-xs">
                                    <CheckCircle className="w-3 h-3 mr-1" />
                                    Verified
                                  </Badge>
                                )}
                                {review.flagged && (
                                  <Badge variant="destructive" className="text-xs">
                                    <Flag className="w-3 h-3 mr-1" />
                                    Flagged
                                  </Badge>
                                )}
                              </div>
                              <Button variant="ghost" size="sm">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </div>
                            
                            <div className="flex items-center gap-4 mb-3">
                              {renderStars(review.rating)}
                              <span className="text-sm text-gray-600">{review.course}</span>
                              <span className="text-sm text-gray-500">{review.date}</span>
                            </div>
                            
                            <p className="text-gray-700 mb-4">{review.review}</p>
                            
                            <div className="flex flex-wrap gap-2 mb-4">
                              {review.tags.map((tag, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                            
                            {review.response && (
                              <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                                <div className="flex items-center gap-2 mb-2">
                                  <Reply className="w-4 h-4 text-blue-600" />
                                  <span className="font-medium text-blue-800">Your Response</span>
                                  <span className="text-sm text-blue-600">{review.responseDate}</span>
                                </div>
                                <p className="text-blue-700">{review.response}</p>
                              </div>
                            )}
                            
                            <div className="flex items-center justify-between mt-4">
                              <div className="flex items-center gap-4">
                                <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-blue-600">
                                  <ThumbsUp className="w-4 h-4" />
                                  {review.helpful} helpful
                                </button>
                              </div>
                              
                              <div className="flex items-center gap-2">
                                {!review.responded && (
                                  <Button 
                                    size="sm" 
                                    className="bg-[#7C3AED] hover:bg-[#6D28D9]"
                                    onClick={() => setSelectedReview(review)}
                                  >
                                    <Reply className="w-4 h-4 mr-1" />
                                    Respond
                                  </Button>
                                )}
                                <Button variant="outline" size="sm">
                                  <MessageSquare className="w-4 h-4 mr-1" />
                                  Contact
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="analytics">
                <div className="space-y-6">
                  <Card className="card-shadow">
                    <CardHeader>
                      <CardTitle className="text-[#003366]">Rating Distribution</CardTitle>
                      <CardDescription>How students are rating your courses</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {ratingsOverview.ratingsDistribution.map((rating) => (
                          <div key={rating.stars} className="flex items-center gap-4">
                            <div className="flex items-center gap-2 w-16">
                              <span className="text-sm font-medium">{rating.stars}</span>
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            </div>
                            <div className="flex-1">
                              <div className="w-full bg-gray-200 rounded-full h-3">
                                <div 
                                  className="bg-yellow-500 h-3 rounded-full"
                                  style={{ width: `${rating.percentage}%` }}
                                ></div>
                              </div>
                            </div>
                            <div className="w-20 text-right">
                              <span className="text-sm font-medium">{rating.count}</span>
                              <span className="text-sm text-gray-500 ml-1">({rating.percentage}%)</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="card-shadow">
                    <CardHeader>
                      <CardTitle className="text-[#003366]">Course Performance</CardTitle>
                      <CardDescription>Rating breakdown by course</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {courseRatings.map((course) => (
                          <div key={course.id} className="p-4 border border-gray-200 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <h3 className="font-medium text-[#003366]">{course.title}</h3>
                              <div className="flex items-center gap-2">
                                {renderStars(course.rating)}
                                <span className="font-medium">{course.rating}</span>
                              </div>
                            </div>
                            <div className="grid grid-cols-3 gap-4 text-sm text-gray-600">
                              <span>{course.reviews} reviews</span>
                              <span>{course.recentReviews} this month</span>
                              <span>Avg response: {course.avgResponseTime}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="sentiment">
                <Card className="card-shadow">
                  <CardHeader>
                    <CardTitle className="text-[#003366]">Sentiment Analysis</CardTitle>
                    <CardDescription>Understanding student feedback patterns</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div className="grid grid-cols-3 gap-4">
                        <div className="text-center p-4 bg-green-50 border border-green-200 rounded-lg">
                          <p className="text-2xl font-bold text-green-600">{sentimentAnalysis.positive}%</p>
                          <p className="text-sm text-green-700">Positive</p>
                        </div>
                        <div className="text-center p-4 bg-gray-50 border border-gray-200 rounded-lg">
                          <p className="text-2xl font-bold text-gray-600">{sentimentAnalysis.neutral}%</p>
                          <p className="text-sm text-gray-700">Neutral</p>
                        </div>
                        <div className="text-center p-4 bg-red-50 border border-red-200 rounded-lg">
                          <p className="text-2xl font-bold text-red-600">{sentimentAnalysis.negative}%</p>
                          <p className="text-sm text-red-700">Negative</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h3 className="font-medium text-[#003366] mb-3">Most Mentioned Positives</h3>
                          <div className="space-y-2">
                            {sentimentAnalysis.commonPositive.map((word, index) => (
                              <Badge key={index} variant="secondary" className="mr-2">
                                {word}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h3 className="font-medium text-[#003366] mb-3">Areas for Improvement</h3>
                          <div className="space-y-2">
                            {sentimentAnalysis.improvementAreas.map((area, index) => (
                              <div key={index} className="p-2 bg-yellow-50 border border-yellow-200 rounded text-sm">
                                {area}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Response Statistics */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366]">Response Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Unanswered Reviews</span>
                    <span className="font-medium text-red-600">
                      {reviews.filter(r => !r.responded).length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Avg Response Time</span>
                    <span className="font-medium text-[#003366]">2.5 hours</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Response Rate</span>
                    <span className="font-medium text-green-600">{ratingsOverview.responseRate}%</span>
                  </div>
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
                  <Button className="w-full justify-start bg-[#7C3AED] hover:bg-[#6D28D9]">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Respond to All
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Flag className="w-4 h-4 mr-2" />
                    Review Flagged
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Award className="w-4 h-4 mr-2" />
                    Feature Reviews
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Response Modal */}
      {selectedReview && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-2xl mx-4">
            <CardHeader>
              <CardTitle>Respond to Review</CardTitle>
              <CardDescription>
                Responding to {selectedReview.student.name}'s review on {selectedReview.course}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    {renderStars(selectedReview.rating)}
                    <span className="font-medium">{selectedReview.student.name}</span>
                  </div>
                  <p className="text-gray-700">{selectedReview.review}</p>
                </div>
                
                <Textarea 
                  placeholder="Write your response..."
                  className="min-h-[120px]"
                />
                
                <div className="flex items-center gap-2">
                  <Button className="bg-[#7C3AED] hover:bg-[#6D28D9]">
                    Send Response
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => setSelectedReview(null)}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';
import { 
  Play, 
  Pause, 
  Volume2, 
  Maximize, 
  SkipBack, 
  SkipForward,
  Settings,
  Download,
  BookOpen,
  Clock,
  CheckCircle,
  XCircle,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  FileText,
  Star
} from 'lucide-react';

interface VideoPlayerPageProps {
  onNavigate: (page: string) => void;
  onBack: () => void;
}

export function VideoPlayerPage({ onNavigate, onBack }: VideoPlayerPageProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(180); // 3 minutes
  const [duration] = useState(1800); // 30 minutes
  const [volume, setVolume] = useState(75);
  const [showQuiz, setShowQuiz] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const courseData = {
    title: "React Fundamentals",
    instructor: "John Smith",
    currentLesson: "State Management in React",
    lessonNumber: 3,
    totalLessons: 12,
    progress: 25
  };

  const lessons = [
    { id: 1, title: "Introduction to React", duration: "15:30", completed: true },
    { id: 2, title: "JSX and Components", duration: "22:45", completed: true },
    { id: 3, title: "State Management in React", duration: "30:00", completed: false, current: true },
    { id: 4, title: "Props and Data Flow", duration: "18:20", completed: false },
    { id: 5, title: "Event Handling", duration: "25:15", completed: false },
    { id: 6, title: "Conditional Rendering", duration: "20:30", completed: false }
  ];

  const quizData = {
    question: "What is the correct way to update state in a React functional component?",
    options: [
      "state.setValue(newValue)",
      "setValue(newValue)",
      "setState(newValue)",
      "updateState(newValue)"
    ],
    correctAnswer: 1,
    explanation: "In functional components, you use the setter function returned by useState() hook to update state."
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
    setTimeout(() => {
      setShowQuiz(false);
      setQuizSubmitted(false);
      setSelectedAnswer(null);
    }, 3000);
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
              <div>
                <h1 className="text-lg font-semibold text-[#003366]">{courseData.title}</h1>
                <p className="text-sm text-gray-600">{courseData.currentLesson}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
              <Button variant="outline" size="sm">
                <MessageSquare className="w-4 h-4 mr-2" />
                Q&A
              </Button>
              <Button variant="outline" size="sm">
                <FileText className="w-4 h-4 mr-2" />
                Notes
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Video Player */}
          <div className="lg:col-span-3">
            <Card className="card-shadow mb-6">
              <CardContent className="p-0">
                {/* Video Area */}
                <div className="relative bg-black aspect-video rounded-t-lg overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=450&fit=crop" 
                    alt="Video thumbnail"
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Button 
                      size="lg"
                      className="w-16 h-16 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm"
                      onClick={() => setIsPlaying(!isPlaying)}
                    >
                      {isPlaying ? (
                        <Pause className="w-6 h-6 text-white" />
                      ) : (
                        <Play className="w-6 h-6 text-white ml-1" />
                      )}
                    </Button>
                  </div>
                  
                  {/* Video Controls */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                    <div className="flex items-center gap-4">
                      <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                        <SkipBack className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-white hover:bg-white/20"
                        onClick={() => setIsPlaying(!isPlaying)}
                      >
                        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      </Button>
                      <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                        <SkipForward className="w-4 h-4" />
                      </Button>
                      
                      <div className="flex-1 flex items-center gap-2">
                        <span className="text-white text-sm">{formatTime(currentTime)}</span>
                        <Progress value={(currentTime / duration) * 100} className="flex-1" />
                        <span className="text-white text-sm">{formatTime(duration)}</span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Volume2 className="w-4 h-4 text-white" />
                        <div className="w-16">
                          <Progress value={volume} className="h-1" />
                        </div>
                      </div>
                      
                      <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                        <Settings className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                        <Maximize className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quiz Section */}
            {showQuiz && (
              <Card className="card-shadow mb-6">
                <CardHeader>
                  <CardTitle className="text-[#003366] flex items-center gap-2">
                    <BookOpen className="w-5 h-5" />
                    Quick Quiz
                  </CardTitle>
                  <CardDescription>Test your understanding of the current lesson</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <h3 className="font-medium text-[#003366]">{quizData.question}</h3>
                    
                    <div className="space-y-3">
                      {quizData.options.map((option, index) => (
                        <button
                          key={index}
                          onClick={() => !quizSubmitted && setSelectedAnswer(index)}
                          className={`w-full p-4 text-left border rounded-lg transition-colors ${
                            selectedAnswer === index
                              ? quizSubmitted
                                ? index === quizData.correctAnswer
                                  ? 'border-green-500 bg-green-50'
                                  : 'border-red-500 bg-red-50'
                                : 'border-[#008080] bg-[#008080]/5'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                          disabled={quizSubmitted}
                        >
                          <div className="flex items-center justify-between">
                            <span>{option}</span>
                            {quizSubmitted && index === quizData.correctAnswer && (
                              <CheckCircle className="w-5 h-5 text-green-500" />
                            )}
                            {quizSubmitted && selectedAnswer === index && index !== quizData.correctAnswer && (
                              <XCircle className="w-5 h-5 text-red-500" />
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                    
                    {quizSubmitted && (
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <p className="text-sm text-blue-800">
                          <strong>Explanation:</strong> {quizData.explanation}
                        </p>
                      </div>
                    )}
                    
                    <div className="flex justify-between">
                      <Button variant="outline" onClick={() => setShowQuiz(false)}>
                        Skip Quiz
                      </Button>
                      <Button 
                        onClick={handleQuizSubmit}
                        disabled={selectedAnswer === null || quizSubmitted}
                        className="bg-[#008080] hover:bg-[#006666]"
                      >
                        {quizSubmitted ? 'Submitted!' : 'Submit Answer'}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Course Info */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366]">{courseData.currentLesson}</CardTitle>
                <CardDescription>
                  Lesson {courseData.lessonNumber} of {courseData.totalLessons} • {courseData.instructor}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-600">Course Progress</span>
                      <span className="text-sm font-medium text-[#003366]">{courseData.progress}%</span>
                    </div>
                    <Progress value={courseData.progress} className="h-2" />
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <Button 
                      variant="outline"
                      onClick={() => setShowQuiz(true)}
                      disabled={showQuiz}
                    >
                      <BookOpen className="w-4 h-4 mr-2" />
                      Take Quiz
                    </Button>
                    <Button variant="outline">
                      <Star className="w-4 h-4 mr-2" />
                      Rate Lesson
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Course Content */}
          <div className="lg:col-span-1">
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366]">Course Content</CardTitle>
                <CardDescription>
                  {courseData.lessonNumber} of {courseData.totalLessons} lessons
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {lessons.map((lesson) => (
                    <div
                      key={lesson.id}
                      className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                        lesson.current
                          ? 'border-[#008080] bg-[#008080]/5'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-1">
                          {lesson.completed ? (
                            <CheckCircle className="w-4 h-4 text-green-500" />
                          ) : lesson.current ? (
                            <Play className="w-4 h-4 text-[#008080]" />
                          ) : (
                            <div className="w-4 h-4 border-2 border-gray-300 rounded-full" />
                          )}
                        </div>
                        <div className="flex-1">
                          <h4 className={`text-sm font-medium ${
                            lesson.current ? 'text-[#008080]' : 'text-[#003366]'
                          }`}>
                            {lesson.title}
                          </h4>
                          <div className="flex items-center gap-1 mt-1">
                            <Clock className="w-3 h-3 text-gray-500" />
                            <span className="text-xs text-gray-500">{lesson.duration}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    <ChevronLeft className="w-4 h-4 mr-1" />
                    Previous
                  </Button>
                  <Button size="sm" className="flex-1 bg-[#008080] hover:bg-[#006666]">
                    Next
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
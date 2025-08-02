import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { 
  ChevronLeft, 
  Search, 
  Download, 
  Share2,
  Award,
  Calendar,
  ExternalLink,
  Star,
  Trophy,
  Medal,
  Target,
  CheckCircle,
  Clock,
  Globe,
  Linkedin,
  Twitter,
  Facebook,
  Copy
} from 'lucide-react';

interface CertificatesPageProps {
  onBack: () => void;
  onNavigate: (page: string) => void;
}

export function CertificatesPage({ onBack, onNavigate }: CertificatesPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [selectedCertificate, setSelectedCertificate] = useState<any>(null);

  const certificates = [
    {
      id: 1,
      title: "React Fundamentals",
      issuer: "EduMaster",
      instructor: "John Smith",
      completedDate: "2024-03-15",
      issueDate: "2024-03-16",
      credentialId: "EM-REACT-2024-001234",
      grade: "95%",
      skills: ["React", "JavaScript", "Frontend Development", "Component Architecture"],
      category: "Web Development",
      duration: "45 hours",
      certificateUrl: "https://certificates.edumaster.com/react-fundamentals/001234",
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=300&h=200&fit=crop",
      verified: true,
      public: true
    },
    {
      id: 2,
      title: "UI/UX Design Principles",
      issuer: "EduMaster",
      instructor: "Sarah Johnson",
      completedDate: "2024-02-28",
      issueDate: "2024-03-01",
      credentialId: "EM-UIUX-2024-001189",
      grade: "98%",
      skills: ["UI Design", "UX Research", "Prototyping", "User Testing", "Design Systems"],
      category: "Design",
      duration: "32 hours",
      certificateUrl: "https://certificates.edumaster.com/ui-ux-design/001189",
      thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=300&h=200&fit=crop",
      verified: true,
      public: true
    },
    {
      id: 3,
      title: "Digital Marketing Essentials",
      issuer: "EduMaster",
      instructor: "Emma Davis",
      completedDate: "2024-01-20",
      issueDate: "2024-01-21",
      credentialId: "EM-DIGM-2024-001098",
      grade: "92%",
      skills: ["SEO", "Social Media Marketing", "Analytics", "Content Strategy"],
      category: "Marketing",
      duration: "28 hours",
      certificateUrl: "https://certificates.edumaster.com/digital-marketing/001098",
      thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=200&fit=crop",
      verified: true,
      public: false
    },
    {
      id: 4,
      title: "Advanced JavaScript",
      issuer: "EduMaster",
      instructor: "Alex Chen",
      completedDate: "2023-12-15",
      issueDate: "2023-12-16",
      credentialId: "EM-ADVJS-2023-000987",
      grade: "96%",
      skills: ["Advanced JavaScript", "ES6+", "Async Programming", "Design Patterns"],
      category: "Programming",
      duration: "38 hours",
      certificateUrl: "https://certificates.edumaster.com/advanced-javascript/000987",
      thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=300&h=200&fit=crop",
      verified: true,
      public: true
    }
  ];

  const achievements = [
    { title: "First Certificate", description: "Earned your first certificate", icon: "🎯", date: "2023-12-16" },
    { title: "Multi-Skilled", description: "Certificates in 3+ categories", icon: "🌟", date: "2024-02-01" },
    { title: "Excellence Award", description: "Scored 95%+ on 3 certificates", icon: "🏆", date: "2024-03-01" },
    { title: "Learning Champion", description: "5 certificates earned", icon: "👑", date: "Coming Soon" }
  ];

  const filteredCertificates = certificates.filter(cert => {
    const matchesSearch = cert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cert.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || cert.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const stats = {
    total: certificates.length,
    verified: certificates.filter(c => c.verified).length,
    public: certificates.filter(c => c.public).length,
    categories: [...new Set(certificates.map(c => c.category))].length
  };

  const handleShare = (certificate: any, platform: string) => {
    const url = certificate.certificateUrl;
    const text = `I just earned a certificate in ${certificate.title} from ${certificate.issuer}!`;
    
    switch (platform) {
      case 'linkedin':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}&summary=${text}`, '_blank');
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
        break;
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
        break;
      case 'copy':
        navigator.clipboard.writeText(url);
        break;
    }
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
                <Award className="w-6 h-6 text-[#F59E0B]" />
                <h1 className="text-xl font-semibold text-[#003366]">My Certificates</h1>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share Profile
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Download All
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
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                  <Award className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#003366]">{stats.total}</p>
                  <p className="text-sm text-gray-600">Total Certificates</p>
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
                  <p className="text-2xl font-bold text-[#003366]">{stats.verified}</p>
                  <p className="text-sm text-gray-600">Verified</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-shadow">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Globe className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#003366]">{stats.public}</p>
                  <p className="text-sm text-gray-600">Public</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-shadow">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Target className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#003366]">{stats.categories}</p>
                  <p className="text-sm text-gray-600">Categories</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="certificates" className="space-y-6">
              <TabsList>
                <TabsTrigger value="certificates">Certificates</TabsTrigger>
                <TabsTrigger value="achievements">Achievements</TabsTrigger>
                <TabsTrigger value="verification">Verification</TabsTrigger>
              </TabsList>

              <TabsContent value="certificates" className="space-y-6">
                {/* Filters */}
                <Card className="card-shadow">
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row gap-4">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input
                          placeholder="Search certificates..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                      <Select value={filterCategory} onValueChange={setFilterCategory}>
                        <SelectTrigger className="w-[200px]">
                          <SelectValue placeholder="Category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Categories</SelectItem>
                          <SelectItem value="Web Development">Web Development</SelectItem>
                          <SelectItem value="Design">Design</SelectItem>
                          <SelectItem value="Marketing">Marketing</SelectItem>
                          <SelectItem value="Programming">Programming</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>

                {/* Certificates Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredCertificates.map((certificate) => (
                    <Card key={certificate.id} className="card-shadow hover-lift cursor-pointer">
                      <div className="relative">
                        <img 
                          src={certificate.thumbnail} 
                          alt={certificate.title}
                          className="w-full h-48 object-cover rounded-t-lg"
                        />
                        <div className="absolute top-4 right-4 flex gap-2">
                          {certificate.verified && (
                            <Badge className="bg-green-500 text-white">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Verified
                            </Badge>
                          )}
                          {certificate.public && (
                            <Badge variant="outline" className="bg-white">
                              <Globe className="w-3 h-3 mr-1" />
                              Public
                            </Badge>
                          )}
                        </div>
                      </div>
                      
                      <CardContent className="p-6">
                        <div className="mb-4">
                          <h3 className="text-lg font-semibold text-[#003366] mb-1">{certificate.title}</h3>
                          <p className="text-gray-600 text-sm">by {certificate.instructor} • {certificate.issuer}</p>
                        </div>
                        
                        <div className="space-y-3 mb-4">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Completed:</span>
                            <span className="font-medium">{certificate.completedDate}</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Grade:</span>
                            <span className="font-medium text-green-600">{certificate.grade}</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Duration:</span>
                            <span className="font-medium">{certificate.duration}</span>
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-1 mb-4">
                          {certificate.skills.slice(0, 3).map((skill, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                          {certificate.skills.length > 3 && (
                            <Badge variant="secondary" className="text-xs">
                              +{certificate.skills.length - 3} more
                            </Badge>
                          )}
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Button size="sm" className="flex-1">
                            <Download className="w-4 h-4 mr-2" />
                            Download
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => setSelectedCertificate(certificate)}
                          >
                            <Share2 className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <ExternalLink className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="achievements">
                <Card className="card-shadow">
                  <CardHeader>
                    <CardTitle className="text-[#003366] flex items-center gap-2">
                      <Trophy className="w-5 h-5" />
                      Learning Achievements
                    </CardTitle>
                    <CardDescription>Milestones unlocked through your certification journey</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {achievements.map((achievement, index) => (
                        <div 
                          key={index} 
                          className={`p-4 rounded-lg border ${
                            achievement.date !== "Coming Soon" ? 'border-green-200 bg-green-50' : 'border-gray-200'
                          }`}
                        >
                          <div className="flex items-start gap-4">
                            <div className="text-3xl">{achievement.icon}</div>
                            <div className="flex-1">
                              <h3 className={`font-medium ${
                                achievement.date !== "Coming Soon" ? 'text-green-800' : 'text-gray-600'
                              }`}>
                                {achievement.title}
                              </h3>
                              <p className={`text-sm ${
                                achievement.date !== "Coming Soon" ? 'text-green-600' : 'text-gray-500'
                              }`}>
                                {achievement.description}
                              </p>
                              <p className="text-xs text-gray-500 mt-1">{achievement.date}</p>
                            </div>
                            {achievement.date !== "Coming Soon" && (
                              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                                <CheckCircle className="w-4 h-4 text-white" />
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="verification">
                <Card className="card-shadow">
                  <CardHeader>
                    <CardTitle className="text-[#003366] flex items-center gap-2">
                      <CheckCircle className="w-5 h-5" />
                      Certificate Verification
                    </CardTitle>
                    <CardDescription>Verify the authenticity of your certificates</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {certificates.map((certificate) => (
                        <div key={certificate.id} className="p-4 border border-gray-200 rounded-lg">
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="font-medium text-[#003366]">{certificate.title}</h3>
                              <p className="text-sm text-gray-600">Credential ID: {certificate.credentialId}</p>
                              <p className="text-sm text-gray-500">Issued: {certificate.issueDate}</p>
                            </div>
                            <div className="flex items-center gap-3">
                              <Badge className="bg-green-500 text-white">
                                <CheckCircle className="w-3 h-3 mr-1" />
                                Verified
                              </Badge>
                              <Button variant="outline" size="sm">
                                <ExternalLink className="w-4 h-4 mr-2" />
                                Verify
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366]">Quick Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Average Grade</span>
                    <span className="font-medium text-[#003366]">95.25%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Latest Certificate</span>
                    <span className="font-medium text-[#003366]">Mar 15, 2024</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Total Study Hours</span>
                    <span className="font-medium text-[#003366]">143h</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Skills Mastered</span>
                    <span className="font-medium text-[#003366]">16</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366]">Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button className="w-full justify-start bg-[#059669] hover:bg-[#047857]">
                    <Award className="w-4 h-4 mr-2" />
                    Earn More Certificates
                  </Button>
                  <Button variant="outline" className="w-full justify-start" onClick={() => onNavigate('profile')}>
                    <Share2 className="w-4 h-4 mr-2" />
                    Share on LinkedIn
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Download className="w-4 h-4 mr-2" />
                    Create Portfolio
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Share Modal */}
      {selectedCertificate && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md mx-4">
            <CardHeader>
              <CardTitle>Share Certificate</CardTitle>
              <CardDescription>Share your {selectedCertificate.title} certificate</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <Button 
                    variant="outline" 
                    onClick={() => handleShare(selectedCertificate, 'linkedin')}
                    className="flex items-center gap-2"
                  >
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => handleShare(selectedCertificate, 'twitter')}
                    className="flex items-center gap-2"
                  >
                    <Twitter className="w-4 h-4" />
                    Twitter
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => handleShare(selectedCertificate, 'facebook')}
                    className="flex items-center gap-2"
                  >
                    <Facebook className="w-4 h-4" />
                    Facebook
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => handleShare(selectedCertificate, 'copy')}
                    className="flex items-center gap-2"
                  >
                    <Copy className="w-4 h-4" />
                    Copy Link
                  </Button>
                </div>
                <Button 
                  variant="outline" 
                  className="w-full" 
                  onClick={() => setSelectedCertificate(null)}
                >
                  Close
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
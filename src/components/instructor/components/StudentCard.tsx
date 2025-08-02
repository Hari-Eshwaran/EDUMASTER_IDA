import { Card, CardContent } from '../../ui/card';
import { Button } from '../../ui/button';
import { Badge } from '../../ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '../../ui/avatar';
import { 
  MessageSquare,
  Mail,
  Phone,
  Calendar,
  Clock,
  MoreVertical,
  MapPin
} from 'lucide-react';
import { getStatusColor, getStatusText } from '../utils/studentUtils';

interface StudentCardProps {
  student: any;
}

export function StudentCard({ student }: StudentCardProps) {
  return (
    <Card className="card-shadow hover-lift">
      <CardContent className="p-6">
        <div className="flex items-start gap-6">
          <Avatar className="w-16 h-16">
            <AvatarImage src={student.avatar} alt={student.name} />
            <AvatarFallback>{student.name.split(' ').map((n: string) => n[0]).join('')}</AvatarFallback>
          </Avatar>
          
          <div className="flex-1">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold text-[#003366]">{student.name}</h3>
                  <Badge className={`${getStatusColor(student.status)} text-white`}>
                    {getStatusText(student.status)}
                  </Badge>
                </div>
                <p className="text-gray-600 text-sm mb-1">{student.email}</p>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {student.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    Joined {student.joinDate}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {student.lastActive}
                  </span>
                </div>
              </div>
              
              <Button variant="ghost" size="sm">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div className="text-center">
                <p className="text-lg font-bold text-[#003366]">{student.completedCourses}</p>
                <p className="text-xs text-gray-600">Completed</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-[#003366]">{student.certificates}</p>
                <p className="text-xs text-gray-600">Certificates</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-[#003366]">{student.totalHours}h</p>
                <p className="text-xs text-gray-600">Study Time</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-[#003366]">{student.averageGrade}%</p>
                <p className="text-xs text-gray-600">Avg Grade</p>
              </div>
            </div>
            
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-600">
                  Current: {student.currentCourse}
                </span>
                <span className="text-sm font-medium text-[#003366]">
                  {student.currentProgress}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-purple-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${student.currentProgress}%` }}
                ></div>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex flex-wrap gap-2">
                {student.enrolledCourses.map((course: string, index: number) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {course}
                  </Badge>
                ))}
              </div>
              
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <MessageSquare className="w-4 h-4 mr-1" />
                  Message
                </Button>
                <Button variant="outline" size="sm">
                  <Mail className="w-4 h-4 mr-1" />
                  Email
                </Button>
                <Button size="sm" className="bg-[#7C3AED] hover:bg-[#6D28D9]">
                  View Details
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
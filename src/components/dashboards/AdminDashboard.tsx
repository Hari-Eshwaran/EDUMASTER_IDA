import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { 
  Users, 
  BookOpen, 
  DollarSign, 
  AlertTriangle, 
  TrendingUp,
  TrendingDown,
  Plus,
  Settings as SettingsIcon,
  Bell,
  BarChart3,
  Activity,
  UserCheck,
  User,
  Settings,
  LogOut
} from 'lucide-react';

interface AdminDashboardProps {
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

export function AdminDashboard({ onNavigate, onLogout }: AdminDashboardProps) {
  const platformStats = [
    { title: "Total Users", value: "12,847", change: "+12%", trend: "up", icon: Users },
    { title: "Active Courses", value: "342", change: "+8%", trend: "up", icon: BookOpen },
    { title: "Revenue", value: "$89,432", change: "+15%", trend: "up", icon: DollarSign },
    { title: "Issues", value: "23", change: "-5%", trend: "down", icon: AlertTriangle }
  ];

  const recentUsers = [
    { name: "Sarah Johnson", email: "sarah@example.com", role: "Student", status: "Active", joinDate: "2024-03-20" },
    { name: "Mike Chen", email: "mike@example.com", role: "Instructor", status: "Active", joinDate: "2024-03-19" },
    { name: "Emily Davis", email: "emily@example.com", role: "Student", status: "Pending", joinDate: "2024-03-18" },
    { name: "Alex Wilson", email: "alex@example.com", role: "Instructor", status: "Active", joinDate: "2024-03-17" }
  ];

  const systemHealth = [
    { metric: "Server Uptime", value: 99.9, status: "good" },
    { metric: "Database Performance", value: 95.2, status: "good" },
    { metric: "API Response Time", value: 87.5, status: "warning" },
    { metric: "Storage Usage", value: 72.3, status: "good" }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good': return 'text-green-600';
      case 'warning': return 'text-yellow-600';
      case 'error': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getTrendIcon = (trend: string) => {
    return trend === 'up' ? (
      <TrendingUp className="w-4 h-4 text-green-500" />
    ) : (
      <TrendingDown className="w-4 h-4 text-red-500" />
    );
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-red-600 rounded-xl flex items-center justify-center">
                <SettingsIcon className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-semibold text-[#003366]">EduMaster Admin</span>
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
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl text-[#003366] mb-2">Admin Dashboard</h1>
            <p className="text-gray-600">Monitor platform performance and manage users.</p>
          </div>
          <Button className="bg-[#DC2626] hover:bg-[#B91C1C] text-white">
            <Plus className="w-4 h-4 mr-2" />
            System Settings
          </Button>
        </div>

        {/* Platform Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {platformStats.map((stat, index) => (
            <Card key={index} className="card-shadow hover-lift">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-[#003366]">{stat.value}</p>
                    <div className="flex items-center gap-1 mt-1">
                      {getTrendIcon(stat.trend)}
                      <span className={`text-sm ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                        {stat.change}
                      </span>
                    </div>
                  </div>
                  <div className="w-12 h-12 bg-[#DC2626]/10 rounded-full flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-[#DC2626]" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* System Health */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366] flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  System Health
                </CardTitle>
                <CardDescription>Real-time platform performance metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {systemHealth.map((metric, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-600">{metric.metric}</span>
                        <div className="flex items-center gap-2">
                          <span className={`font-medium ${getStatusColor(metric.status)}`}>
                            {metric.value}%
                          </span>
                          <Badge 
                            variant={metric.status === 'good' ? 'default' : metric.status === 'warning' ? 'destructive' : 'secondary'}
                            className={
                              metric.status === 'good' ? 'bg-green-500' : 
                              metric.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                            }
                          >
                            {metric.status}
                          </Badge>
                        </div>
                      </div>
                      <Progress 
                        value={metric.value} 
                        className={`h-2 ${
                          metric.status === 'good' ? '[&>div]:bg-green-500' : 
                          metric.status === 'warning' ? '[&>div]:bg-yellow-500' : '[&>div]:bg-red-500'
                        }`}
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Users */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366] flex items-center gap-2">
                  <UserCheck className="w-5 h-5" />
                  Recent User Registrations
                </CardTitle>
                <CardDescription>Latest users who joined the platform</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentUsers.map((user, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                          <User className="w-5 h-5 text-gray-600" />
                        </div>
                        <div>
                          <p className="font-medium text-[#003366]">{user.name}</p>
                          <p className="text-sm text-gray-600">{user.email}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary">{user.role}</Badge>
                          <Badge 
                            variant={user.status === 'Active' ? 'default' : 'secondary'}
                            className={user.status === 'Active' ? 'bg-green-500' : 'bg-yellow-500'}
                          >
                            {user.status}
                          </Badge>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">{user.joinDate}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366]">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button className="w-full justify-start bg-[#DC2626] hover:bg-[#B91C1C]">
                    <Users className="w-4 h-4 mr-2" />
                    Manage Users
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Review Courses
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    View Analytics
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <SettingsIcon className="w-4 h-4 mr-2" />
                    System Settings
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* System Alerts */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366] flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  System Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-sm font-medium text-yellow-800">API Rate Limit Warning</p>
                    <p className="text-xs text-yellow-600">Approaching daily rate limit</p>
                  </div>
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm font-medium text-blue-800">Scheduled Maintenance</p>
                    <p className="text-xs text-blue-600">Tomorrow at 2:00 AM EST</p>
                  </div>
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-sm font-medium text-green-800">Backup Completed</p>
                    <p className="text-xs text-green-600">Daily backup successful</p>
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
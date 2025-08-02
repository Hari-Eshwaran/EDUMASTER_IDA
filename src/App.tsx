import { useState } from 'react';
import { LandingPage } from './components/landing/LandingPage';
import { LoginPage } from './components/auth/LoginPage';
import { SignupPage } from './components/auth/SignupPage';
import { StudentDashboard } from './components/dashboards/StudentDashboard';
import { InstructorDashboard } from './components/dashboards/InstructorDashboard';
import { AdminDashboard } from './components/dashboards/AdminDashboard';
import { CourseListingPage } from './components/courses/CourseListingPage';
import { VideoPlayerPage } from './components/learning/VideoPlayerPage';
import { ProfilePage } from './components/profile/ProfilePage';
import { NotificationsPage } from './components/notifications/NotificationsPage';
import { SettingsPage } from './components/settings/SettingsPage';
import { EnrolledCoursesPage } from './components/student/EnrolledCoursesPage';
import { LearningHoursPage } from './components/student/LearningHoursPage';
import { CertificatesPage } from './components/student/CertificatesPage';
import { ProgressPage } from './components/student/ProgressPage';
import { StudentsPage } from './components/instructor/StudentsPage';
import { CourseAnalyticsPage } from './components/instructor/CourseAnalyticsPage';
import { RevenuePage } from './components/instructor/RevenuePage';
import { RatingsPage } from './components/instructor/RatingsPage';
import { PaymentGatewayPage } from './components/payment/PaymentGatewayPage';
import { PaymentSuccessPage } from './components/payment/PaymentSuccessPage';

type Page = 
  | 'landing' | 'login' | 'signup' 
  | 'student' | 'instructor' | 'admin' 
  | 'courses' | 'video' | 'profile' | 'notifications' | 'settings'
  | 'enrolled-courses' | 'learning-hours' | 'certificates' | 'progress'
  | 'students' | 'course-analytics' | 'revenue' | 'ratings'
  | 'payment' | 'payment-success';

type UserRole = 'student' | 'instructor' | 'admin' | null;

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [previousPage, setPreviousPage] = useState<Page>('landing');
  const [pageData, setPageData] = useState<any>(null);

  const handleLogin = (role: UserRole) => {
    setUserRole(role);
    if (role === 'student') {
      setCurrentPage('student');
    } else if (role === 'instructor') {
      setCurrentPage('instructor');
    } else if (role === 'admin') {
      setCurrentPage('admin');
    }
  };

  const handleSignup = (role: UserRole) => {
    setUserRole(role);
    if (role === 'student') {
      setCurrentPage('student');
    } else if (role === 'instructor') {
      setCurrentPage('instructor');
    } else if (role === 'admin') {
      setCurrentPage('admin');
    }
  };

  const handleLogout = () => {
    setUserRole(null);
    setCurrentPage('landing');
    setPreviousPage('landing');
    setPageData(null);
  };

  const handleNavigate = (page: Page, data?: any) => {
    setPreviousPage(currentPage);
    setCurrentPage(page);
    if (data) {
      setPageData(data);
    } else {
      setPageData(null);
    }
  };

  const handleBack = () => {
    if (previousPage === 'login' || previousPage === 'signup' || previousPage === 'landing') {
      // Return to appropriate dashboard based on user role
      if (userRole === 'student') {
        setCurrentPage('student');
      } else if (userRole === 'instructor') {
        setCurrentPage('instructor');
      } else if (userRole === 'admin') {
        setCurrentPage('admin');
      } else {
        setCurrentPage('landing');
      }
    } else {
      setCurrentPage(previousPage);
    }
    setPageData(null);
  };

  const handleGetStarted = () => {
    setCurrentPage('signup');
  };

  const handleGoToLogin = () => {
    setCurrentPage('login');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return (
          <LandingPage 
            onGetStarted={handleGetStarted}
            onLogin={handleGoToLogin}
          />
        );
      case 'login':
        return (
          <LoginPage 
            onLogin={handleLogin} 
            onSwitchToSignup={() => setCurrentPage('signup')}
          />
        );
      case 'signup':
        return (
          <SignupPage 
            onSignup={handleSignup} 
            onSwitchToLogin={() => setCurrentPage('login')}
          />
        );
      case 'student':
        return <StudentDashboard onNavigate={handleNavigate} onLogout={handleLogout} />;
      case 'instructor':
        return <InstructorDashboard onNavigate={handleNavigate} onLogout={handleLogout} />;
      case 'admin':
        return <AdminDashboard onNavigate={handleNavigate} onLogout={handleLogout} />;
      case 'courses':
        return <CourseListingPage onNavigate={handleNavigate} onBack={handleBack} />;
      case 'video':
        return <VideoPlayerPage onNavigate={handleNavigate} onBack={handleBack} />;
      case 'profile':
        return <ProfilePage onNavigate={handleNavigate} onBack={handleBack} />;
      case 'notifications':
        return <NotificationsPage onBack={handleBack} />;
      case 'settings':
        return <SettingsPage onBack={handleBack} />;
      case 'enrolled-courses':
        return <EnrolledCoursesPage onBack={handleBack} onNavigate={handleNavigate} />;
      case 'learning-hours':
        return <LearningHoursPage onBack={handleBack} />;
      case 'certificates':
        return <CertificatesPage onBack={handleBack} onNavigate={handleNavigate} />;
      case 'progress':
        return <ProgressPage onBack={handleBack} onNavigate={handleNavigate} />;
      case 'students':
        return <StudentsPage onBack={handleBack} onNavigate={handleNavigate} />;
      case 'course-analytics':
        return <CourseAnalyticsPage onBack={handleBack} onNavigate={handleNavigate} />;
      case 'revenue':
        return <RevenuePage onBack={handleBack} onNavigate={handleNavigate} />;
      case 'ratings':
        return <RatingsPage onBack={handleBack} onNavigate={handleNavigate} />;
      case 'payment':
        return (
          <PaymentGatewayPage 
            onBack={handleBack} 
            onNavigate={handleNavigate}
            courseData={pageData}
          />
        );
      case 'payment-success':
        return (
          <PaymentSuccessPage 
            onNavigate={handleNavigate}
            courseData={pageData}
          />
        );
      default:
        return (
          <LandingPage 
            onGetStarted={handleGetStarted}
            onLogin={handleGoToLogin}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {renderPage()}
    </div>
  );
}
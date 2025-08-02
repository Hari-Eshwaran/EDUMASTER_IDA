export const getStatusColor = (status: string) => {
  switch (status) {
    case 'active': return 'bg-green-500';
    case 'inactive': return 'bg-yellow-500';
    case 'completed': return 'bg-blue-500';
    default: return 'bg-gray-400';
  }
};

export const getStatusText = (status: string) => {
  switch (status) {
    case 'active': return 'Active';
    case 'inactive': return 'Inactive';
    case 'completed': return 'Completed';
    default: return 'Unknown';
  }
};

export const calculateStats = (students: any[]) => ({
  total: students.length,
  active: students.filter(s => s.status === 'active').length,
  completed: students.filter(s => s.status === 'completed').length,
  avgProgress: Math.round(students.reduce((sum, s) => sum + s.totalProgress, 0) / students.length)
});

export const filterStudents = (students: any[], searchTerm: string, filterCourse: string) => {
  return students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCourse = filterCourse === 'all' || student.enrolledCourses.includes(filterCourse);
    return matchesSearch && matchesCourse;
  });
};
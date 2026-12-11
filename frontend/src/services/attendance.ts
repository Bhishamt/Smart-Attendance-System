
// Attendance service
export interface AttendanceService {
  recordAttendance(studentId: string, date: string, status: 'present' | 'absent' | 'late'): Promise<void>;
  getAttendance(studentId: string, startDate: string, endDate: string): Promise<any[]>;
}

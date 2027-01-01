import { QueryClient, queryOptions } from '@tanstack/react-query';
import { ApiError, api } from './client';
import type {
  AdminEvaluation,
  AdminPublication,
  ClassDetail,
  ClassInfo,
  ClassStatistic,
  Course,
  FeedbackComment,
  Notification,
  NotificationDetail,
  Publication,
  PublicationType,
  Questionnaire,
  QuestionScore,
  Semester,
  StudentClass,
  StudentSummary,
  TeacherEvaluation,
  TeacherSummary,
  User,
} from './types';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      // Only connection problems are worth another try; the server's answer will not change.
      retry: (count, error) => error instanceof ApiError && error.status === 0 && count < 2,
    },
  },
});

const get = <T>(path: string, params?: Record<string, string>) =>
  queryOptions({
    queryKey: params ? [path, params] : [path],
    queryFn: () => api.get<T>(path, params),
  });

export const queries = {
  profile: () => get<User>('user/profile'),
  teachers: () => get<TeacherSummary[]>('user/teacher/information'),
  students: () => get<StudentSummary[]>('user/student/information'),
  semesters: () => get<Semester[]>('semester/all'),
  courses: () => get<Course[]>('course/admin'),
  courseQuestions: (courseId: string) =>
    get<Questionnaire>('questions/course', { course_id: courseId }),
  studentClasses: () => get<StudentClass[]>('class/student'),
  currentTeacherClasses: () =>
    get<ClassInfo[]>('class/teacher/basic', { semester_title: 'current' }),
  classDetail: (classId: string) => get<ClassDetail>('class/teacher/detail', { class_id: classId }),
  semesterStatistics: (semester: string) =>
    get<ClassStatistic[]>('detail/statistic-semester/teacher', { semester_title: semester }),
  classStatistic: (classId: string) =>
    get<{ student: number[]; answer: QuestionScore[] }>('detail/statistic-class/teacher', {
      class_id: classId,
    }),
  classFeedback: (classId: string) =>
    get<FeedbackComment[]>('feedback/answer-class/teacher', { class_id: classId }),
  teacherEvaluations: () => get<TeacherEvaluation[]>('evaluate-teacher/teacher'),
  adminEvaluations: (semester: string) =>
    get<AdminEvaluation[]>('evaluate-teacher/admin', { semester_title: semester }),
  publications: () => get<Publication[]>('publication/teacher'),
  publicationTypes: () => get<PublicationType[]>('weight/all-title'),
  adminPublications: () => get<AdminPublication[]>('publication/admin'),
  notifications: () => get<Notification[]>('notification/list'),
  notificationDetail: (id: string) => get<NotificationDetail>(`notification/detail/${id}`),

  /** The questionnaire as the student filled it in, or the empty one when they have not yet. */
  studentAnswers: (item: StudentClass) =>
    queryOptions({
      queryKey: ['answer/student', item.manageId],
      queryFn: async () => {
        try {
          const saved = await api.get<Questionnaire>('answer/student', {
            class_manage_id: item.manageId,
          });
          return { ...saved, isSaved: true };
        } catch (error) {
          if (!(error instanceof ApiError && error.status === 404)) throw error;
          const empty = await api.get<Questionnaire>('questions/course', {
            course_id: item.courseMongoId,
          });
          return { ...empty, isSaved: false };
        }
      },
    }),
};

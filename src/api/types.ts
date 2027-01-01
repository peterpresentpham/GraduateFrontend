export type Role = 'admin' | 'teacher' | 'student';

export interface LoginResult {
  token: string;
  user: { username: string; role: string[] };
}

export interface SemesterRecord {
  semester: string;
  gpa: number;
  cpa: number;
  tc: number;
  debt: number;
}

export interface User {
  id: string;
  username: string;
  email: string;
  name: string;
  gender: 'male' | 'female';
  role: string[];
  avatar_url: string;
  profile: {
    teacher_information?: { degree: string; position: string; introduction: string };
    student_information?: {
      student_id: string;
      class: string;
      course: number;
      school: string;
      program: string;
      level: string;
      status: string;
      yearInUniversity: number;
    };
    personal_information?: { address: string };
    education_information?: {
      semester: string | null;
      accumulation: number;
      cpa: number;
      debt: number;
      semesters: SemesterRecord[];
    };
  };
}

export interface TeacherSummary {
  id: string;
  name: string;
  gender: 'male' | 'female';
  email: string;
  degree: string;
}

export interface StudentSummary {
  id: string;
  name: string;
  gender: 'male' | 'female';
  email: string;
  class: string;
  course: number;
  student_id: string;
}

export interface Semester {
  id: string;
  title: string;
  startDate: string;
  endDate: string;
  is_current: boolean;
}

export interface Course {
  id: string;
  courseId: string;
  name: string;
  tc: number;
  weight: string;
  program: string;
}

export interface ClassInfo {
  manageId: string;
  classMongoId: string;
  courseMongoId: string;
  name: string;
  program: string;
  classId: string;
  courseId: string;
  semester: string;
  is_current: boolean;
  teacherName: string;
  teacherId: string;
  tc: number;
  weight: string;
}

export interface StudentClass extends ClassInfo {
  processScore: number | null;
  finalScore: number | null;
  courseScore: number | null;
}

export interface ClassStudent {
  id: string;
  name: string;
  student_id: string;
  className: string;
  course: number;
  school: string;
  processScore: number | null;
  finalScore: number | null;
}

export interface ClassDetail extends ClassInfo {
  students: ClassStudent[];
}

export interface Answer {
  id?: string;
  title: string;
  score: number;
  selected?: boolean;
}

export interface Question {
  id?: string;
  title: string;
  type?: string;
  answers: Answer[];
}

export interface Questionnaire {
  question: Question[];
  feedback: string;
}

export interface QuestionScore {
  count: number;
  title: string;
  score: number;
}

export interface ClassStatistic {
  class_info: ClassInfo;
  student_statistic: number[];
  answer_statistic: QuestionScore[];
}

export interface FeedbackComment {
  feedback: string;
  update_at: string;
}

export interface Research {
  title: string;
  knc: number;
}

export interface TeacherEvaluation {
  semester_id: string;
  semester_title: string;
  compliance: number;
  cooperate: number;
  serve: number;
  course_apartment: number;
  result_student: number;
  research_raw: Research[];
}

export interface AdminEvaluation {
  teacher_id: string;
  teacher_name: string;
  semester_id: string;
  semester_title: string;
  conscientious: number | null;
  compliance: number | null;
  cooperate: number | null;
  serve: number | null;
  course_apartment: number | null;
  course_student: number | null;
  research_raw: Research[];
}

export type PublicationStatus =
  | 'new_publication'
  | 'edit_publication'
  | 'ok_publication'
  | 'pending_publication'
  | 'inaccuracy_publication';

interface PublicationBase {
  id: string;
  title: string;
  conference: string;
  issuedDate: string;
  url: string;
  numberOfPage: number;
  benefit: number;
  otherAuthors: string;
  typePublish: { id: string; title: string };
  weight: number;
  ability: number;
  main_author: boolean;
  first_author: boolean;
  corresponding_author: boolean;
}

export interface PublicationVersion extends PublicationBase {
  authors: { id: string; name: string }[];
}

export interface Publication extends PublicationVersion {
  status: PublicationStatus;
  /** Only for approved publications. */
  knc?: number;
}

export interface AdminPublication extends PublicationBase {
  authors: string;
  teacher: string;
  teacher_id: string;
  knc: number;
}

export interface PublicationInput {
  title: string;
  conference: string;
  issuedDate: string;
  typePublish: string;
  authors: { id: string }[];
  otherAuthors: string;
  url: string;
  numberOfPage: number;
  benefit: number;
  main_author: boolean;
  first_author: boolean;
  corresponding_author: boolean;
}

export interface PublicationType {
  id: string;
  title: string;
}

export type NotificationStatus =
  'new_notification' | 'success_notification' | 'fail_notification' | 'complete_notification';

export interface Notification {
  id: string;
  type: 'new_publication' | 'edit_publication';
  status: NotificationStatus;
  username: string;
  avatar_url: string;
  create_at: string;
}

export type NotificationDetail =
  PublicationVersion | { origin: PublicationVersion; edit: PublicationVersion };

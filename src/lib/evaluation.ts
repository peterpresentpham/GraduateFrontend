import type { AdminEvaluation, Research, TeacherEvaluation } from '../api/types';
import { round, sum } from './math';

// Students score from 1 to 5 and the department from 1 to 10. With these weights the students'
// score counts for 70% of a total out of 10.
const combine = (department: number, students: number) => round(0.3 * department + 1.4 * students);

const workload = (research: readonly Research[]) => sum(research.map((item) => item.knc));

/** The scores a teacher sees for one semester. */
export function summarizeTeacherEvaluation(item: TeacherEvaluation) {
  const course = combine(item.course_apartment, item.result_student);
  const compliance = combine(item.compliance, item.result_student);
  const research = round(workload(item.research_raw));
  const workResult = round((research + course + item.serve) / 3);
  const attitude = round((item.result_student + compliance + item.cooperate) / 3);
  return {
    ...item,
    course,
    compliance,
    research,
    workResult,
    attitude,
    total: round(workResult + attitude),
  };
}

/** The scores an administrator sees. Null where the teacher was not evaluated. */
export function summarizeAdminEvaluation(item: AdminEvaluation) {
  const { course_apartment: department, course_student: students } = item;
  let course: number | null = null;
  // Without any student feedback only half of the department's score counts.
  if (department !== null)
    course = students ? combine(department, students) : round(department / 2);
  return { ...item, course, research: round(workload(item.research_raw) * 10) };
}

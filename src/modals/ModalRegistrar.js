import React, { memo } from "react";
import RateModal from "./sections/RateModal";
import CoursesChartModal from "./sections/CoursesChartModal";
import StudentListModal from "./sections/StudentListModal";
import CourseFormModal from "./sections/CourseFormModal";

const ModalRegistrar = () => (
  <>
    <RateModal />
    <CoursesChartModal />
    <StudentListModal />
    <CourseFormModal />
  </>
);

export default memo(ModalRegistrar);

import React, { memo } from "react"
import RateModal from "./sections/RateModal"
import MessageModal from "./sections/MessageModal"
import CoursesChartModal from "./sections/CoursesChartModal"
import StudentList from "./sections/StudentList"

const ModalRegistrar = () => (
	<>
		<RateModal />
		<MessageModal />
		<CoursesChartModal />
		<StudentList />
	</>
)

export default memo(ModalRegistrar)

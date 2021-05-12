import React, { memo } from "react"
import PublicationModal from './sections/PublicationModal'
import CoursesModal from './sections/CoursesModal'
import RateModal from "./sections/RateModal"
import MessageModal from "./sections/MessageModal"
import CoursesChartModal from "./sections/CoursesChartModal"
import AddModal from "./sections/AddModal"
import StudentList from "./sections/StudentList"

const ModalRegistrar = () => (
	<>
		<PublicationModal />
		<CoursesModal />
		<RateModal />
		<MessageModal />
		<CoursesChartModal />
		<AddModal />
		<StudentList />
	</>
)

export default memo(ModalRegistrar)

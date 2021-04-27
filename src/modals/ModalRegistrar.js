import React, { memo } from "react"
import PublicationModal from './sections/PublicationModal'
import CoursesModal from './sections/CoursesModal'
import DetailAccuracyModal from "./sections/DetailAccuracyModal"
import RateModal from "./sections/RateModal"
import MessageModal from "./sections/MessageModal"
import CoursesChartModal from "./sections/CoursesChartModal"
import AddModal from "./sections/AddModal"

const ModalRegistrar = () => (
	<>
		<PublicationModal />
		<CoursesModal />
		<DetailAccuracyModal />
		<RateModal />
		<MessageModal />
		<CoursesChartModal />
		<AddModal />
	</>
)

export default memo(ModalRegistrar)

import React, { memo } from "react"
import PublicationModal from './sections/PublicationModal'
import CoursesModal from './sections/CoursesModal'
import DetailAccuracyModal from "./sections/DetailAccuracyModal"
import RateModal from "./sections/RateModal"
import MessageModal from "./sections/MessageModal"
import CoursesChartModal from "./sections/CoursesChartModal"

const ModalRegistrar = () => (
	<>
		<PublicationModal />
		<CoursesModal />
		<DetailAccuracyModal />
		<RateModal />
		<MessageModal />
		<CoursesChartModal />
	</>
)

export default memo(ModalRegistrar)

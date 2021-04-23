import React, { memo } from "react"
import PublicationModal from './sections/PublicationModal'
import CoursesModal from './sections/CoursesModal'
import DetailAccuracyModal from "./sections/DetailAccuracyModal"
import RateModal from "./sections/RateModal"

const ModalRegistrar = () => (
	<>
		<PublicationModal />
		<CoursesModal />
		<DetailAccuracyModal />
		<RateModal />
	</>
)

export default memo(ModalRegistrar)

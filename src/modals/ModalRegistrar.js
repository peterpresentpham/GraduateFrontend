import React, { memo } from "react"
import PublicationModal from './sections/PublicationModal'
import CoursesModal from './sections/CoursesModal'
import DetailAccuracyModal from "./sections/DetailAccuracyModal"

const ModalRegistrar = () => (
	<>
		<PublicationModal />
		<CoursesModal />
		<DetailAccuracyModal />
	</>
)

export default memo(ModalRegistrar)

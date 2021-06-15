import React from "react"
import renderer from "react-test-renderer"
import CourseFormModal from '../CourseFormModal'
import CourseChartModal from '../CoursesChartModal'
import RateModal from '../RateModal'
import StudentListModal from '../StudentListModal'

describe("CourseFormModal", () => {
	it("renders CourseFormModal correctly", () => {
		const tree = renderer.create(<CourseFormModal />).toJSON()
		expect(tree).toMatchSnapshot()
	})
})

describe("CourseChartModal", () => {
	it("renders CourseChartModal correctly", () => {
		const tree = renderer.create(<CourseChartModal />).toJSON()
		expect(tree).toMatchSnapshot()
	})
})

describe("RateModal", () => {
	it("renders RateModal correctly", () => {
		const tree = renderer.create(<RateModal />).toJSON()
		expect(tree).toMatchSnapshot()
	})
})

describe("StudentListModal", () => {
	it("renders StudentListModal correctly", () => {
		const tree = renderer.create(<StudentListModal />).toJSON()
		expect(tree).toMatchSnapshot()
	})
})

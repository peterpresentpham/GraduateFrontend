import React from "react"
import renderer from "react-test-renderer"
import CourseFormModal from '../CourseFormModal'
import CourseChartModal from '../CoursesChartModal'
import MessageModal from '../MessageModal'
import RateModal from '../RateModal'
import StudentList from '../StudentList'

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

describe("MessageModal", () => {
	it("renders MessageModal correctly", () => {
		const tree = renderer.create(<MessageModal />).toJSON()
		expect(tree).toMatchSnapshot()
	})
})

describe("RateModal", () => {
	it("renders RateModal correctly", () => {
		const tree = renderer.create(<RateModal />).toJSON()
		expect(tree).toMatchSnapshot()
	})
})

describe("StudentList", () => {
	it("renders StudentList correctly", () => {
		const tree = renderer.create(<StudentList />).toJSON()
		expect(tree).toMatchSnapshot()
	})
})

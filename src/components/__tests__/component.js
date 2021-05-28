import React from "react"
import renderer from "react-test-renderer"
import Footer from "../footer/Footer"
import Header from "../header/Header"
import StudentLeftSidebar from "../sidebar/admin/StudentLeftSidebar"
import TeacherLeftSidebar from '../sidebar/admin/TeacherLeftSidebar'
import TopSidebar from "../sidebar/admin/TopSidebar"
import StudentSidebar from '../sidebar/student/Sidebar'
import TeacherSidebar from '../sidebar/teacher/Sidebar'

describe("Header", () => {
	it("renders Header correctly", () => {
		const tree = renderer.create(<Header />).toJSON()
		expect(tree).toMatchSnapshot()
	})
})

describe("Footer", () => {
	it("renders Footer correctly", () => {
		const tree = renderer.create(<Footer />).toJSON()
		expect(tree).toMatchSnapshot()
	})
})

describe("TopSidebar", () => {
	it("renders TopSidebar correctly", () => {
		const tree = renderer.create(<TopSidebar />).toJSON()
		expect(tree).toMatchSnapshot()
	})
})

describe("StudentLeftSidebar", () => {
	it("renders StudentLeftSidebar correctly", () => {
		const tree = renderer.create(<StudentLeftSidebar />).toJSON()
		expect(tree).toMatchSnapshot()
	})
})

describe("TeacherLeftSidebar", () => {
	it("renders TeacherLeftSidebar correctly", () => {
		const tree = renderer.create(<TeacherLeftSidebar />).toJSON()
		expect(tree).toMatchSnapshot()
	})
})

describe("TeacherSidebar", () => {
	it("renders TeacherSidebar correctly", () => {
		const tree = renderer.create(<TeacherSidebar />).toJSON()
		expect(tree).toMatchSnapshot()
	})
})

describe("StudentSidebar", () => {
	it("renders StudentSidebar correctly", () => {
		const tree = renderer.create(<StudentSidebar />).toJSON()
		expect(tree).toMatchSnapshot()
	})
})

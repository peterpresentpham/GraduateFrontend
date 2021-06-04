import React from "react"
import renderer from "react-test-renderer"
import Footer from "../footer/Footer"
import Header from "../header/Header"
import StudentSidebar from '../sidebar/student/Sidebar'
import TeacherSidebar from '../sidebar/teacher/Sidebar'
import AdminSidebar from '../sidebar/admin/Sidebar'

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

describe("AdminSidebar", () => {
	it("renders AdminSidebar correctly", () => {
		const tree = renderer.create(<AdminSidebar />).toJSON()
		expect(tree).toMatchSnapshot()
	})
})

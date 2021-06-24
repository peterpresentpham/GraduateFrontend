import React from "react"
import renderer from "react-test-renderer"
import Footer from "../footer/Footer"
import Header from "../header/Header"
import StudentSidebar from '../sidebar/student/Sidebar'
import TeacherSidebar from '../sidebar/teacher/Sidebar'
import AdminSidebar from '../sidebar/admin/Sidebar'
import Button from '../shared/button/Button'
import Input from '../shared/input/Input'
import DateInput from '../shared/input/DateInput'
import PasswordInput from '../shared/input/PasswordInput'
import ReadonlyInput from '../shared/input/ReadonlyInput'
import TextareaInput from '../shared/input/TextareaInput'
import AdminLayout from '../shared/layout/AdminLayout'
import StudentLayout from '../shared/layout/StudentLayout'
import TeacherLayout from '../shared/layout/TeacherLayout'
import AccuracyPoint from '../shared/tooltip/AccuracyPoint'
import DetailElement from '../shared/DetailElement'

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

describe("Button", () => {
    it("renders Button correctly", () => {
        const tree = renderer.create(<Button />).toJSON()
        expect(tree).toMatchSnapshot()
    })
})

describe("Input", () => {
    it("renders Input correctly", () => {
        const tree = renderer.create(<Input />).toJSON()
        expect(tree).toMatchSnapshot()
    })
})

describe("DateInput", () => {
    it("renders DateInput correctly", () => {
        const tree = renderer.create(<DateInput />).toJSON()
        expect(tree).toMatchSnapshot()
    })
})

describe("PasswordInput", () => {
    it("renders PasswordInput correctly", () => {
        const tree = renderer.create(<PasswordInput />).toJSON()
        expect(tree).toMatchSnapshot()
    })
})

describe("ReadonlyInput", () => {
    it("renders ReadonlyInput correctly", () => {
        const tree = renderer.create(<ReadonlyInput />).toJSON()
        expect(tree).toMatchSnapshot()
    })
})

describe("TextareaInput", () => {
    it("renders TextareaInput correctly", () => {
        const tree = renderer.create(<TextareaInput />).toJSON()
        expect(tree).toMatchSnapshot()
    })
})

describe("AdminLayout", () => {
    it("renders AdminLayout correctly", () => {
        const tree = renderer.create(
            <AdminLayout>
                <div>AdminLayout</div>
            </AdminLayout>).toJSON()
        expect(tree).toMatchSnapshot()
    })
})

describe("TeacherLayout", () => {
    it("renders TeacherLayout correctly", () => {
        const tree = renderer.create(
            <TeacherLayout>
                <div>TeacherLayout</div>
            </TeacherLayout>).toJSON()
        expect(tree).toMatchSnapshot()
    })
})

describe("StudentLayout", () => {
    it("renders StudentLayout correctly", () => {
        const tree = renderer.create(
            <StudentLayout>
                <div>StudentLayout</div>
            </StudentLayout>).toJSON()
        expect(tree).toMatchSnapshot()
    })
})

describe("AccuracyPoint", () => {
    it("renders AccuracyPoint correctly", () => {
        const tree = renderer.create(<AccuracyPoint />).toJSON()
        expect(tree).toMatchSnapshot()
    })
})

describe("DetailElement", () => {
    it("renders DetailElement correctly", () => {
        const tree = renderer.create(<DetailElement />).toJSON()
        expect(tree).toMatchSnapshot()
    })
})

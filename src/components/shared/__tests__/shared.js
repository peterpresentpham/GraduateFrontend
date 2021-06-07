import React from "react"
import renderer from "react-test-renderer"
import Button from '../button/Button'
import Input from '../input/Input'
import DateInput from '../input/DateInput'
import PasswordInput from '../input/PasswordInput'
import ReadonlyInput from '../input/ReadonlyInput'
import TextareaInput from '../input/TextareaInput'
import AdminLayout from '../layout/AdminLayout'
import StudentLayout from '../layout/StudentLayout'
import TeacherLayout from '../layout/TeacherLayout'
import AccuracyPoint from '../tooltip/AccuracyPoint'
import DetailElement from '../DetailElement'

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

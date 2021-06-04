import React from "react"
import renderer from "react-test-renderer"
import Button from '../shared/button/Button'
import Input from '../shared/input/Input'
import DateInput from '../shared/input/DateInput'
import PasswordInput from '../shared/input/PasswordInput'
import ReadonlyInput from '../shared/input/ReadonlyInput'
import TextareaInput from '../shared/input/TextareaInput'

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

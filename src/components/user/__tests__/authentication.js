import React from "react"
import renderer from "react-test-renderer"
import MainForgetPasword from '../authentication/MainForgetPassword'
import MainFormLogin from '../authentication/MainFormLogin'

describe("MainForgetPasword", () => {
    it("renders MainForgetPasword correctly", () => {
        const tree = renderer.create(<MainForgetPasword />).toJSON()
        expect(tree).toMatchSnapshot()
    })
})

describe("MainFormLogin", () => {
    it("renders MainFormLogin correctly", () => {
        const tree = renderer.create(<MainFormLogin />).toJSON()
        expect(tree).toMatchSnapshot()
    })
})

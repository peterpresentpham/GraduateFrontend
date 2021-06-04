import React from "react"
import renderer from "react-test-renderer"
import DetailPublicationDisplay from '../publications/DetailPublicationDisplay'
import EditPublicationDisplay from '../publications/EditPublicationDisplay'

describe("DetailPublicationDisplay", () => {
    it("renders DetailPublicationDisplay correctly", () => {
        const tree = renderer.create(<DetailPublicationDisplay />).toJSON()
        expect(tree).toMatchSnapshot()
    })
})

describe("EditPublicationDisplay", () => {
    it("renders EditPublicationDisplay correctly", () => {
        const tree = renderer.create(<EditPublicationDisplay />).toJSON()
        expect(tree).toMatchSnapshot()
    })
})

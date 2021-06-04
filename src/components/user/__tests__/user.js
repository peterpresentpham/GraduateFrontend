import React from "react"
import renderer from "react-test-renderer"
import LogoutButton from '../LogoutButton'
import PublicationNotification from '../PublicationNotification'

describe("LogoutButton", () => {
    it("renders LogoutButton correctly", () => {
        const tree = renderer.create(<LogoutButton />).toJSON()
        expect(tree).toMatchSnapshot()
    })
})

describe("PublicationNotification", () => {
    it("renders PublicationNotification correctly", () => {
        const tree = renderer.create(<PublicationNotification state={['example1', 'example2']} />).toJSON()
        expect(tree).toMatchSnapshot()
    })
})

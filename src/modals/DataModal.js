import { useFormikContext } from "formik"
import { isEmpty, isFunction } from "lodash"
import React, { memo, useContext, useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import ModalContext from "../contexts/ModalContext"
import { getModalText } from "../utils"
import BaseModal from "./BaseModal"
import { ToastError } from "../components/shared/CustomToast"
import { useUserDispatch } from "../contexts/UserContext"
import { UserEvent } from "../constants/ContextEvent"

const DataModal = ({ name, path, event, title, onEdit, onCreate, children, style }) => {
	const modalRef = useRef(null)
	const { t } = useTranslation()
	const userDispatch = useUserDispatch();

	const [data, setData] = useState(null)
	const [open, setOpen] = useState(false)
	const [loading, setLoading] = useState(false)
	const [isEditMode, setEditMode] = useState(false)

	const { emitter } = useContext(ModalContext)
	const { values, setValues, resetForm, validateForm } = useFormikContext()

	useEffect(() => {
		const unbind = emitter.on(event, (payload) => {
			setOpen(true)
			setData(payload)
		})
		return () => unbind()
	}, [emitter, event])

	useEffect(() => {
		data && setValues(data) && setEditMode(true)
	}, [data])

	const onSubmit = async (newData) => {
		setLoading(true)
		const errors = await validateForm()

		if (isEmpty(errors)) {
			if (isEditMode) {
				if (data !== newData) {
					isFunction(onEdit) ? await onEdit(newData) : userDispatch({
						'type': UserEvent.ON_INPUT,
						'payload': { path, value: newData },
					})
				}
			}
			else {
				isFunction(onCreate) ? await onCreate(newData) : userDispatch({
					'type': UserEvent.ON_INPUT,
					'payload': { path, value: newData },
				})
			}

			setLoading(false)
			modalRef.current.handleClose()
		}
		else {
			ToastError(t("toasts.formErrors"))
			setLoading(false)
		}
	}

	const getTitle = isEmpty(title) ? getModalText(isEditMode, name, t)
		: isEditMode ? title.edit : title.create

	const submitAction = (
		<button className="p-2 border-2 rounded flex-shrink-0 ml-2 bg-red-700 border-red-700 text-white"
			type="submit" onClick={() => onSubmit(values)}>
			{loading ? t("button.loading") : getTitle}
		</button>
	)

	const onDestroy = () => {
		resetForm()
		setEditMode(false)
		setData(null)
	}

	return (
		<BaseModal
			ref={modalRef}
			action={submitAction}
			onDestroy={onDestroy}
			state={[open, setOpen]}
			title={getTitle}
			style={style}
		>
			{children}
		</BaseModal>
	)
}

export default memo(DataModal)

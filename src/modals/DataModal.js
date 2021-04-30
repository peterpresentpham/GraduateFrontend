import { useFormikContext } from "formik"
import { isEmpty, isFunction } from "lodash"
import React, { memo, useContext, useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import ModalContext from "../contexts/ModalContext"
import { getModalText } from "../utils"
import BaseModal from "./BaseModal"
import { ToastError } from "../components/shared/CustomToast"

const DataModal = ({ name, event, title, onEdit, onCreate, createExtendSubmit, editExtendSubmit,
	rootDestroy, children, style }) => {
	const modalRef = useRef(null)
	const { t } = useTranslation()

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

	const defaultEdit = async (newData, data) => { }
	const defaultCreate = async (newData, data) => { }

	useEffect(() => {
		data && setValues(data) && setEditMode(true)
	}, [data])

	const onSubmit = async (newData) => {
		setLoading(true)
		const errors = await validateForm()
		if (isEmpty(errors)) {
			if (isEditMode) {
				isFunction(onEdit) ? await onEdit(newData, data) : await defaultEdit(newData, data);
			}
			else {
				isFunction(onCreate) ? await onCreate(newData, data) : await defaultCreate(newData, data);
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
		if (isFunction(rootDestroy)) rootDestroy();
	}

	return (
		<BaseModal
			ref={modalRef}
			action={submitAction}
			extendAction={isEditMode ? editExtendSubmit : createExtendSubmit}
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

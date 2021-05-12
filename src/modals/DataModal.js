import { useFormikContext } from "formik"
import { isEmpty, isFunction } from "lodash"
import React, { memo, useContext, useEffect, useRef, useState } from "react"
import ModalContext from "../contexts/ModalContext"
import { getModalText } from "../utils"
import BaseModal from "./BaseModal"
import { ToastError } from "../components/shared/CustomToast"
import { formatMessage } from "devextreme/localization"

const DataModal = ({ name, event, title, onEdit, onCreate, onEditExtend, onCreateExtend,
	isCreateExtend = false, isEditExtend = false, rootDestroy, children, style }) => {
	const modalRef = useRef(null)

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
	const defaultEditExtend = async (newData, data) => { }
	const defaultCreateExtend = async (newData, data) => { }

	useEffect(() => {
		data && setValues(data) && setEditMode(true)
	}, [data])

	const onSubmit = async (newData) => {
		setLoading(true)
		const errors = await validateForm()
		delete errors['authors']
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
			ToastError(formatMessage("formErrors"))
			setLoading(false)
		}
	}

	const onRealCreateExtend = async (newData) => {
		const errors = await validateForm()
		delete errors['authors']
		if (isEmpty(errors)) {
			isFunction(onCreateExtend) ? onCreateExtend(newData, data) : defaultCreateExtend(newData, data);
		}
		else ToastError(formatMessage("formErrors"))
	}

	const onRealEditExtend = async (newData) => {
		const errors = await validateForm()
		if (isEmpty(errors)) {
			isFunction(onEditExtend) ? onEditExtend(newData, data) : defaultEditExtend(newData, data);
		}
		else ToastError(formatMessage("formErrors"))
	}

	const getTitle = isEmpty(title) ? getModalText(isEditMode, name, formatMessage)
		: isEditMode ? title.edit : title.create

	const submitAction = (
		<button className="focus:outline-none p-2 border-2 rounded flex-shrink-0 ml-2 bg-red-700 border-red-700 text-white"
			type="submit" onClick={() => onSubmit(values)}>
			{loading ? formatMessage("loading") : getTitle}
		</button>
	)

	const createExtendSubmit = (
		<button className="focus:outline-none p-2 border-2 rounded flex-shrink-0 ml-2 bg-red-700 border-red-700 text-white"
			type="submit" onClick={() => onRealCreateExtend(values)}>
			{loading ? formatMessage("loading") : formatMessage("check")}
		</button>
	)

	const editExtendSubmit = (
		<button className="focus:outline-none p-2 border-2 rounded flex-shrink-0 ml-2 bg-red-700 border-red-700 text-white"
			type="submit" onClick={() => onRealEditExtend(values)}>
			{loading ? formatMessage("loading") : formatMessage("check")}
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
			extendAction={isEditMode ? (isEditExtend ? editExtendSubmit : null) : (isCreateExtend ? createExtendSubmit : null)}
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

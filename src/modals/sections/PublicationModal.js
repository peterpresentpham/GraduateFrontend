import React, { memo, useContext, useState } from "react"
import { Formik } from "formik"
import { useTranslation } from "react-i18next"
import * as Yup from "yup"
import { getFieldProps } from "../../utils"
import ModalEvents from "../../constants/ModalEvents"
import DataModal from '../DataModal';
import Input from "../../components/shared/input/Input"
import AccuracyPoint from "../../components/shared/tooltip/AccuracyPoint"
import { PublicationEvent } from "../../constants/ContextEvent"
import { AddNewPublication, CheckExistPublication, EditPublication } from "../../api/publication"
import { GetItem } from "../../Storages/ClientStorage"
import { JWT, LOADING_PUBLICATION } from "../../constants/Common"
import { ToastError, ToastInfo, ToastSuccess } from "../../components/shared/CustomToast"
import DateInput from "../../components/shared/input/DateInput"
import { usePublicationDispatch } from "../../contexts/PublicationContext"
import SelectedInput from "../../components/shared/input/SelectedInput"
import ButtonInput from "../../components/shared/input/ButtonInput"
import ModalContext from "../../contexts/ModalContext";

const initialValues = {
    title: "",
    mainAuthor: "",
    authors: "",
    conference: "",
    issuedDate: "",
    url: "",
    numberOfPage: "",
    typePublish: "",
    benefit: ""
}

const PublicationModal = () => {
    const { t } = useTranslation();
    const publicationDispatch = usePublicationDispatch();
    const { emitter } = useContext(ModalContext);
    const [authors, setAuthors] = useState(null);
    const [loading, setLoading] = useState(false);

    const schema = Yup.object().shape({
        title: Yup.string().required(t("form.validation.required")),
        mainAuthor: Yup.string().required(t("form.validation.required")),
        authors: Yup.string().required(t("form.validation.required")),
        conference: Yup.string().required(t("form.validation.required")),
        issuedDate: Yup.date().max(new Date()),
        url: Yup.string().url(t('form.validation.url')),
        numberOfPage: Yup.string(),
        typePublish: Yup.string(),
        benefit: Yup.string()
    })

    const displayAccuracy = (formik) => {
        const { value } = formik.getFieldProps('status');
        if (value == undefined) return <Input
            label={t("form.title")}
            className="col-span-4"
            placeholder={t('form.enterTitle')}
            {...getFieldProps(formik, schema, "title")}
        />
        return <>
            <Input
                label={t("form.title")}
                className="col-span-3"
                placeholder={t('form.enterTitle')}
                {...getFieldProps(formik, schema, "title")}
            />
            <div className='col-span-1 items-center'>
                <AccuracyPoint
                    className={'text-right inline-block'}
                    status={value} />
            </div>
        </>
    }

    // const onCheckExsistPublication = async (data) => {
    //     setLoading(true);
    //     if (data?.title == null || data?.mainAuthor == null || data?.conference == null)
    //         return ToastInfo("Điền đầy đủ thông tin trước khi kiểm tra");
    //     const res = await CheckExistPublication(data, GetItem(JWT, 'local'));
    //     if (res.status) {
    //         if (res.data) alert('da ton tai')
    //     }
    //     else alert('khong ton tai')
    // }

    const onEdit = async (newData, data) => {
        newData['authors'] = authors ? authors : data['authors']
        if (newData.status == LOADING_PUBLICATION) ToastInfo(t('user.teacher.publication.message.loading'))
        else {
            const id = newData['id']
            delete newData['id'];
            delete newData['detail'];
            const res = await EditPublication(id, newData, GetItem(JWT, 'local'))
            if (res.status) {
                publicationDispatch({
                    'type': PublicationEvent.ON_EDIT_PUBLICATION,
                    'payload': res.data
                })
                ToastSuccess(t('toasts.editSuccess'));
            }
            else ToastError(res.data.message);
        }
    }

    const onCreate = async (newData, data) => {
        const res = await AddNewPublication(newData, GetItem(JWT, 'local'));
        if (res.status) {
            publicationDispatch({
                'type': PublicationEvent.ON_CREATE_PUBLICATION,
                'payload': res.data
            })
        }
        else {

        }

    }

    const onDestroy = () => {
        setAuthors(null);
    }

    const onButtonInputClick = (formik) => emitter.emit(ModalEvents.ADD_MODAL,
        {
            'options': ['Nguyen Binh Minh', "Pham Hong Phuc"],
            'data': formik.getFieldProps('authors')['value'],
            'submit': (value) => {
                setAuthors(value);
            }
        })

    const extendSubmit = (
        <button className="p-2 border-2 rounded flex-shrink-0 ml-2 bg-red-700 border-red-700 text-white"
            type="submit" onClick={() => onCheckExsistPublication(values)}>
            {loading ? t("button.loading") : t("modal.publication.check")}
        </button>
    )

    return (
        < Formik
            validateOnBlur
            initialValues={initialValues}
            validationSchema={schema}
        >
            {(formik) => (
                <DataModal
                    name={t('shared.publication')}
                    path="publication"
                    event={ModalEvents.PUBLICATION_MODAL}
                    // createExtendSubmit={extendSubmit}
                    onEdit={onEdit}
                    onCreate={onCreate}
                    style={{ width: '900px' }}
                    rootDestroy={onDestroy}
                >
                    <div className="grid grid-cols-4 gap-8">
                        {displayAccuracy(formik)}
                        <SelectedInput
                            label={t("form.mainAuthor")}
                            className="col-span-2"
                            placeholder={t('form.enterMainAuthor')}
                            options={['Nguyen Binh Minh', "Pham Hong Phuc"]}
                            {...getFieldProps(formik, schema, "mainAuthor")}
                        />
                        <ButtonInput
                            onClick={() => onButtonInputClick(formik)}
                            label={t("form.authors")}
                            className="col-span-2"
                            placeholder={t('form.enterAuthors')}
                            options={['Nguyen Binh Minh', "Pham Hong Phuc"]}
                            value={authors ? authors : formik.getFieldProps('authors')['value']}
                        />
                        <Input
                            label={t("form.conference")}
                            className="col-span-4"
                            placeholder={t('form.enterConference')}
                            {...getFieldProps(formik, schema, "conference")}
                        />
                        <DateInput
                            label={t("form.issuedDate")}
                            className="col-span-1"
                            {...getFieldProps(formik, schema, "issuedDate")}
                        />
                        <Input
                            label={t("form.benefit")}
                            className="col-span-1"
                            placeholder={t('form.enterBenefit')}
                            {...getFieldProps(formik, schema, "benefit")}
                        />
                        <Input
                            label={t("form.numberOfPage")}
                            className="col-span-1"
                            placeholder={t('form.enterNumberOfPage')}
                            {...getFieldProps(formik, schema, "numberOfPage")}
                        />
                        <Input
                            label={t("form.typePublish")}
                            className="col-span-1"
                            placeholder={t('form.enterTypePublish')}
                            {...getFieldProps(formik, schema, "typePublish")}
                        />
                        <Input
                            label={t("form.url")}
                            className="col-span-4"
                            placeholder={t('form.enterUrl')}
                            {...getFieldProps(formik, schema, "url")}
                        />
                    </div>
                </DataModal>
            )}
        </Formik >
    )
}

export default memo(PublicationModal);

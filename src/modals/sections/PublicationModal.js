import React, { memo } from "react"
import { Formik } from "formik"
import { useTranslation } from "react-i18next"
import * as Yup from "yup"
import { getFieldProps } from "../../utils"
import ModalEvents from "../../constants/ModalEvents"
import DataModal from '../DataModal';
import Input from "../../components/shared/input/Input"
import AccuracyPoint from "../../components/shared/tooltip/AccuracyPoint"
import { useUserDispatch } from "../../contexts/UserContext"
import { UserEvent } from "../../constants/ContextEvent"
import { AddNewPublication, EditPublication } from "../../api/publication"
import { GetItem } from "../../Storages/ClientStorage"
import { JWT } from "../../constants/Common"
import { ToastError } from "../../components/shared/CustomToast"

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
    const userDispatch = useUserDispatch();

    const schema = Yup.object().shape({
        title: Yup.string().required(t("forms.validation.required")),
        mainAuthor: Yup.string().required(t("forms.validation.required")),
        authors: Yup.string().required(t("forms.validation.required")),
        conference: Yup.string().required(t("forms.validation.required")),
        // issuedDate: Yup.date().max(new Date()),
        issuedDate: Yup.string(),
        url: Yup.string().url(t('forms.validation.url')),
        numberOfPage: Yup.string(),
        typePublish: Yup.string(),
        benefit: Yup.string()
    })

    const displayAccuracy = (formik) => {
        const { value } = formik.getFieldProps('accuracy');
        if (value == undefined) return <Input
            label={t("form.title")}
            className="col-span-4"
            placeholder={t('form.enterTitle')}
            {...getFieldProps(formik, schema, "title")}
        />
        if (value) return <>
            <Input
                label={t("form.title")}
                className="col-span-3"
                placeholder={t('form.enterTitle')}
                {...getFieldProps(formik, schema, "title")}
            />
            <div className='col-span-1 items-center'>
                <AccuracyPoint
                    className={'text-right inline-block'}
                    title={t('shared.accuracy')}
                    isAccuracy={true} />
            </div></>
        else return <>
            <Input
                label={t("form.title")}
                className="col-span-3"
                placeholder={t('form.enterTitle')}
                {...getFieldProps(formik, schema, "title")}
            />
            <div className='col-span-1 items-center'>
                <AccuracyPoint
                    className={'text-right inline-block'}
                    title={t('shared.inaccuracy')}
                    isAccuracy={false} />
            </div>
        </>
    }

    const onEdit = async (newData) => {
        const res = await EditPublication(newData['id'], newData, GetItem(JWT, 'local'))
        if (res.status) {
            userDispatch({
                'type': UserEvent.ON_EDIT_PUBLICATION,
                'payload': res.data
            })
        }
        else ToastError(res.data)
    }

    const onCreate = async (newData) => {
        const res = await AddNewPublication(newData, GetItem(JWT, 'local'));
        if (res.status) {
            userDispatch({
                'type': UserEvent.ON_CREATE_PUBLICATION,
                'payload': res.data
            })
        }
        else ToastError(res.data)

    }

    return (
        <Formik
            validateOnBlur
            initialValues={initialValues}
            validationSchema={schema}
        >
            {(formik) => (
                <DataModal
                    name={t("modal.publication.title")}
                    path="publication"
                    event={ModalEvents.PUBLICATION_MODAL}
                    onEdit={onEdit}
                    onCreate={onCreate}
                    style={{ width: '900px' }}
                >
                    <div className="grid grid-cols-4 gap-8">
                        {displayAccuracy(formik)}
                        <Input
                            label={t("form.mainAuthor")}
                            className="col-span-1"
                            placeholder={t('form.enterMainAuthor')}
                            {...getFieldProps(formik, schema, "mainAuthor")}
                        />
                        <Input
                            label={t("form.authors")}
                            className="col-span-3"
                            placeholder={t('form.enterAuthors')}
                            {...getFieldProps(formik, schema, "authors")}
                        />
                        <Input
                            label={t("form.conference")}
                            className="col-span-4"
                            placeholder={t('form.enterConference')}
                            {...getFieldProps(formik, schema, "conference")}
                        />
                        <Input
                            label={t("form.issuedDate")}
                            className="col-span-1"
                            placeholder={t('form.enterIssuedDate')}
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
        </Formik>
    )
}

export default memo(PublicationModal);

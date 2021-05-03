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
import { AddExistPublication, AddNewPublication, CheckExistPublication, EditPublication } from "../../api/publication"
import { GetItem } from "../../Storages/ClientStorage"
import { EXIST_PUBLICATION, JWT, LOADING_PUBLICATION, NEW_PUBLICATION } from "../../constants/Common"
import { ToastError, ToastInfo, ToastSuccess } from "../../components/shared/CustomToast"
import DateInput from "../../components/shared/input/DateInput"
import { usePublicationDispatch } from "../../contexts/PublicationContext"
import SelectedInput from "../../components/shared/input/SelectedInput"
import ButtonInput from "../../components/shared/input/ButtonInput"
import ModalContext from "../../contexts/ModalContext";
import * as styles from '../BaseModal.module.css';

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
    const [coAuthor, setCoAuthor] = useState(null);
    const [correspondingAuthor, setCorrespondingAuthor] = useState(false);
    const [other, setOther] = useState(false);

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
        if (value == undefined) return
        <Input
            label={t("form.title")}
            className="col-span-12"
            placeholder={t('form.enterTitle')}
            {...getFieldProps(formik, schema, "title")}
        />
        return <>
            <Input
                label={t("form.title")}
                className="col-span-10"
                placeholder={t('form.enterTitle')}
                {...getFieldProps(formik, schema, "title")}
            />
            <div className='col-span-2 items-center'>
                <AccuracyPoint
                    className={'text-right inline-block'}
                    status={value} />
            </div>
        </>
    }

    const displayToggleAuthor = (formik) => {
        let co_author = formik.getFieldProps('co_author')['value'];
        let corresponding_author = formik.getFieldProps('corresponding_author')['value'];
        co_author = co_author === undefined ? false : co_author;
        corresponding_author = corresponding_author === undefined ? false : corresponding_author;

        setCoAuthor(co_author);
        setCorrespondingAuthor(corresponding_author);

        return (
            <>
                <div className="col-span-4 flex">
                    <div class={styles.toggleContainer}>
                        <input type="checkbox" name="toggle" id="co_author"
                            class={styles.toggleCheckbox}
                            // defaultChecked={coAuthor}
                            {...getFieldProps(formik, schema, "co_author")}
                        />
                        <label for="co_author" class={styles.labelCheckbox}></label>
                    </div>
                    <label for="co_author" class={styles.labelText}>{t('modal.publication.coAuthor')}</label>
                </div>
                <div className="col-span-4 flex">
                    <div class={styles.toggleContainer}>
                        <input type="checkbox" name="toggle" id="corresponding_author"
                            class={styles.toggleCheckbox}
                            {...getFieldProps(formik, schema, "corresponding_author")}
                            // defaultChecked={correspondingAuthor}
                            // checked={correspondingAuthor}
                        />
                        <label for="corresponding_author" class={styles.labelCheckbox}></label>
                    </div>
                    <label for="corresponding_author" class={styles.labelText}>{t('modal.publication.correspondingAuthor')}</label>
                </div>
                <div className="col-span-4 flex">
                    <div class={styles.toggleContainer}>
                        <input type="checkbox" name="toggle" id="other_author"
                            class={styles.toggleCheckbox}
                            defaultChecked={!co_author && !corresponding_author}
                        />
                        <label for="other_author" class={styles.labelCheckbox}></label>
                    </div>
                    <label for="other_author" class={styles.labelText}>{t('modal.publication.otherAuthor')}</label>
                </div>
            </>
        )
    }

    const onEdit = async (newData, data) => {
        newData['authors'] = authors ? authors : data['authors']
        if (newData.status == LOADING_PUBLICATION) ToastInfo(t('user.teacher.publication.message.loading'))
        else if (newData.status == NEW_PUBLICATION) ToastInfo(t('user.teacher.publication.message.new'))
        else if (newData.status == EXIST_PUBLICATION) ToastInfo(t('user.teacher.publication.message.exist'))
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

    const onSubmitExsistPublication = async (newData) => {
        const res = await AddExistPublication(newData, GetItem(JWT, 'local'));
        if (res.status) {
            publicationDispatch({
                'type': PublicationEvent.ON_CREATE_PUBLICATION,
                'payload': res.data
            })
            ToastSuccess(t('toasts.addSuccess'))
        }
        else ToastError(t('toasts.addPublicationError'))
    }

    const onCreateExtend = async (newData, data) => {
        newData['authors'] = authors ? authors : data['authors']
        const res = await CheckExistPublication(newData, GetItem(JWT, 'local'));
        if (res.status) {
            if (res.data) emitter.emit(ModalEvents.MESSAGE_MODAL, {
                'submit': onSubmitExsistPublication,
                'title': t('shared.message'),
                'param': newData,
                'subtitle': t('toasts.addExistPublication', { submit: t('button.add'), cancel: t("button.cancel") }),
                'submitButton': t('button.add')
            });
        }
        else alert('khong ton tai')
    }

    const onCreate = async (newData, data) => {
        const res = await AddNewPublication(newData, GetItem(JWT, 'local'));
        if (res.status) {
            if (res.data.status == false) emitter.emit(ModalEvents.MESSAGE_MODAL, {
                'submit': onSubmitExsistPublication,
                'title': t('shared.message'),
                'param': res.data.publication,
                'subtitle': t('toasts.addExistPublication', { submit: t('button.add'), cancel: t("button.cancel") }),
                'submitButton': t('button.add')
            });
            else {
                publicationDispatch({
                    'type': PublicationEvent.ON_CREATE_PUBLICATION,
                    'payload': res.data
                })
                ToastSuccess(t('toasts.addSuccess'))
            }
        }
        else ToastError(res.data.message);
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
                    onEdit={onEdit}
                    onCreate={onCreate}
                    onCreateExtend={onCreateExtend}
                    isCreateExtend={true}
                    style={{ width: '900px' }}
                    rootDestroy={onDestroy}
                >
                    <div className="grid grid-cols-12 gap-8">
                        {displayAccuracy(formik)}
                        <SelectedInput
                            label={t("form.mainAuthor")}
                            className="col-span-6"
                            placeholder={t('form.enterMainAuthor')}
                            options={['Nguyen Binh Minh', "Pham Hong Phuc"]}
                            {...getFieldProps(formik, schema, "mainAuthor")}
                        />
                        <ButtonInput
                            onClick={() => onButtonInputClick(formik)}
                            label={t("form.authors")}
                            className="col-span-6"
                            placeholder={t('form.enterAuthors')}
                            options={['Nguyen Binh Minh', "Pham Hong Phuc"]}
                            value={authors ? authors : formik.getFieldProps('authors')['value']}
                        />
                        <Input
                            label={t("form.conference")}
                            className="col-span-12"
                            placeholder={t('form.enterConference')}
                            {...getFieldProps(formik, schema, "conference")}
                        />
                        {displayToggleAuthor(formik)}
                        <DateInput
                            label={t("form.issuedDate")}
                            className="col-span-3"
                            {...getFieldProps(formik, schema, "issuedDate")}
                        />
                        <Input
                            label={t("form.benefit")}
                            className="col-span-3"
                            placeholder={t('form.enterBenefit')}
                            {...getFieldProps(formik, schema, "benefit")}
                        />
                        <Input
                            label={t("form.numberOfPage")}
                            className="col-span-3"
                            placeholder={t('form.enterNumberOfPage')}
                            {...getFieldProps(formik, schema, "numberOfPage")}
                        />
                        <Input
                            label={t("form.typePublish")}
                            className="col-span-3"
                            placeholder={t('form.enterTypePublish')}
                            {...getFieldProps(formik, schema, "typePublish")}
                        />
                        <Input
                            label={t("form.url")}
                            className="col-span-12"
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

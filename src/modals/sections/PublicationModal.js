import React, { memo, useContext, useEffect, useState } from "react"
import { Formik } from "formik"
import { useTranslation } from "react-i18next"
import * as Yup from "yup"
import { getFieldProps } from "../../utils"
import ModalEvents from "../../constants/ModalEvents"
import DataModal from '../DataModal';
import Input from "../../components/shared/input/Input"
import AccuracyPoint from "../../components/shared/tooltip/AccuracyPoint"
import { PublicationEvent } from "../../constants/ContextEvent"
import { GetItem } from "../../Storages/ClientStorage"
import DateInput from "../../components/shared/input/DateInput"
import { usePublicationDispatch } from "../../contexts/PublicationContext"
import ButtonInput from "../../components/shared/input/ButtonInput"
import ModalContext from "../../contexts/ModalContext";
import { CheckBox, SelectBox, TagBox } from "devextreme-react"
import { EXIST_PUBLICATION, JWT, LOADING_PUBLICATION } from "../../constants/Common"
import { ToastError, ToastInfo, ToastSuccess } from "../../components/shared/CustomToast"
import {
    AddExistPublication, AddNewPublication, CheckExistPublication,
    EditPublication, GetAllWeightTitles
} from "../../api/publication"
import { GetAllTeacherName } from "../../api/user"
import { isArray } from 'lodash';
import * as styles from '../BaseModal.module.css'
// import { useUserSelector } from "../../contexts/UserContext"

const initialValues = {
    title: "",
    otherAuthors: "",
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
    // const userState = useUserSelector('id');
    const [otherAuthors, setOtherAuthors] = useState([]);
    const [allName, setAllName] = useState([]);
    const [allType, setAllType] = useState([]);

    const [mainAuthor, setMainAuthor] = useState(undefined);
    const [firstAuthor, setFirstAuthor] = useState(undefined);
    const [correspondingAuthor, setCorrespondingAuthor] = useState(undefined);

    const [authors, setAuthors] = useState([]);
    const [weight, setWeight] = useState('');

    const [lock, setLock] = useState(0);
    const [authorLock, setAuthorLock] = useState(0);
    const [weightLock, setWeightLock] = useState(0);

    const schema = Yup.object().shape({
        title: Yup.string().required(t("form.validation.required")),
        otherAuthors: Yup.array(),
        authors: Yup.string().required(t("form.validation.required")),
        conference: Yup.string().required(t("form.validation.required")),
        issuedDate: Yup.date().max(new Date()),
        url: Yup.string(),
        numberOfPage: Yup.number(),
        typePublish: Yup.string(),
        benefit: Yup.number()
    })

    useEffect(() => {
        (async () => {
            const res = await GetAllTeacherName(GetItem(JWT, 'local'));
            if (res.status) {
                setAllName(res.data);
            }

            const res1 = await GetAllWeightTitles(GetItem(JWT, 'local'));
            if (res1.status) {
                setAllType(res1.data);
            }
        })()
    }, [])

    const onEdit = async (newData, data) => {
        newData['otherAuthors'] = otherAuthors ? otherAuthors : data['otherAuthors']
        newData['main_author'] = mainAuthor;
        newData['first_author'] = firstAuthor;
        newData['corresponding_author'] = correspondingAuthor;
        if (newData.status == LOADING_PUBLICATION) ToastInfo(t('user.teacher.publication.message.loading'))
        else if (newData.status == EXIST_PUBLICATION) ToastInfo(t('user.teacher.publication.message.exist'))
        else {
            const id = newData['id']
            delete newData['id'];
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
        if (data != null) newData['authors'] = authors ? authors : data['authors']
        const res = await CheckExistPublication(newData, GetItem(JWT, 'local'));
        if (res.status) {
            if (!res.data.isOwner) emitter.emit(ModalEvents.MESSAGE_MODAL, {
                'submit': onSubmitExsistPublication,
                'title': t('shared.message'),
                'param': newData,
                'subtitle': t('toasts.addExistPublication', { submit: t('button.add'), cancel: t("button.cancel") }),
                'submitButton': t('button.add')
            });
            else alert('bạn đã có công bố này');
        }
        else alert('khong ton tai')
    }

    const onCreate = async (newData, data) => {
        newData['otherAuthors'] = otherAuthors ? otherAuthors : (data && data['otherAuthors'] ? data['otherAuthors'] : [])
        newData['main_author'] = mainAuthor == undefined ? false : mainAuthor;
        newData['first_author'] = firstAuthor == undefined ? false : firstAuthor;
        newData['corresponding_author'] = correspondingAuthor == undefined ? false : correspondingAuthor;
        newData['authors'] = authors;
        newData['publication_weight_id'] = weight;
        delete newData['typePublish'];
        const res = await AddNewPublication(newData, GetItem(JWT, 'local'));
        if (res.status) {
            if (res.data.status == false && res.data.isOwner == false)
                emitter.emit(ModalEvents.MESSAGE_MODAL, {
                    'submit': onSubmitExsistPublication,
                    'title': t('shared.message'),
                    'param': res.data.publication,
                    'subtitle': t('toasts.addExistPublication', { submit: t('button.add'), cancel: t("button.cancel") }),
                    'submitButton': t('button.add')
                });
            else if (res.data.status == false && res.data.isOwner == true)
                ToastInfo("Bạn đã có công bố này");
            else {
                publicationDispatch({
                    'type': PublicationEvent.ON_CREATE_PUBLICATION,
                    'payload': res.data.publication
                })
                ToastSuccess(t('toasts.addSuccess'))
            }
        }
        else ToastError(res.data);
    }

    const onDestroy = () => {
        setOtherAuthors(null);
        setAuthors([]);
        setLock(0);
        setAuthorLock(0);
        setWeightLock(0);
    }

    const onButtonInputClick = (formik) => emitter.emit(ModalEvents.ADD_MODAL,
        {
            'data': formik.getFieldProps('otherAuthors')['value'],
            'submit': (value) => {
                setOtherAuthors(value);
            }
        })

    const onValueChanged = (args, flag) => {
        if (flag === 'first') setFirstAuthor(args.value);
        else if (flag === 'main') setMainAuthor(args.value);
        else if (flag === 'corres') setCorrespondingAuthor(args.value);
    }

    const displayAuthor = (formik) => {
        const check = formik.getFieldProps('first_author')['value']
        if (check !== undefined && lock === 0) setLock(1);
        if (lock === 1) {
            setMainAuthor(formik.getFieldProps('main_author')['value'])
            setFirstAuthor(formik.getFieldProps('first_author')['value'])
            setCorrespondingAuthor(formik.getFieldProps('corresponding_author')['value'])
            setLock(2);
        }

        return (
            <>
                <div className="col-span-3 flex">
                    <div className="flex-initial">
                        <CheckBox
                            value={mainAuthor}
                            onValueChanged={args => onValueChanged(args, 'main')}
                        />
                    </div>
                    <div className="flex-initial">{t('form.mainAuthor')}</div>
                </div>
                <div className="col-span-3 flex">
                    <div className="flex-initial">
                        <CheckBox
                            value={firstAuthor}
                            onValueChanged={args => onValueChanged(args, 'first')}
                        />
                    </div>
                    <div className="flex-initial">{t('modal.publication.firstAuthor')}</div>
                </div>
                <div className="col-span-3 flex">
                    <div className="flex-initial">
                        <CheckBox
                            value={correspondingAuthor}
                            onValueChanged={(args) => onValueChanged(args, 'corres')}
                        />
                    </div>
                    <div className="flex-initial">{t('modal.publication.correspondingAuthor')}</div>
                </div>
                <div className="col-span-3 flex">
                    <div className="flex-initial">
                        <CheckBox
                            disabled={true}
                            value={!firstAuthor && !correspondingAuthor}
                        />
                    </div>
                    <div className="flex-initial">{t('modal.publication.otherAuthor')}</div>
                </div>
            </>
        )
    }

    const onTagBoxvalueChanged = (data) => {
        setAuthors(data.value)
    }

    const displayTagBox = (formik) => {
        const arrayCheck = formik.getFieldProps('authors')['value'];
        if (isArray(arrayCheck) && authorLock === 0) setAuthorLock(1);
        if (authorLock === 1) {
            setAuthors(formik.getFieldProps('authors')['value']);
            setAuthorLock(2);
        }

        return (
            <div className="col-span-6">
                <span>{t('form.authors')}</span>
                <TagBox
                    className={styles.inputBorder}
                    dataSource={allName}
                    value={authors}
                    displayExpr="name"
                    searchEnabled={true}
                    acceptCustomValue={true}
                    onValueChanged={onTagBoxvalueChanged}
                />
            </div>
        )
    }

    const onSelectBoxValueChanged = (data) =>{
        setWeight(data.value);
    }

    const displayWeight = (formik) => {
        const arrayCheck = formik.getFieldProps('publication_weight_id')['value'];
        if (arrayCheck != undefined && weightLock === 0) setWeightLock(1);
        if (weightLock === 1) {
            setWeight(formik.getFieldProps('publication_weight_id')['value']);
            setWeightLock(2);
        }
        return (
            <SelectBox
                className="col-span-12"
                dataSource={allType}
                displayExpr="title"
                valueExpr="id"
                value={weight}
                onValueChanged={onSelectBoxValueChanged}
            />
        )
    }

    const displayOtherAuthor = (otherAuthor) => {
        let temp = '';
        const len = otherAuthor.length;
        if (len == 0) return temp;
        for (var i = 0; i < len - 1; i++)
            temp += otherAuthor[i] + ', ';
        temp += otherAuthor[len - 1];
        return temp;
    }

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
                        <div className="col-span-12 relative">
                            <Input
                                label={t("form.title")}
                                className="w-full"
                                placeholder={t('form.enterTitle')}
                                {...getFieldProps(formik, schema, "title")}
                            />
                            {formik.getFieldProps('status')['value'] &&
                                <AccuracyPoint
                                    className='inline-block absolute right-1.5 bottom-2.5'
                                    status={formik.getFieldProps('status')['value']} />}
                        </div>
                        {displayTagBox(formik)}
                        <ButtonInput
                            onClick={() => onButtonInputClick(formik)}
                            label={t("form.otherAuthor")}
                            className="col-span-6"
                            placeholder={t('form.enterOtherAuthor')}
                            options={allName}
                            value={otherAuthors ? displayOtherAuthor(otherAuthors) :
                                displayOtherAuthor(formik.getFieldProps('otherAuthors')['value'])}
                        />
                        {displayAuthor(formik)}
                        <Input
                            label={t("form.conference")}
                            className="col-span-6"
                            placeholder={t('form.enterConference')}
                            {...getFieldProps(formik, schema, "conference")}
                        />
                        <Input
                            label={t("form.url")}
                            className="col-span-6"
                            placeholder={t('form.enterUrl')}
                            {...getFieldProps(formik, schema, "url")}
                        />
                        {displayWeight(formik)}
                        <DateInput
                            label={t("form.issuedDate")}
                            className="col-span-4"
                            {...getFieldProps(formik, schema, "issuedDate")}
                        />
                        <Input
                            isText={false}
                            label={t("form.benefit")}
                            className="col-span-4"
                            placeholder={t('form.enterBenefit')}
                            {...getFieldProps(formik, schema, "benefit")}
                        />
                        <Input
                            isText={false}
                            label={t("form.numberOfPage")}
                            className="col-span-4"
                            placeholder={t('form.enterNumberOfPage')}
                            {...getFieldProps(formik, schema, "numberOfPage")}
                        />
                    </div>
                </DataModal>
            )}
        </Formik >
    )
}

export default memo(PublicationModal);

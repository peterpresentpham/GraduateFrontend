import React, { memo } from "react"
import { Formik } from "formik"
import { useTranslation } from "react-i18next"
import * as Yup from "yup"
import { getFieldProps } from "../../utils"
import ModalEvents from "../../constants/ModalEvents"
import DataModal from '../DataModal';

const initialValues = {
    title: "",
    awarder: "",
    date: "",
    summary: ""
}

const PublicationModal = () => {
    const { t } = useTranslation()

    const schema = Yup.object().shape({
        title: Yup.string().required(t("shared.forms.validation.required")),
        awarder: Yup.string().required(t("shared.forms.validation.required")),
        date: Yup.date().max(new Date()),
        summary: Yup.string()
    })

    return (
        <Formik
            validateOnBlur
            initialValues={initialValues}
            validationSchema={schema}
        >
            {(formik) => (
                <DataModal
                    name={t("builder.sections.award")}
                    path="publication"
                    event={ModalEvents.PUBLICATION_MODAL}
                >
                    <div>1111111111111111111111111111111111</div>
                </DataModal>
            )}
        </Formik>
    )
}

export default memo(PublicationModal);

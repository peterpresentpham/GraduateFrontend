import React, { memo, useContext, useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import ModalContext from "../../contexts/ModalContext"
import BaseModal from "../BaseModal"
import ModalEvents from "../../constants/ModalEvents"
import { JWT } from "../../constants/Common"
import { GetAllQuestion } from '../../api/question'
import { GetItem } from "../../Storages/ClientStorage"
import { v4 as uuidv4 } from 'uuid';
import { isArray } from "lodash"
import {ToastError} from '../../components/shared/CustomToast';

const RateModal = () => {
    const modalRef = useRef(null)
    const { t } = useTranslation()
    const [open, setOpen] = useState(false)
    const [data, setData] = useState(null)
    const [question, setQuestion] = useState(null)
    const [check, setCheck] = useState(null)
    const [loading, setLoading] = useState(false)

    const { emitter } = useContext(ModalContext)

    useEffect(() => {
        const unbind = emitter.on(ModalEvents.RATE_MODAL, (payload) => {
            setOpen(true)
            setData(payload)
        })
        return () => unbind()
    }, [emitter])

    useEffect(() => {
        (async () => {
            if (open) {
                const res = await GetAllQuestion(GetItem(JWT, 'local'));
                if (res.status) {
                    setQuestion(res.data);
                }
            }
        })();
    }, [open]);

    useEffect(() =>{
        if(isArray(question)) setCheck(new Array(question.length));
    }, [question])

    const handleClick = (index) =>{
        let _check = check;
        _check[index] = true;
        setCheck(_check);
    }

    const onSubmit = async () => {
        if(isArray(check)){
            let length = check.length;
            for(var i = 0; i < length; i++){
                if(!check[i]){
                    return ToastError('Trả lời đầy đủ các câu hỏi rồi gửi lại');
                }
            }
        }
        setLoading(true)
        setLoading(false)
        modalRef.current.handleClose()
    }

    const submitAction = (
        <>
            <button className="p-2 border-2 rounded flex-shrink-0 ml-2 bg-gray-300"
                type="submit" onClick={() => onSubmit()}>
                {loading ? t("button.loading") : t('shared.send')}
            </button>
        </>
    )

    const onDestroy = () => {
        setData(null)
    }

    return (
        <BaseModal
            ref={modalRef}
            action={submitAction}
            onDestroy={onDestroy}
            state={[open, setOpen]}
            title={'title'}
            style={{ width: '90%' }}
        >
            {question ? question.map((element, index) => {
                return (
                    <div id={uuidv4()}>
                        <p className="font-bold text-justify">
                            {`${t('shared.question')} ${index + 1}: `}
                            <span className="text-black">{`${element.title}?`}</span>
                        </p>
                        <p className="text-justify">
                            {element.answers.map((answer, i) => (
                                <>
                                    <input type="radio" name={element.title} value={answer.title} onClick={() => handleClick(index)} />
                                    <span for="male">{answer.title}</span><br />
                                </>
                            ))}
                        </p>
                    </div>
                )
            }) : null}
        </BaseModal>
    )
}

export default memo(RateModal)

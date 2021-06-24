import { Slide, toast } from 'react-toastify';
import { AiOutlineCheckCircle } from 'react-icons/ai';
import { GrCircleInformation, GrUpdate } from 'react-icons/gr';
import { VscError } from 'react-icons/vsc';
import React from 'react';

const toastConfig = {
    position: "top-right",
    autoClose: 2000,
    hideProgressBar: true,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
}

export const ToastSuccess = (text) => {
    toast(
        <div className="flex items-center">
            <AiOutlineCheckCircle color="green" size="30px" />
            <div className="ml-3">{text}</div>
        </div>, toastConfig);
}

export const ToastInfo = (text) => {
    toast(
        <div className="flex items-center">
            <GrCircleInformation color="blue" size="30px" />
            <div className="ml-3">{text}</div>
        </div>, toastConfig);
}

export const ToastUpdate = (text, toastId) => {
    toast.update(toastId, {
        position: "top-right",
        render:
            <div className="flex items-center">
                <GrUpdate color="blue" size="30px" />
                <div className="ml-3">{text}</div>
            </div>,
        progress: true,
        hideProgressBar: false,
        autoClose: 2000
    });
}

export const ToastConfig = () => {
    toast.configure({
        position: "top-right",
        role: 'alert',
        hideProgressBar: true,
        transition: Slide,
        closeButton: false,
        pauseOnFocusLoss: false,
        autoClose: 2000
    });
}

export const ToastError = (text) => {
    toast(
        <div className="flex items-center">
            <VscError color="red" size="30px" />
            <div className="ml-3">{text}</div>
        </div>, toastConfig)
}

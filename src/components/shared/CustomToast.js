import { Slide, toast } from 'react-toastify';

export const ToastSuccess = (text, autoClose = 2000) => {
    toast.success(text, {
        position: "top-right",
        autoClose: autoClose,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
    });
}

export const ToastInfo = (text, autoClose = 2000) => {
    toast.info(text, {
        position: "top-right",
        autoClose: autoClose,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined
    });
}

export const ToastUpdate = (text, toastId, autoClose = 2000) => {
    toast.update(toastId, {
        position: "top-right",
        render: text,
        progress: true,
        hideProgressBar: false,
        autoClose: autoClose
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
    });
}

export const ToastError = (text, autoClose = 2000) => {
    toast.error(text, {
        position: "top-right",
        render: text,
        progress: undefined,
        hideProgressBar: true,
        autoClose: autoClose
    })
}

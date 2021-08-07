import { Backdrop, Fade, Modal } from "@material-ui/core";
import { formatMessage } from "devextreme/localization";
import { isFunction } from "lodash";
import React, { forwardRef, memo, useImperativeHandle } from "react";
import { MdClose } from "react-icons/md";
import { handleKeyUp } from "../utils";
import * as styles from "./BaseModal.module.css";

const BaseModal = forwardRef(
  (
    {
      title,
      cancelTitle,
      state,
      children,
      extendAction,
      action,
      hideActions = false,
      onDestroy,
      style,
    },
    ref
  ) => {
    const [open, setOpen] = state;

    const handleClose = () => {
      setOpen(false);

      setTimeout(() => {
        isFunction(onDestroy) && onDestroy();
      }, 250);
    };

    useImperativeHandle(ref, () => ({ handleClose }));

    return (
      <Modal
        open={open}
        closeAfterTransition
        onClose={handleClose}
        className={styles.root}
        BackdropComponent={Backdrop}
      >
        <Fade in={open}>
          <div className={styles.modal} style={style == undefined ? {} : style}>
            <div className={styles.title}>
              <h2>{title}</h2>
              <MdClose
                size="18"
                tabIndex="0"
                onClick={() => handleClose()}
                onKeyUp={(e) => handleKeyUp(e, handleClose)}
              />
            </div>

            <div className={styles.body}>{children}</div>
            {!hideActions && (
              <div className={styles.actions}>
                <button
                  outline
                  className="p-2 border-2 rounded flex-shrink-0 ml-2 bg-gray-300 border-gray-300 focus:outline-none"
                  onClick={() => handleClose()}
                >
                  {cancelTitle ? cancelTitle : formatMessage("cancel")}
                </button>
                {extendAction}
                {action}
              </div>
            )}
          </div>
        </Fade>
      </Modal>
    );
  }
);

export default memo(BaseModal);

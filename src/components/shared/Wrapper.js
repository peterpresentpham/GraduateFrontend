import React, { memo, useEffect } from "react";
import { BASE_URL } from "../../constants/Common";
import ModalRegistrar from "../../modals/ModalRegistrar";
import BaseHelmet from "./BaseHelmet";
import { ToastConfig } from "./BaseToast";

const Wrapper = ({ children }) => {
  useEffect(() => {
    ToastConfig();
  }, []);

  return (
    <>
      <BaseHelmet>
        <html lang="en" />
        <meta
          name="description"
          content="A free and open source resume builder that’s built to make the mundane tasks of creating, updating and sharing your resume as easy as 1, 2, 3."
        />
        <meta
          property="og:url"
          content={`${BASE_URL.FRONTEND_ROOT_URL}/home`}
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:description"
          content="A free and open source resume builder that’s built to make the mundane tasks of creating, updating and sharing your resume as easy as 1, 2, 3."
        />
        <meta property="og:image" content="http://rxresu.me/images/share.png" />
      </BaseHelmet>
      {children}
      <ModalRegistrar />
    </>
  );
};

export default memo(Wrapper);

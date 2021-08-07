import cx from "classnames";
import React, { memo } from "react";
import { useTranslation } from "react-i18next";
import { handleKeyUp } from "../../../utils";
import * as styles from "./Button.module.css";

const Button = ({
  icon,
  onClick,
  children,
  className,
  isLoading,
  isDisabled = false,
  ...props
}) => {
  const { t } = useTranslation();
  const Icon = icon;

  return (
    <button
      disabled={isDisabled}
      onKeyUp={(e) => handleKeyUp(e, onClick)}
      onClick={isLoading ? undefined : onClick}
      className={cx(styles.container, className)}
      {...props}
    >
      {icon && <Icon size="14" />}
      {isLoading ? t("shared.buttons.loading") : children}
    </button>
  );
};

export default memo(Button);

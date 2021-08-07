import React, { memo, useEffect, useState } from "react";
import {
  AiOutlineCheckCircle,
  AiOutlineCloseCircle,
  AiFillEdit,
  AiOutlineHistory,
} from "react-icons/ai";
import { MdFiberNew, MdVisibility } from "react-icons/md";
import { BsFillSkipEndFill } from "react-icons/bs";
import {
  EDIT_PUBLICATION,
  EXIST_PUBLICATION,
  INACCURACY_PUBLICATION,
  LOADING_PUBLICATION,
  NEW_PUBLICATION,
  OK_PUBLICATION,
  PENDING_PUBLICATION,
} from "../../../constants/Common";
import { formatMessage } from "devextreme/localization";
import BaseTooltip from "./BaseTooltip";

const AccuracyPoint = ({ placement, className, status = OK_PUBLICATION }) => {
  const [display, setDisplay] = useState({
    color: "green",
    title: formatMessage("okPublication"),
    icon: <AiOutlineCheckCircle />,
  });

  useEffect(() => {
    if (status == OK_PUBLICATION)
      setDisplay({
        color: "green",
        title: formatMessage("okPublication"),
        status: "ok",
      });
    else if (status == NEW_PUBLICATION)
      setDisplay({
        color: "#03befc",
        title: formatMessage("newPublication"),
        status: "new",
      });
    else if (status == EDIT_PUBLICATION)
      setDisplay({
        color: "#03befc",
        title: formatMessage("editPublication"),
        status: "edit",
      });
    else if (status == EXIST_PUBLICATION)
      setDisplay({
        color: "#03befc",
        title: formatMessage("existPublication"),
        status: "exist",
      });
    else if (status == LOADING_PUBLICATION)
      setDisplay({
        color: "#03befc",
        title: formatMessage("loadingPublication"),
        status: "loading",
      });
    else if (status == INACCURACY_PUBLICATION)
      setDisplay({
        color: "red",
        title: formatMessage("inaccuracyPublication"),
        status: "inaccuracy",
      });
    else if (status == PENDING_PUBLICATION)
      setDisplay({
        color: "#34eb37",
        title: formatMessage("pendingPublication"),
        status: "pending",
      });
  }, [status]);
  return (
    <BaseTooltip
      className={className}
      title={display["title"]}
      placement={placement ? placement : "top"}
      arrow
    >
      <div
        className={className}
        style={{ color: `${display["color"]}`, marginLeft: "10px" }}
      >
        {display["status"] == "ok" && <AiOutlineCheckCircle size="30px" />}
        {display["status"] == "new" && <MdFiberNew size="30px" />}
        {display["status"] == "edit" && <AiFillEdit size="30px" />}
        {display["status"] == "exist" && <MdVisibility size="30px" />}
        {display["status"] == "loading" && <AiOutlineHistory size="30px" />}
        {display["status"] == "inaccuracy" && (
          <AiOutlineCloseCircle size="30px" />
        )}
        {display["status"] == "pending" && <BsFillSkipEndFill size="30px" />}
      </div>
    </BaseTooltip>
  );
};

export default memo(AccuracyPoint);

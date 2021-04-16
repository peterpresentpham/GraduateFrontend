import { FAILED, SUCCESS } from "../constants/Common"

export const ConvertStatus = (status) => {
    if (status == SUCCESS) return true;
    else if (status == FAILED) return false;
    else return status;
}
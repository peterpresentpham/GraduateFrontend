import { navigate } from "gatsby-link"
import React, { memo, useEffect } from "react"
import { useTranslation } from "react-i18next"
import { GetUserProfile } from "../../api/user"
import Admin from "../../components/admin/Admin"
import Landing from "../../components/landing/Landing"
import Wrapper from "../../components/shared/Wrapper"
import Student from "../../components/students/Student"
import Teacher from "../../components/teacher/Teacher"
import { ADMIN, HOME, JWT, PAGE, STUDENT, TEACHER } from "../../constants/Common"
import { AccuracyEvent, SwitchEvent, UserEvent } from "../../constants/ContextEvent"
import { useSwitchDispatch } from "../../contexts/SwitchContext"
import { useUserDispatch, useUserSelector } from "../../contexts/UserContext"
import { useAccuracyDispatch } from '../../contexts/AccuracyContext'
import { GetItem, SetItem } from "../../Storages/ClientStorage"
import { GetListAccuracies } from "../../api/accuracies"
import { ToastError } from "../../components/shared/CustomToast"

const Home = () => {
    const { t } = useTranslation();
    const user = useUserSelector();
    const userDispatch = useUserDispatch();
    const switchDispatch = useSwitchDispatch();
    const accuracyDispatch = useAccuracyDispatch();

    useEffect(() => {
        (async () => {
            const jwt = GetItem(JWT, 'local');
            if (jwt != undefined) {
                const result = await GetUserProfile(jwt);
                if (result.status) {
                    userDispatch({
                        'type': UserEvent.INIT_USER,
                        'payload': result.data
                    })
                    const page = GetItem(PAGE, 'local');
                    if (page == undefined) {
                        page = HOME;
                        SetItem(PAGE, HOME, 'local');
                    }
                    switchDispatch({
                        'type': SwitchEvent.INIT_PAGE,
                        'payload': { 'current': page }
                    })
                    if (result.data.role == ADMIN) {
                        const accuracies = await GetListAccuracies(jwt);
                        if (accuracies.status) {
                            accuracyDispatch({
                                'type': AccuracyEvent.INIT_ACCURACY,
                                'payload': accuracies.data
                            })
                        }
                        else ToastError('wrong');
                    }
                }
                else navigate('/app/login');
            }
            else navigate('/app/login');
        })();
    }, []);

    const handleDisplay = () => {
        if (user == undefined) return <Landing />
        else {
            if (user.role == STUDENT) return <Student />
            else if (user.role == TEACHER) return <Teacher />
            else if (user.role == ADMIN) return <Admin />
        }
    }

    return (
        <>
            <Wrapper>
                {/* <CustomHelmet title={t('page.home')} /> */}
                {handleDisplay()}
            </Wrapper>
        </>
    )
}

export default memo(Home)

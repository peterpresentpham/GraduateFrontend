import { navigate } from "gatsby-link"
import React, { memo, useState, useEffect } from "react"
import { useTranslation } from "react-i18next"
import { GetUserProfile } from "../../api/user"
import Admin from "../../components/admin/Admin"
import Landing from "../../components/landing/Landing"
import CustomHelmet from "../../components/shared/CustomHelmet"
import Student from "../../components/students/Student"
import Teacher from "../../components/teacher/Teacher"
import { ADMIN, HOME, JWT, STUDENT, TEACHER } from "../../constants/Common"
import { SwitchEvent } from "../../constants/ContextEvent"
import { useSwitchDispatch } from "../../contexts/SwitchContext"
import { useUserSelector } from "../../contexts/UserContext"
import { GetItem } from "../../Storages/ClientStorage"

const Home = () => {
    const { t } = useTranslation();
    const [user, setUser] = useState({});
    const userTest = useUserSelector('user');
    const switchDispatch = useSwitchDispatch();
    console.log(userTest);

    useEffect(() => {
        (async () => {
            const jwt = GetItem(JWT, 'local');
            if (jwt != undefined) {
                const result = await GetUserProfile(jwt);
                if (result.status) {
                    setUser(result.data.user);
                    switchDispatch({
                        'type': SwitchEvent.INIT_PAGE,
                        'payload': { 'current': HOME }
                    })
                }
                else navigate('/app/login');
            }
            else navigate('/app/login');
        })();
    }, []);

    const handleDisplay = () => {
        if (userTest == undefined) return <Landing />
        else {
            if (userTest.role == STUDENT) return <Student />
            else if (userTest.role == TEACHER) return <Teacher />
            else if (userTest.role == ADMIN) return <Admin />
        }
    }

    return (
        <>
            <CustomHelmet title={t('page.home')} />
            {handleDisplay()}
        </>
    )
}

export default memo(Home)

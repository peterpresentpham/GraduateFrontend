import { navigate } from "gatsby-link"
import React, { memo, useState, useEffect } from "react"
import { useTranslation } from "react-i18next"
import { ReAuth } from "../../api/user"
import Admin from "../../components/admin/Admin"
import Landing from "../../components/landing/Landing"
import CustomHelmet from "../../components/shared/CustomHelmet"
import Student from "../../components/students/Student"
import Teacher from "../../components/teacher/Teacher"
import { ANNOUNCEMENT, HOME, JWT } from "../../constants/Common"
import { SwitchEvent } from "../../constants/ContextEvent"
import { useSwitchDispatch } from "../../contexts/SwitchContext"
import { GetItem } from "../../Storages/ClientStorage"

const Home = () => {
    const { t } = useTranslation();
    const [user, setUser] = useState({});
    const switchDispatch = useSwitchDispatch();

    useEffect(() => {
        (async () => {
            const jwt = GetItem(JWT, 'local');
            if (jwt != undefined) {
                const result = await ReAuth(jwt);
                if (result.status) {
                    setUser(result.data.user);
                    switchDispatch({
                        'type': SwitchEvent.INIT_PAGE,
                        'payload': {'current': HOME}
                    })
                }
                else navigate('/app/login');
            }
            else navigate('/app/login');
        })();
    }, []);

    return (
        <>
            <CustomHelmet title={t('page.home')} />
            {user ? <Teacher user={user} /> : <Landing />}
        </>
    )
}

export default memo(Home)

import { navigate } from "gatsby-link"
import React, { memo, useState, useEffect } from "react"
import { useTranslation } from "react-i18next"
import { ReAuth } from "../../api/user"
import Landing from "../../components/landing/Landing"
import CustomHelmet from "../../components/shared/CustomHelmet"
import Student from "../../components/students/Student"
import { JWT } from "../../constants/Common"
import { GetItem } from "../../Storages/ClientStorage"

const Home = () => {
    const { t } = useTranslation();
    const [user, setUser] = useState({});

    useEffect(() => {
        (async () => {
            const jwt = GetItem(JWT, 'local');
            if (jwt != undefined) {
                const result = await ReAuth(jwt);
                if (result.status) setUser(result.data.user);
                else navigate('/app/login');
            }
            else navigate('/app/login');
        })();
    }, []);

    return (
        <>
            <CustomHelmet title={t('shared.home')} />
            {user ? <Student user={user} /> : <Landing />}
        </>
    )
}

export default memo(Home)

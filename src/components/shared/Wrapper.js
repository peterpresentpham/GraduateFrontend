import React, { memo, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { APP_NAME, BASE_URL } from '../../constants/Common';
import ModalRegistrar from '../../modals/ModalRegistrar';
import { ToastConfig } from './CustomToast';

const Wrapper = ({ children }) => {
	useEffect(() => {
		ToastConfig();
	}, []);

	return (
		<>
			<Helmet>
				<html lang="en" />
				<title>{APP_NAME}</title>
				<meta name="description" content="A free and open source resume builder that’s built to make the mundane tasks of creating, updating and sharing your resume as easy as 1, 2, 3." />
				<link rel="canonical" href={`${BASE_URL.FRONTEND_ROOT_URL}/home`} />
				<meta property="og:url" content={`${BASE_URL.FRONTEND_ROOT_URL}/home`} />
				<meta property="og:type" content="website" />
				<meta property="og:description" content="A free and open source resume builder that’s built to make the mundane tasks of creating, updating and sharing your resume as easy as 1, 2, 3." />
				<meta property="og:image" content="http://rxresu.me/images/share.png" />
			</Helmet>
			{children}
			<ModalRegistrar />
		</>
	);
};

export default memo(Wrapper);

import React, { memo } from 'react';
import { Helmet } from 'react-helmet';
import { APP_NAME } from '../../constants/Common';

const Wrapper = ({ children }) => {
	return (
		<>
			<Helmet>
				<html lang="en" />
				<title>{APP_NAME}</title>
				<meta
					name="description"
					content="A free and open source resume builder that’s built to make the mundane tasks of creating, updating and sharing your resume as easy as 1, 2, 3."
				/>
				<link rel="canonical" href={`http://localhost:8000/abc`} />
				<meta property="og:url" content={`http://localhost:8000/abc`} />
				<meta property="og:type" content="website" />
				<meta
					property="og:description"
					content="A free and open source resume builder that’s built to make the mundane tasks of creating, updating and sharing your resume as easy as 1, 2, 3."
				/>
				<meta property="og:image" content="http://rxresu.me/images/share.png" />
			</Helmet>
			{children}
		</>
	);
};

export default memo(Wrapper);

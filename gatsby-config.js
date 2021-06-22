require('dotenv').config();

module.exports = {
	flags: { PRESERVE_WEBPACK_CACHE: true },
	siteMetadata: {
		title: `HUST Evaluate`,
		description: `My Graduate project.`,
		author: `Phạm Hồng Phúc`,
	},
	plugins: [
		`gatsby-plugin-react-helmet`,
		{
			resolve: 'gatsby-plugin-eslint',
			options: {
				test: /\.js$|\.jsx$/,
				exclude: /(node_modules|.cache|public|_this_is_virtual_fs_path_)/,
				stages: ['develop'],
				options: {
					emitWarning: true,
					failOnError: false,
				},
			},
		},
		`gatsby-plugin-image`,
		{
			resolve: `gatsby-source-filesystem`,
			options: {
				name: `images`,
				path: `${__dirname}/src/images`,
			},
		},
		`gatsby-transformer-sharp`,
		`gatsby-plugin-sharp`,
		`gatsby-plugin-postcss`,
		{
			resolve: `gatsby-plugin-manifest`,
			options: {
				name: `HUST Evaluate`,
				short_name: `HUST Evaluate`,
				start_url: `/`,
				background_color: `#663399`,
				theme_color: `#663399`,
				display: `minimal-ui`,
				icon: `src/images/Logo_Hust.webp`,
			},
		},
		`gatsby-plugin-gatsby-cloud`,
		{
			resolve: "gatsby-plugin-firebase",
			options: {
				credentials: {
					apiKey: process.env.FIREBASE_APIKEY,
					authDomain: process.env.FIREBASE_AUTHDOMAIN,
					databaseURL: process.env.FIREBASE_DATABASEURL,
					projectId: process.env.FIREBASE_PROJECTID,
					storageBucket: process.env.FIREBASE_STORAGEBUCKET,
					messagingSenderId: process.env.FIREBASE_MESSAGINGSENDERID,
					appId: process.env.FIREBASE_APPID
				}
			}
		}
	],
}

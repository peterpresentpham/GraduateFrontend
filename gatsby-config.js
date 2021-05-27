require('dotenv').config();

module.exports = {
	flags: { PRESERVE_WEBPACK_CACHE: true },
	siteMetadata: {
		title: `Gatsby Default Starter`,
		description: `Kick off your next, great Gatsby project with this default starter. This barebones starter ships with the main Gatsby configuration files you might need.`,
		author: `@gatsbyjs`,
	},
	plugins: [
		`gatsby-plugin-react-helmet`,
		`gatsby-plugin-image`,
		{
			resolve: 'gatsby-plugin-load-script',
			options: {
				src: 'https://cdn3.devexpress.com/jslib/19.1.13/js/localization/dx.messages.de.js',
			}
		},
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
				name: `my web`,
				short_name: `my web`,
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
					apiKey: "AIzaSyCOZ6ThJNNO_D4BKK2QOW3yQeQcKBEpHGE",
					authDomain: "graduate-4dd37.firebaseapp.com",
					databaseURL: "https://graduate-4dd37-default-rtdb.firebaseio.com/",
					projectId: "graduate-4dd37",
					storageBucket: "graduate-4dd37.appspot.com",
					messagingSenderId: "187744741407",
					appId: "1:187744741407:web:f3728bfbd4e4425e158d2a"
				}
			}
		}
	],
}

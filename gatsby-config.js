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
		// {
		// 	resolve: 'gatsby-plugin-eslint',
		// 	options: {
		// 		test: /\.js$|\.jsx$/,
		// 		exclude: /(node_modules|.cache|public|_this_is_virtual_fs_path_)/,
		// 		stages: ['develop'],
		// 		options: {
		// 			emitWarning: true,
		// 			failOnError: false,
		// 		},
		// 	},
		// },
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
	],
}

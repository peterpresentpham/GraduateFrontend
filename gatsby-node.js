exports.onCreateWebpackConfig = ({ stage, actions, getConfig, loaders }) => {
    if (stage === 'build-javascript' || stage === 'develop') {
        const config = getConfig();

        const miniCss = config.plugins.find(
            (plugin) => plugin.constructor.name === 'MiniCssExtractPlugin'
        );

        if (miniCss) {
            miniCss.options.ignoreOrder = true;
        }

        actions.replaceWebpackConfig(config);
    }
}
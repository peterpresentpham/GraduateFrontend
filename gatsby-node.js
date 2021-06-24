exports.onCreateWebpackConfig = ({ stage, actions, getConfig, loaders }) => {
    console.log(stage);
    if (stage == 'build-javascript') {
        const config = getConfig();
        const miniCss = config.plugins.find(
            (plugin) => plugin.constructor.name === 'MiniCssExtractPlugin'
        );
        if (miniCss) miniCss.options.ignoreOrder = true;
        actions.replaceWebpackConfig(config);
    }
}
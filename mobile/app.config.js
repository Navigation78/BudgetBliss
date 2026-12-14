module.exports = ({ config }) => ({
    ...config,
    plugins: [...(config.plugins ?? []), './plugins/withFirebaseBom'],
    android: {
        ...config.android,
        googleServicesFile:
            process.env.GOOGLE_SERVICES_JSON ?? './google-services.json',
    },
});

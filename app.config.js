import 'dotenv/config';

export default ({ config }) => ({
    ...config,
    android: {
        ...config.android,
        googleServicesFile: process.env.GOOGLE_SERVICES_JSON_PATH || "./google-services.json"
    },
    extra: {
        ...config.extra,
        eas: {
            projectId: "f26942cf-5a46-4f3e-b07c-e6780793be4d"
        }
    }
});

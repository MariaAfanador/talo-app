declare module 'react-native-config' {
  export interface NativeConfig {
    API_URL: string;
    API_URL_ANDROID: string;
    APP_ID: string;
    VERSION_CODE: string;
    VERSION_NAME: string;
    GOOGLE_WEB_CLIENT_ID: string;
    GOOGLE_IOS_CLIENT_ID: string;
    GOOGLE_SCOPES: string;
  }

  export const Environment: NativeConfig;
  export default Environment;
}

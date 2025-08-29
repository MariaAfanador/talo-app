import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Keychain from 'react-native-keychain';
import {TStorageType, TTokens} from '../types/secureStorage.type';

export class SecureStorageService {
  static async saveItem(
    key: string,
    value: string,
    type: TStorageType = 'normal',
  ): Promise<void> {
    if (type === 'secure') {
      await Keychain.setGenericPassword(key, value, {
        service: key,
      });
    } else {
      await AsyncStorage.setItem(key, value);
    }
  }

  static async getItem(
    key: string,
    type: TStorageType = 'normal',
  ): Promise<string | null> {
    if (type === 'secure') {
      const credentials = await Keychain.getGenericPassword({service: key});
      return credentials ? credentials.password : null;
    }
    return await AsyncStorage.getItem(key);
  }

  static async deleteItem(
    key: string,
    type: TStorageType = 'normal',
  ): Promise<void> {
    if (type === 'secure') {
      await Keychain.resetGenericPassword({service: key});
    } else {
      await AsyncStorage.removeItem(key);
    }
  }

  static async clearAll(): Promise<void> {
    await AsyncStorage.clear();
    await Keychain.resetGenericPassword();
  }

  static async setTokens(
    accessToken: string,
    refreshToken: string,
  ): Promise<void> {
    await this.saveItem('accessToken', accessToken, 'secure');
    await this.saveItem('refreshToken', refreshToken, 'secure');
  }

  static async getTokens(): Promise<TTokens> {
    const accessToken = await this.getItem('accessToken', 'secure');
    const refreshToken = await this.getItem('refreshToken', 'secure');
    return {accessToken, refreshToken};
  }

  static async clearAllTokens(): Promise<void> {
    await this.deleteItem('accessToken', 'secure');
    await this.deleteItem('refreshToken', 'secure');
  }
}

import {ISignInResponse} from '@/features/auth/interfaces/signIn.interface';

export interface IAuthState {
  loading: boolean;
  isLoggedIn: boolean;
  email: string | null;
  signIn: (params: ISignInResponse) => Promise<void>;
  signOut: () => Promise<void>;
  tryAutoSignIn: () => Promise<void>;
}

export interface IAuthMe {
  email: string;
}

import {MESSAGES} from '@/shared/constants/messages.constant';

export class GoogleNoIDTokenReceivedException extends Error {
  constructor(message = 'No ID token recibido') {
    super(message);
  }
}

export class NoTokensException extends Error {
  constructor(message = MESSAGES.ERROR.NO_TOKENS) {
    super(message);
  }
}

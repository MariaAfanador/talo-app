import {z} from 'zod';
import {signInDto} from '../dtos/signIn.dto';

export type TSignInDto = z.infer<typeof signInDto>;

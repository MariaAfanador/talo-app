import {z} from 'zod';
import {signUpDto} from '../dtos/signUp.dto';

export type TSignUpDto = z.infer<typeof signUpDto>;

import {z} from 'zod';

export const signInDto = z.object({
  email: z
    .string()
    .min(1, 'Requerido')
    .email('Correo electrónico incorrecto')
    .transform(email => email.toLowerCase()),
  password: z.string().min(1, 'Requerido'),
});

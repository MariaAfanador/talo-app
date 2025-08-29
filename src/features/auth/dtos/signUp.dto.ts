import {z} from 'zod';
import {REGEX} from '@/shared/constants/regex.constant';

export const signUpDto = z.object({
  name: z
    .string()
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .max(50, 'El nombre no puede tener más de 50 caracteres')
    .regex(
      REGEX.LETTER_AND_SPACE,
      'El nombre solo puede contener letras y espacios',
    ),
  lastName: z
    .string()
    .min(2, 'El apellido debe tener al menos 2 caracteres')
    .max(50, 'El apellido no puede tener más de 50 caracteres')
    .regex(
      REGEX.LETTER_AND_SPACE,
      'El apellido solo puede contener letras y espacios',
    ),
  email: z
    .string()
    .min(1, 'Requerido')
    .email('Correo electrónico incorrecto')
    .transform(email => email.toLowerCase()),
  password: z
    .string()
    .min(8, 'Debe tener al menos 8 caracteres')
    .regex(
      REGEX.PASSWORD,
      'Debe incluir al menos una mayúscula, una minúscula, un número y un carácter especial',
    ),
});

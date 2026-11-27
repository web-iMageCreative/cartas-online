import { useState } from 'react';
import { Paper, Title, Stack, TextInput, Button } from '@mantine/core';
import { useForm } from '@mantine/form';
import { AuthService } from './AuthService';
import { NotificationService } from '../../shared/NotificationService';
import { theme } from '../../theme/theme';
import { IconArrowAutofitLeft } from '@tabler/icons-react';

export default function ForgotPassword() {
   const [loading, setLoading] = useState(false);
   const form = useForm({
      initialValues: {
         email: '',
      },
      validate: {
         email: (value) => {
            if (!value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
               return 'Ingrese un email válido';
            }
            return null;
         },
      },
      validateInputOnChange: ['email'],
   });

   const handleSubmit = async (values) => {
      const validation = form.validate();
      if (validation.hasErrors) {
         return;
      }

      setLoading(true);

      try { 
         const result = await AuthService.forgotPassword(values.email);
         if (result.success) {
            NotificationService.success('Se ha enviado un correo electrónico con instrucciones para restablecer la contraseña.', {
               title: 'Correo de recuperación enviado',
            });
         } else {
            NotificationService.error('Error al enviar el correo de recuperación de contraseña: ' + result.message, {
               title: 'Error al solicitar recuperación de contraseña',
            });
         }
      } catch (error) {
         NotificationService.error(error.message, {
            title: 'Error',
         });
         console.error('Error:', error);
      } finally {
         setLoading(false);
      }
   }

   return (
      <Paper withBorder mx="8px" shadow="md" p={30} radius="md" style={{ width: 420 }}>
         <Title ff='Lobster, sans-serif' order={2} fw={500} ta="center" mb="xs">
            Kamarero.es
         </Title>
         <Title order={3} c="dimmed" ta="center" mb="lg">
            Recuperar contraseña
         </Title>

         <form onSubmit={form.onSubmit(handleSubmit)}>
            <Stack gap="md">
               <TextInput
                  label="Email"
                  placeholder="tu@email.com"
                  {...form.getInputProps('email')}
               />
               <Button 
                  variant='filled'
                  type="submit" 
                  loading={loading} 
                  disabled={!form.isValid()} 
                  fullWidth
                  c={theme.colors.brand[3]}
               >
                  Recuperar contraseña
               </Button>
               <Button component='a' href="/login" variant="subtle" fullWidth>
                  <IconArrowAutofitLeft />
                  Volver al inicio de sesión
               </Button>
            </Stack>
         </form>
      </Paper>
   );
}
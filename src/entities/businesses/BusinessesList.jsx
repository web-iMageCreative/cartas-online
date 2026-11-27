import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useDisclosure } from '@mantine/hooks';
import { Container, Title, Stack,  LoadingOverlay,  Group,  Button,  Text,  Modal } from '@mantine/core';
import { IconFilePlus } from '@tabler/icons-react';
import BusinessesService from './BusinessesService';
import { NotificationService } from '../../shared/NotificationService';
import { AuthService } from '../users/AuthService';
import BusinessCard from './BusinessCard';

export default function BusinessesList() {
  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [opened, { open, close }] = useDisclosure(false);
  const userData = AuthService.getCurrentUser();

  useEffect(() => {
    const fetchBusinesses = async () => {
      setLoading(true);
      
      await BusinessesService.listBusinesses(userData.id)
        .then((data) => setBusinesses(data))
        .catch((error) => NotificationService.error(error.message, { title: 'Error cargando negocios' }))
        .finally(() => setLoading(false));
    };

    fetchBusinesses();
  }, []);

  const handleOpen = (id) => {
    setSelectedId(id);
    open();
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      await BusinessesService.deleteBusiness(selectedId);
      setBusinesses((prev) => prev.filter((b) => b.id !== selectedId));
      close();
    } catch (error) {
      NotificationService.error(error.message, { title: 'Error eliminando negocio' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container p={0} w={{base: "100%", sm:'auto'}} pos="relative">
      <LoadingOverlay visible={loading} zIndex={1000} overlayProps={{ backgroundOpacity: 0, blur: 2 }} />
       
      <Title order={3} c="custom.0" ta="center" mb="lg">
        Mis negocios
      </Title>
      
      <Button
        component={Link}
        to="/negocios/crear"
        bg="custom.5"
        mb="xl"
        variant="outline"
        fullWidth
        leftSection={<IconFilePlus size={18} />}
        ta="center"
        fz="xs"
      >
        Crear nuevo negocio
      </Button>
      
      <Stack gap="md">
        {businesses.map((business) => (
          <BusinessCard key={business.id} business={business} handleOpen={handleOpen} />
        ))}
      </Stack>

      <Modal opened={opened} onClose={close} title="Confirmar eliminación" centered>
        <Text size="sm">¿Estás seguro de que deseas eliminar este negocio?</Text>
        <Group mt="md" justify="flex-end">
          <Button variant="default" onClick={close}>Cancelar</Button>
          <Button color="red" onClick={handleDelete}>Eliminar</Button>
        </Group>
      </Modal>
    </Container>
  );
}
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Container, LoadingOverlay, Stack, Text, Title } from '@mantine/core';
import { NotificationService } from '../../shared/NotificationService';
import { ReturnButton } from '../../shared/ReturnButton';
import BusinessesServices from './BusinessesService';
import MenuList from '../menus/MenusList';
import BusinessCard from './BusinessCard';

export default function Business() {
  const { business_slug } = useParams();
  const [business, setBusiness] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadBusiness = async () => {
      setLoading(true);

      await BusinessesServices.getBusinessBySlug(business_slug)
        .then((data) => setBusiness(data))
        .catch((error) => {
          NotificationService.error(error.message, { title: 'Error al cargar negocio' });
          navigate('/negocios');
        })
        .finally(() => setLoading(false));
    };

    if (business_slug) loadBusiness();
  }, [business_slug]);

  if (!business) {
    return (
      <Container p={0} maw="450" pos="relative">
        <LoadingOverlay visible={loading} zIndex={1000} overlayProps={{ backgroundOpacity: 0, blur: 2 }} />
        <Text>No se encontró el negocio.</Text>
      </Container>
    );
  }

  return (
    <Container p={0} w='100%' pos="relative">
      <LoadingOverlay visible={loading} zIndex={1000} overlayProps={{ backgroundOpacity: 0, blur: 2 }} />
      <ReturnButton url="/negocios"/>

      <Title order={2} c="custom.0" ta="center" mb="lg">{business.name} </Title>
      <Stack gap="md" mb="xl">
        <BusinessCard business={business} actions={false}/>
      </Stack>
      
      <MenuList businessSlug={business.slug} />
    </Container>
  );
}
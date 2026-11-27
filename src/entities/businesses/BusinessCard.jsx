import {
  Group, 
  Text, 
  Box, 
  Card,
  Avatar,
  Flex,
  Image,
  UnstyledButton
} from '@mantine/core';
import { Link } from 'react-router-dom';
import { IconTrash, IconEdit, IconEye, IconMail, IconPhone, IconMapPin } from '@tabler/icons-react';

export default function BusinessCard({ business, handleOpen, actions=true }) {

  return (
    <Card key={business.id} shadow="sm" padding="lg" withBorder>
      <Card.Section pos="relative">
        <Group justify='center' align='center'>
          <Image
            src={business.cover_image || '/src/assets/imgs/business-dummy.jpg'}
            height={160}
            alt={business.name || 'Portada'}
          />
          { ! business.cover_image && ( <Text style={{textTransform: 'uppercase', letterSpacing:'5px'}} c="custom.1" pos="absolute">{business.name}</Text> )}
        </Group>
      </Card.Section>

      <Group justify="end" mt={-40} mb={-40} direction>
        {business.logo ? (<Avatar size="xl" src={business.logo} />) : (<Avatar color="custom.2" size="xl" styles={{ placeholder: { fontSize: '1rem' } }} name={business.name} />)}
      </Group>

      <Box mt="lg" mb="lg">
        <Text mb="sm" fz={{base: 'md', sm: 'lg'}} fw={500}>{business.name}</Text>
        <Text mb="lg" fz={{base: 'sm', sm: 'md'}} c="dimmed">
          {business.description}
        </Text>
        <Flex align="start" gap='20px' justify={{base: 'space-around'}} wrap={{base: 'wrap'}} direction='row'>
          <Text textWrap='nowrap' ta="center" fz="xs" fw={400}><IconMail /><br />{business.email}</Text>
          <Text textWrap='nowrap' ta="center" fz="xs" fw={400}><IconPhone /><br />{business.phone}</Text>
          <Text textWrap='pretty' ta="center" fz="xs" fw={400}><IconMapPin /><br />{business.address}</Text>
        </Flex>
      </Box>
      
      {actions && (
        <Card.Section bg="custom.5">
          <Group justify="space-around" mt="md" mb="md" ml="xl" mr="xl">
            <UnstyledButton ta="center" fz="xs" component={Link} to={'/' + business.slug + '/'}><IconEye /><br/>Ver</UnstyledButton>
            <UnstyledButton ta="center" fz="xs" component={Link} to={'/' + business.slug + '/editar'}><IconEdit /><br/>Editar</UnstyledButton>
            <UnstyledButton ta="center" fz="xs" onClick={() => handleOpen(business.id)}><IconTrash /><br/>Eliminar</UnstyledButton>
          </Group>
        </Card.Section>          
      )}
    </Card>
  )
}
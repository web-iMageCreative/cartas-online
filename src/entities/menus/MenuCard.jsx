import { useEffect, useState } from 'react';
import {
  Box,
  Group, 
  Text, 
  Stack, 
  Paper,
  Avatar,
  Tooltip
} from '@mantine/core';

export default function MenuCard({ item }) {
  const [imageSrc, setImageSrc] = useState(null);

  useEffect( () => {
    const resultImage = async (value) => setImageSrc(value);

    if (!item.image) {
      resultImage(null);
      return;
    }

    if (item.image instanceof File) {
      const objectUrl = URL.createObjectURL(item.image);
      resultImage(objectUrl);
      return () => URL.revokeObjectURL(objectUrl);
    }

    resultImage(item.image);
  }, [item.image]);

  return (
    <Paper
    radius={0}
      p="sm"
      style={{ 
        background: 'white',
        borderBottom: '1px solid #d4d4d4',
        backdropFilter: 'blur(8px)'
      }}
    >
      <Group justify="space-between" align="center" wrap="nowrap" gap="sm">
        {imageSrc && (
          <Avatar 
            src={imageSrc} 
            alt={item.name} 
            radius="50%"
            size={65}
            bd={'1px solid #00000044'}
            style={{ 
              boxShadow: '4px 4px 4px #00000044' 
            }}
          />
        )}

        <Stack gap={5} ta='left' flex={'1 1 80%'}>
          
          <Group justify='space-between' align='center' wrap='nowrap'>
            <Box flex={'1 1 50%'}>
              <Text fw={600} fz={13} c="custom.4" truncate>
                {item.name}
              </Text>
              
              {item.description && (
                <Text 
                  fz="xs" 
                  c="custom.3" 
                  lh="1.3" 
                  mt={4} 
                  style={{ 
                    display: '-webkit-box', 
                    WebkitLineClamp: 2, 
                    WebkitBoxOrient: 'vertical', 
                    overflow: 'hidden' 
                  }}
                >
                  {item.description}
                </Text>
              )}
            </Box>

            <Box flex={'1 1 50%'}>
              {!item.variations.length > 0 && item.price !== undefined && item.price !== null && (
                <Group gap={8} wrap="wrap" justify='end'>
                  <Text color="teal" c="custom.4" fz={11}>{item.price} €</Text>
                </Group>
              )}
              {/* CONDICIONAL: Si tiene variaciones, se renderizan aquí abajo */}
              {item.variations.length > 0 && (
                <Group gap={8} wrap="wrap" justify='end'>
                  {item.variations.map((variant, index) => (
                    <Text key={variant.id || index} c="custom.4" fz={11} mr="sm">
                      <strong>{variant.name}</strong><br/> {variant.price} €
                    </Text>
                  ))}
                </Group>
              )}
            </Box>
          </Group>

          {Array.isArray(item.allergens) && item.allergens.length > 0 && (
            <Group gap={6} mt="xs">
              {item.allergens.map((allergen) => (
                <Tooltip key={allergen.id || allergen.name} label={allergen.name} withArrow position="bottom">
                  <img src={allergen.icon} alt={allergen.name} width="20" height="20" style={{filter: 'brightness(.9) contrast(1.2) saturate(1.15)'}}/>
                </Tooltip>
              ))}
            </Group>
          )}
        </Stack>
      </Group>
    </Paper>
  );
}
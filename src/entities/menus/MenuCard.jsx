import { useEffect, useState } from 'react';
import {
  Group, 
  Text, 
  Box, 
  Paper,
  Badge,
  Avatar,
  Tooltip
} from '@mantine/core';

export default function MenuCard({ item }) {
  const [imageSrc, setImageSrc] = useState(null);

  useEffect( () => {
    const resultImage = async (value) => {
      setImageSrc(value);
    }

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
      radius="lg" 
      p="sm" 
      style={{ 
        backgroundColor: 'rgba(15, 23, 42, 0.75)', 
        border: '1px solid rgba(255, 255, 255, 0.07)',
        backdropFilter: 'blur(8px)'
      }}
    >
      <Group justify="space-between" align="flex-start" wrap="nowrap" gap="sm">
        {imageSrc && (
          <Avatar 
            src={imageSrc} 
            alt={item.name} 
            radius="md" 
            size={64} 
            style={{ flexShrink: 0 }}
          />
        )}

        <Box style={{ flex: 1, overflow: 'hidden' }}>
          <Group justify="space-between" align="baseline" wrap="nowrap" gap="xs">
            <Text fw={600} size="sm" c="white" truncate>
              {item.name}
            </Text>
            <Badge 
              variant="filled" 
              color="teal" 
              size="md" 
              radius="sm"
              style={{ fontWeight: 700 }}
            >
              {item.price} €
            </Badge>
          </Group>

          {item.description && (
            <Text 
              fz="xs" 
              c="dimmed" 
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

          {Array.isArray(item.allergens) && item.allergens.length > 0 && (
            <Group gap={6} mt="xs">
              {item.allergens.map((allergen) => (
                <Tooltip key={allergen.id || allergen.name} label={allergen.name} withArrow position="bottom">
                  <img src={allergen.icon} alt={allergen.name} width="16" height="16" style={{ opacity: 0.8 }} />
                </Tooltip>
              ))}
            </Group>
          )}
        </Box>
      </Group>
    </Paper>
  );
}
import React from 'react';
import { useWebRTC } from '../../hooks/useWebRTC';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  Button,
  Group,
  Title,
  Container,
  Alert,
  Paper,
} from '@mantine/core';
import { 
  IconMicrophone, 
  IconMicrophoneOff, 
  IconAlertCircle, 
  IconArrowLeft 
} from '@tabler/icons-react';

const VideoRoom = ({ taskId }) => {
  const { localVideoRef, isMuted, hasCamera, toggleMute } = useWebRTC();
  const navigate = useNavigate();

  const handleBackToTasks = () => {
    navigate('/');
  };

  if (!hasCamera) {
    return (
      <Container size="sm">
        <Button
          leftSection={<IconArrowLeft size="1rem" />}
          onClick={handleBackToTasks}
          variant="subtle"
          color="gray"
          mb="md"
        >
          Назад к задачам
        </Button>
        
        <Alert icon={<IconAlertCircle size="1rem" />} title="Ошибка доступа" color="red">
          Не удалось получить доступ к камере. Проверьте разрешения браузера.
        </Alert>
      </Container>
    );
  }

  return (
    <Container size="sm" py="xl">
      <Button
        leftSection={<IconArrowLeft size="1rem" />}
        onClick={handleBackToTasks}
        variant="subtle"
        color="gray"
        mb="xl"
      >
        Назад к задачам
      </Button>

      <Title order={1} mb="xl" ta="center">
        Видео-комната задачи #{taskId}
      </Title>
      
      <Card shadow="sm" padding="lg" radius="md" withBorder>
        <Paper withBorder radius="md" mb="md" style={{ overflow: 'hidden' }}>
          <video
            ref={localVideoRef}
            autoPlay
            muted
            playsInline
            style={{
              width: '100%',
              height: '300px',
              objectFit: 'cover',
              display: 'block',
              backgroundColor: '#f0f0f0'
            }}
          />
        </Paper>
        
        <Group justify="center">
          <Button
            leftSection={isMuted ? 
              <IconMicrophoneOff size="1rem" /> : 
              <IconMicrophone size="1rem" />
            }
            onClick={toggleMute}
            color={isMuted ? 'red' : 'blue'}
            variant="filled"
            size="md"
          >
            {isMuted ? 'Включить звук' : 'Выключить звук'}
          </Button>
        </Group>
      </Card>
    </Container>
  );
};

export default VideoRoom;
import React, { useEffect } from 'react';
import { useTasksStore } from '../../store/tasksStore';
import { Link } from 'react-router-dom';
import {
  Card,
  Text,
  Button,
  Group,
  LoadingOverlay,
  Title,
  Container,
  Box,
  Notification
} from '@mantine/core';
import { IconAlertCircle, IconVideo, IconCheck } from '@tabler/icons-react';

const TaskList = () => {
  const { tasks, loading, error, fetchTasks } = useTasksStore();

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  if (loading) {
    return (
      <Container size="md">
        <LoadingOverlay visible={true} />
      </Container>
    );
  }

  return (
    <Container size="lg" py="xl">
      <Title order={1} mb="xl" ta="center">
        Список задач
      </Title>
      
      {error && (
        <Notification 
          icon={<IconAlertCircle size="1rem" />} 
          color="yellow" 
          title="Внимание" 
          mb="md"
        >
          Используются локальные данные: {error}
        </Notification>
      )}
      
      <Box style={{ display: 'grid', gap: '16px' }}>
        {tasks.map((task) => (
          <Card key={task.id} shadow="sm" padding="lg" radius="md" withBorder>
            <Group justify="space-between" mb="xs">
              <Text fw={500}>Задача #{task.id}</Text>
              <Group gap="xs">
                {task.completed && (
                  <IconCheck size="1rem" color="green" />
                )}
                <Text
                  size="sm"
                  c={task.completed ? 'green' : 'orange'}
                  fw={500}
                >
                  {task.completed ? 'Выполнена' : 'В процессе'}
                </Text>
              </Group>
            </Group>
            
            <Text size="sm" c="dimmed" mb="md">
              {task.title}
            </Text>
            
            <Button
              component={Link}
              to={`/video-room/${task.id}`}
              leftSection={<IconVideo size="1rem" />}
              variant="light"
              color="blue"
              fullWidth
            >
              Перейти к видео-комнате
            </Button>
          </Card>
        ))}
      </Box>
    </Container>
  );
};

export default TaskList;
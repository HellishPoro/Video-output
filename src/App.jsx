import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MantineProvider } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import TasksPage from './pages/TasksPage/TasksPage';
import VideoRoomPage from './pages/VideoRoomPage/VideoRoomPage';

function App() {
  return (
    <MantineProvider
      theme={{
        colorScheme: 'light',
        primaryColor: 'blue',
      }}
      withGlobalStyles
      withNormalizeCSS
    >
      <Notifications position="top-right" />
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<TasksPage />} />
            <Route path="/video-room/:taskId" element={<VideoRoomPage />} />
          </Routes>
        </div>
      </Router>
    </MantineProvider>
  );
}

export default App;
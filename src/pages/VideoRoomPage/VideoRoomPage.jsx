import React from 'react';
import { useParams } from 'react-router-dom';
import VideoRoom from '../../components/VideoRoom/VideoRoom';

const VideoRoomPage = () => {
  const { taskId } = useParams();
  
  return <VideoRoom taskId={taskId} />;
};

export default VideoRoomPage;
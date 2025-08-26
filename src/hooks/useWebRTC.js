import { useState, useRef, useEffect } from 'react';

export const useWebRTC = () => {
  const [isMuted, setIsMuted] = useState(false);
  const [hasCamera, setHasCamera] = useState(true);
  const localVideoRef = useRef(null);
  const localStreamRef = useRef(null);

  useEffect(() => {
    const initCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });
        
        localStreamRef.current = stream;
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = stream;
        }
        setHasCamera(true);
      } catch (error) {
        console.error('Error accessing media devices:', error);
        setHasCamera(false);
      }
    };

    initCamera();

    return () => {
      if (localStreamRef.current) {
        localStreamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const toggleMute = () => {
    if (localStreamRef.current) {
      const audioTracks = localStreamRef.current.getAudioTracks();
      audioTracks.forEach(track => {
        track.enabled = !track.enabled;
      });
      setIsMuted(!isMuted);
    }
  };

  return {
    localVideoRef,
    isMuted,
    hasCamera,
    toggleMute,
  };
};
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
} from 'react-native';
import { useSpeechRecognitionEvent, ExpoSpeechRecognitionModule } from 'expo-speech-recognition';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import { useTheme } from '../context/ThemeContext';
import { s, vs, fs, Fonts } from '../constants/constant';
import { audioPermission } from '../services/permissions/audioPermission'; 

const VoiceModal = ({ visible, onClose, onResult }) => {
  // guard against missing theme (incorrect import or provider issue)
  const theme = useTheme();
  const { colors = {} } = theme || {};
  const [status, setStatus] = useState('Initializing...');
  const [transcript, setTranscript] = useState('');
  
  // Animation values
  const scale = useSharedValue(1);
  const opacity = useSharedValue(0.3);

  // --- EVENTS HANDLERS ---
  useSpeechRecognitionEvent('start', () => setStatus('Listening...'));
  useSpeechRecognitionEvent('end', () => setStatus('Processing...'));
  
  useSpeechRecognitionEvent('result', (event) => {
      const text = event.results[0]?.transcript;
      if (text) {
          setTranscript(text);
          if (event.isFinal) {
             onResult(text);
             // Do not close here immediately, let the parent handle it
          }
      }
  });

  useSpeechRecognitionEvent('error', (event) => {
      console.log("Voice Error:", event.error);
      // SPECIFIC FIX: specific logic for 'no-speech'
      if (event.error === 'no-speech') {
          setStatus('Did not hear anything. Tap to try again.');
          stopRecording();
      } else {
          setStatus('Error: ' + event.error);
      }
      // DO NOT CALL onClose() HERE. Keep modal open so user sees the error.
  });

  // --- LIFECYCLE ---
  useEffect(() => {
    if (visible) {
      startRecording();
      startAnimation();
    } else {
      stopRecording();
      cancelAnimation();
      setTranscript(''); // Reset text when closed
      setStatus('Initializing...');
    }
  }, [visible]);

  const startRecording = async () => {
    setTranscript('');
    setStatus('Listening...');
    try {
      const hasPermission = await audioPermission();
      if (!hasPermission) {
          setStatus('Permission Denied');
          return;
      }

      ExpoSpeechRecognitionModule.start({
        lang: "en-US",
        interimResults: true,
        maxAlternatives: 1,
      });
    } catch (e) {
      console.error("Start Error:", e);
      setStatus('Failed to start');
    }
  };

  const stopRecording = () => {
    try {
        ExpoSpeechRecognitionModule.stop();
    } catch(e) {}
  };

  const handleRetry = () => {
      startRecording();
      startAnimation();
  };

  // --- ANIMATIONS ---
  const startAnimation = () => {
    scale.value = withRepeat(
      withSequence(withTiming(1.5, { duration: 1000 }), withTiming(1, { duration: 1000 })),
      -1, true
    );
    opacity.value = withRepeat(
      withSequence(withTiming(0.1, { duration: 1000 }), withTiming(0.3, { duration: 1000 })),
      -1, true
    );
  };

  const cancelAnimation = () => {
    scale.value = 1;
    opacity.value = 0.3;
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
<View style={[styles.container, { backgroundColor: colors.card || '#fff' }]}>
          
          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
             <Text style={{color: colors.textMuted, fontSize: fs(24)}}>×</Text>
          </TouchableOpacity>

          <Text style={[styles.title, { color: colors.text }]}>{status}</Text>

          {/* TAP TO RETRY LOGIC */}
          <TouchableOpacity onPress={handleRetry} activeOpacity={0.7}>
            <View style={styles.micContainer}>
                <Animated.View style={[styles.ripple, { backgroundColor: colors.primary }, animatedStyle]} />
                <View style={[styles.micButton, { backgroundColor: colors.primary }]}>
                    <Text style={{fontSize: 30}}>🎙️</Text>
                </View>
            </View>
          </TouchableOpacity>

          <Text style={[styles.partialText, { color: colors.textMuted }]}>
            {transcript || "Speak clearly into the mic..."}
          </Text>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  container: { borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: s(24), alignItems: 'center', minHeight: vs(300) },
  closeBtn: { position: 'absolute', right: s(20), top: vs(10), padding: 10 },
  title: { fontSize: fs(20), fontFamily: Fonts.PoppinsM, marginBottom: vs(40), marginTop: vs(10), textAlign: 'center' },
  micContainer: { width: 80, height: 80, justifyContent: 'center', alignItems: 'center', marginBottom: vs(30) },
  micButton: { width: 70, height: 70, borderRadius: 35, justifyContent: 'center', alignItems: 'center', zIndex: 2, elevation: 5 },
  ripple: { position: 'absolute', width: 100, height: 100, borderRadius: 50, zIndex: 1 },
  partialText: { fontSize: fs(16), fontFamily: Fonts.PoppinsR, textAlign: 'center', marginTop: vs(10) },
});

export default VoiceModal;
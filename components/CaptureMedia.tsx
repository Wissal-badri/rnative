import React, { useState, useRef, useEffect } from 'react';
import { 
  View, Text, StyleSheet, TouchableOpacity, 
  SafeAreaView, Dimensions, Alert, Image
} from 'react-native';
import { Camera, useCameraDevice, useCameraPermission } from 'react-native-vision-camera';
import { Camera as CameraIcon, Video, X, Zap, RotateCw, Save, Play } from 'lucide-react-native';
import { CameraRoll } from "@react-native-camera-roll/camera-roll";
import { Colors, Spacing, BorderRadius } from './Theme';

const { width, height } = Dimensions.get('window');

const CaptureMedia = ({ navigation }: any) => {
  const [mode, setMode] = useState<'selection' | 'photo' | 'video'>('selection');
  const [isRecording, setIsRecording] = useState(false);
  const [flash, setFlash] = useState<'off' | 'on'>('off');
  const [cameraPosition, setCameraPosition] = useState<'back' | 'front'>('back');
  const [capturedMedia, setCapturedMedia] = useState<{ uri: string, type: 'photo' | 'video' } | null>(null);
  
  const device = useCameraDevice(cameraPosition);
  const { hasPermission, requestPermission } = useCameraPermission();
  const camera = useRef<Camera>(null);

  useEffect(() => {
    (async () => {
      if (!hasPermission) {
        await requestPermission();
      }
    })();
  }, [hasPermission]);

  const takePhoto = async () => {
    if (camera.current) {
      try {
        const photo = await camera.current.takePhoto({
          flash: flash,
        });
        setCapturedMedia({ uri: `file://${photo.path}`, type: 'photo' });
      } catch (e) {
        console.error(e);
      }
    }
  };

  const startVideo = async () => {
    if (camera.current) {
      try {
        setIsRecording(true);
        camera.current.startRecording({
          flash: flash,
          onRecordingFinished: (video) => {
            setCapturedMedia({ uri: `file://${video.path}`, type: 'video' });
            setIsRecording(false);
          },
          onRecordingError: (error) => {
            console.error(error);
            setIsRecording(false);
          },
        });
      } catch (e) {
        console.error(e);
        setIsRecording(false);
      }
    }
  };

  const stopVideo = async () => {
    if (camera.current) {
      await camera.current.stopRecording();
    }
  };

  const saveMedia = async () => {
    if (capturedMedia) {
      try {
        await CameraRoll.saveAsset(capturedMedia.uri, {
          type: capturedMedia.type === 'photo' ? 'photo' : 'video',
        });
        Alert.alert('Success', 'Media saved to internal memory!');
        setCapturedMedia(null);
        setMode('selection');
      } catch (e) {
        Alert.alert('Error', 'Failed to save media');
        console.error(e);
      }
    }
  };

  if (!hasPermission) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>No Camera Permission</Text>
        <TouchableOpacity style={styles.btn} onPress={requestPermission}>
          <Text style={styles.btnText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (mode === 'selection') {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <X color={Colors.textPrimary} size={24} />
          </TouchableOpacity>
          
          <Text style={styles.title}>Studio Capture</Text>
          <Text style={styles.subtitle}>Choisissez votre mode d'enregistrement</Text>
          
          <View style={styles.selectionGrid}>
            <TouchableOpacity 
              style={[styles.modeCard, { backgroundColor: Colors.primary + '15', borderColor: Colors.primary + '30' }]} 
              onPress={() => setMode('photo')}
            >
              <View style={[styles.iconCircle, { backgroundColor: Colors.primary }]}>
                <CameraIcon color={Colors.background} size={32} />
              </View>
              <Text style={styles.modeTitle}>Appareil Photo</Text>
              <Text style={styles.modeDesc}>Capturer des moments en haute résolution</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.modeCard, { backgroundColor: Colors.secondary + '15', borderColor: Colors.secondary + '30' }]} 
              onPress={() => setMode('video')}
            >
              <View style={[styles.iconCircle, { backgroundColor: Colors.secondary }]}>
                <Video color={Colors.background} size={32} />
              </View>
              <Text style={styles.modeTitle}>Vidéo</Text>
              <Text style={styles.modeDesc}>Enregistrez des vidéos en 4K Cinematic</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  if (capturedMedia) {
    return (
      <View style={styles.previewContainer}>
        {capturedMedia.type === 'photo' ? (
          <Image source={{ uri: capturedMedia.uri }} style={styles.preview} />
        ) : (
          <View style={[styles.preview, styles.center, { backgroundColor: '#000' }]}>
            <Play color="#fff" size={64} />
            <Text style={{ color: '#fff', marginTop: 20 }}>Video Captured</Text>
          </View>
        )}
        
        <View style={styles.previewControls}>
          <TouchableOpacity style={styles.controlBtn} onPress={() => setCapturedMedia(null)}>
            <X color="#fff" size={24} />
            <Text style={styles.controlText}>Discard</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.controlBtn, styles.saveBtn]} onPress={saveMedia}>
            <Save color="#fff" size={24} />
            <Text style={styles.controlText}>Save to Memory</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.cameraContainer}>
      {device && (
        <Camera
          ref={camera}
          style={StyleSheet.absoluteFill}
          device={device}
          isActive={true}
          photo={true}
          video={true}
          audio={true}
        />
      )}

      {/* Overlay Controls */}
      <SafeAreaView style={styles.overlay}>
        <View style={styles.topControls}>
          <TouchableOpacity onPress={() => setMode('selection')}>
            <X color="#fff" size={28} />
          </TouchableOpacity>
          
          <View style={styles.topRightControls}>
            <TouchableOpacity onPress={() => setFlash(flash === 'on' ? 'off' : 'on')} style={styles.roundBtn}>
              <Zap color={flash === 'on' ? Colors.accent : "#fff"} size={20} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setCameraPosition(cameraPosition === 'back' ? 'front' : 'back')} style={styles.roundBtn}>
              <RotateCw color="#fff" size={20} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.bottomControls}>
          <View style={styles.modeIndicator}>
             <Text style={[styles.modeLabel, mode === 'photo' && styles.activeModeLabel]}>PHOTO</Text>
             <Text style={[styles.modeLabel, mode === 'video' && styles.activeModeLabel]}>VIDEO</Text>
          </View>
          
          <TouchableOpacity 
            style={[styles.captureBtn, mode === 'video' && isRecording && styles.recordingBtn]} 
            onPress={mode === 'photo' ? takePhoto : (isRecording ? stopVideo : startVideo)}
          >
            <View style={[styles.captureBtnInner, mode === 'video' && isRecording && styles.recordingBtnInner]} />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
};

export default CaptureMedia;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
    padding: Spacing.xl,
    justifyContent: 'center',
  },
  title: {
    color: Colors.textPrimary,
    fontSize: 32,
    fontWeight: '900',
    textAlign: 'center',
  },
  subtitle: {
    color: Colors.textSecondary,
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 40,
  },
  backBtn: {
    position: 'absolute',
    top: 20,
    left: 20,
    padding: 10,
    zIndex: 10,
  },
  selectionGrid: {
    gap: 20,
  },
  modeCard: {
    padding: 30,
    borderRadius: BorderRadius.xl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  iconCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  modeTitle: {
    color: Colors.textPrimary,
    fontSize: 20,
    fontWeight: '800',
  },
  modeDesc: {
    color: Colors.textSecondary,
    fontSize: 14,
    marginTop: 5,
  },
  cameraContainer: {
    flex: 1,
    backgroundColor: '#000',
  },
  overlay: {
    flex: 1,
    justifyContent: 'space-between',
  },
  topControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
  },
  topRightControls: {
    flexDirection: 'row',
    gap: 15,
  },
  roundBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomControls: {
    paddingBottom: 40,
    alignItems: 'center',
  },
  modeIndicator: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 20,
  },
  modeLabel: {
    color: 'rgba(255,255,255,0.5)',
    fontWeight: '800',
    fontSize: 12,
    letterSpacing: 1,
  },
  activeModeLabel: {
    color: Colors.primary,
  },
  captureBtn: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureBtnInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#fff',
  },
  recordingBtn: {
    borderColor: Colors.error,
  },
  recordingBtnInner: {
    backgroundColor: Colors.error,
    borderRadius: 8,
    width: 40,
    height: 40,
  },
  previewContainer: {
    flex: 1,
    backgroundColor: '#000',
  },
  preview: {
    flex: 1,
  },
  previewControls: {
    flexDirection: 'row',
    padding: 20,
    justifyContent: 'space-around',
    backgroundColor: 'rgba(0,0,0,0.8)',
  },
  controlBtn: {
    alignItems: 'center',
    padding: 15,
  },
  saveBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingHorizontal: 25,
  },
  controlText: {
    color: '#fff',
    marginTop: 5,
    fontWeight: '700',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  text: {
    color: Colors.textPrimary,
    fontSize: 18,
    marginBottom: 20,
  },
  btn: {
    backgroundColor: Colors.primary,
    padding: 15,
    borderRadius: 10,
  },
  btnText: {
    color: Colors.background,
    fontWeight: '800',
  }
});

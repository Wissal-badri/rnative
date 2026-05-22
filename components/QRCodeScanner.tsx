import React, { useState, useEffect } from 'react';
import { 
  View, Text, StyleSheet, TouchableOpacity, 
  SafeAreaView, Alert, Clipboard, Linking 
} from 'react-native';
import { Camera, useCameraDevice, useCameraPermission, useCodeScanner } from 'react-native-vision-camera';
import { QrCode, X, Copy, ExternalLink, RefreshCw, Share2 } from 'lucide-react-native';
import { Colors, Spacing, BorderRadius } from './Theme';

const QRCodeScanner = ({ navigation }: any) => {
  const [scannedData, setScannedData] = useState<string | null>(null);
  const device = useCameraDevice('back');
  const { hasPermission, requestPermission } = useCameraPermission();

  useEffect(() => {
    (async () => {
      if (!hasPermission) {
        await requestPermission();
      }
    })();
  }, [hasPermission]);

  const codeScanner = useCodeScanner({
    codeTypes: ['qr', 'ean-13', 'code-128'],
    onCodeScanned: (codes) => {
      if (codes.length > 0 && codes[0].value && !scannedData) {
        setScannedData(codes[0].value);
      }
    }
  });

  const copyToClipboard = () => {
    if (scannedData) {
      Clipboard.setString(scannedData);
      Alert.alert('Copied', 'Content copied to clipboard');
    }
  };

  const openLink = () => {
    if (scannedData && scannedData.startsWith('http')) {
      Linking.openURL(scannedData);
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

  return (
    <View style={styles.container}>
      {!scannedData ? (
        <View style={styles.cameraWrapper}>
          {device && (
            <Camera
              style={StyleSheet.absoluteFill}
              device={device}
              isActive={true}
              codeScanner={codeScanner}
            />
          )}
          
          {/* Scanning Frame Overlay */}
          <View style={styles.overlay}>
             <View style={styles.scanFrame}>
                <View style={[styles.corner, styles.topLeft]} />
                <View style={[styles.corner, styles.topRight]} />
                <View style={[styles.corner, styles.bottomLeft]} />
                <View style={[styles.corner, styles.bottomRight]} />
             </View>
             <Text style={styles.scanText}>Position QR code inside the frame</Text>
          </View>
          
          <TouchableOpacity style={styles.closeBtn} onPress={() => navigation.goBack()}>
            <X color="#fff" size={28} />
          </TouchableOpacity>
        </View>
      ) : (
        <SafeAreaView style={styles.resultArea}>
          <View style={styles.resultCard}>
            <View style={styles.iconBox}>
               <QrCode color={Colors.primary} size={48} />
            </View>
            <Text style={styles.resultTitle}>Code Scanned!</Text>
            
            <View style={styles.dataBox}>
              <Text style={styles.scannedText}>{scannedData}</Text>
            </View>

            <View style={styles.actions}>
              <TouchableOpacity style={styles.actionBtn} onPress={copyToClipboard}>
                <Copy color={Colors.textPrimary} size={20} />
                <Text style={styles.actionText}>Copy</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionBtn} onPress={() => {
                if (scannedData) {
                  const { Share } = require('react-native');
                  Share.share({ message: scannedData });
                }
              }}>
                <Share2 color={Colors.textPrimary} size={20} />
                <Text style={styles.actionText}>Share</Text>
              </TouchableOpacity>
              
              {scannedData.startsWith('http') && (
                <TouchableOpacity style={styles.actionBtn} onPress={openLink}>
                  <ExternalLink color={Colors.primary} size={20} />
                  <Text style={[styles.actionText, { color: Colors.primary }]}>Open Link</Text>
                </TouchableOpacity>
              )}
            </View>

            <TouchableOpacity style={styles.retryBtn} onPress={() => setScannedData(null)}>
              <RefreshCw color={Colors.background} size={20} />
              <Text style={styles.retryText}>Scan Again</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      )}
    </View>
  );
};

export default QRCodeScanner;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  cameraWrapper: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanFrame: {
    width: 250,
    height: 250,
    borderWidth: 0,
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderColor: Colors.primary,
    borderWidth: 4,
  },
  topLeft: {
    top: 0,
    left: 0,
    borderRightWidth: 0,
    borderBottomWidth: 0,
  },
  topRight: {
    top: 0,
    right: 0,
    borderLeftWidth: 0,
    borderBottomWidth: 0,
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    borderRightWidth: 0,
    borderTopWidth: 0,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderLeftWidth: 0,
    borderTopWidth: 0,
  },
  scanText: {
    color: '#fff',
    marginTop: 30,
    fontSize: 16,
    fontWeight: '600',
  },
  closeBtn: {
    position: 'absolute',
    top: 50,
    right: 20,
    padding: 10,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 25,
  },
  resultArea: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    padding: 20,
  },
  resultCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    padding: 30,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    elevation: 10,
  },
  iconBox: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  resultTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: Colors.textPrimary,
    marginBottom: 15,
  },
  dataBox: {
    backgroundColor: Colors.background,
    padding: 20,
    borderRadius: BorderRadius.lg,
    width: '100%',
    marginBottom: 25,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  scannedText: {
    color: Colors.textPrimary,
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 22,
  },
  actions: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 30,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  actionText: {
    color: Colors.textPrimary,
    fontWeight: '700',
  },
  retryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.primary,
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: BorderRadius.xl,
    width: '100%',
    justifyContent: 'center',
  },
  retryText: {
    color: Colors.background,
    fontWeight: '900',
    fontSize: 16,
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

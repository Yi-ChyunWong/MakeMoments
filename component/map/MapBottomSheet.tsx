import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import React, { useCallback, useMemo, useRef } from 'react';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

interface MapBottomSheetProps {
  children?: React.ReactNode;
  onSnapChange?: (index: number) => void;
}

export default function MapBottomSheet({ children, onSnapChange }: MapBottomSheetProps) {
  const bottomSheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => [50, 170], []);
  const handleSheetChange = useCallback(
    (index: number) => {
      onSnapChange?.(index); 
    },
    [onSnapChange]
  );
  return (
    <GestureHandlerRootView style={styles.overlayContainer}>
      <BottomSheet
        ref={bottomSheetRef}
        index={0}
        snapPoints={snapPoints}
        onChange={handleSheetChange}
      >
        <BottomSheetView style={styles.contentContainer}>
          {children}
        </BottomSheetView>
      </BottomSheet>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  overlayContainer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'transparent',
    pointerEvents: 'box-none',
  },
  contentContainer: {
    backgroundColor: "white",
  },
});

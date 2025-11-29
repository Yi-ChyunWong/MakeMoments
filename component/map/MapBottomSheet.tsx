import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import React, { forwardRef, useCallback, useImperativeHandle, useMemo, useRef } from 'react';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

interface MapBottomSheetProps {
  children?: React.ReactNode;
  onSnapChange?: (index: number) => void;
  isEmpty?: boolean;
  showDetails?: boolean;
}

export interface MapBottomSheetRef {
  snapToIndex: (index: number) => void;
  snapToPosition: (position: number) => void;
  isEmpty?: boolean;
  showDetails?: boolean;
}

const MapBottomSheet = forwardRef<MapBottomSheetRef, MapBottomSheetProps>(
  ({ children, onSnapChange, isEmpty = false, showDetails = false }, ref) => {
    const bottomSheetRef = useRef<BottomSheet>(null);
    const snapPoints = useMemo(
      () => (isEmpty ? [50] : showDetails ? [130, 450] : [50, 180]), 
      [isEmpty, showDetails]
    );

    const handleSheetChange = useCallback(
      (index: number) => onSnapChange?.(index),
      [onSnapChange]
    );

    // expose functions to parent
    useImperativeHandle(ref, () => ({
      snapToIndex: (index: number) => {
        bottomSheetRef.current?.snapToIndex(index);
      },
      snapToPosition: (position: number) => {
        bottomSheetRef.current?.snapToPosition(position);
      },
    }));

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
);

export default MapBottomSheet;

const styles = StyleSheet.create({
  overlayContainer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'transparent',
    pointerEvents: 'box-none',
  },
  contentContainer: {
    backgroundColor: 'white',
    paddingHorizontal: 12,
  },
});

import {FC, JSX} from 'react';
import {
  View,
  Keyboard,
  Platform,
  ScrollView,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {TContainerProps} from '../types/container.type';
import {styles} from '../styles/container.style';

export const Container: FC<TContainerProps> = (containerProps): JSX.Element => {
  const {children, scrollEnabled = true} = containerProps;
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}>
        <ScrollView
          scrollEnabled={scrollEnabled}
          contentContainerStyle={styles.scrollView}>
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View style={styles.children}>{children}</View>
          </TouchableWithoutFeedback>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

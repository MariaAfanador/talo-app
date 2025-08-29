import {FC, JSX, memo} from 'react';
import {View, Text} from 'react-native';
import {TDividerWithTextProps} from '../types/dividerWithText.type';
import {styles} from '../styles/dividerWithText.style';

export const DividerWithText: FC<TDividerWithTextProps> = memo(
  function DividerWithText({text}): JSX.Element {
    return (
      <View style={styles.container}>
        <View style={styles.line} />
        <Text style={styles.text}>{text ?? 'o continuar con'}</Text>
        <View style={styles.line} />
      </View>
    );
  },
);

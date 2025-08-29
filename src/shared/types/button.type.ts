import {ReactNode} from 'react';
import {TouchableOpacityProps, ColorValue} from 'react-native';

export type TButtonProps = TouchableOpacityProps & {
  title: string;
  loading?: boolean;
  activityIndicatorColor?: ColorValue;
  titleColor?: ColorValue;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
};

export type TCloseButtonProps = TouchableOpacityProps & {
  iconSize?: number;
  iconColor?: ColorValue;
};

import {PropsWithChildren} from 'react';
import {TCloseButtonProps} from './button.type';
import {ImageSourcePropType, TouchableOpacityProps} from 'react-native';

export type TCardProps = PropsWithChildren & {
  title?: string;
  closeButton?: TCloseButtonProps;
};

export type TVerticalCardProps = TouchableOpacityProps & {
  title: string;
  subtitle: string;
  imageSource: ImageSourcePropType;
};

export type THorizontalCardProps = TouchableOpacityProps & {
  title: string;
  subtitle?: string;
  rating: number;
  reviews?: number;
  imageSource: ImageSourcePropType;
};

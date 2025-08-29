import {FC, JSX} from 'react';
import {Text, ActivityIndicator, TouchableOpacity} from 'react-native';
import {COLORS} from '@/shared/enums/colors.enum';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {TButtonProps, TCloseButtonProps} from '../types/button.type';
import {styles} from '../styles/button.style';

export const Button: FC<TButtonProps> = (buttonProps): JSX.Element => {
  const {
    title,
    loading = false,
    activityIndicatorColor,
    titleColor,
    leftIcon,
    rightIcon,
    onPress,
    ...rest
  } = buttonProps;
  return (
    <TouchableOpacity
      {...rest}
      onPress={onPress}
      disabled={loading}
      style={[
        styles.buttonContainer,
        {
          backgroundColor: COLORS.PRIMARY,
        },
        loading && styles.loading,
        rest.style,
      ]}>
      {leftIcon && !loading && leftIcon}
      {loading && (
        <ActivityIndicator
          size={18}
          color={activityIndicatorColor ?? COLORS.WHITE}
        />
      )}
      <Text style={[styles.title, {color: titleColor ?? COLORS.WHITE}]}>
        {!loading ? title : ''}
      </Text>
      {rightIcon && !loading && rightIcon}
    </TouchableOpacity>
  );
};

export const CloseButton: FC<TCloseButtonProps> = (
  closeButtonProps,
): JSX.Element => {
  const {
    onPress,
    iconSize = 18,
    iconColor = COLORS.BLACK,
    ...rest
  } = closeButtonProps;
  return (
    <TouchableOpacity {...rest} onPress={onPress}>
      <Ionicons name="close" size={iconSize} color={iconColor} />
    </TouchableOpacity>
  );
};

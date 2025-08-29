import {FC, JSX} from 'react';
import {View, Image, TouchableOpacity, ActivityIndicator} from 'react-native';
import {COLORS} from '@/shared/enums/colors.enum';
import {TSocialButtonProps} from '../types/socialButton.type';
import {styles} from '../styles/socialButton.style';
import google from '@/assets/images/google.png';

export const icons: any = {
  google,
};

export const SocialButton: FC<TSocialButtonProps> = (
  socialButtonProps,
): JSX.Element => {
  const {
    type = 'google',
    loading,
    activityIndicatorColor,
    onPress,
    ...rest
  } = socialButtonProps;
  return (
    <View style={styles.container}>
      <View style={styles.wrapButton}>
        <TouchableOpacity
          {...rest}
          style={[
            styles.button,
            {
              backgroundColor: COLORS.WHITE,
            },
            rest.style,
          ]}
          onPress={onPress}>
          {loading && (
            <ActivityIndicator
              size={18}
              color={activityIndicatorColor ?? COLORS.DARK}
            />
          )}
          {!loading && (
            <Image
              style={styles.icon}
              source={icons[type]}
              resizeMode="contain"
            />
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

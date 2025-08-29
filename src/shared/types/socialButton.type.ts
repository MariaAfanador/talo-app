import {TouchableOpacityProps, ColorValue} from 'react-native';
import {icons} from '../SocialButton';

export type TSocialButtonProps = TouchableOpacityProps & {
  type: keyof typeof icons;
  loading?: boolean;
  activityIndicatorColor?: ColorValue;
};

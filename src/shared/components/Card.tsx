import {FC, JSX} from 'react';
import {Image, Text, TouchableOpacity, View} from 'react-native';
import {
  TCardProps,
  THorizontalCardProps,
  TVerticalCardProps,
} from '../types/card.type';
import {CloseButton} from './Button';
import {styles} from '../styles/card.style';
import {Rating} from 'react-native-ratings';

export const Card: FC<TCardProps> = (cardProps): JSX.Element => {
  const {title, closeButton, children} = cardProps;
  return (
    <View style={styles.cardContainer}>
      {title && (
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>{title}</Text>
          {closeButton && <CloseButton {...closeButton} />}
        </View>
      )}
      <>{children}</>
    </View>
  );
};

export const VerticalCard: FC<TVerticalCardProps> = (
  verticalCardProps,
): JSX.Element => {
  const {title, imageSource, subtitle, ...rest} = verticalCardProps;
  return (
    <TouchableOpacity
      {...rest}
      activeOpacity={0.8}
      style={styles.verticalCardContainer}>
      <Image
        source={imageSource}
        style={styles.verticalCardImage}
        resizeMode="cover"
      />
      <View style={styles.verticalCardTextContainer}>
        <Text style={styles.verticalCardTitle}>{title}</Text>
        <Text style={styles.verticalCardSubtitle}>{subtitle}</Text>
      </View>
    </TouchableOpacity>
  );
};

export const HorizontalCard: FC<THorizontalCardProps> = (
  horizontalCardProps,
): JSX.Element => {
  const {title, subtitle, rating, reviews, imageSource, ...rest} =
    horizontalCardProps;
  return (
    <TouchableOpacity
      {...rest}
      activeOpacity={0.9}
      style={styles.horizontalCardContainer}>
      <Image source={imageSource} style={styles.horizontalCardImage} />
      <View style={styles.horizontalCardTextContainer}>
        <Text style={styles.horizontalCardTitle}>{title}</Text>
        <Text style={styles.horizontalCardSubtitle}>{subtitle}</Text>
        <View style={styles.horizontalCardRatingContainer}>
          <Rating
            type="star"
            startingValue={rating}
            ratingCount={5}
            imageSize={13}
            readonly
            onFinishRating={() => {
              console.log(`Rating for ${title}: ${rating}`);
            }}
          />
          <Text style={styles.horizontalCardRating}>
            {rating} ({reviews} reseñas)
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

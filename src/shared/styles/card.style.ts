import {COLORS} from '@/shared/enums/colors.enum';
import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: COLORS.WHITE,
    marginBottom: 20,
    borderRadius: 5,
    padding: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  cardTitle: {
    textAlign: 'left',
    color: COLORS.BLACK,
    fontSize: 18,
    fontWeight: '500',
  },
  verticalCardContainer: {
    borderRadius: 5,
    borderWidth: 0.5,
    borderColor: '#ddd',
    backgroundColor: '#fff',
    width: 150,
    height: 190,
    overflow: 'hidden',
  },
  verticalCardImage: {
    width: 150,
    height: 100,
  },
  verticalCardTextContainer: {
    padding: 10,
  },
  verticalCardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222',
    flexShrink: 1,
    flexWrap: 'wrap',
  },
  verticalCardSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
    textAlign: 'left',
    flexShrink: 1,
    flexWrap: 'wrap',
  },
  horizontalCardContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 5,
    marginBottom: 10,
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: '#ddd',
  },
  horizontalCardImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  horizontalCardTextContainer: {
    marginLeft: 12,
    flex: 1,
  },
  horizontalCardTitle: {
    fontWeight: '500',
    flexShrink: 1,
    flexWrap: 'wrap',
    fontSize: 16,
  },
  horizontalCardSubtitle: {
    color: '#6b7280',
    fontSize: 14,
    flexShrink: 1,
    flexWrap: 'wrap',
  },
  horizontalCardRatingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  horizontalCardRating: {
    marginLeft: 4,
    color: '#555',
    fontSize: 14,
  },
});

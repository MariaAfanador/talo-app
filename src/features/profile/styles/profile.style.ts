import {StyleSheet} from 'react-native';
import {COLORS} from '@/shared/enums/colors.enum';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  header: {
    alignItems: 'center',
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  avatarWrapper: {
    width: 80,
    height: 80,
    borderRadius: 40,
    padding: 2,
    marginBottom: 8,
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 40,
  },
  name: {
    fontWeight: '600',
    fontSize: 18,
    marginTop: 4,
  },
  role: {
    color: '#888',
    fontSize: 14,
    marginBottom: 12,
  },
  upgradeButton: {
    backgroundColor: '#00c853',
    paddingVertical: 8,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  upgradeButtonText: {
    color: 'white',
    fontWeight: '500',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  menuIcon: {
    width: 18,
  },
  menuLabel: {
    marginLeft: 12,
    fontSize: 16,
    color: '#333',
  },
  separator: {
    // backgroundColor: '#eee',
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderTopWidth: 0.5,
    borderBottomWidth: 0.5,
    borderColor: '#eee',
  },
  switchLabel: {
    fontSize: 16,
    color: '#333',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    backgroundColor: 'red',
  },
  logoutText: {
    fontSize: 16,
    color: '#333',
  },
  version: {
    textAlign: 'center',
    color: '#999',
    fontSize: 12,
    marginTop: 20
  },
});

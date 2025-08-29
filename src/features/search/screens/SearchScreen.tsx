import {FC, JSX} from 'react';
import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  StyleSheet,
  FlatList,
  Modal,
} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {
  useCategoriesQuery,
  useGetUsersByCategory,
  useCitiesQuery,
} from '../queries/search.query';
import {Card, HorizontalCard, VerticalCard} from '@/shared/components/Card';
import Dropdown from 'react-native-input-select';
import {Button, CloseButton} from '@/shared/components/Button';
import {COLORS} from '@/shared/enums/colors.enum';

export const SearchScreens = () => {
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  const [showFilter, setShowFilter] = useState(false);
  const [city, setCity] = useState<string>('');
  const [municipio, setMunicipio] = useState('');
  const [appliedCity, setAppliedCity] = useState<string>('');
  const [appliedMunicipio, setAppliedMunicipio] = useState<string>('');
  const [appliedCategory, setAppliedCategory] = useState<string>('');
  const {data: cities, isLoading: citiesLoading} = useCitiesQuery();
  // This is where you would use the useCategoriesQuery hook
  const {data, isLoading} = useCategoriesQuery();

  // debounce search input
  React.useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 500);
    return () => clearTimeout(t);
  }, [search]);

  if (isLoading) {
    return <Text>Cargando categorías...</Text>;
  }
  if (!data) {
    return <Text>No hay categorías disponibles.</Text>;
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchRow}>
        <View style={styles.searchInputWrapper}>
          <FontAwesome
            name="search"
            size={16}
            color="#888"
            style={{marginLeft: 8}}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar servicios..."
            value={search}
            onChangeText={setSearch}
            returnKeyType="search"
            onSubmitEditing={() => {
              /* React Query hook will refetch because search changes */
            }}
          />
        </View>
        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => setShowFilter(true)}>
          <FontAwesome name="filter" size={16} color="#555" />
        </TouchableOpacity>
      </View>

      <Card title="Categorías">
        <FlatList
          data={data}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
          keyExtractor={item => item.id}
          renderItem={({item}) => {
            const matchesSearch =
              debouncedSearch &&
              item.name.toLowerCase().includes(debouncedSearch.toLowerCase());
            const isSelected = appliedCategory === item.id || matchesSearch;
            return (
              <TouchableOpacity
                style={[
                  styles.categoryButton,
                  isSelected && styles.categoryButtonSelected,
                ]}
                onPress={() => {
                  // toggle selection
                  setAppliedCategory(prev => (prev === item.id ? '' : item.id));
                }}>
                <Text
                  style={[
                    styles.categoryLabel,
                    isSelected && styles.categoryLabelSelected,
                  ]}>
                  {item.name}
                </Text>
              </TouchableOpacity>
            );
          }}
        />
      </Card>
      <Card title="Profesionales mejor calificados">
        <UsersByCategory
          search={debouncedSearch}
          city={appliedCity}
          municipio={appliedMunicipio}
          categoryId={appliedCategory}
        />
      </Card>

      <Modal visible={showFilter} animationType="slide" transparent>
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowFilter(false)}>
          <TouchableWithoutFeedback onPress={() => {}}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Filtrar resultados</Text>

              <Text style={styles.inputLabel}>Ciudad</Text>
              <Dropdown
                options={
                  cities ? cities.map(c => ({label: c.name, value: c.id})) : []
                }
                selectedValue={city}
                onValueChange={(v: any) => setCity(v)}
                placeholder="Selecciona una ciudad"
                isSearchable
                searchControls={{
                  textInputProps: {
                    placeholder: 'Buscar ciudad...',
                    placeholderTextColor: COLORS.LIGHT_GRAY,
                  },
                  textInputStyle: {
                    borderRadius: 5,
                    borderColor: COLORS.LIGHT_GRAY,
                    backgroundColor: COLORS.WHITE,
                    paddingHorizontal: 8,
                  },
                }}
                dropdownStyle={{backgroundColor: '#fff'}}
                dropdownIcon={<></>}
              />

              <Text style={[styles.inputLabel, {marginTop: 12}]}>
                Municipio
              </Text>
              <TextInput
                style={styles.modalInput}
                placeholder="Escribe el municipio"
                value={municipio}
                onChangeText={setMunicipio}
              />

              <View style={styles.modalButtonsRow}>
                <Button
                  title="Limpiar"
                  onPress={() => {
                    setCity('');
                    setMunicipio('');
                    setAppliedCity('');
                    setAppliedMunicipio('');
                  }}
                  style={{flex: 1, marginRight: 8, backgroundColor: '#bbb'}}
                  titleColor="#fff"
                />
                <Button
                  title="Aplicar"
                  onPress={() => {
                    setAppliedCity(city);
                    setAppliedMunicipio(municipio);
                    setShowFilter(false);
                  }}
                  style={{flex: 1}}
                />
              </View>

              <CloseButton
                onPress={() => setShowFilter(false)}
                style={styles.closeButton}
                iconColor={COLORS.PRIMARY}
              />
            </View>
          </TouchableWithoutFeedback>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, padding: 16},
  header: {fontSize: 18, fontWeight: '600', marginBottom: 12},
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    backgroundColor: '#fff',
    padding: 6,
    borderRadius: 5,
  },
  searchInputWrapper: {
    flex: 1,
    flexDirection: 'row',
    borderRadius: 8,
    alignItems: 'center',
  },
  searchInput: {flex: 1, paddingHorizontal: 8},
  filterButton: {
    backgroundColor: '#eee',
    padding: 10,
    borderRadius: 5,
    marginLeft: 8,
  },
  sectionTitle: {fontSize: 16, fontWeight: '600', marginBottom: 8},
  columnWrapper: {justifyContent: 'space-between', marginBottom: 12},
  categoryButton: {
    flex: 1,
    backgroundColor: COLORS.PRIMARY,
    padding: 12,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: '#ddd',
    marginHorizontal: 4,
  },
  categoryIcon: {width: 24, height: 24, marginRight: 8, borderRadius: 12},
  categoryLabel: {
    fontSize: 14,
    color: COLORS.WHITE,
    fontWeight: 'bold',
    flexShrink: 1,
    flexWrap: 'wrap',
  },
  categoryButtonSelected: {backgroundColor: COLORS.DARK_GRAY},
  categoryLabelSelected: {color: COLORS.WHITE},
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    backgroundColor: COLORS.WHITE,
    borderRadius: 8,
    padding: 16,
  },
  modalTitle: {fontSize: 16, fontWeight: '700', marginBottom: 12},
  inputLabel: {fontSize: 13, marginBottom: 6},
  modalInput: {
    borderWidth: 1,
    borderColor: COLORS.LIGHT_GRAY,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 10,
    backgroundColor: COLORS.WHITE,
  },
  modalButtonsRow: {flexDirection: 'row', marginTop: 16},
  modalClose: {marginTop: 12, alignSelf: 'center'},
  closeButton: {position: 'absolute', top: 8, right: 8},
});

export const UsersByCategory = ({
  search,
  city,
  municipio,
  categoryId,
}: {
  search: string;
  city?: string;
  municipio?: string;
  categoryId?: string;
}) => {
  // This is where you would use the useGetUsersByCategory hook
  const {data, isLoading} = useGetUsersByCategory(
    search,
    city,
    municipio,
    categoryId,
  );

  if (isLoading) {
    return <Text>Cargando usuarios...</Text>;
  }
  if (!data || data.length === 0) {
    return <Text>No hay usuarios disponibles.</Text>;
  }

  return (
    <View style={{height: 350}}>
      <FlatList
        data={data}
        keyExtractor={item => item.id}
        renderItem={({item}) => {
          return (
            <HorizontalCard
              title={`${item.name} ${item.lastName}`}
              subtitle={item.profession}
              rating={3.5}
              reviews={10}
              imageSource={{uri: item.image}}
            />
          );
        }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingVertical: 4}}
      />
    </View>
  );
};

export const SearchScreen: FC = (): JSX.Element => {
  return <SearchScreens />;
};

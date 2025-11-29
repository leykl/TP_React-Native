// src/screens/HomeScreen.js
import React, { useEffect, useState, useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Alert,
  useColorScheme
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { fetchUsers, createUser, clearFetchError, clearCreateError, clearSuccessMessage } from '../features/users/usersSlice';
import UserList from '../components/UserList';
import UserForm from '../components/UserForm';

const HomeScreen = () => {
  const dispatch = useDispatch();
  const { items, status, createStatus, fetchError, createError, successMessage } = useSelector((state) => state.users);

  const [name, setName] = useState('');
  const [job, setJob] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [nameError, setNameError] = useState(null);

  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';

  const themeStyles = useMemo(() => {
    const baseColors = {
      primaryText: '#333',
      secondaryText: '#666',
      cardBackground: '#FFFFFF',
      inputBackground: '#FAFAFA',
      borderColor: '#DDD',
      buttonPrimary: '#FF9800', 
      buttonDisabled: '#FFB74D', 
    };

    const darkColors = {
      containerBackground: '#121212',
      headerText: '#E0E0E0',
      primaryText: '#E0E0E0',
      secondaryText: '#B0B0B0',
      cardBackground: '#1E1E1E',
      inputBackground: '#282828',
      borderColor: '#444444',
      buttonPrimary: baseColors.buttonPrimary,
      buttonDisabled: baseColors.buttonDisabled,
    };

    return {
      container: [
        styles.container, 
        isDarkMode && { backgroundColor: darkColors.containerBackground }
      ],
      header: [
        styles.header, 
        isDarkMode && { color: darkColors.headerText }
      ],
      sectionHeader: [
        styles.sectionHeader,
        isDarkMode && { backgroundColor: darkColors.containerBackground } 
      ],
      sectionTitle: [
        styles.sectionTitle,
        isDarkMode && { color: darkColors.headerText }
      ],
      messageContainer: [
        styles.messageContainer,
        isDarkMode && { backgroundColor: '#333333' }
      ],
      successContainer: [
        styles.successContainer,
        isDarkMode && { backgroundColor: '#1B5E20' }
      ],
      card: [
        styles.card,
        isDarkMode && { 
          backgroundColor: darkColors.cardBackground,
          shadowColor: '#000',
        }
      ],
      cardTitleContainer: [
        styles.cardTitleContainer,
      ],
      cardIcon: [
        styles.cardIcon,
      ],
      cardTitle: [
        styles.cardTitle, 
        isDarkMode && { color: darkColors.primaryText }
      ],
      cardEmail: [
        styles.cardEmail, 
        isDarkMode && { color: darkColors.secondaryText }
      ],
      cardJob: [
        styles.cardJob, 
        isDarkMode && { color: darkColors.secondaryText }
      ],
      form: [
        styles.form,
        isDarkMode && {
          backgroundColor: darkColors.containerBackground,
          borderTopColor: darkColors.borderColor,
        },
      ],
      label: [
        styles.label,
        isDarkMode && { color: darkColors.primaryText },
      ],
      labelDark: [
        isDarkMode && { color: darkColors.primaryText },
      ],
      input: [
        styles.input,
        isDarkMode && {
          backgroundColor: darkColors.inputBackground,
          borderColor: darkColors.borderColor,
          color: darkColors.primaryText,
        },
      ],
      inputError: [
        styles.inputError,
        isDarkMode && {
          borderColor: '#D32F2F',
        },
      ],
      formErrorText: [
        styles.formErrorText,
        isDarkMode && { color: '#FF6B6B' },
      ],
      pickerButton: [
        styles.pickerButton,
        isDarkMode && {
          backgroundColor: darkColors.inputBackground,
          borderColor: darkColors.borderColor,
        },
      ],
      pickerButtonDark: [
        isDarkMode && {
          backgroundColor: darkColors.inputBackground,
        },
      ],
      pickerButtonText: [
        styles.pickerButtonText,
        isDarkMode && { color: darkColors.primaryText },
      ],
      pickerArrow: [
        styles.pickerArrow,
        isDarkMode && { color: darkColors.secondaryText },
      ],
      modalOverlay: styles.modalOverlay,
      modalContent: [
        styles.modalContent,
        isDarkMode && { backgroundColor: darkColors.cardBackground },
      ],
      modalContentDark: [
        isDarkMode && { backgroundColor: darkColors.cardBackground },
      ],
      modalHeader: styles.modalHeader,
      modalTitle: [
        styles.modalTitle,
        isDarkMode && { color: darkColors.primaryText },
      ],
      modalTitleDark: [
        isDarkMode && { color: darkColors.primaryText },
      ],
      modalCloseButton: [
        styles.modalCloseButton,
        isDarkMode && { backgroundColor: '#3A3A3A' },
      ],
      modalCloseButtonText: [
        styles.modalCloseButtonText,
        isDarkMode && { color: darkColors.secondaryText },
      ],
      roleItem: [
        styles.roleItem,
        isDarkMode && { backgroundColor: darkColors.inputBackground },
      ],
      roleItemDark: [
        isDarkMode && { backgroundColor: darkColors.inputBackground },
      ],
      roleItemSelected: [
        styles.roleItemSelected,
        isDarkMode && { backgroundColor: '#2A4A2A' },
      ],
      roleItemSelectedDark: [
        isDarkMode && { backgroundColor: '#2A4A2A' },
      ],
      roleItemText: [
        styles.roleItemText,
        isDarkMode && { color: darkColors.primaryText },
      ],
      roleItemTextDark: [
        isDarkMode && { color: darkColors.primaryText },
      ],
      roleItemTextSelected: styles.roleItemTextSelected,
      roleItemCheck: styles.roleItemCheck,
      closeButton: [
        styles.closeButton,
        isDarkMode && { backgroundColor: '#3A3A3A' }
      ],
      closeButtonText: [
        styles.closeButtonText,
        isDarkMode && { color: darkColors.secondaryText }
      ],
      fabButton: styles.fabButton, 
      errorContainer: [
        styles.errorContainer,
        isDarkMode && { backgroundColor: '#4A1F1F' }
      ],
      errorText: [
        styles.errorText,
        isDarkMode && { color: '#FF6B6B' }
      ],
      errorDetail: [
        styles.errorDetail,
        isDarkMode && { color: '#FF8A8A' }
      ],
      successText: [
        styles.successText,
        isDarkMode && { color: '#81C784' }
      ],
      emptyText: [
        styles.emptyText,
        isDarkMode && { color: darkColors.secondaryText }
      ],
      formTitle: [
        styles.formTitle,
        isDarkMode && { color: darkColors.headerText }
      ],
      button: styles.button,
      buttonDisabled: styles.buttonDisabled,
      buttonText: styles.buttonText,
      buttonLoader: styles.buttonLoader,
      messageText: [
        styles.messageText,
        isDarkMode && { color: '#FFB74D' }
      ],
      list: styles.list,
      listContent: [
        styles.listContent,
        !showForm && styles.listContentWithFab,
      ],
      formHeader: styles.formHeader,
      fabContainer: styles.fabContainer,
      fabButtonText: styles.fabButtonText,
      emptyContainer: styles.emptyContainer,
      paginationContainer: [
        styles.paginationContainer,
        isDarkMode && { backgroundColor: darkColors.containerBackground }
      ],
      paginationButton: [
        styles.paginationButton,
        isDarkMode && { backgroundColor: darkColors.cardBackground }
      ],
      paginationButtonDisabled: [
        styles.paginationButtonDisabled,
        isDarkMode && { backgroundColor: '#2A2A2A' }
      ],
      paginationButtonText: [
        styles.paginationButtonText,
        isDarkMode && { color: darkColors.primaryText }
      ],
      paginationText: [
        styles.paginationText,
        isDarkMode && { color: darkColors.secondaryText }
      ],
    };
  }, [colorScheme, showForm]);


  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  useEffect(() => {
    if (createStatus === 'succeeded') {
      setName('');
      setJob('');
      setShowForm(false);
      setTimeout(() => {
        dispatch(clearSuccessMessage());
      }, 3000);
    }
  }, [createStatus, dispatch]);

  useEffect(() => {
    if (fetchError) {
      setTimeout(() => {
        dispatch(clearFetchError());
      }, 5000);
    }
  }, [fetchError, dispatch]);

  useEffect(() => {
    if (createError) {
      setTimeout(() => {
        dispatch(clearCreateError());
      }, 5000);
    }
  }, [createError, dispatch]);

  const handleCreateUser = () => {
    setNameError(null);

    // validar campos no vacios
    if (!name.trim() || !job.trim()) {
      Alert.alert(
        'Ocurrio un error',
        'Debe completar todos los campos'
      );
      return;
    }

    // formato nombre
    const nameRegex = /^[A-Za-zÁÉÍÓÚáéíóúñÑ]+(?: [A-Za-zÁÉÍÓÚáéíóúñÑ]+)*$/;
    if (!nameRegex.test(name.trim())) {
      setNameError('El nombre solo puede contener letras y espacios');
      return;
    }

    dispatch(createUser({
      name: name.trim(),
      job: job.trim(),
    }));
  };


  const isFetching = status === 'loading';
  const isCreating = createStatus === 'loading';
  const isFetchFailed = status === 'failed';
  const isCreateFailed = createStatus === 'failed';

  return (
    <View style={themeStyles.container}>
      <Text style={themeStyles.header}>Gestor de Usuarios de Prueba</Text>

      {/* cargando... */}
      {isFetching && (
        <View style={themeStyles.messageContainer}>
          <ActivityIndicator size="small" color={isDarkMode ? "#FF9800" : "#007AFF"} />
          <Text style={themeStyles.messageText}>Cargando usuarios...</Text>
        </View>
      )}

      {/* mensaje de exito! */}
      {successMessage && (
        <View style={themeStyles.successContainer}>
          <Text style={themeStyles.successText}>{successMessage}</Text>
        </View>
      )}

      {/* error al obtener usuarios */}
      {isFetchFailed && fetchError && !fetchError.includes('401') && !fetchError.includes('Unauthorized') && (
        <View style={themeStyles.errorContainer}>
          <Text style={themeStyles.errorText}>Error al obtener usuarios</Text>
          <Text style={themeStyles.errorDetail}>{fetchError}</Text>
        </View>
      )}

      {/* error al crear usuario */}
      {isCreateFailed && createError && (
        <View style={themeStyles.errorContainer}>
          <Text style={themeStyles.errorText}>Error al crear usuario</Text>
          <Text style={themeStyles.errorDetail}>{createError}</Text>
        </View>
      )}

      {/* lista usuarios de prueba*/}
      <UserList
        users={items}
        themeStyles={themeStyles}
        ListHeaderComponent={
          <View style={themeStyles.sectionHeader}>
            <Text style={themeStyles.sectionTitle}>Usuarios de Prueba</Text>
          </View>
        }
        ListEmptyComponent={
          !isFetching && (
            <View style={themeStyles.emptyContainer}>
              <Text style={themeStyles.emptyText}>No hay usuarios de pruea todavía.</Text>
            </View>
          )
        }
      />

      {/* nuevo usuario form */}
      {showForm && (
        <UserForm
          name={name}
          job={job}
          onNameChange={(text) => {
            setName(text);
            if (nameError) {
              setNameError(null);
            }
          }}
          onJobChange={setJob}
          onSubmit={handleCreateUser}
          onClose={() => {
            setShowForm(false);
            setName('');
            setJob('');
            setNameError(null);
          }}
          nameError={nameError}
          isSubmitting={isCreating}
          themeStyles={themeStyles}
          isDarkMode={isDarkMode}
        />
      )}

      {/* boton crear usuario */}
      {!showForm && (
        <View style={themeStyles.fabContainer}>
          <TouchableOpacity
            style={themeStyles.fabButton}
            onPress={() => setShowForm(true)}
          >
            <Text style={themeStyles.fabButtonText}>+   Crear nuevo usuario</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF3E0',
    paddingTop: 50,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  sectionHeader: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  messageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    backgroundColor: '#FFF3E0',
    borderRadius: 8,
    marginHorizontal: 16,
    marginBottom: 16,
  },
  successContainer: {
    padding: 16,
    backgroundColor: '#C8E6C9',
    borderRadius: 8,
    marginHorizontal: 16,
    marginBottom: 16,
  },
  messageText: {
    marginLeft: 8,
    color: '#E65100',
    fontSize: 15,
  },
  successText: {
    color: '#2E7D32',
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
  },
  errorContainer: {
    backgroundColor: '#FFEBEE',
    borderRadius: 8,
    padding: 12,
    marginHorizontal: 16,
    marginBottom: 16,
  },
  errorText: {
    color: '#C62828',
    fontWeight: 'bold',
    fontSize: 14,
    marginBottom: 4,
  },
  errorDetail: {
    color: '#D32F2F',
    fontSize: 12,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  listContentWithFab: {
    paddingBottom: 80,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginBottom: 22,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cardTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  cardTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  cardEmail: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  cardJob: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
  },
  emptyContainer: {
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    textAlign: 'center',
    fontStyle: 'italic',
    color: '#999',
    fontSize: 14,
  },
  form: {
    backgroundColor: '#FFFFFF',
    paddingTop: 22,
    paddingHorizontal: 30,
    paddingBottom: 60,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  formHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  closeButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#F0F0F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButtonText: {
    fontSize: 18,
    color: '#666',
    fontWeight: 'bold',
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 6,
    marginTop: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    fontSize: 14,
    backgroundColor: '#FAFAFA',
    color: '#333',
  },
  inputError: {
    borderColor: '#D32F2F',
    borderWidth: 1.5,
  },
  formErrorText: {
    color: '#D32F2F',
    fontSize: 12,
    marginTop: -8,
    marginBottom: 8,
    marginLeft: 4,
  },
  button: {
    backgroundColor: '#FF9800',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  buttonDisabled: {
    backgroundColor: '#FFB74D',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonLoader: {
    marginRight: 8,
  },
  fabContainer: {
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 40,
  },
  fabButton: {
    backgroundColor: '#FF9800',
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  fabButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginTop: 16,
    marginBottom: 8,
  },
  paginationButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#DDD',
  },
  paginationButtonDisabled: {
    backgroundColor: '#F5F5F5',
    opacity: 0.5,
  },
  paginationButtonText: {
    color: '#333',
    fontSize: 14,
    fontWeight: '600',
  },
  paginationText: {
    color: '#666',
    fontSize: 14,
    fontWeight: '500',
  },
  pickerButton: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    fontSize: 14,
    backgroundColor: '#FAFAFA',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pickerButtonText: {
    fontSize: 14,
    color: '#333',
    flex: 1,
  },
  pickerArrow: {
    fontSize: 12,
    color: '#666',
    marginLeft: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '70%',
    paddingBottom: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  modalCloseButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#F0F0F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalCloseButtonText: {
    fontSize: 18,
    color: '#666',
    fontWeight: 'bold',
  },
  roleItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  roleItemSelected: {
    backgroundColor: '#E8F5E9',
  },
  roleItemText: {
    fontSize: 16,
    color: '#333',
  },
  roleItemTextSelected: {
    fontWeight: '600',
    color: '#2E7D32',
  },
  roleItemCheck: {
    fontSize: 18,
    color: '#2E7D32',
    fontWeight: 'bold',
  },
});

export default HomeScreen;

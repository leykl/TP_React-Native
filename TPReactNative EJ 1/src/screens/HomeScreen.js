// src/screens/HomeScreen.js
import React, { useEffect, useState, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Alert,
  useColorScheme
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { fetchPosts, addPost, clearError } from '../features/posts/postsSlice';

const HomeScreen = () => {
  const dispatch = useDispatch();
  const { items, fetchStatus, addStatus, error } = useSelector((state) => state.posts);

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [showForm, setShowForm] = useState(false);

  const colorScheme = useColorScheme(); // modo claro u oscuro
  const isDarkMode = colorScheme === 'dark';

  const themeStyles = useMemo(() => {
    // colores base para ambos modos
    const baseColors = {
      primaryText: '#333',
      secondaryText: '#666',
      cardBackground: '#FFFFFF',
      inputBackground: '#FAFAFA',
      borderColor: '#DDD',
      buttonPrimary: '#FF9800', 
      buttonDisabled: '#FFB74D', 
    };

    // modo oscuro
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
      // titulo
      header: [
        styles.header, 
        isDarkMode && { color: darkColors.headerText }
      ],
      // fondo de llas publicaciones
      sectionHeader: [
        styles.sectionHeader,
        isDarkMode && { backgroundColor: darkColors.containerBackground } 
      ],
      sectionTitle: [
        styles.sectionTitle,
        isDarkMode && { color: darkColors.headerText }
      ],
      // mensajes
      messageContainer: [
        styles.messageContainer,
        isDarkMode && { backgroundColor: '#333333' }
      ],
      // publicaciones
      card: [
        styles.card,
        isDarkMode && { 
          backgroundColor: darkColors.cardBackground,
          shadowColor: '#000', 
        }
      ],
      // titulo publicacion
      cardTitle: [
        styles.cardTitle, 
        isDarkMode && { color: darkColors.primaryText }
      ],
     
      cardBody: [
        styles.cardBody, 
        isDarkMode && { color: darkColors.secondaryText }
      ],

      // formulario de la publicacion
      form: [
        styles.form,
        isDarkMode && {
          backgroundColor: darkColors.containerBackground,
          borderTopColor: darkColors.borderColor,
        },
      ],
     
      input: [
        styles.input,
        isDarkMode && {
          backgroundColor: darkColors.inputBackground,
          borderColor: darkColors.borderColor,
          color: darkColors.primaryText,
        },
      ],
 
      closeButton: [
        styles.closeButton,
        isDarkMode && { backgroundColor: '#3A3A3A' }
      ],
      closeButtonText: [
        styles.closeButtonText,
        isDarkMode && { color: darkColors.secondaryText }
      ],

      fabButton: styles.fabButton, 
      
      // error mensajes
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
  
      emptyText: [
        styles.emptyText,
        isDarkMode && { color: darkColors.secondaryText }
      ],
      // titulo del formulario
      formTitle: [
        styles.formTitle,
        isDarkMode && { color: darkColors.headerText }
      ],
      // botones
      button: styles.button,
      buttonDisabled: styles.buttonDisabled,
      buttonText: styles.buttonText,
      buttonLoader: styles.buttonLoader,

      messageText: [
        styles.messageText,
        isDarkMode && { color: '#FFB74D' }
      ],
      list: styles.list,
      listContent: styles.listContent,
      listContentWithFab: styles.listContentWithFab,
      multiline: styles.multiline,
      formHeader: styles.formHeader,
      fabContainer: styles.fabContainer,
      fabButtonText: styles.fabButtonText,
      emptyContainer: styles.emptyContainer,
    };
  }, [colorScheme]);

  useEffect(() => {
    // Al montar, obtener publicaciones
    dispatch(fetchPosts());
  }, [dispatch]);

  useEffect(() => {
    if (addStatus === 'succeeded') {
      setTitle('');
      setBody('');
      setShowForm(false); 
      setTimeout(() => {
        dispatch(clearError());
      }, 3000);
    }
  }, [addStatus, dispatch]);

  const handleAddPost = () => {
    if (!title.trim() || !body.trim()) {
      Alert.alert(
        'Ocurrio un error',
        'Debe completar todos los campos'
      );
      return;
    }

    const newPost = {
      title: title.trim(),
      body: body.trim(),
      userId: 1,
    };

    dispatch(addPost(newPost));
  };

  const isFetching = fetchStatus === 'loading';
  const isAdding = addStatus === 'loading';
  const isFetchFailed = fetchStatus === 'failed';
  const isAddFailed = addStatus === 'failed';

  return (
    <View style={themeStyles.container}>
      <Text style={themeStyles.header}>MiniBlog de Clases</Text>

      {/* mensaje cargando... */}
      {isFetching && (
        <View style={themeStyles.messageContainer}>
          <ActivityIndicator size="small" color={isDarkMode ? "#FF9800" : "#007AFF"} />
          <Text style={themeStyles.messageText}>Cargando publicaciones...</Text>
        </View>
      )}

      {/* mensaje error al obtener publicaciones */}
      {isFetchFailed && error && (
        <View style={themeStyles.errorContainer}>
          <Text style={themeStyles.errorText}>Error al obtener publicaciones</Text>
          <Text style={themeStyles.errorDetail}>{error}</Text>
        </View>
      )}

      {/* mensaje error al crear publicacion */}
      {isAddFailed && error && (
        <View style={themeStyles.errorContainer}>
          <Text style={themeStyles.errorText}>Error al crear publicacion</Text>
          <Text style={themeStyles.errorDetail}>{error}</Text>
        </View>
      )}

      {/* lista publicaciones */}
      <FlatList
        data={items}
        keyExtractor={(item, index) =>
          item.id ? item.id.toString() : `local-${index}`
        }
        renderItem={({ item }) => (
          <View style={themeStyles.card}>
            <Text style={themeStyles.cardTitle}>{item.title}</Text>
            <Text style={themeStyles.cardBody}>{item.body}</Text>
          </View>
        )}

        refreshing={isFetching} //refrescar
        onRefresh={() => dispatch(fetchPosts())} 

        ListHeaderComponent={
          <View style={themeStyles.sectionHeader}>
            <Text style={themeStyles.sectionTitle}>Publicaciones</Text>
          </View>
        }
        ListEmptyComponent={
          !isFetching && (
            <View style={themeStyles.emptyContainer}>
              <Text style={themeStyles.emptyText}>No hay publicaciones todavía.</Text>
            </View>
          )
        }
        contentContainerStyle={[
          themeStyles.listContent,
          !showForm && themeStyles.listContentWithFab,
        ]}
        style={themeStyles.list}
      />

      {/* nueva publicacion */}
      {showForm && (
        <View style={themeStyles.form}>
          <View style={themeStyles.formHeader}>
            <Text style={themeStyles.formTitle}>Nueva publicación</Text>
            <TouchableOpacity
              onPress={() => {
                setShowForm(false);
                setTitle('');
                setBody('');
              }}
              style={themeStyles.closeButton}
            >
              <Text style={themeStyles.closeButtonText}>✕</Text>
            </TouchableOpacity>
          </View>
          <TextInput
            style={themeStyles.input}
            placeholder="Título de la publicación"
            placeholderTextColor={isDarkMode ? "#888" : "#999"}
            value={title}
            onChangeText={setTitle}
            editable={!isAdding}
          />
          <TextInput
            style={[themeStyles.input, themeStyles.multiline]}
            placeholder="Escriba un mensaje a publicar..."
            placeholderTextColor={isDarkMode ? "#888" : "#999"}
            value={body}
            onChangeText={setBody}
            multiline
            numberOfLines={4}
            editable={!isAdding}
          />
          <TouchableOpacity
            style={[
              themeStyles.button,
              isAdding && themeStyles.buttonDisabled,
            ]}
            onPress={handleAddPost}
            disabled={isAdding}
          >
            {isAdding ? (
              <>
                <ActivityIndicator size="small" color="#FFFFFF" style={themeStyles.buttonLoader} />
                <Text style={themeStyles.buttonText}>Publicando...</Text>
              </>
            ) : (
              <Text style={themeStyles.buttonText}>Publicar</Text>
            )}
          </TouchableOpacity>
        </View>
      )}

      {/* botón nueva publicación */}
      {!showForm && (
        <View style={themeStyles.fabContainer}>
          <TouchableOpacity
            style={themeStyles.fabButton}
            onPress={() => setShowForm(true)}
          >
            <Text style={themeStyles.fabButtonText}>+   Nueva Publicación</Text>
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
    //backgroundColor: '#FFB74D',
    paddingTop: 50,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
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
  messageText: {
    marginLeft: 8,
    color: '#E65100',
    fontSize: 15,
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
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  listContentWithFab: {
    paddingBottom: 80, 
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginBottom: 12,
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
  cardTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 8,
    color: '#333',
  },
  cardBody: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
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
    padding: 16,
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
  multiline: {
    minHeight: 100,
    textAlignVertical: 'top',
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
    paddingBottom: 40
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
});

export default HomeScreen;

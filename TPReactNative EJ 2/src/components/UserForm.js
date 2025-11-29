import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  useColorScheme,
  Modal,
  FlatList,
} from 'react-native';

const ROLES = [
  'Administrador',
  'Vendedor',
  'Supervisor',
  'Soporte Técnico',
  'Marketing',
  'Recursos Humanos',
  'Otro',
];

const UserForm = ({
  name,
  job,
  onNameChange,
  onJobChange,
  onSubmit,
  onClose,
  isSubmitting,
  themeStyles,
  isDarkMode,
  nameError,
}) => {
  const [showRolePicker, setShowRolePicker] = useState(false);

  const handleNameChange = (text) => {
    onNameChange(text);
    if (nameError) {
    }
  };

  const handleRoleSelect = (selectedRole) => {
    onJobChange(selectedRole);
    setShowRolePicker(false);
  };

  return (
    <View style={themeStyles.form}>
      <View style={themeStyles.formHeader}>
        <Text style={themeStyles.formTitle}>Nuevo Usuario</Text>
        <TouchableOpacity
          onPress={onClose}
          style={themeStyles.closeButton}
        >
          <Text style={themeStyles.closeButtonText}>✕</Text>
        </TouchableOpacity>
      </View>
      <Text style={[
        themeStyles.label,
        isDarkMode && themeStyles.labelDark
      ]}>
        Nombre
      </Text>
      <TextInput
        style={[
          themeStyles.input,
          nameError && themeStyles.inputError
        ]}
        placeholder="Nombre"
        placeholderTextColor={isDarkMode ? "#888" : "#999"}
        value={name}
        onChangeText={handleNameChange}
        editable={!isSubmitting}
      />
      {nameError && (
        <Text style={themeStyles.formErrorText}>{nameError}</Text>
      )}
      <Text style={[
        themeStyles.label,
        isDarkMode && themeStyles.labelDark
      ]}>
        Job
      </Text>
      <TouchableOpacity
        style={[
          themeStyles.input,
          themeStyles.pickerButton,
          isDarkMode && themeStyles.pickerButtonDark,
        ]}
        onPress={() => !isSubmitting && setShowRolePicker(true)}
        disabled={isSubmitting}
      >
        <Text style={[
          themeStyles.pickerButtonText,
          !job && { color: isDarkMode ? "#888" : "#999" }
        ]}>
          {job || 'Seleccionar rol / puesto'}
        </Text>
        <Text style={themeStyles.pickerArrow}>▼</Text>
      </TouchableOpacity>
      
      <Modal
        visible={showRolePicker}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowRolePicker(false)}
      >
        <TouchableOpacity
          style={themeStyles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowRolePicker(false)}
        >
          <View 
            style={[
              themeStyles.modalContent,
              isDarkMode && themeStyles.modalContentDark
            ]}
            onStartShouldSetResponder={() => true}
          >
            <View style={themeStyles.modalHeader}>
              <Text style={[
                themeStyles.modalTitle,
                isDarkMode && themeStyles.modalTitleDark
              ]}>
                Seleccionar Rol
              </Text>
              <TouchableOpacity
                onPress={() => setShowRolePicker(false)}
                style={themeStyles.modalCloseButton}
              >
                <Text style={themeStyles.modalCloseButtonText}>✕</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={ROLES}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    themeStyles.roleItem,
                    job === item && themeStyles.roleItemSelected,
                    isDarkMode && themeStyles.roleItemDark,
                    job === item && isDarkMode && themeStyles.roleItemSelectedDark,
                  ]}
                  onPress={() => handleRoleSelect(item)}
                >
                  <Text style={[
                    themeStyles.roleItemText,
                    isDarkMode && themeStyles.roleItemTextDark,
                    job === item && themeStyles.roleItemTextSelected,
                  ]}>
                    {item}
                  </Text>
                  {job === item && (
                    <Text style={themeStyles.roleItemCheck}>✓</Text>
                  )}
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>

      <TouchableOpacity
        style={[
          themeStyles.button,
          isSubmitting && themeStyles.buttonDisabled,
        ]}
        onPress={onSubmit}
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <ActivityIndicator size="small" color="#FFFFFF" style={themeStyles.buttonLoader} />
            <Text style={themeStyles.buttonText}>Creando...</Text>
          </>
        ) : (
          <Text style={themeStyles.buttonText}>Crear Usuario</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default UserForm;



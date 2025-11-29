import React from 'react';
import {
  View,
  Text,
  FlatList,
} from 'react-native';

const roleIcons = {
  "Administrador": "👨‍💼",
  "Vendedor": "🛒",
  "Supervisor": "📋",
  "Soporte Técnico": "🧑‍💻",
  "Marketing": "🎯",
  "Recursos Humanos": "🧾",
  "Otro": "🧩",
};

const UserList = ({ users, ListHeaderComponent, ListEmptyComponent, ListFooterComponent, themeStyles }) => {
  const renderUser = ({ item }) => {

    const displayName = item.first_name && item.last_name 
      ? `${item.first_name} ${item.last_name}`
      : item.name || 'Usuario sin nombre';
    
    // si no hay email mjuestra 'No disponible'
    const displayEmail = item.email ? item.email : 'No disponible';
    
    // icono segun el rol, si no tiene uno definidio, queda uno por defecto
    const icon = item.job && roleIcons[item.job] ? roleIcons[item.job] : "👤";
    
    return (
      <View style={themeStyles.card}>
        <View style={themeStyles.cardTitleContainer}>
          <Text style={themeStyles.cardIcon}>{icon}</Text>
          <Text style={themeStyles.cardTitle}>{displayName}</Text>
        </View>
        <Text style={themeStyles.cardEmail}>Email: {displayEmail}</Text>
      </View>
    );
  };

  return (
    <FlatList
      data={users}
      keyExtractor={(item, index) => {
        if (item.id !== undefined && item.id !== null) {
          return item.id.toString();
        }
        return `user-${index}`;
      }}
      renderItem={renderUser}
      ListHeaderComponent={ListHeaderComponent}
      ListEmptyComponent={ListEmptyComponent}
      ListFooterComponent={ListFooterComponent}
      contentContainerStyle={themeStyles.listContent}
      style={themeStyles.list}
    />
  );
};

export default UserList;



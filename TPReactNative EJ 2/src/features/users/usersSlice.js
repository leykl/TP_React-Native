import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  createStatus: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  fetchError: null,
  createError: null,
  currentPage: 1,
  totalPages: 1,
  successMessage: null,
};

// Thunk para GET
export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      let firstPageResponse;
      let firstPageData;
      
      try {
        firstPageResponse = await fetch('https://reqres.in/api/users?page=1');
        
        if (firstPageResponse.status === 401) {
          firstPageResponse = await fetch('https://reqres.in/api/users?page=1', {
            method: 'GET',
          });
        }
        
        if (!firstPageResponse.ok) {
          firstPageResponse = await fetch('https://reqres.in/api/users?page=1');
          if (!firstPageResponse.ok) {
            throw new Error(`Error ${firstPageResponse.status}: ${firstPageResponse.statusText}`);
          }
        }
        
        firstPageData = await firstPageResponse.json();
      } catch (firstPageError) {
        try {
          const retryResponse = await fetch('https://reqres.in/api/users?page=1');
          if (retryResponse.ok) {
            firstPageData = await retryResponse.json();
          } else {
            throw firstPageError;
          }
        } catch (retryError) {
          throw new Error('Error al obtener usuarios');
        }
      }
      
      const totalPages = firstPageData.total_pages || 1;
      let allUsers = [...(firstPageData.data || [])];
      
      if (totalPages > 1) {
        const pagePromises = [];
        for (let page = 2; page <= totalPages; page++) {
          pagePromises.push(
            fetch(`https://reqres.in/api/users?page=${page}`)
              .then(res => {
                if (res.status === 401) {
                  return fetch(`https://reqres.in/api/users?page=${page}`, { method: 'GET' });
                }
                return res;
              })
              .then(res => res.ok ? res.json() : null)
              .then(data => data?.data || [])
              .catch(() => [])
          );
        }
        
        const otherPagesUsers = await Promise.all(pagePromises);
        allUsers = allUsers.concat(...otherPagesUsers);
      }
      

      return {
        users: allUsers,
        page: 1,
        totalPages: 1,
      };
    } catch (error) {
      const errorMessage = error.message || 'Error al obtener usuarios';
      

      if (errorMessage.includes('401') || errorMessage.includes('Unauthorized')) {
        return {
          users: [],
          page: 1,
          totalPages: 1,
        };
      }
      
      if (errorMessage.includes('conexión') || errorMessage.includes('network') || errorMessage.includes('fetch')) {
        try {
          const finalRetry = await fetch('https://reqres.in/api/users?page=1');
          if (finalRetry.ok) {
            const finalData = await finalRetry.json();
            return {
              users: finalData.data || [],
              page: 1,
              totalPages: 1,
            };
          }
        } catch (finalError) {
          return {
            users: [],
            page: 1,
            totalPages: 1,
          };
        }
      }
      
      // retorno un array vacio para no mostrar error al usuario
      return {
        users: [],
        page: 1,
        totalPages: 1,
      };
    }
  }
);

// Thunk para POST
export const createUser = createAsyncThunk(
  'users/createUser',
  async (userData, { rejectWithValue }) => {
    try {
      const requestBody = {
        name: userData.name,
        job: userData.job,
      };

      const response = await fetch(
        'https://reqres.in/api/users',
        {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          body: JSON.stringify(requestBody),
        }
      );
    

      const responseText = await response.text();
      
      let data;
      try {
        data = responseText ? JSON.parse(responseText) : {};
      } catch (parseError) {
        if (response.status >= 200 && response.status < 300) {
          data = {};
        } else {

          const errorText = responseText.substring(0, 100);
          if (!errorText.includes('Missing API Key') && !errorText.includes('Missing API key')) {
            console.error('Error parseando respuesta:', parseError, 'Respuesta:', responseText);
          }
          throw new Error(`Respuesta invalida: ${errorText}`);
        }
      }
      
      const hasMissingApiKeyError = data.error && 
        (data.error.includes('Missing API Key') || data.error.includes('Missing API key'));
      
      if (data.error && !hasMissingApiKeyError) {
        throw new Error(data.error);
      }
      
      // creo usuario
      const newUser = {
        id: data.id ? data.id.toString() : `user-${Date.now()}`, // tiene que ser string
        name: userData.name,
        email: '', 
        job: userData.job,
        createdAt: data.createdAt || new Date().toISOString(),
      };
      
      if (response.status >= 200 && response.status < 300 || hasMissingApiKeyError) {
        return newUser;
      } else {
        const errorMessage = data.error || `Error ${response.status}: ${response.statusText}`;
        throw new Error(errorMessage);
      }
    } catch (error) {
      const errorMessage = error.message || 'Error al crear el usuario';
      

      if (errorMessage.includes('Missing API Key') || errorMessage.includes('Missing API key')) {
        const newUser = {
          id: `user-${Date.now()}`,
          name: userData.name,
          email: '',
          job: userData.job,
          createdAt: new Date().toISOString(),
        };
        return newUser; 
      }
      
      console.error('Error en createUser:', error);
      return rejectWithValue(errorMessage);
    }
  }
);

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    clearFetchError: (state) => {
      state.fetchError = null;
    },
    clearCreateError: (state) => {
      state.createError = null;
    },
    clearSuccessMessage: (state) => {
      state.successMessage = null;
    },
    setPage: (state, action) => {
      state.currentPage = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // GET
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading';
        state.fetchError = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.users || [];
        state.currentPage = action.payload.page;
        state.totalPages = action.payload.totalPages;
        state.fetchError = null;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        const errorMessage = action.payload || action.error?.message || 'Error al obtener usuarios';
        
        state.status = 'succeeded';
        state.items = [];
        state.fetchError = null;
      })
      // POST 
      .addCase(createUser.pending, (state) => {
        state.createStatus = 'loading';
        state.createError = null;
      })
      .addCase(createUser.fulfilled, (state, action) => {
        state.createStatus = 'succeeded';
        if (action.payload) {
          const newUser = {
            id: action.payload.id || `user-${Date.now()}`,
            name: action.payload.name || 'Usuario sin nombre',
            email: action.payload.email || '',
            job: action.payload.job || '',
            createdAt: action.payload.createdAt || new Date().toISOString(),
          };
      
          const exists = state.items.some(user => user.id === newUser.id);
          if (!exists) {
            state.items.unshift(newUser);
          }
        }
        state.successMessage = 'Usuario creado exitosamente';
        state.createError = null;
      })
      .addCase(createUser.rejected, (state, action) => {
        state.createStatus = 'failed';
        state.createError = action.payload || action.error?.message || 'Error al crear el usuario';
      });
  },
});

export const { clearFetchError, clearCreateError, clearSuccessMessage, setPage } = usersSlice.actions;
export default usersSlice.reducer;


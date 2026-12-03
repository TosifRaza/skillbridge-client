import { createSlice } from '@reduxjs/toolkit';

const getInitialCity = () => {
  try {
    return localStorage.getItem('skillbridge_city') || 'Mumbai';
  } catch {
    return 'Mumbai';
  }
};

const initialState = {
  city: getInitialCity(),
  coordinates: null,
  locationSource: 'default',
  detectionStatus: 'idle',
  detectionMessage: '',
};

const locationSlice = createSlice({
  name: 'location',
  initialState,
  reducers: {
    setCity: (state, action) => {
      state.city = action.payload;
      state.locationSource = 'manual';
      state.detectionStatus = 'idle';
      state.detectionMessage = '';
      try {
        localStorage.setItem('skillbridge_city', action.payload);
      } catch {
        // Ignore storage restrictions
      }
    },
    setDetectedLocation: (state, action) => {
      const { city, coordinates, message } = action.payload;
      if (city) {
        state.city = city;
        try {
          localStorage.setItem('skillbridge_city', city);
        } catch {
          // Ignore storage restrictions
        }
      }
      state.coordinates = coordinates || null;
      state.locationSource = 'geolocation';
      state.detectionStatus = 'resolved';
      state.detectionMessage = message || '';
    },
    setDetectionState: (state, action) => {
      state.detectionStatus = action.payload.status;
      state.detectionMessage = action.payload.message || '';
    },
  },
});

export const { setCity, setDetectedLocation, setDetectionState } = locationSlice.actions;
export default locationSlice.reducer;

export const createAsyncReducer = (
  requestType,
  successType,
  failType,
  { dataKey = "data", resetType = null, initialState = {} } = {}
) => {
  return (state = initialState, action) => {
    switch (action.type) {
      case requestType:
        return { loading: true };
      case successType:
        return { loading: false, [dataKey]: action.payload };
      case failType:
        return { loading: false, error: action.payload };
      default:
        if (resetType && action.type === resetType) {
          return {};
        }
        return state;
    }
  };
};

export const loadFromStorage = (key, fallback = null) => {
  const stored = localStorage.getItem(key);
  return stored ? JSON.parse(stored) : fallback;
};

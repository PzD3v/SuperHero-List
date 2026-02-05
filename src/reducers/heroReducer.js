import { TYPES } from "../actions/heroActions";
 
export const heroInitialState = {

};

export const heroReducer = (state, action) => {
  switch (action.type) {
    case TYPES.ADD_HERO:
      return [...state, { id: Date.now(), name: action.payload }];
    case TYPES.REMOVE_HERO:
      return state.filter((hero) => hero.id !== action.payload);
    case TYPES.UPDATE_HERO:
      // Aquí buscamos al héroe y lo actualizamos si coincide el ID
      return state.map((hero) =>
        hero.id === action.payload.id
          ? { ...hero, ...action.payload.newData }
          : hero,
      );
    case TYPES.SET_HEROES:
      // El payload será el array de héroes que viene de la API
      return action.payload;
    default:
      return state;
  }
};


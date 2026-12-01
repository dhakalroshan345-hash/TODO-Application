
export const initialState = [];

export function todoReducer(state, action) {
    switch (action.type) {
        case "SET_TODOS":
            return action.payload;

        case "ADD_TODO":
            return [...state, action.payload];

        case "TOGGLE_TODO":
            return state.map((todo) =>
                todo._id === action.payload._id
                    ? action.payload
                    : todo
            );

        case "EDIT_TODO":
            return state.map((todo) =>
                todo._id === action.payload._id
                    ? action.payload
                    : todo
            );

        case "DELETE_TODO":
            return state.filter(
                (todo) => todo._id !== action.payload
            );

        default:
            return state;
    }
}

export function themeReducer(state, action) {
    switch (action.payload) {
        case 'dark':
            return 'dark';
        case 'light':
            return 'light';
        default:
            return state;
    }
}
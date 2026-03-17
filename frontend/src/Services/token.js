//store token in browser memeory

let accessToken = null;

export const SetAccessToken = (token) => {
    accessToken = token;
}

export const getAccessToken = () => {
    return accessToken;
}

export const clearAccessToken = () => {
    accessToken = null;
}

//State in React is data that belongs to a component and can change over time.
//When the state changes, React automatically updates the screen.
//State is a built-in React object used to store and manage data that changes over time and affects the UI.
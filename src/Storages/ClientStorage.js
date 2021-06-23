export const GetItem = (key, type) => {
    let result = '';
    if (type === 'local') result = localStorage.getItem(key);
    else result = sessionStorage.getItem(key);
    if (result === 'null' || result === '') return undefined;
    return result;
}

export const SetItem = (key, value, type) => {
    if (type === 'local') window.localStorage.setItem(key, value);
    else sessionStorage.setItem(key, value);
}

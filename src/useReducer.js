import React from 'react';

const SECURITY_CODE = 'paradigm';

const initialState = {
    value: '', 
    error: false, 
    loading: false, 
    deleted: false, 
    confirmed: false
};

const actionTypes = {
    confirm: 'CONFIRM',
    error: 'ERROR',
    write: 'WRITE',
    check: 'CHECK',
    delete: 'DELETE',
    reset: 'reset'
};

const reducerObject = (state, payload) => ({
    [actionTypes.confirm]: {...state, error: false, loading: false, confirmed: true},
    [actionTypes.error]: {...state ,error: true, loading: false},
    [actionTypes.write]: {...state, value: payload},
    [actionTypes.check]: {...state, loading: true},
    [actionTypes.delete]: {...state, deleted: true},
    [actionTypes.reset]: {...state, confirmed: false, deleted: false, value: ''}
});

const reducer = (state, action) => {
    if(reducerObject(state)[action.type]){
        return reducerObject(state, action.payload)[action.type]
    } else {
        return state;
    }
};

function UseReducer({ name }){
    const [state, dispatch] = React.useReducer(reducer, initialState);

    const onConfirm = () => dispatch({type: actionTypes.confirm});

    const onError = () => dispatch({type: actionTypes.error});

    const onWrite = (event) => {
        dispatch({type: actionTypes.write, payload: event.target.value});
    };

    const onCheck = () => dispatch({type: actionTypes.check});

    const onDelete = () => dispatch({type: actionTypes.delete});
    
    const onReset = () => dispatch({type: actionTypes.reset});

    React.useEffect(() => {
        if(state.loading){
            setTimeout(() => {
                if(state.value === SECURITY_CODE){
                    onConfirm();
                } else {
                    onError();
                }
            }, 3000);
        }
    }, [state.loading]);

    if(!state.deleted && !state.confirmed){
        return (
            <div>
                <h2>Remove {name}</h2>
                <p>Please enter the security code to verify that you want to delete.</p>
                {(state.error && !state.loading) && (
                    <p>Error: The security code is incorrect</p>
                )}
                {state.loading && (
                    <p>Loading...</p>
                )}
                <input 
                    placeholder='Security code' 
                    value={state.value}
                    onChange={onWrite}
                />
                <button onClick={onCheck}>Check</button>
            </div>
        );
    } else if (state.confirmed && !state.deleted){
        return(
            <React.Fragment>
                <h2>Remove {name}</h2>
                <p>We need confirmation, are you sure?</p>
                <button onClick={onDelete}>Delete</button>
                <button onClick={onReset}>Cancel</button>
            </React.Fragment>
        );
    } else {
        return(
            <React.Fragment>
                <h2>Remove {name}</h2>
                <p>Successfully removed</p>
                <button onClick={onReset}>Reset</button>
            </React.Fragment>
        );
    }
}

export { UseReducer };
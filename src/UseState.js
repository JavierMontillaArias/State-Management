import React from 'react';

const SECURITY_CODE = 'paradigm';

function UseState({ name }){
    const [state, setState] = React.useState({value: '', error: false, loading: false, deleted: false, confirmed: false});

    const onConfirm = () => {
        setState({...state, error: false, loading: false, confirmed: true});
    };

    const onError = () => {
        setState({...state ,error: true, loading: false});
    };

    const onWrite = (event) => {
        setState({...state, value: event.target.value});
    };

    const onCheck = () => {
        setState({...state, loading: true});
    }

    const onDelete = () => {
        setState({...state, deleted: true});
    }
    
    const onReset = () => {
        setState({...state, confirmed: false, deleted: false, value: ''});
    }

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
                    onChange={(event) => {
                        onWrite(event);
                    }}
                />
                <button onClick={() => {
                        onCheck();
                    }
                }>Check</button>
            </div>
        );
    } else if (state.confirmed && !state.deleted){
        return(
            <React.Fragment>
                <h2>Remove {name}</h2>
                <p>We need confirmation, are you sure?</p>
                <button onClick={() => onDelete()}>Delete</button>
                <button onClick={() => onReset()}>Cancel</button>
            </React.Fragment>
        );
    } else {
        return(
            <React.Fragment>
                <h2>Remove {name}</h2>
                <p>Successfully removed</p>
                <button onClick={() => onReset()}>Reset</button>
            </React.Fragment>
        );
    }
}

export { UseState };
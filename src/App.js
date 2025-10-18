import './App.css';
import { Users } from './components/Users/Users';
import { Success } from './components/Success/Success';
import React, { useState, useEffect } from 'react';

function App() {
    const [users, setUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchValue, setSearchValue] = useState('');
    const [isInvites, setIsInvites] = useState([]);
    const [success, setSuccess] = useState(false);

    function onChangeSearchValue(event) {
        setSearchValue(event.target.value);
    }

    function onClickInvites(id) {
        setIsInvites(item => {
            if (item.includes(id)) {
                return item.filter(invitedId => invitedId !== id);
            } else {
                return [...item, id];
            }
        })
    }

    function onClickSendInvites() {
        setSuccess(true);
    }

    useEffect(() => {
        fetch('https://reqres.in/api/users', {
            headers: {
                'x-api-key': 'reqres-free-v1'
            }
        })
            .then(response => response.json())
            .then(data => {
                setUsers(data.data);

                if (data > []) {
                    setIsLoading(false);
                }
            })
            .catch(error => console.error(error));
    }, []);

    useEffect(() => {
            console.log(users);
    }, [users]);

    useEffect(() => {
        console.log(isInvites);
    }, [isInvites])

    return (
        <div className="App">
            {success ? (
                <Success count={isInvites.length} />
            ) : (
            <Users 
                users={users} 
                isLoading={isLoading} 
                isInvites={isInvites}
                searchValue={searchValue}
                onClickInvites={onClickInvites}
                onClickSendInvites={onClickSendInvites}
                onChangeSearchValue={onChangeSearchValue}
            />
            )}
        </div>
    );
}

export default App;

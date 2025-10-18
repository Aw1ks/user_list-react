import React from 'react';
import { Skeleton } from '../Skeleton/Skeleton';
import { User } from './User';
import Search from "../Icons/Search"; 

export const Users = ({ 
  users, 
  isLoading,
  isInvites,
  searchValue,
  onClickInvites,
  onClickSendInvites,
  onChangeSearchValue
}) => {
  console.log(searchValue);

  return (
    <>
      <div className="search">
        <Search />
        <input 
          type="text" 
          placeholder="Найти пользователя..." 
          value={searchValue}
          onChange={onChangeSearchValue}
        />
      </div>
      {isLoading ? (
        <div className="skeleton-list">
          <Skeleton />
          <Skeleton />
          <Skeleton />
        </div>
      ) : (
        <ul className="users-list">
          {users.filter(user => {
            let fullName = (user.first_name + user.last_name).toLowerCase();
            let email = user.email.toLowerCase();
            return fullName.includes(searchValue.toLowerCase()) 
            || email.includes(searchValue.toLowerCase());
          }).map(user => (
            <User 
              key={user.id} 
              user={user} 
              isInvites={isInvites}
              onClickInvites={onClickInvites}
            />
          ))}
        </ul>
      )}
      <button 
        className="send-invite-btn"
        onClick={() => onClickSendInvites()}
        disabled={isInvites.length <= 0}
      >Отправить приглашение</button>
    </>
  );
};

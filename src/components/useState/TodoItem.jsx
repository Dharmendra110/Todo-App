import React from 'react';

const TodoItem = ({id, todoName,todoDate,onDeleteClick}) => {

  return (
    <div className='container '>
      <div className='container-item'>
        <h4>{todoName}</h4>
    <h4>{todoDate}</h4></div>
      <div className='delete'>
      <button onClick={()=>onDeleteClick(id)}>Delete</button>
      </div>
    </div>
  );
}

export default TodoItem;

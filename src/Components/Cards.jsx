import React from "react";
import Card from "./Card";

function Cards({ users, handelRemoveButton, handleCompletedButton }) {
  return (
    <div className="w-full px-2 md:px-4 flex flex-wrap gap-4 justify-center py-10 ">
      {users.length === 0 ? (
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-wider bg-gradient-to-br from-fuchsia-500 to-purple-500 bg-clip-text text-transparent leading-tight text-center w-full">
          No Tasks Yet !
        </h1>
      ) : (
        users.map((item, index) => (
          <Card
            users={item}
            key={index}
            id={index}
            handelRemoveButton={handelRemoveButton}
            handleCompletedButton={handleCompletedButton}
          />
        ))
      )}
    </div>
  );
}

export default Cards;

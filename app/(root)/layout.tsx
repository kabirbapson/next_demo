import React from "react";

const layout = ({children}) => {
  return (
    <main>
      <div>Root layout NavBar</div>
      {children}
    </main>
  );
};

export default layout;

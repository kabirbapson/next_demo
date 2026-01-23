import Link from "next/link";
import React from "react";

const Users = () => {
  return (
    <main>
      <div>Users </div>
      <Link href={"/dashboard/users/10"}>
        <p>User 10</p>
      </Link>
      <Link href={"/dashboard/users/2"}>
        <p>User 1</p>
      </Link>
      <Link href={"/dashboard/users/3"}>
        <p>User 2</p>
      </Link>
      <Link href={"/dashboard/users/4"}>
        <p>User 3</p>
      </Link>
    </main>
  );
};

export default Users;

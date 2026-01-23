// "use client";
// import { useParams } from "next/navigation";
import React from "react";

const UserDetails = async ({ params }: {params: { id: string} }) => {
  const { id } = await params;
  console.log(id );

  return <div>User Details for user {id}</div>;
};

export default UserDetails;

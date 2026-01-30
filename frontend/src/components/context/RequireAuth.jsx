import React from "react";
import { AuthContext } from "./Auth";

export const RequireAuth =({children}) =>
{
  const {user} = userContext(AuthContext);

  if(!user)
  {
    return 
  }
}

// currently this is incomplete

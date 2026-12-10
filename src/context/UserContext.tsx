import { createContext, ReactNode, useEffect, useState } from "react"
import { supabase } from "../../lib/supabase"
import { UserContextType, UserType } from "@/types/type"
import { getProfile } from "../../lib/query"



export const UserContext = createContext<UserContextType | null>(null)

export const UserProvider = ({ children } : { children: ReactNode}) => {
  const [user, setUser] = useState<UserType | null>(null)
 
  useEffect(() => {
    async function checkUser() {
      const { data, error } = await supabase.auth.getSession();

      if (error) {
        console.log(error.message);
        return
      }
      
      const sessionUser = data.session?.user
      if(sessionUser){
        const {data: profile, error:profileError} = await getProfile(sessionUser.id)
      
        if(profileError){
          console.log(profileError.message);
        }

        setUser({
          id: sessionUser.id,
          name: profile?.userName ?? "",
          images:profile?.images ?? null
        })
      }else{
        setUser(null)
      };
    }

    checkUser();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        if(session?.user) {
          const { data, error } = await getProfile(session.user.id)
          
          if(error) {
            console.log(error.message);
          }
          
          setUser({
            id: session.user.id,
            name: data?.userName ?? "",
            images:data?.images ?? null
          })
        }else{
          setUser(null)
        }
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);


  return(
    <UserContext value={{user, setUser}}>
      {children}
    </UserContext>
  )
}


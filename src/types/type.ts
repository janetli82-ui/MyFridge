export type UserType = {
  id: string, 
  name:string,
  images:string | null;
}

export type UserContextType = {
  user: UserType | null,
  setUser: (user: UserType | null) => void
}

export type HeaderProp = {
  title:string,
  subtitle:string,
  userName:string,
}

export type updateFoodProps = {
  name: string,
  quantity: number,
  unit: string, 
  expiry_date: string | null,
}

export interface FoodProps extends updateFoodProps {
  user_id: string,
  storage_location: "fridge" | "freezer"
}

export type RecipesType = {
  strMeal:string,
  strMealThumb:string,
  strInstructions:string,
}

export type ItemProps = {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  expiry_date: string | null;
};

export interface ExpiringFoodProps extends updateFoodProps {
  id: string,
  storage_location: "fridge" | "freezer"
}



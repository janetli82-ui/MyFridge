import {Text, View, StyleSheet, ScrollView, TextInput, Image, Pressable} from "react-native"
import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import { RecipesType } from "@/types/type";


const SearchRecipes = () => {
  const [input, setInput] = useState<string>("");
  const [recipe, setRecipe] = useState<RecipesType | null>(null)
 
  const handleClick = async() => {
      if(!input.trim()) return
     
      try{
        const res = await fetch(`${process.env.EXPO_PUBLIC_API_ENDPOINT}filter.php?i=${encodeURIComponent(input.trim())}`);
        const data = await res.json()

        if(!data.meals){
          setRecipe(null)
          return
        }
        const randomRecipe = data.meals[Math.floor(Math.random() * data.meals.length)]

        const strInstructionsRes = await fetch(`${process.env.EXPO_PUBLIC_API_ENDPOINT}lookup.php?i=${encodeURIComponent(randomRecipe.idMeal)}`)
        const strInstructionsData = await strInstructionsRes.json()
    
        if(strInstructionsData.meals && strInstructionsData.meals.length > 0){
          setRecipe(strInstructionsData.meals[0])
        }else{
          setRecipe(null)
        }
      }catch(error){
        console.log(error);
      }
  }

  return(
    <ScrollView style={styles.container} contentContainerStyle={{ 
      alignItems: 'center',   
      justifyContent:"center"   
    }}>   
      <View style={styles.search}>
        <TextInput value={input} onChangeText={setInput} placeholder="Enter an ingredient" style={styles.input} /> 
        <Pressable onPress={handleClick} style={styles.iconBtn}>
          <Ionicons name="search" size={24} color="#333" />
        </Pressable>
      </View>

      {recipe && (
        <View style={styles.recipes}>
          <Text style={styles.title}>{recipe.strMeal}</Text>
          <Image source={{uri: recipe.strMealThumb}} style={styles.image} />
          <Text style={styles.sectionTitle}>Recipe Instructions</Text>
          <Text style={styles.instruction}>{recipe.strInstructions}</Text>
        </View>
      )}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F5F7FA",
    flex: 1,
    padding: 16,
    width:"100%"
  },
  search:{
    alignItems:"center",
    backgroundColor:"#FFF",
    borderColor:"#E0E0E0",
    borderRadius:12,
    borderWidth:1,
    flexDirection:"row",
    gap:10,
    height:50,
    marginBottom:20,
    maxWidth: 600, 
    paddingHorizontal:12,
    width:"100%"
  },
  input: {
    color:"#333",
    flex:1,
    fontSize:16,
    height:"100%",
  },
  iconBtn: {
    padding:9,
  },
  recipes: {
    alignItems:"center",
    backgroundColor: '#FFF',
    borderRadius: 16,
    maxWidth: 600, 
    padding: 20,
    width: '100%',
  },
  title:{
    color: '#1A1A1A',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  image: {
    aspectRatio: 16 / 9,
    borderRadius: 12, 
    marginBottom: 20,
    resizeMode: 'cover', 
    width: '100%',
  },
  sectionTitle: {
    color: '#333',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    marginTop: 4,
  },
  instruction: {
    color: '#4A4A4A', 
    flex: 1, 
    fontSize: 16,
    lineHeight: 20,
  },
})










export default SearchRecipes
import { HeaderProp } from "@/types/type"
import { View, StyleSheet,Text } from "react-native"


const Header = ({title, subtitle, userName}:HeaderProp) => {
  
  return(
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle} {userName}</Text>
      </View>
  )
}

const styles = StyleSheet.create({
  header: {
    marginLeft: 10,
    marginBottom: 24, 
    marginTop: 50,
    
  },
  title: {
    color: '#333',
    fontSize: 34,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#888',
    fontSize: 15,
    marginTop: 4,
    marginBottom: 24,
  },
})

export default Header
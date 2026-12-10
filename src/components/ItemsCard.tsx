import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  ScrollView,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useState, useEffect } from "react";
import { addFood, getFood, deleteFood, updateFood } from "../../lib/query";
import { ItemProps } from "@/types/type";
import useAuth from "../../lib/useContext";

export default function ItemsCard({
  storageLocation,
}: {
  storageLocation: "fridge" | "freezer";
}) {
  const { user } = useAuth();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [input, setInput] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [unit, setUnit] = useState("pcs");
  const [expiryDate, setExpiryDate] = useState("");
  const [addItem, setAddItem] = useState<ItemProps[]>([]);
  const [updateItem, setUpdateItem] = useState<ItemProps | null>(null);

  const loadFoods = async () => {
    const { data, error } = await getFood(storageLocation);

    if (error) {
      console.log(error.message);
      return;
    }

    if (data) {
      setAddItem(data);
    }
  };
  useEffect(() => {
    loadFoods();
  }, [storageLocation]);

  const handleClick = () => {
    setIsModalVisible(!isModalVisible);
  };

  const handleSaveItem = async (name: string) => {
    if (!name.trim()) return;

    if (updateItem) {
      const { data, error } = await updateFood(updateItem.id, {
        name: name.trim(),
        quantity: Number(quantity),
        unit,
        expiry_date: expiryDate || null,
      });

      if (error) {
        console.log(error.message);
        return;
      }

      if (data) {
        setAddItem((prev) =>
          prev.map((item) => item.id === updateItem.id ? data : item).sort(((a, b) => {
            if (!a.expiry_date) return 1;
            if (!b.expiry_date) return -1;

            return a.expiry_date.localeCompare(b.expiry_date);
          })),
        )
      }
    } else {
      const { data, error } = await addFood({
        name: name.trim(),
        user_id: user!.id,
        quantity: Number(quantity),
        unit,
        expiry_date: expiryDate || null,
        storage_location: storageLocation,
      });

      if (error) {
        console.log(error.message);
        return;
      }

      if (data) {
        setAddItem((prev) => [...prev, data].sort(((a, b) => {
            if (!a.expiry_date) return 1;
            if (!b.expiry_date) return -1;

            return a.expiry_date.localeCompare(b.expiry_date);
          })
        ));
      }
    }
    setInput("");
    setQuantity("1");
    setUnit("pcs");
    setExpiryDate("");
    setUpdateItem(null)
    setIsModalVisible(false);
  };

  const handleDelete = async (id: string) => {
    const { error } = await deleteFood(id);

    if (error) {
      alert(error.message);
      return;
    }

    setAddItem((prev) => prev.filter((item) => item.id !== id));
  };

  const handleUpdate = (item: ItemProps) => {
    setUpdateItem(item);
    setInput(item.name);
    setQuantity(String(item.quantity));
    setUnit(item.unit);
    setExpiryDate(item.expiry_date || "");
    setIsModalVisible(true);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={{
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text style={styles.headerTitle}>{storageLocation.toUpperCase()}</Text>

        {addItem.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>Your {storageLocation} is empty</Text>
            <Text style={styles.emptySubtitle}>Add your first item</Text>
          </View>
        ) : (
          <View style={styles.itemContainer}>
            {addItem.map((item) => (
              <View key={item.id} style={styles.item}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.qty}>
                  {item.quantity} {item.unit}
                </Text>
                <Text style={styles.date}>
                  {item.expiry_date || "No expiry date"}
                </Text>
                <Pressable
                  onPress={() => handleUpdate(item)}
                  style={styles.iconBtn}
                >
                  <Ionicons name="create-outline" size={22} color="white" />
                </Pressable>
                <Pressable
                  onPress={() => handleDelete(item.id)}
                  style={styles.iconBtn}
                >
                  <Ionicons name="trash-outline" size={22} color="white" />
                </Pressable>
              </View>
            ))}
           
          </View>
        )}
      </ScrollView>
      <Pressable
        onPress={handleClick}
        style={styles.floating}
      >
        <Ionicons name="add" size={28} color="#fff" />
      </Pressable>
     
      {isModalVisible && (
        <Pressable
          style={styles.overlay}
          onPress={() => setIsModalVisible(false)}
        >
          <View style={styles.form}>
            <Pressable style={styles.modal} onPress={() => {}}>
              <Text style={styles.modalTitle}>
                {updateItem ? "Edit item" : "Add item"}
              </Text>
              <TextInput
                style={styles.input}
                value={input}
                onChangeText={setInput}
                placeholder="Enter item name"
                placeholderTextColor="#888"
              />
              <TextInput
                style={styles.input}
                value={quantity}
                onChangeText={setQuantity}
                placeholder="Quantity"
                keyboardType="numeric"
                placeholderTextColor="#888"
              />
              <TextInput
                style={styles.input}
                value={unit}
                onChangeText={setUnit}
                placeholder="Unit(pcs, kg, pack)"
                placeholderTextColor="#888"
              />
              <TextInput
                style={styles.input}
                value={expiryDate}
                onChangeText={setExpiryDate}
                placeholder="Expiry date (YYYY-MM-DD)"
                placeholderTextColor="#888"
              />
              <Pressable
                style={styles.saveBtn}
                onPress={() => handleSaveItem(input)}
              >
                <Text style={styles.saveText}>
                  {updateItem ? "Update" : "Save"}
                </Text>
              </Pressable>
            </Pressable>
          </View>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#0D0D0D",
    borderRadius: 16,
    flex: 1,
    gap: 16,
    margin:10,
    marginTop:-25,
    paddingVertical: 10,
  },
  headerTitle: {
    color: '#888', 
    fontSize: 14,             
    fontWeight: '700',
    letterSpacing: 2,  
    marginTop: 20,          
    textAlign: 'center',      
    textTransform: 'uppercase',
  }, 
  emptyState: {
    alignItems: 'center', 
    flex: 1,                  
    justifyContent: 'center', 
    paddingBottom: 80,        
  },
  emptyTitle: {
    color: '#FFFFFF', 
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,       
    marginTop: 16,           
  },
  emptySubtitle: {
    color: '#888',  
    fontSize: 15,
    lineHeight: 22,   
    paddingHorizontal: 40,  
    textAlign: 'center',          
  },
  title: {
    color: "#fff",
    fontSize: 20,
    fontFamily: "600",
  },
  subtitle: {
    color: "#fff",
    fontSize: 16,
  },
  name: {
    color: "#fff",
    flex: 1,
    fontSize: 16,
  },
  qty: {
    color: "#fff",
    fontSize: 16,
    textAlign: "left",
    width: 50,
  },
  date: {
    color: "#fff",
    fontSize: 16,
    textAlign: "left",
    width: 150,
  },
  iconBtn: {
    alignItems: "center",
    width: 24,
  },
  floating: {
    alignItems: 'center',
    backgroundColor: '#5C91D9', 
    borderRadius: 30,  
    bottom: 90,  
    elevation: 8,
    height: 60, 
    justifyContent: 'center',
    position: 'absolute', 
    right: 60,            
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,   
    width: 60,            
    zIndex: 999, 
  },
  overlay: {
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    bottom: 0,
    justifyContent: "center",
    left: 0,
    position: "absolute",
    right: 0,
    top: 0,
  },
  form: {
    alignSelf: "center",
    marginTop: -80,
    maxWidth: 500,
    width: "100%",
  },
  modal: {
    backgroundColor: "#1E1E1E",
    borderRadius: 10,
    gap: 16,
    maxWidth: "100%",
    padding: 24,
  },
  modalTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "600",
  },
  input: {
    backgroundColor: "#121212",
    borderWidth: 1,
    borderColor: "#333",
    borderRadius: 10,
    color: "#fff",
    padding: 12,
    width: "100%",
  },
  saveBtn: {
    alignItems: "center",
    backgroundColor: "#4A90E2",
    borderRadius: 12,
    paddingVertical: 14,
    width: "100%",
  },
  saveText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  itemContainer: {
    gap: 12,
    paddingVertical: 10,
    width: "100%",
  },
  item: {
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#444",
    flexDirection: "row",
    padding: 12,
    width: "100%",
  },
  
})
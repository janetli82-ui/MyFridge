import { FoodProps, updateFoodProps } from "@/types/type";
import { supabase } from "./supabase";
import * as ImagePicker from "expo-image-picker";

export const createProfile = async (userId: string, name: string) => {
  const { data, error } = await supabase
    .from("profiles")
    .insert({ id: userId, userName: name })
    .select()
    .single();

  return { data, error };
};

export const addFood = async (food: FoodProps) => {
  const { data, error } = await supabase
    .from("food")
    .insert(food)
    .select()
    .single();

  return { data, error };
};

export const deleteFood = async (id: string) => {
  const { data, error } = await supabase.from("food").delete().eq("id", id);

  return { data, error };
};

export const getProfile = async (userId: string) => {
  const { data, error } = await supabase
    .from("profiles")
    .select("userName, images")
    .eq("id", userId)
    .single();

  return { data, error };
};

export const getFood = async (storageLocation: "fridge" | "freezer") => {
  const { data, error } = await supabase
    .from("food")
    .select("*")
    .eq("storage_location", storageLocation)
    .order("expiry_date", { ascending: true, nullsFirst: false });

  return { data, error };
};

export const updateFood = async (id: string, food: updateFoodProps) => {
  const { data, error } = await supabase
    .from("food")
    .update(food)
    .eq("id", id)
    .select()
    .single();

  return { data, error };
};

export const getExpiringFoods = async () => {
  const today = new Date();

  const formatDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const todayDate = formatDate(today);

  const afterThreeDays = new Date(today);
  afterThreeDays.setDate(today.getDate() + 3);

  const endDate = formatDate(afterThreeDays);

  const { data, error } = await supabase
    .from("food")
    .select("id, name, expiry_date, storage_location, unit, quantity")
    .lte("expiry_date", endDate)
    .order("expiry_date", { ascending: true });

  return { data, error };
};

export const getExpiryLabel = (expiryDate: string | null) => {
  if (!expiryDate) return "";

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const expiry = new Date(expiryDate);
  expiry.setHours(0, 0, 0, 0);

  const diffTime = expiry.getTime() - today.getTime();
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 0) return "Expired";
  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Tomorrow";
  if (diffDays === 2) return `In 2 days (${expiryDate})`;

  return expiryDate;
};

export const uploadAvatar = async (userId: string, image: ImagePicker.ImagePickerAsset) => {
  const contentType = image.mimeType ?? "image/jpeg";
  const fileExt = contentType.split("/")[1]
  const filePath = `${userId}/${Date.now()}.${fileExt}`;


  // Read the selected image
  const response = await fetch(image.uri);
  const arraybuffer = await response.arrayBuffer();

  // Upload image to Supabase Storage
  const { data, error } = await supabase.storage
    .from("avatars")
    .upload(filePath, arraybuffer, {
      contentType: contentType,
      upsert: true,
    });

  if (error) {
    return { data: null, error };
  }

  // Get public image URL
  const { data: imageData } = supabase.storage
    .from("avatars")
    .getPublicUrl(data.path);

  // Update profile table
  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .update({ images: imageData.publicUrl })
    .eq("id", userId)
    .select()
    .single();

  return { data: profile, error: profileError };
};

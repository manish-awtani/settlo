import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  Dimensions,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import MinimalInput from "../../components/ui/minimal-input";
import Toast from "../../components/ui/toast";
import { createPG, updatePG, uploadPGImage } from "../../features/pg/pg.service";
import { supabase } from "../../lib/supabase";

export default function AddPG() {
  const { pgId } = useLocalSearchParams<{ pgId?: string }>();
  const isEditMode = !!pgId;
  const [name, setName] = useState("");
  const [rent, setRent] = useState("");
  const [city, setCity] = useState("Hyderabad");
  const [images, setImages] = useState<string[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [toast, setToast] = useState<{
    message: string;
    variant: "success" | "error";
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const maxImages = 10;
  const imageWidth = useMemo(() => Dimensions.get("window").width - 40, []);

  useEffect(() => {
    const loadPG = async () => {
      if (!pgId) return;
      const { data } = await supabase
        .from("pgs")
        .select("*")
        .eq("id", pgId)
        .single();

      if (data) {
        setName(data.name || "");
        setRent(data.rent != null ? String(data.rent) : "");
        setCity(data.city || "Hyderabad");
      }
    };

    loadPG();
  }, [pgId]);

  const showToast = (message: string, variant: "success" | "error") => {
    setToast({ message, variant });
    setTimeout(() => setToast(null), 2500);
  };

  const handleSubmit = async () => {
    if (!name.trim()) {
      showToast("PG Name is required", "error");
      return;
    }
    if (!rent.trim() || Number(rent) <= 0) {
      showToast("Rent is required", "error");
      return;
    }
    if (!isEditMode && images.length === 0) {
      showToast("At least 1 photo is required", "error");
      return;
    }

    setIsSubmitting(true);
    const user = (await supabase.auth.getUser()).data.user;
    if (!user) {
      setIsSubmitting(false);
      showToast("Please login to add a PG", "error");
      return;
    }

    try {
      let pgIdToUse = pgId as string | undefined;

      if (isEditMode && pgIdToUse) {
        await updatePG(pgIdToUse, {
          name: name.trim(),
          city,
          rent: Number(rent),
        });
      } else {
        const created = await createPG({
          name: name.trim(),
          city,
          rent: Number(rent),
          owner_id: user.id,
        });
        pgIdToUse = created.id;
      }

      if (pgIdToUse) {
        for (const uri of images) {
          const response = await fetch(uri);
          const blob = await response.blob();
          await uploadPGImage(blob, pgIdToUse);
        }
      }

      setName("");
      setRent("");
      setCity("Hyderabad");
      setImages([]);
      setActiveIndex(0);
      showToast(
        isEditMode ? "PG updated successfully" : "PG added successfully",
        "success",
      );
    } catch (error) {
      showToast(
        isEditMode
          ? "Failed to update PG. Try again."
          : "Failed to add PG. Try again.",
        "error",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const pickImages = async () => {
    if (images.length >= maxImages) return;

    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true,
      selectionLimit: maxImages - images.length,
      quality: 0.8,
    });

    if (result.canceled) return;
    const newUris = result.assets.map((asset) => asset.uri);
    const next = [...images, ...newUris].slice(0, maxImages);
    setImages(next);
  };

  return (
    <View style={{ flex: 1, padding: 20, gap: 16 }}>
      {toast && <Toast message={toast.message} variant={toast.variant} />}
      <MinimalInput
        label="PG Name"
        placeholder="Sunrise Residency"
        value={name}
        required
        onChangeText={setName}
      />
      <MinimalInput
        label="Rent"
        placeholder="12000"
        keyboardType="numeric"
        value={rent}
        required
        onChangeText={setRent}
      />

      <View style={{ gap: 10 }}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Text style={{ fontWeight: "600" }}>
            Photos
            {!isEditMode && <Text style={{ color: "#ef4444" }}> *</Text>}
          </Text>
          <Text style={{ opacity: 0.6 }}>
            {images.length}/{maxImages}
          </Text>
        </View>

        <TouchableOpacity
          onPress={pickImages}
          style={{
            borderWidth: 1,
            borderColor: "#e5e7eb",
            paddingVertical: 12,
            borderRadius: 10,
            alignItems: "center",
          }}
        >
          <Text>Upload Images</Text>
        </TouchableOpacity>

        {images.length > 0 ? (
          <View style={{ borderRadius: 12, overflow: "hidden" }}>
            <FlatList
              data={images}
              horizontal
              pagingEnabled
              keyExtractor={(uri, index) => `${uri}-${index}`}
              showsHorizontalScrollIndicator={false}
              onMomentumScrollEnd={(event) => {
                const index = Math.round(
                  event.nativeEvent.contentOffset.x / imageWidth,
                );
                setActiveIndex(index);
              }}
              renderItem={({ item }) => (
                <Image
                  source={{ uri: item }}
                  style={{ width: imageWidth, height: 220 }}
                  contentFit="cover"
                />
              )}
            />
            <View
              style={{
                position: "absolute",
                right: 10,
                top: 10,
                backgroundColor: "rgba(0,0,0,0.6)",
                paddingHorizontal: 8,
                paddingVertical: 4,
                borderRadius: 12,
              }}
            >
              <Text style={{ color: "white", fontSize: 12 }}>
                {activeIndex + 1}/{images.length}
              </Text>
            </View>
          </View>
        ) : (
          <View
            style={{
              height: 220,
              borderWidth: 1,
              borderColor: "#e5e7eb",
              borderRadius: 12,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#f8fafc",
            }}
          >
            <Text style={{ opacity: 0.6 }}>No images yet</Text>
          </View>
        )}
      </View>

      <TouchableOpacity
        onPress={handleSubmit}
        disabled={isSubmitting}
        style={{
          backgroundColor: "#111827",
          borderRadius: 12,
          paddingVertical: 14,
          alignItems: "center",
          opacity: isSubmitting ? 0.6 : 1,
        }}
      >
        <Text style={{ color: "white", fontWeight: "600" }}>
          {isSubmitting
            ? isEditMode
              ? "Updating..."
              : "Adding..."
            : isEditMode
              ? "Update PG"
              : "Add PG"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

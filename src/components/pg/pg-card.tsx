import { MaterialIcons } from "@expo/vector-icons";
import { Image } from "expo-image";
import {
  Dimensions,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { PG } from "../../features/pg/pg.types";

const DEFAULT_IMAGE_HEIGHT = 180;

type PGCardProps = {
  pg: PG;
  images?: string[];
  imageHeight?: number;
  showOwnerActions?: boolean;
  onEdit?: (pg: PG) => void;
  onDelete?: (pg: PG) => void;
};

export default function PGCard({
  pg,
  images = [],
  imageHeight = DEFAULT_IMAGE_HEIGHT,
  showOwnerActions = false,
  onEdit,
  onDelete,
}: PGCardProps) {
  const cardWidth = Dimensions.get("window").width - 40;

  return (
    <View
      style={{
        borderWidth: 1,
        borderColor: "#e5e7eb",
        backgroundColor: "white",
        borderRadius: 14,
        overflow: "hidden",
        marginBottom: 12,
        shadowColor: "#111827",
        shadowOpacity: 0.04,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 6 },
        elevation: 2,
      }}
    >
      {images.length > 0 ? (
        <FlatList
          data={images}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          keyExtractor={(url, index) => `${pg.id}-${index}-${url}`}
          renderItem={({ item }) => (
            <Image
              source={{ uri: item }}
              style={{ width: cardWidth, height: imageHeight }}
              contentFit="cover"
            />
          )}
        />
      ) : (
        <View
          style={{
            width: cardWidth,
            height: imageHeight,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#f8fafc",
          }}
        >
          <Text style={{ opacity: 0.6 }}>No photos</Text>
        </View>
      )}

      <View style={{ padding: 14, gap: 6 }}>
        <Text style={{ fontWeight: "600", fontSize: 16 }}>{pg.name}</Text>
        <Text style={{ opacity: 0.7 }}>
          {[pg.city, pg.area].filter(Boolean).join(" • ") || "Unknown location"}
        </Text>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          {pg.rent != null && (
            <Text style={{ fontWeight: "600" }}>₹{pg.rent}</Text>
          )}
          {pg.verified && (
            <Text style={{ color: "#16a34a", fontWeight: "600" }}>
              ✔ Verified
            </Text>
          )}
        </View>
        {showOwnerActions && (onEdit || onDelete) && (
          <View
            style={{
              marginTop: 6,
              flexDirection: "row",
              gap: 10,
            }}
          >
            {onEdit && (
              <TouchableOpacity
                onPress={() => onEdit(pg)}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 6,
                  paddingVertical: 8,
                  paddingHorizontal: 12,
                  borderRadius: 10,
                  borderWidth: 1,
                  borderColor: "#e5e7eb",
                }}
              >
                <MaterialIcons name="edit" size={18} color="#111827" />
                <Text style={{ fontWeight: "600" }}>Edit</Text>
              </TouchableOpacity>
            )}
            {onDelete && (
              <TouchableOpacity
                onPress={() => onDelete(pg)}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 6,
                  paddingVertical: 8,
                  paddingHorizontal: 12,
                  borderRadius: 10,
                  borderWidth: 1,
                  borderColor: "#fecaca",
                  backgroundColor: "rgba(239,68,68,0.08)",
                }}
              >
                <MaterialIcons name="delete" size={18} color="#ef4444" />
                <Text style={{ fontWeight: "600", color: "#ef4444" }}>
                  Delete
                </Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>
    </View>
  );
}

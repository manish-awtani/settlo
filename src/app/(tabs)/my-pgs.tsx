import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import {
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { fetchOwnerPGs } from "../../features/pg/pg.service";
import { supabase } from "../../lib/supabase";

export default function MyPGs() {
  const [pgs, setPgs] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [isCityFilterOpen, setIsCityFilterOpen] = useState(false);
  const [selectedCities, setSelectedCities] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<
    "date_desc" | "date_asc" | "name_asc"
  >("date_desc");
  const router = useRouter();

  const load = useCallback(async () => {
    const user = (await supabase.auth.getUser()).data.user;
    if (!user) return;
    const data = await fetchOwnerPGs(user.id);
    setPgs(data || []);
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  const availableCities = useMemo(() => {
    const cities = pgs
      .map((pg) => pg.city)
      .filter((city: string | undefined) => !!city);
    return Array.from(new Set(cities)).sort();
  }, [pgs]);

  const toggleCity = useCallback((city: string) => {
    setSelectedCities((prev) =>
      prev.includes(city) ? prev.filter((c) => c !== city) : [...prev, city],
    );
  }, []);

  const filteredPGs = useMemo(() => {
    const query = search.trim().toLowerCase();
    let list = [...pgs];

    if (query) {
      list = list.filter((pg) => {
        const name = (pg.name || "").toLowerCase();
        const city = (pg.city || "").toLowerCase();
        const area = (pg.area || "").toLowerCase();
        return (
          name.includes(query) ||
          city.includes(query) ||
          area.includes(query)
        );
      });
    }

    if (selectedCities.length > 0) {
      list = list.filter((pg) => selectedCities.includes(pg.city));
    }

    list.sort((a, b) => {
      if (sortBy === "name_asc") {
        return String(a.name || "").localeCompare(String(b.name || ""));
      }
      const aTime = a.created_at ? new Date(a.created_at).getTime() : 0;
      const bTime = b.created_at ? new Date(b.created_at).getTime() : 0;
      return sortBy === "date_asc" ? aTime - bTime : bTime - aTime;
    });

    return list;
  }, [pgs, search, selectedCities, sortBy]);

  return (
    <View style={{ flex: 1 }}>
      <View style={{ padding: 12, gap: 8 }}>
        <View style={{ flexDirection: "row", gap: 8 }}>
          <TextInput
            placeholder="Search by name, city, area"
            value={search}
            onChangeText={setSearch}
            style={{
              flex: 1,
              borderWidth: 1,
              borderRadius: 8,
              paddingHorizontal: 12,
              paddingVertical: 8,
            }}
          />
          <TouchableOpacity
            onPress={() => {
              setIsSortOpen((prev) => !prev);
              setIsFilterOpen(false);
            }}
            style={{
              borderWidth: 1,
              borderRadius: 8,
              paddingHorizontal: 12,
              justifyContent: "center",
            }}
          >
            <Text>Sort</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              setIsFilterOpen((prev) => !prev);
              setIsSortOpen(false);
              setIsCityFilterOpen(false);
            }}
            style={{
              borderWidth: 1,
              borderRadius: 8,
              paddingHorizontal: 12,
              justifyContent: "center",
            }}
          >
            <Text>Filter</Text>
          </TouchableOpacity>
        </View>

        {isSortOpen && (
          <View style={{ borderWidth: 1, borderRadius: 8, padding: 8 }}>
            <TouchableOpacity
              onPress={() => setSortBy("date_desc")}
              style={{ paddingVertical: 6 }}
            >
              <Text>
                {sortBy === "date_desc" ? "• " : ""}Newly added
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setSortBy("date_asc")}
              style={{ paddingVertical: 6 }}
            >
              <Text>
                {sortBy === "date_asc" ? "• " : ""}Date added
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setSortBy("name_asc")}
              style={{ paddingVertical: 6 }}
            >
              <Text>{sortBy === "name_asc" ? "• " : ""}Name (A-Z)</Text>
            </TouchableOpacity>
          </View>
        )}

        {isFilterOpen && (
          <View style={{ borderWidth: 1, borderRadius: 8, padding: 8 }}>
            <TouchableOpacity
              onPress={() => setIsCityFilterOpen((prev) => !prev)}
              style={{ paddingVertical: 6 }}
            >
              <Text>Filter by city</Text>
            </TouchableOpacity>
            {isCityFilterOpen && (
              <View style={{ gap: 6, paddingTop: 4 }}>
                {availableCities.length === 0 && (
                  <Text style={{ opacity: 0.6 }}>No cities found</Text>
                )}
                {availableCities.map((city) => {
                  const selected = selectedCities.includes(city);
                  return (
                    <TouchableOpacity
                      key={city}
                      onPress={() => toggleCity(city)}
                      style={{ paddingVertical: 4 }}
                    >
                      <Text>
                        {selected ? "[x] " : "[ ] "}
                        {city}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            )}
          </View>
        )}
      </View>

      <FlatList
        data={filteredPGs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => router.push(`/pg/${item.id}`)}
            style={{ padding: 16, borderBottomWidth: 1 }}
          >
            <Text>{item.name}</Text>
            <Text>{item.city}</Text>
            <Text>₹{item.rent}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

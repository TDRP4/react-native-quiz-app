import React from "react";
import { View, FlatList, Text } from "react-native";
import { Button } from "@rneui/themed";

export default function Home({ navigation }) {
    const exercises = [
        { name: "Push Ups", type: "reps", suggested: "Running" },
        { name: "Running", type: "duration", suggested: "Planks" },
        { name: "Planks", type: "reps", suggested: "Swimming" },
        { name: "Swimming", type: "duration", suggested: "Push Ups" }
    ];

    const renderItem = ({ item }) => {
        return (
            <Button
                title={item.name}
                onPress={() => {
                    navigation.push(
                        item.type === "reps"
                            ? "RepetitionExercise"
                            : "DurationExercise",
                        {
                            exercise: item,
                            exercises: exercises
                        }
                    );
                }}
                containerStyle={{ margin: 10, width: 250, flex: 1, borderRadius: 19 }}
                buttonStyle={{ backgroundColor: 'red' }}
            />
        )
    };

    return (
        <View style={{ flex: 1, alignItems: 'center', paddingTop: 50 }}>

            <Text style={{ fontSize: 34, fontWeight: 'bold', marginBottom: 20 }}>Exercises</Text>

            <FlatList
                data={exercises}
                keyExtractor={(item) => item.name}
                renderItem={renderItem}
            />
        </View>
    );
}
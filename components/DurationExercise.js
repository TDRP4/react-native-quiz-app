import React, { useState, useRef } from "react";
import { View, Text } from "react-native";
import { Button } from "@rneui/themed";

export default function DurationExercise({ route, navigation }) {
    const { exercise, exercises, hideSuggested } = route.params;

    const [time, setTime] = useState(0);
    const [isRunning, setRunning] = useState(false);

    const intervalRef = useRef(null);

    const startTimer = () => {
        if (isRunning) return;
        setRunning(true);

        intervalRef.current = setInterval(() => {
            setTime((prevTime) => prevTime + 10);
        }, 10);
    };

    const pauseTimer = () => {
        clearInterval(intervalRef.current);
        setRunning(false);
    };

    const resetTimer = () => {
        clearInterval(intervalRef.current);
        setRunning(false);
        setTime(0);
    };

    function formatTime(time) {
        const minutes = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((time % (1000 * 60)) / 1000);
        const milliseconds = time % 1000;

        return (
            String(minutes).padStart(2, '0') + ':' +
            String(seconds).padStart(2, '0') + ':' +
            String(milliseconds).padStart(3, '0')
        );
    }

    const suggestedExercise = exercises.find(
        (ex) => ex.name === exercise.suggested
    );

    const goToSuggested = () => {
        if (!suggestedExercise) return;

        navigation.navigate(
            suggestedExercise.type === "reps"
                ? "RepetitionExercise"
                : "DurationExercise",
            {
                exercise: suggestedExercise,
                exercises: exercises,
                hideSuggested: true
            }
        );
    };

    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <Text style={{ fontSize: 35, fontWeight: 'bold', marginBottom: 20 }}>
                {exercise.name} Duration
            </Text>

            {suggestedExercise && !hideSuggested && (
                <Button
                    title={`Suggested: ${exercise.suggested}`}
                    onPress={goToSuggested}
                    containerStyle={{ margin: 10, borderRadius: 20 }}
                    buttonStyle={{ backgroundColor: 'purple' }}
                />
            )}

            <Text style={{ fontSize: 35, fontWeight: 'bold', marginBottom: 20 }}>
                {formatTime(time)}
            </Text>

            <Button
                title={isRunning ? "Pause" : "Start"}
                onPress={() => {
                    if (isRunning) {
                        pauseTimer();
                    } else {
                        startTimer();
                    }
                }}
                    containerStyle={{ margin: 2, borderRadius: 12 }}
                    buttonStyle={{ backgroundColor: '#2e2e2e' }}
            />

            <Button
                title="Reset"
                onPress={() => {
                    if (!isRunning) {
                        resetTimer();
                    }
                }}
                    containerStyle={{ margin: 2, borderRadius: 12 }}
                    buttonStyle={{ backgroundColor: '#2e2e2e' }}
            />

            <Button
                title="Home"
                onPress={() => navigation.navigate("Home")}
                containerStyle={{ margin: 10, width: 125, borderRadius: 20 }}
                buttonStyle={{ backgroundColor: '#2e2e2e' }}
            />
        </View>
    );
}
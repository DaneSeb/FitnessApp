import { View, Text, StatusBar, Platform, TouchableOpacity, Alert, KeyboardAvoidingView, ScrollView, Modal, SafeAreaView, TextInput, FlatList, RefreshControl } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useWorkoutStore } from 'store/workout-store';
import { useRouter } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import ExerciseCard from './ExerciseCard';
import { Exercise } from '@/lib/sanity/types';
import { client } from '@/lib/sanity/client';
import exercises, { exercisesQuery } from '../(app)/(tabs)/exercises';

interface ExerciseSelectionModalProps {
    visible: boolean;
    onClose: () => void;
}

export default function ExerciseSelectionModal( {
    visible,
    onClose,
}: ExerciseSelectionModalProps ) {
    const router= useRouter();
    const { addExerciseToWorkout } = useWorkoutStore();
    const [exercises, setExercises] = useState<any[]>([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [filteredExercises, setFilteredExercises] = useState<any[]>([]);
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        if(visible) {
            fetchExercises();
        }
    },[visible]);

    useEffect(() => {
        const filtered = exercises.filter((exercise) =>
            exercise.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setFilteredExercises(filtered);
    }, [searchQuery, exercises]);

    const fetchExercises = async () => {
        try {
            const exercises = await client.fetch(exercisesQuery);
            setExercises(exercises);
        } catch (error) {
            console.error("Error fetching exercises:", error);
        }
    }

    const handleExercisePress = (exercise: Exercise) => {
        //Directly adds exercise to workout
        addExerciseToWorkout({ name: exercise.name, sanityId: exercise._id });
        onClose();
    };

    const onRefresh = async () => {
        setRefreshing(true);
        await fetchExercises();
        setRefreshing(false);
    };

  return (
    <Modal
        visible={visible}
        animationType='slide'
        presentationStyle='pageSheet'
        onRequestClose={onClose}
    >
        <SafeAreaView className="flex-1 bg-white">
            <StatusBar barStyle='dark-content'/>
            
            {/* Header */}
            <View className="bg-white px-4 pt-4 pb-6 shadow-sm 
            border-b border-gray-100">
                <View className="flex-row items-center justify-between mb-4">
                    <Text className="text-2xl font-bold text-gray-800">
                        Add Exercise
                    </Text>
                    <TouchableOpacity
                        onPress={onClose}
                        className='w-88 h-8 items-center justify-center'
                    >
                        <Ionicons name='close' size={24} color='#6B7280'/>
                    </TouchableOpacity>
                </View> 

                {/* Sub-text */}
                <Text className="text-gray-600 mb-4">
                    Tap any exercise to add it to your workout!
                </Text>

                {/* Search Bar */}
                <View className="flex-row items-center bg-gray-100
                rounded-xl px-4 py-3">
                    <Ionicons name='search' size={20} color='#6B7280' />
                    <TextInput 
                        className='flex-1 ml-3 text-gray-800'
                        placeholder='Search exercises...'
                        placeholderTextColor='#9CA3AF'
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                    {searchQuery.length > 0 && (
                        <TouchableOpacity onPress={() => setSearchQuery("")}>
                            <Ionicons name='close-circle' size={20} color='#6B720'/>
                        </TouchableOpacity>
                    )}
                </View>
            </View>

            {/* Exercise List */}
            <FlatList 
                data={filteredExercises} 
                renderItem={({ item }) => (
                    <ExerciseCard
                        item={item}
                        onPress={() => handleExercisePress(item)}
                    />   
                )}
                keyExtractor={(item) => item._id}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                    paddingTop: 16,
                    paddingBottom: 32,
                    paddingHorizontal: 16,
                }}
                refreshControl={
                <RefreshControl
                    refreshing={refreshing}
                    onRefresh={onRefresh}
                    colors={["#3B82F6"]} //Android
                    tintColor="#3B82F6" //iOS
                />
                }
                ListEmptyComponent={
                    <View className="flex-11 items-center justify-center py-20">
                        <Ionicons name='fitness-outline' size={64} color="#D1D5DB"/>
                        <Text className="text-lg font-semibold text-gray-400 mt-4">
                            {searchQuery ? "No exercise found" : "Loading exercises..."}
                        </Text>
                        <Text className="text-gray-400 txt-center mt-2">
                        {searchQuery
                            ? "Try adjusting your search"
                            : "Your exercises will appear here"
                        }
                        </Text>
                    </View>
                 }
            />
        </SafeAreaView>
    </Modal>
  )
}
import React, { useState, useEffect } from 'react';
import { View, TextInput, FlatList, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Q } from '@nozbe/watermelondb';
import { withDatabase } from '@nozbe/watermelondb/DatabaseProvider';
import { Database } from '@nozbe/watermelondb';
import Component from '../database/model/Component';

interface SearchProps {
    database: Database;
    onSelect: (item: Component) => void;
}

const Search = ({ database, onSelect }: SearchProps) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<Component[]>([]);

    useEffect(() => {
        if (query.length < 2) {
            setResults([]);
            return;
        }

        const search = async () => {
            const components = await database.get<Component>('components').query(
                Q.where('name', Q.like(`%${query}%`)) // Simple like query for now
            ).fetch();
            setResults(components);
        };

        search();
    }, [query, database]);

    const renderItem = ({ item }: { item: Component }) => (
        <TouchableOpacity onPress={() => onSelect(item)} style={styles.resultItem}>
            <Text style={styles.resultText}>{item.icon} {item.name}</Text>
            <Text style={styles.resultCal}>{item.calories} cal</Text>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder="Search ingredients..."
                value={query}
                onChangeText={setQuery}
            />
            <FlatList
                data={results}
                keyExtractor={item => item.id}
                renderItem={renderItem}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 10,
        width: '100%',
    },
    input: {
        height: 40,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 10,
        marginBottom: 10,
    },
    resultItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    resultText: {
        fontSize: 16,
    },
    resultCal: {
        color: '#888',
    },
});

export default withDatabase(Search);

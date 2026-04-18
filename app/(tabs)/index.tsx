import React, { useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

export default function HomeScreen() {
  const [size, setSize] = useState<number>(10);
  const [grid, setGrid] = useState<number[]>(generateGrid(10));
  const [selected, setSelected] = useState<number | null>(null);
  const [neighbors, setNeighbors] = useState<number[]>([]);

  function generateGrid(n: number) {
    return Array.from({ length: n * n }, (_, i) => i);
  }

  const handlePress = (index: number) => {
    setSelected(index);

    const row = Math.floor(index / size);
    const col = index % size;

    let adj: number[] = [];

    const directions = [
      [-1, -1], [-1, 0], [-1, 1],
      [0, -1],           [0, 1],
      [1, -1], [1, 0], [1, 1]
    ];

    directions.forEach(([r, c]) => {
      const newRow = row + r;
      const newCol = col + c;

      if (
        newRow >= 0 &&
        newRow < size &&
        newCol >= 0 &&
        newCol < size
      ) {
        adj.push(newRow * size + newCol);
      }
    });

    setNeighbors(adj);
  };

  const regenerate = () => {
    setGrid(generateGrid(size));
    setSelected(null);
    setNeighbors([]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>App</Text>

      <FlatList
        data={grid}
        numColumns={size}
        key={size}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            style={[
              styles.box,
              selected === index && styles.selected
            ]}
            onPress={() => handlePress(index)}
          >
            <Text>{item.toString().padStart(2, '0')}</Text>
          </TouchableOpacity>
        )}
      />

      <Text style={styles.text}>
        selected = {selected !== null ? selected : '-'}
      </Text>

      <Text style={styles.text}>
        {neighbors.join(', ')}
      </Text>

      <Text>Enter the number of Rows and Columns:</Text>

      <TextInput
        style={styles.input}
        value={size.toString()}
        keyboardType="numeric"
        onChangeText={(text) => setSize(Number(text))}
      />

      <TouchableOpacity style={styles.button} onPress={regenerate}>
        <Text style={styles.buttonText}>REGENERATE</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#eee'
  },
  title: {
    fontSize: 22,
    marginBottom: 10
  },
  box: {
    flex: 1,
    margin: 2,
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ddd'
  },
  selected: {
    backgroundColor: '#87CEFA'
  },
  text: {
    marginTop: 10
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginTop: 10,
    backgroundColor: '#fff'
  },
  button: {
    backgroundColor: '#4A90E2',
    padding: 15,
    marginTop: 10,
    alignItems: 'center'
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold'
  }
});
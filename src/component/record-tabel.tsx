import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors } from '../constants/colors';

interface RecordTableProps {
  headers: string[];
  data: Record<string, any>[];
  pageSize: number;
}

const RecordTable: React.FC<RecordTableProps> = ({ headers, data, pageSize }) => {
  return (
    <View style={{ flex: 1 }}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View>
          <View style={styles.headerRow}>
            {headers.map((head, index) => (
              <Text key={index} style={styles.headerText}>
                {head}
              </Text>
            ))}
          </View>
          <ScrollView style={{ maxHeight: '90%' }} showsVerticalScrollIndicator={true}>
            {data.map((row, rowIndex) => (
              <View key={rowIndex} style={styles.dataRow}>
                {headers.map((col, colIndex) => (
                  <Text key={colIndex} style={styles.dataText}>
                    {row[col]}
                  </Text>
                ))}
              </View>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    backgroundColor: colors.primaryLight,
    borderBottomWidth: 1,
  },
  headerText: {
    width: 120,
    padding: 8,
    textAlign: 'center',
    fontWeight: '700',
    color: colors.darkGray,
  },
  dataRow: {
    flexDirection: 'row',
  },
  dataText: {
    width: 120,
    padding: 8,
    textAlign: 'center',
  },
});

export default RecordTable;

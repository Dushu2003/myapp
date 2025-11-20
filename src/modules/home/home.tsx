import Head from '@/src/component/head';
import { colors } from '@/src/constants/colors';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from "react-native";
import Tab from "./tabs";

const Home = () => {
  return (

    <View style={styles.container}>
      <Head />

      <View style={styles.cardContainer}>

        <View style={styles.card}>
          <View style={{ flexDirection: "column", gap: 2 }}>
            <Text style={styles.cardText}>OPD</Text>
            <Text style={styles.cardText}>4</Text>
          </View>
          <MaterialCommunityIcons name="hospital-building" size={35} color={colors.primary} />
        </View>

        <View style={styles.card}>
          <View style={{ flexDirection: "column", gap: 2 }}>
            <Text style={styles.cardText}>IPD</Text>
            <Text style={styles.cardText}>4</Text>
          </View>
          <MaterialCommunityIcons name="bed" size={30} color={colors.success} />
        </View>

        <View style={styles.card}>
          <View style={{ flexDirection: "column", gap: 2 }}>
            <Text style={styles.cardText}>LAB</Text>
            <Text style={styles.cardText}>4</Text>
          </View>
          <MaterialCommunityIcons name="microscope" size={30} color={colors.yellow} />
        </View>

        <View style={styles.card}>
          <View style={{ flexDirection: "column", gap: 2 }}>
            <Text style={styles.cardText}>EDOSC</Text>
            <Text style={styles.cardText}>4</Text>
          </View>
          <MaterialCommunityIcons name="flask" size={30} color={colors.danger} />
        </View>

        <View style={styles.card}>
          <View style={{ flexDirection: "column", gap: 2 }}>
            <Text style={styles.cardText}>X-RAY</Text>
            <Text style={styles.cardText}>4</Text>
          </View>
          <MaterialCommunityIcons name="human" size={30} color={colors.skin} />
        </View>
        <View style={styles.card}>
          <View style={{ flexDirection: "column", gap: 2 }}>
            <Text style={styles.cardText}>OTHER</Text>
            <Text style={styles.cardText}>4</Text>
          </View>
          <MaterialCommunityIcons name="octahedron" size={30} color={colors.purpel} />
        </View>
      </View>
      <Tab />
    </View>

  )
}

export default Home

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: colors.white
  },


  cardContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: "space-between",
    marginTop: 5

  },

  card: {
    width: '30%',
    backgroundColor: colors.primaryLight,
    padding: 10,
    marginBottom: 12,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    elevation: 3,
  },

  fullCard: {
    width: '100%',
    backgroundColor: colors.primaryLight,
    padding: 15,
    marginTop: 15,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 3,
  },

  cardText: {
    fontSize: 13,
    fontWeight: "600",
  },
})

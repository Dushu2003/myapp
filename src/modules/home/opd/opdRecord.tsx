import RecordTable from '@/src/component/record-tabel';
import { colors } from '@/src/constants/colors';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';


const OpdRecord = () => {

  const headers = [
    "SrNo",
    "ReceiptNo",
    "PatientName",
    "Date",
    "FatherName",
    "Gender",
    "Age",
    "Department",
    "Doctor",
    "Services",
    "Fees",
    "TotalPaid",
    "Action"
  ];

  const data = Array.from({ length: 55 }, (_, i) => ({
    SrNo: i + 1,
    ReceiptNo: "RC-" + (1000 + i),
    PatientName: "Patient " + (i + 1),
    Date: "2025-11-19",
    FatherName: "Father " + (i + 1),
    Gender: i % 2 === 0 ? "Male" : "Female",
    Age: 20 + (i % 30),
    Department: "General",
    Doctor: "Dr. ABC",
    Services: "Checkup",
    Fees: 200,
    TotalPaid: 200,
    Action:"..."
  }));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>OPD Records</Text>
      <RecordTable
        headers={headers}
        data={data}
        pageSize={10}  
      />
    </View>
  );
};

export default OpdRecord;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 1,
    backgroundColor:colors.white
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom:0
  }
});

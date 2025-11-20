import React from 'react'
import { StyleSheet, View } from 'react-native'
import Button from './Button'
const Head = () => {
    return (
        <View style={styles.main}>
            <Button label="Import DB" variant="outlined" />
            <Button label="Export DB" />
        </View>
    )
}
const styles = StyleSheet.create({
    main: {
        flexDirection: "row",
        gap: 5,
        marginLeft: 'auto',
        padding: 5
    }
})
export default Head

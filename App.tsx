import { StyleSheet, View } from 'react-native'
import React from 'react'
import SampleModal from './src/components/SampleModal'
import ModalSystem from './src/components/ModalSystem'

const App = () => {
  return (
    <View style = {styles.container}>
      {/* <SampleModal /> */}
      <ModalSystem />
    </View>
  )
}

export default App

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
    marginTop: 80
  }
})